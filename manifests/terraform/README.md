# qtcloud-human 部署选型（IaC）

对齐 qtdata、qtclass 的部署模式，作为 Terraform 基础设施代码的设计依据。

## 部署选型

| 维度 | 选型 | 说明 |
|------|------|------|
| 客户端形态 | Flutter Web（量潮人事云工作台） | `src/studio`，`flutter build web --release` 产出站点 |
| 发布分发 | 阿里云 OSS 桶 `qtcloud-human-studio` | 静态网站托管（index.html 默认页）+ 公共读 |
| CDN | 阿里云 CDN `human.cloud.quanttide.com`（展示站）、`studio.human.cloud.quanttide.com`（工作台）与 `lite.human.cloud.quanttide.com`（轻量端） | 展示站源站 OSS `qtcloud-human-site`（私有回源），工作台源站 OSS `qtcloud-human-studio`（私有回源），轻量端源站 OSS `qtcloud-human-lite`（私有回源，`scripts/configure-human-lite-cdn.sh`）；证书：展示站用泛域名 `*.cloud.quanttide.com`（acme.sh dns_ali，续期后重跑 `scripts/configure-human-cdn.sh`），工作台与轻量端用 `*.human.cloud.quanttide.com`（续期自动重绑） |
| 服务端 | 阿里云函数计算 FC 3.0 custom-container | `src/provider` 构建 `qtcloud-human-provider` 镜像，镜像内置 `human-server` |

## 本 IaC 范围

- **应用级**（`qtcloud-human-<env>` 命名）：FC 3.0 provider 函数、HTTP 触发器和 FC 默认 RAM 角色。
- **既有资源复用**：OSS 发布桶 `qtcloud-human-studio`、CDN `human.cloud.quanttide.com`、证书、ACR 仓库和 Terraform state bucket 不需要重建；CI/Terraform 只复用这些资源发布新版本。
- **不含** CDN / DNS / 证书的新建流程（无组织级 IaC 先例，在控制台配置并记录于本文件）

## lite 客户端发布

- 构建上传：`.github/workflows/deploy-lite.yml`（推送 tag `lite/*` 触发 → npm ci + vite build → ossutil cp → 应用 SPA 回退配置 → 刷新 CDN）
- 站点基础设施：`scripts/configure-human-lite-cdn.sh`（建桶 `qtcloud-human-lite`、静态托管回退、CDN `lite.human.cloud.quanttide.com`、私有回源三件套 + 根路径改写、HTTPS 证书、DNS CNAME；已存在则跳过，可重复执行）
- 静态托管回退：`manifests/oss/website-spa.xml`（index.html + 404.html，HttpStatus 200）
- 证书：复用 acme.sh 泛域名 `*.human.cloud.quanttide.com`，续期由 `~/.acme.sh/deploy-cdn-cert-human-cloud.sh` 自动重绑（已含 `studio.human.cloud.quanttide.com` 与 `lite.human.cloud.quanttide.com`）

## studio 客户端发布

- 构建上传：`.github/workflows/deploy-studio.yml`（推送 tag `studio/*` 触发 → flutter build web → ossutil cp → 刷新 CDN）
- 可选变量：GitHub variable `QTCLOUD_HUMAN_AUTH_BASE_URL` 指定统一认证服务地址，默认 `https://api.quanttide.com/qtcloud-auth`。

## provider 服务端发布

- 构建部署：`.github/workflows/deploy-provider.yml`（推送 tag `provider/*` 触发 → Docker build/push → Terraform apply）。
- 镜像上下文必须从仓库根目录构建，不需要另建 `qtcloud-human-provider` OSS 桶。
- 最终镜像内置 `human-server`。
- FC 环境变量默认设置 `HOME=/home/app`、`LISTEN_ADDR=:8080`、`QTCLOUD_HUMAN_CORS_ORIGINS=https://studio.human.cloud.quanttide.com`。
- FC HTTP 触发器仍是匿名基础设施入口；如后续接入 API 网关，前端应使用网关地址访问。

