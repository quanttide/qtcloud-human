# 邮件：量潮人事云项目说明

**主题：量潮人事云项目说明与使用入口**

各位同事：

下面是量潮人事云（QtCloud HR / `qtcloud-human`）项目的整体说明，方便大家快速了解项目定位、当前能力和使用方式。

## 一、项目定位

量潮人事云是面向人力资源业务的工作台，目标是把培训、绩效、薪酬和员工关系等信息放到同一套业务视图中，形成“计划—执行—记录—评估”的闭环。

当前仓库同时承载：

- Flutter 工作台：面向业务人员的跨平台前端；
- Go provider：对外提供 HTTP API（当前提供工时表领域接口）；
- React 轻量端：培训模块的轻量 Web 端；
- 展示站：个人主页展示；
- Terraform 与 GitHub Actions：负责阿里云函数计算、OSS/CDN 和发布流程；
- 示例代码：用于验证人事 API 数据契约。

## 二、工作台模块

工作台左侧目前包含六个模块：

| 模块 | 当前作用 |
|------|----------|
| 总览 | 聚合各模块指标和最新动态 |
| 计划 | 展示培训、绩效、薪酬等计划及进度 |
| 培训 | 展示培训主线任务和带教反馈 |
| 绩效 | 展示行为成果、参考指标和评估结果 |
| 薪酬 | 按有效工时和职级时薪展示结算结果 |
| 关系 | 展示入职、试用期、晋升、离职等员工生命周期记录 |

需要特别说明：目前工作台各页面仍主要使用 `src/studio/assets/mock/` 下的演示数据，后续再逐步替换为真实 API。

## 三、系统架构

整体调用链如下：

```text
浏览器 / Flutter Studio
        |
        v
统一认证服务
        |
        v
Flutter 工作台（当前以 mock 数据演示页面模型）

Go provider（阿里云 FC custom-container）
        |
        +--> 工时表 API
```

生产环境中，Flutter Web 静态资源发布到阿里云 OSS，并通过 CDN 提供访问；provider 以阿里云函数计算 FC custom-container 运行。

## 四、如何使用

生产工作台入口：

```text
https://studio.human.cloud.quanttide.com/
```

首次进入后先完成统一认证，再进入工作台各模块页面。

项目级完整使用、开发和部署说明见：

```text
docs/user-guide.md
```

## 五、代码入口

```text
src/studio/                 Flutter 工作台
src/provider/               Go API 服务
src/site/                   React 展示站
src/lite/                   React 轻量端
manifests/terraform/        阿里云基础设施代码
examples/                   参考实现和数据契约示例
```

常用本地验证命令：

```bash
cd src/provider && go test ./...
cd src/studio && flutter test
```

## 六、当前边界

- 各页面目前以 mock 数据和页面模型为主，不能当作真实业务数据源；
- 前端只通过统一认证服务登录；
- 生产凭证不能提交到 Git。

## 七、协作方式

本仓库是 `quanttide-platform` 的子模块。提交时需要执行两段式流程：

1. 在 `qtcloud-human` 子仓库提交并推送；
2. 回到主仓库更新子模块引用并提交推送。

如需新增业务模块，建议遵循：

```text
BRD → PRD → ADD → 代码 → QA
```

如有接口、数据模型或部署配置变更，请同步更新使用文档和变更记录。

谢谢。

---

量潮人事云项目组
