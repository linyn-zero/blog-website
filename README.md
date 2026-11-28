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

视觉定稿参考：`docs/design-preview/preview-toybox.html`

## GitHub Pages + 自定义域名

1. 仓库 Settings → Pages → Source 选 **GitHub Actions**
2. `public/CNAME` 已写入 `linyn.xin`；构建产物会带上该文件
3. Vite `base` 为 `./`，保证 `github.io/blog-website/` 与自定义域名根路径都能加载静态资源
4. 在域名 DNS 中为 `linyn.xin` 配置 GitHub Pages 要求的记录（常见为 4 条 A 记录，或 `www` CNAME 到 `linyn-zero.github.io`）
5. push 到 `main` 后由 [`.github/workflows/pages.yml`](.github/workflows/pages.yml) 自动构建部署
