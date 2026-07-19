#!/usr/bin/env python3
"""
AI Content Pipeline - 潮玩短视频自动生成
输入: 主题脚本
输出: 可发布的抖音短视频 (MP4, 1080x1920)
"""
import asyncio, edge_tts, requests, os, sys, re, json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import subprocess

# ===== CONFIG =====
OUT = Path(__file__).parent / "output"
FFMPEG = os.path.expanduser("~/bin/ffmpeg")
VOICE = "zh-CN-XiaoyiNeural"   # 活泼女声
RATE  = "+8%"                   # 语速加快
W, H  = 1080, 1920             # 竖屏
PROXY = {"http": "http://127.0.0.1:7897", "https": "http://127.0.0.1:7897"}

# ===== SCRIPT CONTENT =====
SCRIPT = [
    {"t": "2024年最值得入手的5款潮玩盲盒，最后一款绝了！",
     "img": "colorful designer toy blind box collection display on shelf, vibrant neon lighting, trendy pop art style, studio photo"},
    {"t": "第一款，泡泡玛特SKULLPANDA温度系列，暗黑哥特风配合温变材质，79块性价比拉满。",
     "img": "SKULLPANDA designer toy figure, dark gothic style, black and purple color scheme, premium collectible on pedestal, dramatic lighting"},
    {"t": "第二款，寻找独角兽FARMER系列，治愈系农场主题，每只都萌到犯规，59块快乐翻倍。",
     "img": "cute kawaii farm animal blind box toys collection, pastel colors, adorable design, displayed on white surface, soft lighting"},
    {"t": "第三款，52TOYS机甲系列，拼装加盲盒玩法太上头，可动可摆可收藏，男孩快乐就这么简单。",
     "img": "mecha robot assemble toy blind box, futuristic design, blue silver metallic, action pose, tech style display"},
    {"t": "第四款，大久保博人联名款，日系潮玩天花板，设计感爆棚，放桌面就是艺术品。",
     "img": "Japanese designer art toy figure, minimalist aesthetic, clean white background, museum display lighting, premium collectible"},
    {"t": "第五款，DIMOO太空旅行系列，隐藏款概率1/144，抽到那一刻值回票价！",
     "img": "DIMOO space travel designer toy, astronaut helmet, stars galaxy background, dreamy purple blue, magical glow"},
    {"t": "你最喜欢哪一款？评论区告诉我，关注我带你玩转潮玩！",
     "img": "designer toy collection flat lay, colorful background, social media style, follow icon overlay, vibrant"},
]

