# 我的博客

纯静态网站（HTML + CSS + JS），无需构建，可直接部署到 GitHub Pages、Vercel、Netlify 等。

## 目录

- `content.json`：站点名称、简介、联系方式，以及文章、资源、下载的列表
- `posts/`：文章正文（Markdown），文件名 = `slug.md`
- `files/`：供下载的文件
- `index.html`：主页；`post.html`：文章页
- `assets/`：样式与脚本

## 添加内容

- **文章**：在 `posts/` 新建 `xxx.md`，再在 `content.json` 的 `posts` 里加一项（`slug` 填 `xxx`）。
- **资源**：在 `resources` 里加一项（`name`、`url`、`category`、`desc`）。
- **下载**：把文件放进 `files/`，再在 `downloads` 里加一项（`name`、`file`、`size`、`desc`）。

## 本地预览

```bash
python3 -m http.server 8000
```

然后打开 http://localhost:8000 （直接双击 index.html 无法加载内容）。
