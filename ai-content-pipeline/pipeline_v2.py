#!/usr/bin/env python3
"""
Pipeline V2 - 知识科普视频
Ken Burns运镜 + xfade转场 + 文字弹幕 + 背景音乐 + 精确音画同步
"""
import asyncio, edge_tts, requests, os, re, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).parent / "output_v2"
FFMPEG = os.path.expanduser("~/bin/ffmpeg")
VOICE = "zh-CN-XiaoyiNeural"
RATE = "+10%"
W, H, FPS = 1080, 1920, 25
TRANS = 0.6
PROXY = {"http": "http://127.0.0.1:7897", "https": "http://127.0.0.1:7897"}
FONT = "/System/Library/Fonts/PingFang.ttc"

# ===== 脚本：2026年AI能做的5件事 =====
SCRIPT = [
    {"t": "2026年，AI已经悄悄能做到这5件事了，第3件让人后背发凉。",
     "img": "futuristic glowing AI brain with digital neural network, dark background, neon blue and purple lights, cinematic, 4k",
     "overlay": ["AI已经能做到", "这5件事了"], "zoom": "in"},
    {"t": "第一，AI能自己写完整的应用了。从需求分析到代码编写再到部署上线，全程不需要人类参与。",
     "img": "holographic code floating in dark room, futuristic programming workspace, AI assistant hologram, blue glow, cinematic",
     "overlay": ["01", "AI自动写应用"], "zoom": "out"},
    {"t": "第二，AI视频生成已经肉眼难辨真假。Sora级别的工具已经能生成电影级画面，演员都可以是虚拟的。",
     "img": "hyperrealistic AI generated video frames morphing, film reel transforming into digital pixels, cinematic visual effects",
     "overlay": ["02", "AI视频难辨真假"], "zoom": "in"},
    {"t": "第三，AI能模拟已故亲人的声音和形象。这项技术已经商用，但伦理争议巨大，确实让人后背发凉。",
     "img": "ethereal digital human face dissolving, voice soundwave, ghostly AI presence, dark mysterious atmosphere, moody lighting",
     "overlay": ["03", "AI复活逝者"], "zoom": "out"},
    {"t": "第四，AI在医疗领域已经能比医生更早发现癌症。准确率超过百分之九十五，每年拯救无数生命。",
     "img": "AI medical scan analysis, brain MRI with AI detection overlay, blue medical technology, clean clinical, futuristic",
     "overlay": ["04", "AI比医生更准"], "zoom": "in"},
    {"t": "第五，AI智能体已经能自主完成复杂任务。自动订机票、安排行程、写报告，真正的数字员工。",
     "img": "futuristic AI robot assistant working on multiple holographic screens, autonomous agents, clean modern office, sci-fi",
     "overlay": ["05", "AI数字员工"], "zoom": "out"},
    {"t": "你觉得AI还会取代什么？评论区聊聊，关注我带你看见未来。",
     "img": "futuristic glowing question mark with AI brain, social media engagement concept, colorful neon lights, tech",
     "overlay": ["你觉得AI还会", "取代什么？"], "zoom": "in"},
]

XFadeS = ["fade", "slideleft", "circleopen", "zoomin", "wipeup", "fade"]

# ===== 1. Generate images =====
def gen_images():
    print("[1/5] Generating images...")
    paths = []
    for i, seg in enumerate(SCRIPT):
        path = str(OUT / f"img_{i:02d}.jpg")
        if os.path.exists(path) and os.path.getsize(path) > 5000:
            print(f"  [{i+1}/7] cached")
            paths.append(path); continue
        print(f"  [{i+1}/7] {seg['img'][:50]}...")
        url = f"https://image.pollinations.ai/prompt/{requests.utils.quote(seg['img'])}?width={W}&height={H}&nologo=true&seed={i*100+42}"
        ok = False
        for use_proxy in [False, True]:
            try:
                resp = requests.get(url, timeout=60, proxies=(PROXY if use_proxy else None))
                if resp.status_code == 200 and len(resp.content) > 5000:
                    open(path, "wb").write(resp.content); ok = True
                    print(f"  -> OK ({len(resp.content)//1024}KB)"); break
            except Exception as e:
                print(f"  -> retry: {e}")
        if not ok:
            gen_placeholder(path, seg["overlay"])
        paths.append(path)
    return paths

