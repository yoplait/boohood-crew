"""Compose the BooHood Event Crew demo video from the REAL dashboard recording (R8).
Inputs: 05-hackathon/video/raw/run.webm + marks.json (make record), stills in
05-hackathon/presentation/img/, 02-architecture/architecture.png and scenes.json.
Narration: macOS `say`. Output: 05-hackathon/video/BooHood-Event-Crew-demo.mp4
(1920x1080, 30 fps, H.264 + AAC). Usage: make video
"""
import json
import os
import subprocess

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "05-hackathon", "video")
RAW = os.path.join(OUT, "raw")
TMP = os.path.join(OUT, "build")
VOICE = os.path.join(OUT, "voice")
IMG = os.path.join(ROOT, "05-hackathon", "presentation", "img")
ARCH = os.path.join(ROOT, "02-architecture", "architecture.png")
LOGO = os.path.join(ROOT, "assets", "icon", "logo.png")
SCENES = json.load(open(os.path.join(HERE, "scenes.json")))
MARKS = json.load(open(os.path.join(RAW, "marks.json")))
W, H, FPS = 1920, 1080, 30
LEAD, TAIL = 0.4, 0.6
VOICES = ["Moira (Enhanced)", "Samantha (Enhanced)", "Samantha"]

NIGHT, CARD, LINE = (13, 11, 26), (30, 24, 54), (59, 47, 94)
INK, MUTED, ORANGE, CREAM, VIOLET = (244, 236, 255), (205, 191, 230), (255, 171, 82), (255, 215, 168), (169, 139, 214)


def run(*args, **kw):
    return subprocess.run(list(args), check=True, stdin=subprocess.DEVNULL, **kw)


def ff(*args):
    run("ffmpeg", "-nostdin", "-y", "-loglevel", "error", *args)


def probe(path):
    r = run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path, capture_output=True, text=True)
    return float(r.stdout.strip())


def font(size, bold=True):
    for path, idx in (("/System/Library/Fonts/Avenir Next.ttc", 2 if bold else 0),
                      ("/System/Library/Fonts/Helvetica.ttc", 1 if bold else 0)):
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size, index=idx)
            except OSError:
                continue
    return ImageFont.load_default()


