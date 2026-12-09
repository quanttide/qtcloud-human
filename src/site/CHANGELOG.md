# CHANGELOG

## [0.1.0] - 2026-12-09

### Added

- 工程初始化：React 19 + TypeScript + Vite + ESLint + Vitest，遵循 qtclass-site 惯例
- 首页 `/`：员工档案界面演示——档案单页头信息与同源指标、员工关系时间轴、AI 实时更新的个人主页、内部管理 / 课堂实践双模式切换
- 冒烟测试：档案渲染、未知路由回首页、时间轴与个人主页存在、studio 连接引用（`src/App.test.tsx`）
- 发布链路：`site/*` tag → GitHub Actions 构建 → OSS 桶 `qtcloud-human-site` → CDN `human.cloud.quanttide.com`（`.github/workflows/deploy-site.yml`）