## 前后端发布顺序

1. 推送 `provider/*` tag，等待 provider 镜像构建和 Terraform Apply 成功。
2. 推送 `studio/*` tag，构建时固化认证服务地址。
3. 发布后访问 `https://studio.human.cloud.quanttide.com/`，登录后验证各模块页面。

## 关键操作记录（手动部署踩坑）

1. **阻止公共访问**：2023 后新 OSS 桶默认开启"阻止公共访问"，即使 ACL=public-read 匿名访问也返回 `AccessDenied`。需用 `alicloud_oss_bucket_public_access_block` 独立资源显式关闭。
2. **ACL drift**：桶创建后 ACL 可能回退为 private，`terraform plan` 可检测并修复。
3. **CDN 配置**（控制台/CLI 完成，`scripts/configure-human-cdn.sh` 固化证书与 DNS）：
   - `AddCdnDomain`：`human.cloud.quanttide.com`，源站 OSS `qtcloud-human-studio.oss-cn-hangzhou.aliyuncs.com`（type=oss, port=443）
   - HTTPS：上传单域名证书（`SetCdnDomainSSLCertificate` CertType=upload；`acme.sh --issue --dns dns_ali -d human.cloud.quanttide.com` 签发，ZeroSSL 90 天，续期后重跑脚本）
   - DNS：`human.cloud.quanttide.com` CNAME → `human.cloud.quanttide.com.w.kunlunaq.com`（RR=`human.cloud`，注意精确匹配，避免被前缀记录误判）
   - **2026-12-09 域名分工调整**：主域 `human.cloud.quanttide.com` 源站切至 `qtcloud-human-site`（展示站接管，`oss_auth`/`set_req_host_header`/`l2_oss_key` 私有回源 + `back_to_origin_url_rewrite` 根路径改写）；工作台新增 `studio.human.cloud.quanttide.com`（源站 `qtcloud-human-studio`，同套私有回源配置，证书 `*.human.cloud.quanttide.com`，DNS RR=`studio.human`，续期 reloadcmd `~/.acme.sh/deploy-cdn-cert-human-cloud.sh`）
   - **2026-12-27 轻量端上线**：新增 `lite.human.cloud.quanttide.com`（源站 `qtcloud-human-lite`，桶私有，静态托管 index.html + 404.html(HttpStatus 200)，`manifests/oss/website-spa.xml`）；同套私有回源（`oss_auth` + `set_req_host_header` + `l2_oss_key`）与根路径改写；证书复用 `*.human.cloud.quanttide.com`；DNS RR=`lite.human.cloud` CNAME → `lite.human.cloud.quanttide.com.w.kunlunea.com`（以 CDN 实际分配为准，`kunlunaq`/`kunlunea` 按域名分配）；`BatchSetCdnDomainConfig` 的 `oss_pri_buckets`、`private_oss_ram_unauthorized` 等 argName API 不接受，只传最小参数即可（控制台会补齐其余）

4. **FC OSS 挂载残留**：2026-12-27 移除招聘集成时，线上 FC 函数仍带着 CLI 创建、Terraform 未管理的 `ossMountConfig`（`qtrecruit-private/lark-cli/hr-mailbox/home` → `/home/app`）；销毁 `fc_lark_cli_credentials` 策略绑定后实例启动报 `Fail to mount oss: invalid credentials`。已用 `aliyun fc update-function --function-name qtcloud-human-prod --oss-mount-config '{"mountPoints":[]}'` 清空挂载后恢复；该字段未纳入 Terraform state（如需管理可改用 `oss_mount_config` 并 import 收敛）。

## 使用

```sh
terraform init \
  -backend-config="bucket=quanttide-terraform-state" \
  -backend-config="key=qtcloud-human/terraform.tfstate" \
  -backend-config="region=cn-hangzhou"
terraform plan
terraform apply
```
