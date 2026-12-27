# CHANGELOG

## [0.1.0] - 2026-12-27

### Added

- 工程初始化：React 19 + TypeScript + Vite + ESLint + Vitest，遵循 qtclass-site 惯例
- 轻量端首页 `/`：模块入口，当前含培训模块
- 培训模块 `/training`：主线任务进度（任务、起止时间、状态）、带教反馈与培训手册
- 培训手册收录《新作品链接监测装置 · 搭建与操作步骤》（量潮课堂 · 运营工具搭建手册）
- 冒烟测试：首页与培训模块渲染、未知路由回首页、培训手册链接与 studio 连接引用（`src/App.test.tsx`）
- 发布链路：`lite/*` tag → GitHub Actions 构建 → OSS 桶 `qtcloud-human-lite` → CDN `lite.human.cloud.quanttide.com`（`.github/workflows/deploy-lite.yml`）；站点配置见 `scripts/configure-human-lite-cdn.sh`
