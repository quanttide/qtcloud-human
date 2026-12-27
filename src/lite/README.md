# qtcloud-human-lite

量潮人事云 Lite —— 轻量 Web 端，基于 React 19 + TypeScript + Vite 构建，遵循 `qtclass-site` 惯例（与 `src/site` 同构）。

当前上线的是**培训模块**：培训手册原样收录为站内页面；主线任务进度与带教反馈暂无数据源，待接入 provider API 后展示（不使用演示数据）。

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
├── App.tsx                   # 路由装配（/ 模块入口、/training 培训、培训手册页）
├── routes.ts                 # 路由路径（站内）与站外连接（studio）
├── models/training.ts        # 培训契约（主线任务 / 带教反馈 / 培训手册）
├── data/training.ts          # 培训手册清单
├── handbooks/class-work-monitor-guide.html   # 培训手册正文（原样收录）
├── handbooks/class-work-monitor-guide.css    # 培训手册样式（作用域化到 .handbook-guide）
├── components/Layout.tsx     # 站点外框（导航 + 内容区）
├── pages/Home.tsx            # 首页：模块入口
├── pages/Training.tsx        # 培训模块：主线任务进度、带教反馈、培训手册
├── pages/HandbookClassWorkMonitorGuide.tsx   # 培训手册详情页（含代码块一键复制）
└── App.test.tsx              # 冒烟测试
```

## 数据

培训模块不使用演示数据：主线任务进度与带教反馈在接入 provider API 前展示「暂无数据」占位。培训手册清单在 `src/data/training.ts`，手册内容原样收录于 `src/handbooks/`（正文 + 样式），站内路由的唯一来源在 `src/routes.ts` 的 `ROUTE_PATHS`。

## 部署

链路：推送 `lite/*` tag → GitHub Actions 构建 → OSS 桶 `qtcloud-human-lite` → CDN `lite.human.cloud.quanttide.com`。

- 流水线：`.github/workflows/deploy-lite.yml`（只由 tag 触发）
- 站点配置（桶 / 静态托管回退 / CDN / 证书 / DNS）：`scripts/configure-human-lite-cdn.sh`
- 版本与发布：见 [CHANGELOG.md](CHANGELOG.md)
