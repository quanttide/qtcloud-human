# 量潮人事云使用文档

本文档说明 `qtcloud-human` 项目的产品模块、日常使用、本地开发、API、配置和发布流程。内容以当前仓库代码为准，规划中的功能会单独标注。

## 1. 项目概览

量潮人事云（QtCloud HR）是人力资源业务工作台，当前覆盖：

- 计划：培训、绩效、薪酬等计划展示；
- 培训：主线任务和带教反馈展示；
- 绩效：行为成果、参考指标和评估结果展示；
- 薪酬：有效工时、职级时薪和结算结果展示；
- 员工关系：入职、试用期、晋升、离职等生命周期记录展示。

### 1.1 当前实现状态

| 模块 | 数据来源 | 当前状态 |
|------|----------|----------|
| 总览 | `src/studio/assets/mock/overview.json` | 页面演示 |
| 计划 | `src/studio/assets/mock/plans.json` | 页面演示 |
| 培训 | `src/studio/assets/mock/training.json` | 页面演示 |
| 绩效 | `src/studio/assets/mock/records.json` | 页面演示 |
| 薪酬 | `src/studio/assets/mock/compensation.json` | 页面演示 |
| 员工关系 | `src/studio/assets/mock/relations.json` | 页面演示 |

因此，当前工作台主要用于展示页面结构和业务模型，页面上的姓名、金额、工时、绩效和生命周期记录不能视为生产业务数据。

## 2. 项目结构

```text
qtcloud-human/
├── src/
│   ├── provider/              Go provider API
│   ├── studio/                Flutter 工作台
│   ├── site/                  React 展示站（个人主页：擅长与协作习惯）
│   └── lite/                  React 轻量端（培训模块：主线任务、带教反馈与手册）
├── manifests/terraform/       阿里云 FC 部署配置
├── examples/
│   └── human-api/             人事 API 参考实现
├── scripts/                   CDN 等运维脚本
└── docs/                      项目级文档
```

## 3. 日常使用

### 3.1 访问工作台

生产工作台入口：

```text
https://studio.human.cloud.quanttide.com/
```

进入后使用统一认证登录。前端通过 OAuth token 调用认证服务，刷新令牌保存在浏览器会话存储中。

### 3.2 总览、计划、培训、绩效、薪酬和关系

这些页面当前主要用于展示页面结构和业务模型：

1. 从左侧导航进入目标模块；
2. 查看页面中的示例数据；
3. 使用对应页面确认字段、状态和交互是否符合产品设计；
4. 不要将页面上的示例数据当作真实业务记录。

真实数据接入时，页面模型和接口契约需要同步调整。

## 4. 本地开发

### 4.1 环境要求

| 组件 | 用途 |
|------|------|
| Go 1.26+ | provider |
| Flutter / Dart 3.11+ | Studio |
| Terraform | 阿里云基础设施发布 |

### 4.2 启动 provider

```bash
cd src/provider
go run ./cmd/server
```

默认监听：

```text
http://127.0.0.1:8080
```

健康检查：

```bash
curl http://127.0.0.1:8080/healthz
```

预期响应：

```json
{"status":"ok"}
```

### 4.3 启动 Flutter Studio

```bash
cd src/studio
flutter pub get
flutter run \
  --dart-define=QTCLOUD_AUTH_BASE_URL=https://api.quanttide.com/qtcloud-auth
```

## 5. Provider API

以下路径以 provider API 根路径为基准。

### 5.1 通用接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/healthz` | 服务健康检查 |
| GET | `/timesheets` | 查询工时记录 |
| POST | `/timesheets` | 创建工时记录 |
| GET | `/timesheets/{id}` | 查询单条工时记录 |
| PUT | `/timesheets/{id}` | 更新工时记录 |
| DELETE | `/timesheets/{id}` | 删除工时记录 |

工时 API 是 provider 中的基础领域接口，当前尚未接入 Studio 薪酬页面。

## 6. 配置参考

### 6.1 Studio 构建参数

| 参数 | 说明 | 默认值 |
|------|------|--------|
| `QTCLOUD_AUTH_BASE_URL` | 统一认证服务地址 | `https://api.quanttide.com/qtcloud-auth` |

### 6.2 Provider 运行参数

| 环境变量 | 说明 | 默认值 |
|----------|------|--------|
| `LISTEN_ADDR` | 监听地址 | `:8080` |
| `QTCLOUD_HUMAN_CORS_ORIGINS` | 允许跨域来源，逗号分隔 | 内置本地来源和生产域名 |

## 7. 发布流程

### 7.1 发布 provider

推送 `provider/*` tag 后，GitHub Actions 会：

1. 拉取仓库；
2. 构建 provider Go 二进制；
3. 构建并推送 ACR 镜像；
4. 使用 Terraform 更新阿里云 FC 函数。

镜像构建上下文必须是仓库根目录：

```bash
docker build -f src/provider/Dockerfile .
```

### 7.2 发布 Studio

推送 `studio/*` tag 后，GitHub Actions 会：

1. 安装 Flutter；
2. 执行 `flutter pub get`；
3. 使用认证地址构建 Flutter Web；
4. 上传到 OSS 静态站点桶；
5. 刷新 CDN。

### 7.3 推荐发布顺序

1. 发布 provider；
2. 发布 Studio；
3. 访问工作台，登录后验证各模块页面。

## 8. 测试与验证

执行 provider 测试：

```bash
cd src/provider
go test ./...
```

执行 Flutter 测试：

```bash
cd src/studio
flutter test
```

执行参考 API 测试：

```bash
cd examples/human-api
go test ./...
go build ./...
```

文档或 Terraform 变更提交前，至少完成对应模块的构建或测试，并确认没有把生产凭证写入配置文件。

## 9. 常见问题

### 9.1 页面仍显示旧版本

Studio 发布使用 OSS/CDN。先强制刷新浏览器；如果仍未更新，检查发布 workflow 和 CDN 刷新结果。

## 10. 相关文档

- [项目说明邮件](./project-overview-email.md)
- [Terraform 部署说明](../manifests/terraform/README.md)
- [贡献与提交流程](../CONTRIBUTING.md)
