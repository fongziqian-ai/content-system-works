# 内容系统作品集 · Content System Works

两个独立的内容系统作品，均为本人独立开发。

## 作品

### 1. AI 内容管线（ai-content-pipeline）

端到端的短视频自动生成系统。输入主题脚本，一条命令产出可发布的竖版短视频（MP4, 1080×1920）。

- **V1**：潮玩盲盒种草短视频，AI 配图 + TTS 配音 + 字幕 + FFmpeg 合成
- **V2**：知识科普视频，Ken Burns 运镜 + xfade 转场 + 文字弹幕 + 背景音乐 + 精确音画同步
- **V3**：Canvas 动画引擎 + Playwright 逐帧截取 + edge-tts 旁白 + BGM 混音，产出电影级动态科普视频

技术栈：Python、edge-tts、Pillow、Pollinations AI（配图）、Playwright（逐帧捕获）、FFmpeg（合成）、Canvas API（动画引擎）。

详见 [`ai-content-pipeline/`](./ai-content-pipeline/)。

### 2. 逆流 · 穿越逆袭系统（time-travel-system）

纯前端的交互式剧情游戏。玩家穿越回 1992 / 2000 / 2010 三个年代，通过选择重写人生，包含属性养成、随机事件、商城道具、时间回溯等机制。

技术栈：原生 HTML / CSS / JavaScript，无任何依赖与构建步骤，浏览器直接打开即玩。

详见 [`time-travel-system/`](./time-travel-system/)。

## 作者

Ziqian Fang — AI 自动化开发 & 内容创作

## License

MIT
