# CHANGELOG

## [0.1.1] - 2026-12-27

### Changed

- 培训手册《新作品链接监测装置 · 搭建与操作步骤》原样收录为站内页面 `/training/handbooks/class-work-monitor-guide`：搬运原页正文、表格、代码块与样式，代码块保留一键复制；只移除外站统计脚本
- 培训页的手册入口改为站内路由，不再外链 workbuddy.host
- 培训页移除演示数据（学员、主线任务、带教反馈），对应板块改为「暂无数据」占位

### Removed

- 移除 `src/data/training.ts` 的培训演示数据与 `src/routes.ts` 的外部培训手册链接

## [0.1.0] - 2026-12-27

### Added

- 工程初始化：React 19 + TypeScript + Vite + ESLint + Vitest，遵循 qtclass-site 惯例
- 轻量端首页 `/`：模块入口，当前含培训模块
- 培训模块 `/training`：主线任务进度（任务、起止时间、状态）、带教反馈与培训手册
- 培训手册收录《新作品链接监测装置 · 搭建与操作步骤》（量潮课堂 · 运营工具搭建手册）
- 冒烟测试：首页与培训模块渲染、未知路由回首页、培训手册链接与 studio 连接引用（`src/App.test.tsx`）
- 发布链路：`lite/*` tag → GitHub Actions 构建 → OSS 桶 `qtcloud-human-lite` → CDN `lite.human.cloud.quanttide.com`（`.github/workflows/deploy-lite.yml`）；站点配置见 `scripts/configure-human-lite-cdn.sh`
