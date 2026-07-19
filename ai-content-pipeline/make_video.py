#!/usr/bin/env python3
"""
Knowledge science video pipeline.
Canvas animation -> Playwright frame capture -> edge-tts narration -> BGM -> final MP4
"""
import asyncio, json, os, re, subprocess, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
import edge_tts

ROOT = Path(__file__).parent
OUT = ROOT / "output_v3"
FRAMES = OUT / "frames"
FFMPEG = os.path.expanduser("~/bin/ffmpeg")
VOICE = "zh-CN-XiaoyiNeural"
RATE = "+12%"
FPS = 30
W, H = 1080, 1920
GAP = 0.25

# 7 segments: 起承转合 structure
SEGMENTS = [
    "2026年过半，AI已经悄悄改写了三个行业。最后一个，连开发者自己都害怕。",
    "第一，AI编程智能体。现在一句话需求进去，一个完整应用出来。从写代码到修Bug到部署上线，全程不用人动手。",
    "今年全球已有四成的初创公司，把第一版产品交给AI来做。",
    "第二，AI视频。你今天刷到的每三条短视频里，可能就有一条是AI生成的。画面、配音、字幕全是合成的，肉眼根本分不出来。",
    "但真正细思极恐的是第三个：AI开始自己雇佣AI了。一个智能体接到任务，会自己拆解、自己找其他AI工具配合、自己验收成果。",
    "这不是实验，已经有公司在用这种智能体网络，替代整个运营团队。",
    "未来淘汰你的不是AI，是先用上AI的那批人。关注我，每天一条AI前沿。",
]


def get_duration(path):
    r = subprocess.run([FFMPEG, "-i", path], capture_output=True, text=True)
    m = re.search(r"Duration: (\d+):(\d+):(\d+\.\d+)", r.stderr)
    if m:
        h, mn, s = m.groups()
        return int(h) * 3600 + int(mn) * 60 + float(s)
    return 0.0


async def gen_tts():
    """Generate TTS per segment, return [(path, duration), ...]."""
    results = []
    for i, text in enumerate(SEGMENTS):
        path = str(OUT / f"tts_{i:02d}.mp3")
        comm = edge_tts.Communicate(text, VOICE, rate=RATE)
        await comm.save(path)
        dur = get_duration(path)
        results.append((path, dur))
        print(f"  [{i+1}/{len(SEGMENTS)}] {dur:.1f}s  {text[:35]}...")
    return results


def build_narration(tts_results):
    """Concatenate TTS segments with GAP silence -> narration.mp3."""
    silence = str(OUT / "silence.mp3")
    subprocess.run(
        [FFMPEG, "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono",
         "-t", str(GAP), "-c:a", "libmp3lame", "-b:a", "64k", silence],
        capture_output=True,
    )
    concat_file = str(OUT / "concat.txt")
    with open(concat_file, "w") as f:
        for i, (path, _) in enumerate(tts_results):
            f.write(f"file '{path}'\n")
            if i < len(tts_results) - 1:
                f.write(f"file '{silence}'\n")
    narration = str(OUT / "narration.mp3")
    subprocess.run(
        [FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", concat_file,
         "-c", "copy", narration],
        capture_output=True,
    )
    return get_duration(narration)


def build_html(durations):
    """Inject durations into player.html template."""
    template = (ROOT / "player.html").read_text()
    durations_json = json.dumps([round(d, 2) for d in durations])
    html = template.replace("/*__DURATIONS__*/[]", durations_json)
    out_path = OUT / "player_render.html"
    out_path.write_text(html)
    return str(out_path)


