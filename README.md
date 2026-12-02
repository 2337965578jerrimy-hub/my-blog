# Jerrimy工具站

纯静态网站（HTML + CSS + JS），无需构建，部署在 GitHub Pages。

## 目录

- `content.json`：站点名称、简介、分区列表，以及内容和下载的列表
- `posts/`：使用说明正文（Markdown），文件名 = `slug.md`
- `files/`：供下载的文件
- `index.html`：主页；`post.html`：说明页
- `assets/`：样式与脚本

## 添加内容

- **分区**：在 `categories` 里加一项（`id` 用英文，作为网址锚点；`name` 是显示名；`desc` 是一句说明），主页和导航会自动多出这个分区。
- **内容**：在 `posts/` 新建 `xxx.md`，再在 `posts` 里加一项（`slug` 填 `xxx`，`category` 填分区的 `id`）。
- **下载**：把文件放进 `files/`，再在 `downloads` 里加一项（`name`、`category`（分区 id）、`file`、`size`、`desc`；`post` 填对应说明的 slug，`saveAs` 可指定下载后的文件名）。

## 本地预览

```bash
python3 -m http.server 8000
```

然后打开 http://localhost:8000 （直接双击 index.html 无法加载内容）。
