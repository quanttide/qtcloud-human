#!/bin/bash
# 为 lite.human.cloud.quanttide.com（人事云轻量端域名）配置 OSS 桶、静态托管、CDN、HTTPS 证书与 DNS CNAME。
#
# 背景：lite.human.cloud.quanttide.com 自 2026-12-27 起为轻量端（src/lite）发布域名，
# CDN 源站为 OSS 桶 qtcloud-human-lite（桶私有，CDN 私有回源 + 根路径改写 + 404 回退）；
# 静态托管回退配置见 manifests/oss/website-spa.xml；
# 证书为 acme.sh 签发的 *.human.cloud.quanttide.com 泛域名证书（覆盖本域名），
# 续期由 reloadcmd ~/.acme.sh/deploy-cdn-cert-human-cloud.sh 自动重绑。
#
# 前置：本机已登录 aliyun CLI（AK 模式）；acme.sh 泛域名证书目录存在。
# 幂等：各步已存在则跳过，可重复执行。
set -euo pipefail

DOMAIN='lite.human.cloud.quanttide.com'
BUCKET='qtcloud-human-lite'
BUCKET_ENDPOINT="${BUCKET}.oss-cn-hangzhou.aliyuncs.com"
CERT_DIR="$HOME/.acme.sh/*.human.cloud.quanttide.com_ecc"
CERT_KEY="$CERT_DIR/*.human.cloud.quanttide.com.key"
ALIYUN="$HOME/.local/bin/aliyun"
OSSUTIL="$HOME/.local/bin/ossutil"
WEBSITE_XML="$(cd "$(dirname "$0")/.." && pwd)/manifests/oss/website-spa.xml"
RESOURCE_GROUP='rg-acfmzbpnzu54csi'
CERT_NAME="cert-${DOMAIN}-$(date +%s)"

[ -f "$CERT_DIR/fullchain.cer" ] || { echo "证书不存在：$CERT_DIR" >&2; exit 1; }

echo "=== 1. 建 OSS 桶（已存在则跳过）与静态托管回退配置 ==="
if "$OSSUTIL" stat "oss://${BUCKET}" >/dev/null 2>&1; then
  echo "桶已存在，跳过"
else
  "$OSSUTIL" mb "oss://${BUCKET}"
fi
"$OSSUTIL" website --method put "oss://${BUCKET}" "$WEBSITE_XML"
echo "静态托管配置已回读："
"$OSSUTIL" website --method get "oss://${BUCKET}"

echo "=== 2. 建 CDN 域名（已存在则跳过）==="
if "$ALIYUN" cdn DescribeCdnDomainDetail --DomainName "$DOMAIN" >/dev/null 2>&1; then
  echo "CDN 域名已存在，跳过"
else
  "$ALIYUN" cdn AddCdnDomain \
    --DomainName "$DOMAIN" \
    --CdnType web \
    --ResourceGroupId "$RESOURCE_GROUP" \
    --Sources "[{\"content\":\"${BUCKET_ENDPOINT}\",\"type\":\"oss\",\"port\":443,\"priority\":20}]"
fi

echo "=== 3. 私有回源三件套 + 根路径改写 + 强制 HTTPS + TLS1.3 ==="
# 桶是 private，CDN 侧开私有回源鉴权；
# 根路径改写解决私有回源与 OSS 网站托管默认首页的已知冲突（/ 回源 403）
# 注意：BatchSet 只接受各函数当前支持的 argName（oss_pri_buckets / private_oss_ram_unauthorized 由控制台写入、API 不接受）
"$ALIYUN" cdn BatchSetCdnDomainConfig --DomainNames "$DOMAIN" --Functions '[
 {"functionName":"oss_auth","functionArgs":[{"argName":"oss_bucket_id","argValue":"'"${BUCKET_ENDPOINT}"'"}]},
 {"functionName":"set_req_host_header","functionArgs":[{"argName":"domain_name","argValue":"'"${BUCKET_ENDPOINT}"'"}]},
 {"functionName":"l2_oss_key","functionArgs":[{"argName":"private_oss_auth","argValue":"on"}]},
 {"functionName":"back_to_origin_url_rewrite","functionArgs":[{"argName":"source_url","argValue":"^/$"},{"argName":"target_url","argValue":"/index.html"},{"argName":"flag","argValue":"break"}]},
 {"functionName":"https_force","functionArgs":[{"argName":"enable","argValue":"on"}]},
 {"functionName":"https_tls_version","functionArgs":[{"argName":"tls13","argValue":"on"}]}
]'
echo "CDN 配置已写入"

echo "=== 4. 绑定 HTTPS 证书（CDN）==="
# PEM 保留换行（压成单行会报 InvalidSSLPub）
"$ALIYUN" cdn SetCdnDomainSSLCertificate \
  --DomainName "$DOMAIN" \
  --CertName "$CERT_NAME" \
  --CertType upload \
  --SSLProtocol on \
  --SSLPub "$(cat "$CERT_DIR/fullchain.cer")" \
  --SSLPri "$(cat "$CERT_KEY")"

echo "=== 5. 添加 DNS CNAME（已存在则跳过）==="
# 解析 CNAME 以 CDN 实际分配为准（kunlunaq / kunlunea 会按域名分配不同后缀）
CNAME=$("$ALIYUN" cdn DescribeCdnDomainDetail --DomainName "$DOMAIN" 2>/dev/null | python3 -c "
import sys, json
try:
    print(json.load(sys.stdin)['GetDomainDetailModel'].get('Cname') or '')
except Exception:
    print('')
")
[ -n "$CNAME" ] || CNAME="${DOMAIN}.w.kunlunaq.com"
# RRKeyWord 会误匹配前缀，需在结果里精确过滤 RR=lite.human.cloud 且 Type=CNAME
EXISTING=$("$ALIYUN" alidns DescribeDomainRecords --DomainName quanttide.com --RRKeyWord lite.human.cloud 2>/dev/null | python3 -c "
import sys, json
try:
    recs = json.load(sys.stdin).get('DomainRecords', {}).get('Record', [])
    hit = [r for r in recs if r.get('RR') == 'lite.human.cloud' and r.get('Type') == 'CNAME']
    print(f\"{hit[0]['RecordId']}\t{hit[0]['Value']}\" if hit else '')
except Exception:
    print('')
")
if [ -n "$EXISTING" ]; then
  RID=$(echo "$EXISTING" | cut -f1)
  CUR=$(echo "$EXISTING" | cut -f2)
  if [ "$CUR" = "$CNAME" ]; then
    echo "CNAME 记录已存在且指向正确，跳过"
  else
    "$ALIYUN" alidns UpdateDomainRecord \
      --RecordId "$RID" \
      --RR lite.human.cloud \
      --Type CNAME \
      --Value "$CNAME"
  fi
else
  "$ALIYUN" alidns AddDomainRecord \
    --DomainName quanttide.com \
    --RR lite.human.cloud \
    --Type CNAME \
    --Value "$CNAME"
fi

echo "=== 完成：https://${DOMAIN}/ ==="
