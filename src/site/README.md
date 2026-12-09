# qtcloud-human-site

量潮人事云展示站，基于 React 19 + TypeScript + Vite 构建，遵循 `qtclass-site` 惯例。

当前首页是员工档案的界面演示：档案单页（头像、职级、培训/绩效/司龄同屏）、员工关系时间轴、AI 实时更新的个人主页、内部管理与课堂实践双模式切换——用界面展示功能，不写功能说明文。

## 开发

```bash
npm install
npm run dev      # 本地预览
npm run build    # tsc + vite 构建
npm run lint
npm test
npm run preview
```

## 结构

```
src/
├── App.tsx                # 路由装配（/ 与未知回首页）
├── routes.ts              # 路由路径与站外连接（studio）
├── components/Layout.tsx  # 站点外框（导航 + 内容区）
├── pages/Profile.tsx      # 员工档案界面演示
└── App.test.tsx           # 冒烟测试
```

## 部署

链路：推送 `site/*` tag → GitHub Actions 构建 → OSS 桶 `qtcloud-human-site` → CDN `human.cloud.quanttide.com`。

- 流水线：`.github/workflows/deploy-site.yml`（只由 tag 触发）
- 版本与发布：见 [CHANGELOG.md](CHANGELOG.md)
