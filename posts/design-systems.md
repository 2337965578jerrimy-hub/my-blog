想让 AI 做出来的网页**好看、风格统一**，最有效的办法不是在提示词里写「高级感」，而是直接给它一套**设计系统**：颜色用哪几个、字多大、按钮长什么样、哪些事不能做，全部写清楚。这里有两套现成的，下载后放进项目就能用。

<p>
<a href="files/apple-style-design-system.zip" download>下载 Apple 风格设计系统（ZIP，26 KB）</a>
　·　
<a href="files/claude-style-design-system.zip" download>下载 Claude 风格设计系统（ZIP，26 KB）</a>
</p>

**出处**：两份核心的 `DESIGN.md` 来自 VoltAgent 的开源项目 [awesome-design-md](https://github.com/VoltAgent/awesome-design-md)，采用 MIT 许可证，压缩包里附带了原许可证。其余文件由本站整理。想要更多风格，见文末「[想要更多设计方案](#more)」。

> 给 AI 一套规矩，它就能交出一致的好设计。

## 两套风格

| | Apple 风格 | Claude 风格 |
|---|---|---|
| 感觉 | 干净、克制，像博物馆展厅 | 温暖、有书卷气，像杂志 |
| 底色 | 白色与深灰区块交替 | 暖奶油色 |
| 标题 | 粗体无衬线，字距收紧 | 衬线字体，常规字重 |
| 强调色 | 只用一种蓝色 | 珊瑚色 |
| 按钮 | 胶囊形 | 小圆角矩形 |
| 适合 | 产品展示、作品集、落地页 | 博客、文档、AI 工具、开发者产品 |

这个工具站本身用的就是 Apple 风格。

## 压缩包里有什么

| 文件 | 用途 |
|---|---|
| `DESIGN.md` | **核心文件**。完整的设计规范，AI 读它就能掌握整套风格（英文原版） |
| `STYLE-GUIDE.zh-CN.md` | 中文版规范，方便自己阅读 |
| `tokens.json` / `tokens.css` | 颜色、字号、间距、圆角等数值，网页里可以直接引用 |
| `components.css` | 按钮、卡片、导航、页脚等组件的样式 |
| `preview.html` | 双击打开，查看所有组件的样子 |
| `README.md` | 使用说明 |
| `LICENSE` | 原作者的许可证 |

## 用法一：交给 Claude Code、Cursor 等编程 AI

1. 解压后，把整个文件夹放进你的项目，比如命名为 `design`。
2. 对 AI 说：

```text
按照 design/DESIGN.md 的规范，给我做一个产品落地页：
首屏大标题和两个按钮，下面三个功能区块，最后是价格和页脚。
用 design/tokens.css 和 design/components.css，不要自己发明颜色和字号。
```

3. 想让以后每次都自动遵守，在项目的 `CLAUDE.md`（Claude Code）或 `AGENTS.md` 里加一句：

```text
所有界面都遵循 design/DESIGN.md 的设计规范。
```

## 用法二：交给 Claude Design

1. 打开 [claude.ai/design](https://claude.ai/design)，新建一个设计系统。
2. 在 *Add assets* 里上传 `DESIGN.md`。
3. 它会自动生成整套颜色、字体和组件，之后让它做的每个页面都会保持这个风格。

## 用法三：自己写网页

在网页里引入两个样式文件：

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
```

然后打开 `preview.html`，看中哪个组件，就复制它的 HTML。

## 让效果更好的小技巧

- **一个项目只用一套。** 两套混着用，颜色和字体会打架。
- **先要整页，再要细节。** 先让 AI 按规范做完整页面，再说「把价格区改成三栏」，比一开始就抠细节更稳。
- **让它自查。** 做完后加一句「对照 DESIGN.md 的 Do's and Don'ts 检查一遍」，AI 会自己改掉违规的地方。
- **换成你自己的内容和 logo。** 规范里只描述风格，不含任何真实 logo，图片和文案请用你自己的。

<h2 id="more">想要更多设计方案</h2>

这里只整理了两套，原作者 **VoltAgent** 一共收录了 80 多个品牌风格的 `DESIGN.md`，涵盖 AI 公司、开发工具、金融、媒体、汽车、消费品牌等，**全部免费下载**，用法和这两套完全一样：

| 去哪里 | 适合做什么 |
|---|---|
| [getdesign.md](https://getdesign.md/) | **推荐**。每个风格都有在线预览和深色效果，看中了直接点「Download DESIGN.md」 |
| [GitHub：VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 所有 `DESIGN.md` 的开源仓库，可以按分类浏览，也可以整个下载 |
| [GitHub：VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) | 专门讲怎么配合 Claude Design 使用这些文件 |

下载回来的 `DESIGN.md` 放进项目，按上面「用法一」或「用法二」的方式交给 AI 就行。觉得好用的话，可以去原作者的 GitHub 仓库点个 Star 支持一下。

## 声明

这两套设计系统是对公开网页设计风格的独立分析，**与 Apple、Anthropic 没有任何关联，也未经其认可**。相关商标、logo 和专有字体归各自所有者所有。请用它们学习和借鉴设计风格、做你自己的原创产品，不要用来做冒充这些品牌的网站或页面。
