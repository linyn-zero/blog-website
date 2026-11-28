# blog-website Implementation Plan

> **For agentic workers:** Execute task-by-task. Steps use checkbox syntax.

**Goal:** 在 `D:\MyBlog` 落地个人主页（玩具宝箱 + 项目经历 + 固定侧栏），部署到 `linyn-zero/blog-website` 的 GitHub Pages，CNAME 为 `linyn.xin`。

**Architecture:** Vite + React 19 + TypeScript 单页；视觉以 `docs/design-preview/preview-toybox.html` 为源；文案进 `src/data/*`；Actions 构建 `dist` 部署 Pages。

**Tech Stack:** Vite 8, React 19, TypeScript, CSS（tokens + 组件样式）, GitHub Actions `deploy-pages`

**Spec:** 对话中已批准的版式 / 配色 / 工程节；视觉源文件 `docs/design-preview/preview-toybox.html`

**Global Constraints:**
- 仓库名 `blog-website`；不改动 `linyn-zero/linyn-zero` Profile 仓
- `vite.config` `base: '/'`（自定义域名根路径）
- `public/CNAME` 内容为 `linyn.xin`
- 头像用 `public/avatar.jpg`（来自预览本地图）
- 中文 UI；资产推演保持「即将上线」

---

### Task 1: Scaffold

- [ ] `npm create vite@latest . -- --template react-ts`
- [ ] 装依赖；删默认 App/asset 样板
- [ ] 加入 `public/avatar.jpg`、`public/CNAME`

### Task 2: Data + tokens

- [ ] `src/styles/tokens.css`（与预览 CSS 变量一致）
- [ ] `src/data/profile.ts` / `toys.ts` / `projects.ts`

### Task 3: UI components

- [ ] `Sidebar`、`ToyBox`/`ToyCard`、`ProjectCase`、`App` 布局；样式对齐预览
- [ ] 桌面固定侧栏 25%；`<960px` 顶栏

### Task 4: Deploy wiring

- [ ] `.github/workflows/pages.yml`
- [ ] README（域名 DNS 说明）
- [ ] `npm run build` 通过

### Task 5: GitHub remote

- [ ] `gh repo create linyn-zero/blog-website --public --source=. --remote=origin`
- [ ] 首次 push 由用户确认后再执行（若已授权则可直接 push）
