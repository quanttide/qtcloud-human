#!/bin/bash
# 为 human.cloud.quanttide.com（人事云展示站域名）配置 CDN HTTPS 证书 + DNS CNAME。
#
# 背景：human.cloud.quanttide.com 自 2026-12-09 起为展示站（src/site）发布域名，
# CDN 源站为 OSS 桶 qtcloud-human-site（私有回源 + 根路径改写）；
# 工作台（src/studio）同日迁至 studio.human.cloud.quanttide.com（源站 qtcloud-human-studio）。
# 证书为 acme.sh 签发的 *.cloud.quanttide.com 泛域名证书（dns_ali 验证，覆盖本域名）；
# 该证书无 ReloadCmd 自动重绑，续期后需重跑本脚本。
#
# 前置：本机已登录 aliyun CLI（AK 模式）；acme.sh 证书目录存在。
set -e

DOMAIN='human.cloud.quanttide.com'
CERT_DIR="/home/iguo/.acme.sh/${DOMAIN}_ecc"
CERT_NAME="cert-${DOMAIN}-$(date +%s)"

echo "=== 1. 绑定 HTTPS 证书（CDN）==="
aliyun cdn SetCdnDomainSSLCertificate \
  --DomainName "$DOMAIN" \
  --CertName "$CERT_NAME" \
  --CertType upload \
  --SSLProtocol on \
  --SSLPub "$(cat "$CERT_DIR/fullchain.cer")" \
  --SSLPri "$(cat "$CERT_DIR/${DOMAIN}.key")"

echo "=== 2. 添加 DNS CNAME（已存在则跳过）==="
# RR=human.cloud（cloud.quanttide.com 子域记录）；RRKeyWord 会误匹配前缀，
# 需在结果中精确过滤 RR=human.cloud 且 Type=CNAME
EXISTING=$(aliyun alidns DescribeDomainRecords --DomainName quanttide.com --RRKeyWord human.cloud 2>/dev/null | python3 -c "
import sys, json
try:
    recs = json.load(sys.stdin).get('DomainRecords', {}).get('Record', [])
    cnames = [r for r in recs if r.get('RR') == 'human.cloud' and r.get('Type') == 'CNAME']
    print(len(cnames))
except Exception:
    print(0)
")
if [ "$EXISTING" -gt 0 ]; then
  echo "CNAME 记录已存在，跳过"
else
  aliyun alidns AddDomainRecord \
    --DomainName quanttide.com \
    --RR human.cloud \
    --Type CNAME \
    --Value "${DOMAIN}.w.kunlunaq.com"
fi
