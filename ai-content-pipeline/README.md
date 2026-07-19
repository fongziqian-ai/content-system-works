# AI 内容管线 · AI Content Pipeline

端到端短视频自动生成系统。输入主题脚本，一条命令产出可发布的竖版短视频（1080×1920）。

## 三个版本

| 版本 | 脚本 | 文件 | 特性 |
|------|------|------|------|
| V1 | 潮玩盲盒种草 | `pipeline.py` | AI 配图 + edge-tts 配音 + 字幕 + FFmpeg 合成 |
| V2 | 知识科普（AI 能做的 5 件事） | `pipeline_v2.py` | Ken Burns 运镜 + xfade 转场 + 文字弹幕 + BGM + 音画同步 |
| V3 | 知识科普（AI 改写三个行业） | `make_video.py` + `player.html` | Canvas 动画引擎 + Playwright 逐帧捕获 + 旁白 + BGM 混音 |

## 流程

```
主题脚本 (SCRIPT)
   ↓
[1] 配图   Pollinations AI 文生图（失败回退到 Pillow 占位图）
   ↓
[2] 配音   edge-tts 逐段合成 zh-CN-XiaoyiNeural
   ↓
[3] 动画   V3: player.html Canvas 引擎逐帧渲染 → Playwright 截图
   ↓
[4] 合成   FFmpeg 拼帧 + 混音（旁白 + BGM）→ 最终 MP4
```

## 依赖

```
pip install -r requirements.txt
```

另需：
- `ffmpeg`（代码默认从 `~/bin/ffmpeg` 读取，可按需修改 `FFMPEG` 路径）
- `playwright install chromium`（仅 V3 逐帧捕获需要）

## 运行

```bash
# V1 潮玩种草短视频
python pipeline.py

# V2 知识科普视频（Ken Burns + 转场 + BGM）
python pipeline_v2.py

# V3 Canvas 动画科普视频
python make_video.py
```

输出分别写入 `output/`、`output_v2/`、`output_v3/`。

## 样例产出

`samples/` 目录包含每个版本的实际成片与中间素材：

- `samples/output/`：V1 成片 `video.mp4` + 配图 + 配音 + 字幕
- `samples/output_v3/`：V3 成片 `knowledge_video.mp4` + 旁白分轨 + BGM + 渲染页面

> 注：V3 的逐帧截图目录（约 1900 帧）体积较大，未纳入仓库；运行 `make_video.py` 可重新生成。

## 配置

脚本顶部 `CONFIG` 区可调整：画幅 `W/H`、帧率 `FPS`、语音 `VOICE`、语速 `RATE`、代理 `PROXY`（访问 Pollinations 时可选）。

## License

MIT