def capture_frames(html_path, total_duration):
    """Capture canvas frames via Playwright at FPS."""
    FRAMES.mkdir(parents=True, exist_ok=True)
    # clear old frames
    for old in FRAMES.glob("*.jpg"):
        old.unlink()
    total_frames = int(total_duration * FPS) + FPS  # +1s hold
    print(f"  Capturing {total_frames} frames at {FPS}fps...")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": W, "height": H}, device_scale_factor=1
        )
        page = context.new_page()
        page.goto(f"file://{html_path}")
        page.wait_for_load_state("networkidle")
        anim_total = page.evaluate("window.TOTAL")
        print(f"  Animation TOTAL={anim_total:.1f}s, capturing {total_duration:.1f}s")

        for i in range(total_frames):
            t = i / FPS
            page.evaluate(f"window.renderAt({t})")
            page.screenshot(
                path=str(FRAMES / f"f{i:05d}.jpg"), type="jpeg", quality=96
            )
            if i % 60 == 0:
                print(f"    [{i}/{total_frames}] t={t:.1f}s")

        browser.close()
    print(f"  Done: {total_frames} frames captured")


def make_bgm(duration):
    """Generate soft ambient pad BGM."""
    path = str(OUT / "bgm.mp3")
    d = duration + 2
    cmd = [
        FFMPEG, "-y",
        "-f", "lavfi", "-i", f"sine=frequency=110:duration={d}",
        "-f", "lavfi", "-i", f"sine=frequency=164.81:duration={d}",
        "-f", "lavfi", "-i", f"sine=frequency=220:duration={d}",
        "-filter_complex",
        f"[0:a][1:a][2:a]amix=inputs=3,volume=0.06,tremolo=f=0.3:d=0.4,"
        f"afade=t=in:st=0:d=2,afade=t=out:st={duration-2}:d=2",
        "-c:a", "libmp3lame", "-b:a", "128k", path,
    ]
    subprocess.run(cmd, capture_output=True)
    return path


def assemble_video(narration, bgm, output):
    """Frames + narration + BGM -> final MP4."""
    # 1. frames -> silent video
    video_only = str(OUT / "video_only.mp4")
    r = subprocess.run(
        [FFMPEG, "-y", "-framerate", str(FPS),
         "-i", str(FRAMES / "f%05d.jpg"),
         "-c:v", "libx264", "-preset", "medium", "-crf", "18",
         "-pix_fmt", "yuv420p", video_only],
        capture_output=True, text=True,
    )
    if r.returncode != 0:
        print("  VIDEO ERROR:", r.stderr[-500:])
        return

    # 2. mix narration + bgm
    audio = str(OUT / "audio_mix.mp3")
    r = subprocess.run(
        [FFMPEG, "-y", "-i", narration, "-i", bgm,
         "-filter_complex",
         "[1:a]volume=0.2[bg];[0:a][bg]amix=inputs=2:duration=first:dropout_transition=0",
         "-c:a", "libmp3lame", "-b:a", "192k", audio],
        capture_output=True, text=True,
    )
    if r.returncode != 0:
        print("  AUDIO ERROR:", r.stderr[-500:])
        return

    # 3. mux
    r = subprocess.run(
        [FFMPEG, "-y", "-i", video_only, "-i", audio,
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
         "-shortest", "-pix_fmt", "yuv420p", output],
        capture_output=True, text=True,
    )
    if r.returncode != 0:
        print("  MUX ERROR:", r.stderr[-500:])


def main():
    OUT.mkdir(parents=True, exist_ok=True)

    print("[1/6] Generating TTS narration...")
    tts_results = asyncio.run(gen_tts())
    durations = [d for _, d in tts_results]

    print("[2/6] Building narration audio with gaps...")
    total_audio = build_narration(tts_results)
    total_video = total_audio  # narration already includes gaps
    print(f"  Total: {total_video:.1f}s")

    print("[3/6] Building HTML animation...")
    html_path = build_html(durations)

    print("[4/6] Capturing animation frames...")
    capture_frames(html_path, total_video)

    print("[5/6] Generating BGM...")
    bgm = make_bgm(total_video)

    print("[6/6] Assembling final video...")
    output = str(OUT / "knowledge_video.mp4")
    assemble_video(str(OUT / "narration.mp3"), bgm, output)

    desktop = Path.home() / "Desktop" / "AI科普视频.mp4"
    shutil.copy(output, str(desktop))
    print(f"\n=== Done! ===")
    print(f"Output: {desktop}")
    print(f"Size: {desktop.stat().st_size // 1024}KB")
    subprocess.run(["open", str(desktop)])


if __name__ == "__main__":
    main()