def gen_placeholder(path, overlay):
    img = Image.new("RGB", (W, H), (15, 15, 35))
    d = ImageDraw.Draw(img)
    for y in range(H):
        d.line([(0,y),(W,y)], fill=(15+int(30*y/H), 15+int(15*y/H), 35+int(50*y/H)))
    f = ImageFont.truetype(FONT, 56)
    for i, line in enumerate(overlay):
        b = d.textbbox((0,0), line, font=f)
        d.text(((W-(b[2]-b[0]))//2, H//2+i*70), line, fill="white", font=f)
    img.save(path, quality=90)

# ===== 2. TTS =====
async def gen_tts():
    print("\n[2/5] Generating TTS...")
    text = "".join([s["t"] for s in SCRIPT])
    audio = str(OUT / "audio.mp3")
    comm = edge_tts.Communicate(text, VOICE, rate=RATE)
    sm = edge_tts.SubMaker()
    with open(audio, "wb") as f:
        async for c in comm.stream():
            if c["type"] == "audio": f.write(c["data"])
            else: sm.feed(c)
    srt = str(OUT / "subs.srt")
    open(srt, "w", encoding="utf-8").write(sm.get_srt())
    print(f"  -> audio: {os.path.getsize(audio)//1024}KB | subs: {os.path.getsize(srt)}B")
    return audio

# ===== 3. Text overlay PNGs =====
def create_overlays():
    print("\n[3/5] Creating text overlays...")
    paths = []
    for i, seg in enumerate(SCRIPT):
        path = str(OUT / f"overlay_{i:02d}.png")
        img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        lines = seg["overlay"]
        is_num = len(lines) == 2 and lines[0].isdigit()

        if is_num:
            f_num = ImageFont.truetype(FONT, 110)
            f_txt = ImageFont.truetype(FONT, 58)
            by = int(H * 0.36)
            bh = 320
            d.rectangle([60, by, W-60, by+bh], fill=(0, 0, 0, 130))
            # number
            b = d.textbbox((0,0), lines[0], font=f_num)
            nw = b[2]-b[0]
            for dx,dy in [(-4,-4),(-4,4),(4,-4),(4,4),(0,-4),(0,4),(-4,0),(4,0)]:
                d.text(((W-nw)//2+dx, by+25+dy), lines[0], fill=(0,0,0,220), font=f_num)
            d.text(((W-nw)//2, by+25), lines[0], fill=(255,255,255,255), font=f_num)
            # text
            b = d.textbbox((0,0), lines[1], font=f_txt)
            tw = b[2]-b[0]
            for dx,dy in [(-3,-3),(-3,3),(3,-3),(3,3),(0,-3),(0,3),(-3,0),(3,0)]:
                d.text(((W-tw)//2+dx, by+180+dy), lines[1], fill=(0,0,0,220), font=f_txt)
            d.text(((W-tw)//2, by+180), lines[1], fill=(255,255,255,255), font=f_txt)
        else:
            f = ImageFont.truetype(FONT, 68)
            by = int(H * 0.34)
            bh = len(lines) * 95 + 50
            d.rectangle([50, by, W-50, by+bh], fill=(0, 0, 0, 140))
            y = by + 25
            for line in lines:
                b = d.textbbox((0,0), line, font=f)
                tw = b[2]-b[0]
                for dx,dy in [(-3,-3),(-3,3),(3,-3),(3,3),(0,-3),(0,3),(-3,0),(3,0)]:
                    d.text(((W-tw)//2+dx, y+dy), line, fill=(0,0,0,220), font=f)
                d.text(((W-tw)//2, y), line, fill=(255,255,255,255), font=f)
                y += 95

        img.save(path)
        paths.append(path)
    print(f"  -> {len(paths)} overlays")
    return paths

# ===== 4. BGM =====
def gen_bgm(dur):
    print("\n[4/5] Generating BGM...")
    p = str(OUT / "bgm.aac")
    cmd = [FFMPEG, "-y",
        "-f","lavfi","-i",f"sine=frequency=220:duration={dur}",
        "-f","lavfi","-i",f"sine=frequency=262:duration={dur}",
        "-f","lavfi","-i",f"sine=frequency=330:duration={dur}",
        "-filter_complex",
        f"[0:a][1:a][2:a]amix=inputs=3,aecho=0.8:0.9:1000:0.3,"
        f"afade=t=in:st=0:d=2,afade=t=out:st={max(0,dur-3):.1f}:d=3,volume=0.05",
        "-c:a","aac", p]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(f"  BGM failed: {r.stderr[-200:]}"); return None
    print(f"  -> BGM: {os.path.getsize(p)//1024}KB"); return p

# ===== 5. Assemble =====
def get_dur(audio):
    r = subprocess.run([FFMPEG, "-i", audio, "-f", "null", "-"], capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", r.stderr)
    return int(m.group(1))*3600 + int(m.group(2))*60 + float(m.group(3)) if m else 50.0

def assemble(imgs, overlays, audio, bgm):
    print("\n[5/5] Assembling video (Ken Burns + transitions + overlays + BGM)...")
    N = len(SCRIPT)
    total = get_dur(audio)
    seg = (total + (N-1) * TRANS) / N
    frames = int(seg * FPS)
    print(f"  Audio: {total:.1f}s | {N} segs x {seg:.1f}s | transition: {TRANS}s | frames: {frames}")

    # Build inputs
    inputs = []
    for img in imgs: inputs += ["-i", img]
    for ov in overlays: inputs += ["-i", ov]
    inputs += ["-i", audio]
    if bgm: inputs += ["-i", bgm]

    filters = []

    # Each image: scale -> zoompan -> overlay text
    for i in range(N):
        z = SCRIPT[i]["zoom"]
        if z == "in":
            zexpr = f"min(zoom+{0.3/frames:.8f},1.25)"
        else:
            zexpr = f"if(eq(on,0),1.25,max(zoom-{0.3/frames:.8f},1.0))"

        filters.append(
            f"[{i}:v]scale=2160:3840:force_original_aspect_ratio=increase,"
            f"crop=2160:3840,"
            f"zoompan=z='{zexpr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
            f"d={frames}:s={W}x{H}:fps={FPS},format=yuv420p[v{i}b]"
        )
        ov_idx = N + i
        filters.append(f"[v{i}b][{ov_idx}:v]overlay=0:0,format=yuv420p[v{i}]")

    # Chain xfade
    prev = "v0"
    for i in range(N-1):
        off = (i+1) * (seg - TRANS)
        tr = XFadeS[i % len(XFadeS)]
        lbl = f"x{i}" if i < N-2 else "vout"
        filters.append(f"[{prev}][v{i+1}]xfade=transition={tr}:duration={TRANS}:offset={off:.3f}[{lbl}]")
        prev = lbl

    # Audio mix
    aidx = 2 * N
    if bgm:
        bidx = 2 * N + 1
        filters.append(f"[{aidx}:a][{bidx}:a]amix=inputs=2:duration=first:weights=1.0 0.12[aout]")
        maps = ["-map","[vout]","-map","[aout]"]
    else:
        maps = ["-map","[vout]","-map",f"{aidx}:a"]

    output = str(OUT / "video.mp4")
    cmd = [FFMPEG, "-y", *inputs,
        "-filter_complex", ";".join(filters),
        *maps,
        "-c:v","libx264","-preset","medium","-crf","20",
        "-pix_fmt","yuv420p",
        "-c:a","aac","-b:a","128k",
        "-movflags","+faststart",
        output]

    print("  Running FFmpeg (may take 1-2 min)...")
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        # Print last part of stderr for debugging
        err = r.stderr[-2500:] if r.stderr else "no stderr"
        print(f"  ERROR:\n{err}")
        return None
    sz = os.path.getsize(output) // 1024
    print(f"  -> Video: {output} ({sz}KB)")
    return output

# ===== MAIN =====
async def main():
    OUT.mkdir(exist_ok=True)
    print("=" * 55)
    print("  Pipeline V2 - AI知识科普视频")
    print("  Ken Burns + xfade + 文字弹幕 + BGM")
    print("=" * 55)

    imgs = gen_images()
    audio = await gen_tts()
    overlays = create_overlays()
    dur = get_dur(audio)
    bgm = gen_bgm(dur + 2)
    video = assemble(imgs, overlays, audio, bgm)

    if video:
        print(f"\n{'='*55}")
        print(f"  DONE! {video}")
        print(f"  ~{dur:.0f}s | {W}x{H} | Ken Burns + transitions + overlays + BGM")
        print(f"{'='*55}")
    else:
        print("\n  FAILED")

if __name__ == "__main__":
    asyncio.run(main())
