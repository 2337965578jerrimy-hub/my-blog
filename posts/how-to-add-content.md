所有内容都由两样东西决定：`content.json` 和 `posts/`、`files/` 两个文件夹。

## 写一篇文章

1. 在 `posts/` 里新建一个 Markdown 文件，比如 `posts/my-first-note.md`。可以复制下载区的模板开始写。
2. 打开 `content.json`，在 `posts` 列表最前面加一项：

```json
{
  "slug": "my-first-note",
  "title": "我的第一篇笔记",
  "date": "2026-12-02",
  "tags": ["笔记"],
  "summary": "一句话说明这篇文章讲什么。"
}
```

`slug` 必须和文件名（去掉 `.md`）一致。主页按日期从新到旧排列。

## 添加一个资源链接

在 `resources` 里加一项，`category` 会自动变成主页上的筛选标签：

```json
{ "name": "工具名", "url": "https://...", "category": "效率", "desc": "一句话介绍。" }
```

## 上传一个可下载的文件

1. 把文件放进 `files/` 文件夹。
2. 在 `downloads` 里加一项，写上文件路径和大小。

## 发布

改完后提交并推送到 GitHub，网站会在一两分钟内自动更新。