# ===== STEP 1: Generate images =====
def gen_placeholder(path, text):
    """Fallback: generate a gradient image with text"""
    img = Image.new("RGB", (W, H))
    draw = ImageDraw.Draw(img)
    # Gradient background
    colors = [(20,20,60), (60,20,80), (80,40,20), (20,60,60), (60,20,40), (40,20,80), (80,60,20)]
    c = colors[hash(text) % len(colors)]
    for y in range(H):
        r = c[0] + int((255-c[0]) * y / H * 0.3)
        g = c[1] + int((255-c[1]) * y / H * 0.3)
        b = c[2] + int((255-c[2]) * y / H * 0.3)
        draw.line([(0,y),(W,y)], fill=(r,g,b))
    # Text
    try:
        font = ImageFont.truetype("/System/Library/Fonts/PingFang.ttc", 48)
    except:
        font = ImageFont.load_default()
    # Wrap text
    lines = []
    for i in range(0, len(text), 14):
        lines.append(text[i:i+14])
    ty = H // 2 - len(lines) * 30
    for line in lines:
        bbox = draw.textbbox((0,0), line, font=font)
        tw = bbox[2] - bbox[0]
        draw.text(((W-tw)//2, ty), line, fill="white", font=font)
        ty += 60
    img.save(path, quality=90)

def gen_images():
    print("[1/4] Generating images...")
    existing = sorted(OUT.glob("img_*.jpg"))
    if len(existing) >= len(SCRIPT):
        print(f"  Found {len(existing)} existing images, skipping generation")
        return [str(p) for p in existing]
    paths = []
    for i, seg in enumerate(SCRIPT):
        path = str(OUT / f"img_{i:02d}.jpg")
        prompt = seg["img"]
        print(f"  [{i+1}/{len(SCRIPT)}] {prompt[:50]}...")
        url = f"https://image.pollinations.ai/prompt/{requests.utils.quote(prompt)}?width={W}&height={H}&nologo=true&seed={i*100+42}"
        ok = False
        # Try without proxy first, then with proxy
        for use_proxy in [False, True]:
            try:
                proxies = PROXY if use_proxy else None
                resp = requests.get(url, timeout=45, proxies=proxies)
                if resp.status_code == 200 and len(resp.content) > 5000:
                    with open(path, "wb") as f:
                        f.write(resp.content)
                    ok = True
                    print(f"  -> OK ({len(resp.content)//1024}KB) {'via proxy' if use_proxy else ''}")
                    break
            except Exception as e:
                print(f"  -> retry {'with proxy' if not use_proxy else ''}: {e}")
        if not ok:
            print(f"  -> using placeholder")
            gen_placeholder(path, seg["t"][:20])
        paths.append(path)
    return paths

# ===== STEP 2: Generate TTS + subtitles =====
async def gen_tts():
    print("\n[2/4] Generating TTS audio + subtitles...")
    full_text = "".join([s["t"] for s in SCRIPT])
    audio_path = str(OUT / "audio.mp3")
    comm = edge_tts.Communicate(full_text, VOICE, rate=RATE)
    submaker = edge_tts.SubMaker()
    with open(audio_path, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] != "audio":
                submaker.feed(chunk)
    srt_path = str(OUT / "subs.srt")
    with open(srt_path, "w", encoding="utf-8") as f:
        f.write(submaker.get_srt())
    print(f"  -> audio: {audio_path}")
    print(f"  -> subs: {srt_path}")
    return audio_path, srt_path

# ===== STEP 3: Get audio duration =====
def get_duration(audio_path):
    r = subprocess.run([FFMPEG, "-i", audio_path, "-f", "null", "-"], capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", r.stderr)
    if m:
        h, mi, s = m.groups()
        return int(h)*3600 + int(mi)*60 + float(s)
    return 60.0

# ===== STEP 4: Assemble video =====
def assemble(imgs, audio, srt):
    print("\n[3/4] Assembling video...")
    dur = get_duration(audio)
    seg_dur = dur / len(imgs)
    print(f"  Audio duration: {dur:.1f}s, {len(imgs)} images, {seg_dur:.1f}s each")

    # Create concat file
    concat = str(OUT / "concat.txt")
    with open(concat, "w") as f:
        for img in imgs:
            f.write(f"file '{img}'\n")
            f.write(f"duration {seg_dur:.2f}\n")
        f.write(f"file '{imgs[-1]}'\n")

    output = str(OUT / "video.mp4")
    # Escape subtitle path for FFmpeg filter
    srt_escaped = srt.replace(":", "\\:").replace("'", "\\'")

    vf = (
        f"scale={W}:{H}:force_original_aspect_ratio=increase,"
        f"crop={W}:{H},"
        f"subtitles='{srt_escaped}':force_style="
        f"'FontName=PingFang SC,FontSize=24,PrimaryColour=&H00FFFFFF,"
        f"OutlineColour=&H00000000,BorderStyle=3,Outline=3,Shadow=1,"
        f"Alignment=2,MarginV=180'"
    )

    cmd = [
        FFMPEG, "-y",
        "-f", "concat", "-safe", "0", "-i", concat,
        "-i", audio,
        "-vf", vf,
        "-c:v", "libx264", "-preset", "medium", "-crf", "23",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "128k",
        "-shortest",
        output
    ]
    print("  Running FFmpeg...")
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(f"  FFmpeg error:\n{r.stderr[-1500:]}")
        return None
    size = os.path.getsize(output) // 1024
    print(f"  -> Video saved: {output} ({size}KB)")
    return output

# ===== MAIN =====
async def main():
    OUT.mkdir(exist_ok=True)
    print("=" * 50)
    print("  AI Content Pipeline - 潮玩短视频生成")
    print("=" * 50)
    print(f"  Topic: 潮玩盲盒推荐 (7 segments)")
    print(f"  Voice: {VOICE} | Rate: {RATE}")
    print(f"  Output: {OUT}")
    print("=" * 50)

    imgs = gen_images()
    audio, srt = await gen_tts()
    video = assemble(imgs, audio, srt)

    if video:
        print(f"\n[4/4] DONE! Video: {video}")
        print(f"  Duration: ~{get_duration(audio):.0f}s")
        print(f"  Resolution: {W}x{H} (vertical)")
    else:
        print("\n[4/4] FAILED - check errors above")

if __name__ == "__main__":
    asyncio.run(main())
