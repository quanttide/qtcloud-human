# qtcloud-human-lite

量潮人事云 Lite —— 轻量 Web 端，基于 React 19 + TypeScript + Vite 构建，遵循 `qtclass-site` 惯例（与 `src/site` 同构）。

当前上线的是**培训模块**：主线任务进度（任务、起止时间、状态）、带教反馈与培训手册——以真实业务为教材，培养的终点是把经验沉淀为手册。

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
├── App.tsx                   # 路由装配（/ 模块入口、/training 培训、未知回首页）
├── routes.ts                 # 路由路径与站外连接（studio、培训手册）
├── models/training.ts        # 培训契约（主线任务 / 带教反馈 / 培训手册）
├── data/training.ts          # 培训演示数据与培训手册清单
├── components/Layout.tsx     # 站点外框（导航 + 内容区）
├── pages/Home.tsx            # 首页：模块入口
├── pages/Training.tsx        # 培训模块：主线任务进度、带教反馈、培训手册
└── App.test.tsx              # 冒烟测试
```

## 数据

培训演示数据与 `src/studio/assets/mock/training.json` 同源（`src/data/training.ts`），待培训模块接入 provider API 后替换；培训手册是站外链接清单，地址的唯一来源在 `src/routes.ts` 的 `EXTERNAL_LINKS`。

## 部署

链路：推送 `lite/*` tag → GitHub Actions 构建 → OSS 桶 `qtcloud-human-lite` → CDN `lite.human.cloud.quanttide.com`。

- 流水线：`.github/workflows/deploy-lite.yml`（只由 tag 触发）
- 站点配置（桶 / 静态托管回退 / CDN / 证书 / DNS）：`scripts/configure-human-lite-cdn.sh`
- 版本与发布：见 [CHANGELOG.md](CHANGELOG.md)
