# blog-website

黄鑫（Huang Xin）个人主页：玩具宝箱 + 项目经历。站点域名 [linyn.xin](https://linyn.xin)。

## 本地开发

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## 内容修改

- 侧栏资料：`src/data/profile.ts`
- 玩具宝箱：`src/data/toys.ts`
- 项目经历：`src/data/projects.ts`
- 头像：`public/avatar.jpg`

## 访问统计（Umami Cloud）

[Umami](https://umami.is) 脚本写在 `index.html`（Hobby 单站）。`data-domains` 限制只统计 `linyn.xin` 与工具子域，本地 `localhost` 不会入库。

- 主站：自动 PV；玩具卡片点击记事件 `toy_click`（`src/lib/analytics.ts`）
- 子域共用同一 website-id，在 `<head>` 加入：

```html
<script
  defer
  src="https://cloud.umami.is/script.js"
  data-website-id="16a5d7e1-69e3-409d-a203-a5cf2bfd3569"
  data-domains="linyn.xin,monthledger.linyn.xin,compoundinterest.linyn.xin"
></script>
```

若 Realtime 一直为 0：无痕窗口关掉广告拦截后打开主站，DevTools → Network 看 `script.js` 与 `gateway.umami.is/api/send` 是否 200。

视觉定稿参考：`docs/design-preview/preview-toybox.html`

## GitHub Pages + 自定义域名

1. 仓库 Settings → Pages → Source 选 **GitHub Actions**
2. `public/CNAME` 已写入 `linyn.xin`；构建产物会带上该文件
3. Vite `base` 为 `./`，保证 `github.io/blog-website/` 与自定义域名根路径都能加载静态资源
4. 在域名 DNS 中为 `linyn.xin` 配置 GitHub Pages 要求的记录（常见为 4 条 A 记录，或 `www` CNAME 到 `linyn-zero.github.io`）
5. push 到 `main` 后由 [`.github/workflows/pages.yml`](.github/workflows/pages.yml) 自动构建部署
