# qtcloud-human-site

量潮人事云展示站，基于 React 19 + TypeScript + Vite 构建，遵循 `qtclass-site` 惯例。

当前首页是个人主页的界面演示：擅长（能力 + 佐证）、协作习惯（沟通/节奏/反馈）、AI 实时更新的最近动态、内部管理与课堂实践双模式——让人自己介绍擅长什么、怎么协作，用界面展示，不写功能说明文。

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
├── pages/Profile.tsx      # 个人主页界面演示（擅长、协作习惯、AI 动态）
└── App.test.tsx           # 冒烟测试
```

## 部署

链路：推送 `site/*` tag → GitHub Actions 构建 → OSS 桶 `qtcloud-human-site` → CDN `human.cloud.quanttide.com`。

- 流水线：`.github/workflows/deploy-site.yml`（只由 tag 触发）
- 版本与发布：见 [CHANGELOG.md](CHANGELOG.md)