def wrap(d, text, fnt, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if d.textlength(test, font=fnt) <= width:
            cur = test
        else:
            lines.append(cur)
            cur = w
    return lines + [cur]


def sky():
    img = Image.new("RGB", (W, H), NIGHT)
    glow = Image.new("RGB", (W, H), (0, 0, 0))
    d = ImageDraw.Draw(glow)
    d.ellipse((1100, -500, 2300, 500), fill=(70, 36, 110))
    d.ellipse((-500, 650, 500, 1400), fill=(90, 36, 14))
    return Image.blend(img, glow.filter(ImageFilter.GaussianBlur(220)), 0.9)


def voice_name():
    out = run("say", "-v", "?", capture_output=True, text=True).stdout
    for v in VOICES:
        if any(line.startswith(v + " ") or line.startswith(v + "  ") for line in out.splitlines()):
            return v
    return None


def narrate():
    os.makedirs(VOICE, exist_ok=True)
    v = voice_name()
    durs = {}
    for s in SCENES:
        f = os.path.join(VOICE, f"{s['id']}.aiff")
        run("say", *(["-v", v] if v else []), "-r", "168", "-o", f, s["say"])
        durs[s["id"]] = probe(f)
    print(f"voice {v}, narration {sum(durs.values()):.1f}s")
    return durs


def card_png(s, n, total):
    """Full-screen title card."""
    img = sky()
    d = ImageDraw.Draw(img)
    logo = Image.open(LOGO).convert("RGBA").resize((220, 220))
    img.paste(logo, (150, 200), logo)
    d.text((150, 470), f"BOOHOOD EVENT CREW · {n}/{total}", font=font(28), fill=VIOLET)
    y = 520
    for line in wrap(d, s["title"], font(92), 1600):
        d.text((150, y), line, font=font(92), fill=INK)
        y += 110
    mono = s["id"].endswith("end")
    f2 = font(40, bold=False)
    for line in wrap(d, s["line"], f2, 1620):
        d.text((150, y + 20), line, font=f2, fill=ORANGE if mono else CREAM)
        y += 56
    p = os.path.join(TMP, f"{s['id']}.png")
    img.save(p)
    return p


def caption_png(s, n, total, badge=None):
    """Transparent lower-third caption overlaid on recordings and stills."""
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    top = H - 210
    d.rounded_rectangle((60, top, W - 60, H - 40), radius=26, fill=(13, 11, 26, 232), outline=(*LINE, 255), width=3)
    d.text((100, top + 26), f"{n}/{total}", font=font(26), fill=VIOLET)
    d.text((180, top + 18), s["title"], font=font(46), fill=INK)
    d.text((180, top + 88), s["line"], font=font(32, bold=False), fill=CREAM)
    if badge:
        bf = font(30)
        bw = d.textlength(badge, font=bf) + 60
        d.rounded_rectangle((W - 100 - bw, top + 24, W - 100, top + 80), radius=28, outline=(*ORANGE, 255), width=3)
        d.text((W - 70 - bw, top + 32), badge, font=bf, fill=ORANGE)
    p = os.path.join(TMP, f"{s['id']}-caption.png")
    img.save(p)
    return p


def framed_png(s, path):
    """A still or diagram centred on the night sky, leaving room for the caption."""
    img = sky()
    shot = Image.open(path).convert("RGB")
    max_w, max_h = 1640, 800
    scale = min(max_w / shot.width, max_h / shot.height)
    shot = shot.resize((int(shot.width * scale), int(shot.height * scale)))
    x, y = (W - shot.width) // 2, 40
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((x - 12, y - 12, x + shot.width + 12, y + shot.height + 12), radius=20, fill=CARD, outline=LINE, width=3)
    img.paste(shot, (x, y))
    p = os.path.join(TMP, f"{s['id']}-framed.png")
    img.save(p)
    return p


ENC = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-r", str(FPS), "-pix_fmt", "yuv420p"]


def main():
    os.makedirs(TMP, exist_ok=True)
    durs = narrate()
    video = os.path.join(RAW, "run.webm")
    total_scenes = len(SCENES)
    parts, starts, t = [], [], 0.0
    for n, s in enumerate(SCENES, 1):
        sid = s["id"]
        dur = LEAD + durs[sid] + TAIL
        seg = os.path.join(TMP, f"{sid}.mp4")
        if s["kind"] == "card":
            ff("-loop", "1", "-i", card_png(s, n, total_scenes), "-t", f"{dur:.3f}", "-vf", f"fps={FPS}", *ENC, seg)
        elif s["kind"] == "screen":  # full-screen capture from the same real run
            cap = caption_png(s, n, total_scenes)
            ff("-loop", "1", "-i", os.path.join(IMG, s["image"]), "-loop", "1", "-i", cap, "-t", f"{dur:.3f}",
               "-filter_complex", f"[0:v]scale={W}:{H}[b];[b][1:v]overlay=0:0,fps={FPS}", *ENC, seg)
        elif s["kind"] in ("still", "image"):
            src = ARCH if s["image"] == "architecture" else os.path.join(IMG, s["image"])
            bg = framed_png(s, src)
            cap = caption_png(s, n, total_scenes)
            ff("-loop", "1", "-i", bg, "-loop", "1", "-i", cap, "-t", f"{dur:.3f}",
               "-filter_complex", f"[0:v][1:v]overlay=0:0,fps={FPS}", *ENC, seg)
        else:  # clip from the real recording
            a = MARKS[s["from"]]
            # "len" keeps only the still part after a mark, before the recorder scrolls on.
            b = a + s["len"] if "len" in s else MARKS[s["to"]]
            length = b - a
            badge = None
            if s.get("speed") == "fit" and length > dur:
                factor = length / dur
                badge = f"Real run · {factor:.0f}x speed"
                vf = f"setpts=PTS/{factor:.4f}"
            else:
                dur = max(dur, s.get("hold", 0))
                vf = f"setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={max(0.0, dur - length) + 1:.2f}"
            cap = caption_png(s, n, total_scenes, badge)
            ff("-ss", f"{a:.3f}", "-t", f"{length:.3f}", "-i", video, "-loop", "1", "-i", cap, "-t", f"{dur:.3f}",
               "-filter_complex", f"[0:v]{vf},scale={W}:{H},fps={FPS}[v];[v][1:v]overlay=0:0", "-an", *ENC, seg)
        parts.append(seg)
        starts.append(t + LEAD)
        t += probe(seg)
    total = t

    lst = os.path.join(TMP, "parts.txt")
    with open(lst, "w") as f:
        f.writelines(f"file '{p}'\n" for p in parts)
    silent = os.path.join(TMP, "video.mp4")
    ff("-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", silent)

    inputs, chains = [], []
    for i, s in enumerate(SCENES):
        inputs += ["-i", os.path.join(VOICE, f"{s['id']}.aiff")]
        ms = int(starts[i] * 1000)
        chains.append(f"[{i + 1}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]")
    graph = ";".join(chains) + ";" + "".join(f"[v{i}]" for i in range(len(SCENES)))
    graph += f"amix=inputs={len(SCENES)}:normalize=0,volume=1.5,alimiter=limit=0.95[a]"
    final = os.path.join(OUT, "BooHood-Event-Crew-demo.mp4")
    ff("-i", silent, *inputs, "-filter_complex", graph, "-map", "0:v", "-map", "[a]",
       "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t", f"{total:.3f}", "-movflags", "+faststart", final)
    print(f"DONE {final} {total:.1f}s")


if __name__ == "__main__":
    main()
