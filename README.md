# montisan.com

个人博客源码，基于 [Astro](https://astro.build) 构建，部署在 GitHub Pages，绑定自定义域名 `https://montisan.com`。

支持两类内容：

- **文章**（长图文）：`src/content/posts/`，可带封面、目录、标签、代码高亮、数学公式。
- **短记**（简短记录/感想）：`src/content/notes/`，时间线形式展示，支持配图与标签。

## 本地开发

```bash
npm install
npm run dev       # 启动开发服务器 http://localhost:4321
npm run build     # 构建到 dist/（含 Pagefind 搜索索引）
npm run preview   # 预览构建结果
```

## 写作

### 新建文章

```bash
npm run new:post "文章标题"
```

会在 `src/content/posts/` 生成一个带 frontmatter 的 Markdown 文件：

```yaml
---
title: 文章标题
description: ""
pubDate: 2026-12-30
tags: []
draft: true
---

在这里开始写。
```

可选字段：`updatedDate`（更新日期）、`cover`（封面图，使用相对路径，如 `../../assets/cover.png`）。

### 新建短记

```bash
npm run new:note "今天的一点感想"
```

会在 `src/content/notes/` 生成 `日期-slug.md`：

```yaml
---
date: 2026-12-30
tags: []
draft: true
---

今天的一点感想
```

可选字段：`location`（地点）、`mood`（心情）。

### 发布

`draft: true` 的内容只在本地开发时可见，生产构建会自动过滤。写完后把 `draft` 改为 `false`（或删掉该行），提交并推送即可自动部署。

### 图片

- 文章封面、正文插图可以直接放在仓库里（例如 `src/assets/`），Markdown 中用相对路径引用，构建时会自动压缩并生成响应式尺寸。
- 短记里也可以直接写 Markdown 图片：`![说明](../../assets/xxx.png)`（路径相对于该 `.md` 文件所在目录）。

## 站点配置

- `src/config.ts`：站点标题、简介、导航、邮箱、giscus 评论配置。
- `astro.config.mjs`：站点域名、Markdown 插件（数学公式）、Shiki 代码主题、sitemap。
- `src/styles/global.css`：全站样式（配色、排版、深色模式）。

### 开启评论（giscus）

评论基于 [giscus](https://giscus.app)（GitHub Discussions，免费无后端）：

1. 仓库需为 public，并在仓库 Settings → Features 中勾选 Discussions。
2. 打开 <https://giscus.app>，填入仓库名 `montisan/montisan.github.io`，选择 Discussion 分类（如 `Announcements`）。
3. 把页面生成的 `data-repo`、`data-repo-id`、`data-category`、`data-category-id` 填入 `src/config.ts` 的 `GISCUS`。
4. 重新部署后，文章底部会出现评论区，并跟随站点深浅色主题。

## 部署到 GitHub Pages

博客代码推送到已有仓库 `montisan/montisan.github.io` 的 `main` 分支。

1. 打开仓库 Settings → Pages，**Build and deployment → Source** 选择 **GitHub Actions**。
2. 等待 Actions 中的 `Deploy to GitHub Pages` 运行完成（首次切换 Source 后需要重新运行一次工作流）。
3. 在 Pages 设置中确认 Custom domain 为 `montisan.com`（仓库内已有 `public/CNAME`），并勾选 **Enforce HTTPS**。
4. 建议同时到 Settings → General → Default branch 把默认分支改为 `main`。

### 旧版文章

仓库原先 `master` 分支上的 8 篇 Jekyll 旧文已迁移到 `src/content/posts/`，图片已下载到 `src/assets/legacy/`，
旧链接（`/2016/<slug>/`）已通过 `astro.config.mjs` 的 `redirects` 重定向到 `/posts/<slug>/`。

### DNS 配置（在域名服务商处）

根域名 `montisan.com` 添加：

| 类型 | 名称 | 值 |
| ---- | ---- | ---- |
| A | @ | `185.199.108.153` |
| A | @ | `185.199.109.153` |
| A | @ | `185.199.110.153` |
| A | @ | `185.199.111.153` |
| AAAA | @ | `2606:50c0:8000::153` |
| AAAA | @ | `2606:50c0:8001::153` |
| AAAA | @ | `2606:50c0:8002::153` |
| AAAA | @ | `2606:50c0:8003::153` |
| CNAME | www | `montisan.github.io` |

> 如果域名上已有邮箱 MX 等解析记录，请保留，只需新增上述记录即可。DNS 生效通常需要几分钟到几小时。

## 目录结构

```
src/
  components/       # 页头、页脚、文章卡片、短记时间线、评论等
  content/
    posts/          # 长文
    notes/          # 短记
  layouts/          # 基础布局（SEO、主题脚本）
  lib/utils.ts      # 日期、阅读时长、标签、路径等工具
  pages/            # 路由页面（首页、文章、短记、标签、搜索、关于、RSS）
  styles/global.css # 全站样式
  assets/           # 图片资源
  config.ts         # 站点与评论配置
  content.config.ts # 内容集合 schema
scripts/new.mjs     # 新建文章/短记脚本
public/             # CNAME、favicon、robots.txt 等静态文件
.github/workflows/deploy.yml # GitHub Pages 自动部署
```

## 说明

- 当前仓库名 `montisan/montisan` 是 GitHub Profile README 专用仓库，因此博客单独放在 `montisan/montisan.github.io`。
- 搜索索引由 Pagefind 在 `npm run build` 时生成，本地开发环境（`npm run dev`）不可用，使用 `npm run preview` 可完整体验。
