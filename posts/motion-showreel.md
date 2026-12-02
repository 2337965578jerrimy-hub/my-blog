`motion-showreel` 是一个给 AI 编程助手用的 **Skill**：你用一句话描述想要的视频，AI 会用代码把它做成动画，最后交付 **MP4 成片和可编辑的源码**。我平时做动效、片头和讲解视频都用它。

**出处**：作者 ConardLi，原仓库 [ConardLi/garden-skills](https://github.com/ConardLi/garden-skills/tree/main/skills/motion-showreel)，MIT 许可证。本站只是转载分享，压缩包里附带了原许可证。

[下载 motion-showreel v0.2.1（ZIP，486 KB）](files/motion-showreel-v0.2.1.zip)

> 用一句话描述画面，拿回一支能改的视频。

## 它能做什么

- 产品宣传短片、发布预告
- UI 动效演示、动态排版、金句卡点
- Logo 演绎、片头、频道开场
- 生成艺术循环、数据可视化动画
- 带口播的讲解视频，最长 20 分钟

内置 40 种风格可选，比如瑞士编辑、赛博霓虹、水墨、像素、国潮、手绘白板等。可以配 AI 合成的背景音乐和音效，也可以用你自己的音频。

**不适合**：写实人物、实拍画面、剪辑已有视频素材。

## 准备工作

需要先装好这几样：

| 软件 | 用途 | 安装方式 |
|---|---|---|
| **Claude Code**（或 Cursor、Codex CLI、Gemini CLI 等支持 Skill 的工具） | 运行这个 Skill | 按各工具官网安装 |
| **Node.js 18 或更高版本** | 运行渲染脚本 | 到 nodejs.org 下载 |
| **ffmpeg** | 合成 MP4 | macOS：`brew install ffmpeg`；Windows：`winget install ffmpeg` |

## 安装

**第 1 步：解压到 Skill 目录**

下载上面的 ZIP，解压后会得到一个 `motion-showreel` 文件夹，把它放进 Claude Code 的 Skill 目录：

- macOS / Linux：`~/.claude/skills/motion-showreel`
- Windows：`C:\Users\你的用户名\.claude\skills\motion-showreel`

用命令行可以这样做（macOS）：

```bash
mkdir -p ~/.claude/skills
unzip ~/Downloads/motion-showreel-v0.2.1.zip -d ~/.claude/skills/
```

**第 2 步：初始化**

进入 Skill 目录，运行一次初始化脚本。它会安装渲染需要的 Playwright、无头浏览器和 Tone.js，然后检查环境：

```bash
cd ~/.claude/skills/motion-showreel
sh scripts/setup.sh
```

看到一排 `[ok]` 就说明装好了。

**国内网络提示**：如果 `npm install` 很慢，可以先切换到国内镜像再运行初始化：

```bash
npm config set registry https://registry.npmmirror.com
```

浏览器下载失败也没关系，脚本会自动改用你电脑上已经装的 Chrome 或 Edge。

**第 3 步：重启 Claude Code**

重新打开 Claude Code，它就能识别这个 Skill 了。

## 怎么用

直接用中文描述你想要的视频，例如：

```text
给我的工具站做一个 6 秒的 Logo 片头，瑞士编辑风，要配乐。
用这三张截图做一支 20 秒的产品宣传短片。
做一个 10 秒的无缝循环生成艺术，不要声音。
```

整个流程是这样的：

1. **确认需求**：AI 会先问清楚时长、横屏还是竖屏、要不要背景音乐和音效、要不要口播。没说清的不会擅自用默认值。
2. **选风格**：你没指定风格时，它会给三个方向让你挑，并先出几张风格静帧给你看。
3. **制作**：风格确认后，AI 自动完成画面和配乐。
4. **预览**：做完会打开一个剪辑工作区，让你看真实画面、听声音。
5. **导出**：你点「导出视频」或在对话里确认后，才生成 MP4。

想边做边看进度，在需求里说一句「边做边让我看看」就行。

## 口播与配音

- **用自己的录音**：把录音文件给 AI，它会按语音节奏安排画面。
- **用 TTS 合成语音**：口播稿必须由你自己提供，AI 不会替你写；还需要配置 Gemini 或 MiniMax 的 API Key。

## 之后想改怎么办

每支视频都会生成一个项目文件夹，里面是完整源码。直接告诉 AI「把第 3 秒的字放大」「换成暖色调」就能改。也可以自己用命令重新打开工作区或重新导出：

```bash
node scripts/editor.mjs <项目文件夹> --size 1920x1080 --fps 30
```

## 小技巧

- 给参考：附一个你喜欢的视频链接或截图，比单纯说「高级感」有效得多。
- 说清楚记忆点：比如「最后 Logo 要像被墨水晕开一样出现」。
- 一句「全力以赴」往往能让成片明显更用心。

## 出处与许可

这个 Skill 不是我写的，作者是 **ConardLi**，出自开源合集 [garden-skills](https://github.com/ConardLi/garden-skills/tree/main/skills/motion-showreel)，采用 **MIT 许可证**，可以自由使用、修改和分发。ZIP 里附带了原许可证文件。想获取最新版本，请到原仓库下载。
