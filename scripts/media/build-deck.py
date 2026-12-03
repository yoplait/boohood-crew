"""Build BooHood-Event-Crew-deck.en.pptx and .es.pptx (16:9, editable text, real screenshots).
Same visual style as yoplait/boohood `src/scripts/build-deck.py`, with desktop screenshots in a
browser-window frame instead of a phone. Numbers for the real run come from run-stats.json.
Usage: make deck   (PY = Python with python-pptx, Pillow, qrcode)
"""
import io
import json
import os
import random
import sys

import qrcode
from PIL import Image, ImageDraw, ImageFilter
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Emu, Inches, Pt

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from deck_text import TEXT  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "05-hackathon", "presentation")
IMG = os.path.join(OUT, "img")
ARCH = os.path.join(ROOT, "02-architecture", "architecture.png")
STATS = json.load(open(os.path.join(OUT, "run-stats.json")))
W, H = Inches(13.333), Inches(7.5)

INK = RGBColor(0xF4, 0xEC, 0xFF)
MUTED = RGBColor(0xCD, 0xBF, 0xE6)
ORANGE = RGBColor(0xFF, 0xAB, 0x52)
CREAM = RGBColor(0xFF, 0xD7, 0xA8)
VIOLET = RGBColor(0xA9, 0x8B, 0xD6)
CARD = RGBColor(0x1E, 0x18, 0x36)
LINE = RGBColor(0x3B, 0x2F, 0x5E)
LEVEL = [RGBColor(0xFF, 0x7A, 0x7A), RGBColor(0xFF, 0xD1, 0x66), RGBColor(0xFF, 0xD1, 0x66), RGBColor(0x7E, 0xE0, 0xC3)]
BODY = "Arial"  # installed everywhere; keeps the layout identical in PowerPoint, Keynote and LibreOffice
MONO = "Menlo"


def background():
    w, h = 1920, 1080
    img = Image.new("RGB", (w, h), (13, 11, 26))
    glow = Image.new("RGB", (w, h), (0, 0, 0))
    d = ImageDraw.Draw(glow)
    d.ellipse((1100, -500, 2300, 500), fill=(70, 36, 110))
    d.ellipse((-500, 650, 500, 1400), fill=(90, 36, 14))
    img = Image.blend(img, glow.filter(ImageFilter.GaussianBlur(220)), 0.9)
    d = ImageDraw.Draw(img)
    rnd = random.Random(31)
    for _ in range(120):
        x, y, r = rnd.randint(0, w), rnd.randint(0, int(h * 0.75)), rnd.choice([1, 1, 1, 2])
        c = rnd.randint(150, 235)
        d.ellipse((x - r, y - r, x + r, y + r), fill=(c, c, min(255, c + 15)))
    buf = io.BytesIO()
    img.save(buf, "PNG")
    buf.seek(0)
    return buf


def window(path, crop=None, width_px=1600):
    """Screenshot inside a dark browser-window frame with three dots, as a PNG stream."""
    shot = Image.open(path).convert("RGB")
    if crop:
        shot = shot.crop(crop)
    inner_w = width_px - 24
    shot = shot.resize((inner_w, int(inner_w * shot.height / shot.width)))
    bar = 40
    fw, fh = width_px, shot.height + bar + 12
    frame = Image.new("RGBA", (fw, fh), (0, 0, 0, 0))
    d = ImageDraw.Draw(frame)
    d.rounded_rectangle((0, 0, fw - 1, fh - 1), radius=22, fill=(27, 22, 48, 255), outline=(59, 47, 94, 255), width=3)
    for i, c in enumerate(((255, 95, 87), (254, 188, 46), (40, 200, 64))):
        d.ellipse((20 + i * 26, 13, 36 + i * 26, 29), fill=c)
    frame.paste(shot, (12, bar))
    buf = io.BytesIO()
    frame.save(buf, "PNG")
    buf.seek(0)
    return buf, fw / fh


def text(slide, x, y, w, h, runs, size=20, color=INK, bold=False, font=BODY, align=PP_ALIGN.LEFT,
         anchor=MSO_ANCHOR.TOP, spacing=1.15):
    box = slide.shapes.add_textbox(x, y, w, h)
    tf = box.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    for i, ptext in enumerate(runs if isinstance(runs, list) else [runs]):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = spacing
        if i:
            p.space_before = Pt(size * 0.6)
        r = p.add_run()
        r.text = ptext
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.color.rgb = color
        r.font.name = font
    return box


def card(slide, x, y, w, h, accent=None):
    s = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x, y, w, h)
    s.adjustments[0] = 0.08
    s.fill.solid()
    s.fill.fore_color.rgb = CARD
    s.line.color.rgb = LINE
    s.line.width = Pt(1.25)
    s.shadow.inherit = False
    if accent is not None:
        bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, y + Inches(0.15), Inches(0.08), h - Inches(0.3))
        bar.fill.solid()
        bar.fill.fore_color.rgb = accent
        bar.line.fill.background()
    return s


def shot(slide, name, x, y, width=None, height=None, crop=None, path=None):
    buf, ar = window(path or os.path.join(IMG, name), crop)
    if width is not None:
        height = Emu(int(width / ar))
    else:
        width = Emu(int(height * ar))
    slide.shapes.add_picture(buf, x, y, width, height)
    return width, height


def title(slide, t, y=Inches(0.5)):
    text(slide, Inches(0.8), y, Inches(11.7), Inches(0.9), t, size=36, bold=True)


def new_slide(prs, bg):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    bg.seek(0)
    s.shapes.add_picture(bg, 0, 0, W, H)
    return s


def build(lang):
    t = TEXT[lang]
    prs = Presentation()
    prs.slide_width, prs.slide_height = W, H
    bg = background()

    # 1. Cover
    s = new_slide(prs, bg)
    k, name, sub, line = t["cover"]
    text(s, Inches(0.8), Inches(1.6), Inches(6), Inches(0.4), k.upper(), size=15, bold=True, color=VIOLET)
    first, rest = name.split(" ", 1)
    text(s, Inches(0.8), Inches(2.0), Inches(5.9), Inches(1.9), [first, rest], size=50, bold=True, color=ORANGE, spacing=0.95)
    text(s, Inches(0.8), Inches(4.15), Inches(5.8), Inches(1.0), sub, size=20, bold=True, color=CREAM)
    text(s, Inches(0.8), Inches(5.25), Inches(5.6), Inches(1.4), line, size=16, color=MUTED)
    shot(s, "app-page.png", Inches(6.9), Inches(1.5), width=Inches(6.0))

    # 2. What is Kiro Crew? (4 cards + dashboard shot)
    s = new_slide(prs, bg)
    head, items, img, cap = t["crew"]
    title(s, head)
    for i, (h3, p) in enumerate(items):
        y = Inches(1.5) + i * Inches(1.42)
        card(s, Inches(0.8), y, Inches(5.7), Inches(1.27), accent=ORANGE)
        text(s, Inches(1.1), y + Inches(0.14), Inches(5.2), Inches(0.4), h3, size=17, bold=True, color=CREAM)
        text(s, Inches(1.1), y + Inches(0.52), Inches(5.2), Inches(0.7), p, size=12, color=MUTED)
    _, hh = shot(s, img, Inches(6.8), Inches(1.6), width=Inches(5.9))
    text(s, Inches(6.8), Inches(1.7) + hh, Inches(5.9), Inches(0.4), cap, size=13, color=VIOLET, align=PP_ALIGN.CENTER)

    # 3. What is a Crew app?
    s = new_slide(prs, bg)
    head, bullets, img, cap = t["app"]
    title(s, head)
    text(s, Inches(0.8), Inches(1.6), Inches(5.4), Inches(5), [f"•  {b}" for b in bullets], size=18, spacing=1.2)
    _, hh = shot(s, img, Inches(6.5), Inches(1.5), width=Inches(6.2))
    text(s, Inches(6.5), Inches(1.6) + hh, Inches(6.2), Inches(0.4), cap, size=13, color=VIOLET, align=PP_ALIGN.CENTER)

    # 4. Our app: numbers + architecture
    s = new_slide(prs, bg)
    head, items, _ = t["ours"]
    title(s, head)
    for i, (n, p) in enumerate(items):
        x = Inches(0.8) + i * Inches(3.0)
        card(s, x, Inches(1.4), Inches(2.8), Inches(1.45))
        text(s, x + Inches(0.2), Inches(1.5), Inches(2.4), Inches(0.5), n, size=24, bold=True, color=ORANGE)
        text(s, x + Inches(0.2), Inches(2.02), Inches(2.4), Inches(0.8), p, size=11, color=MUTED)
    s.shapes.add_picture(ARCH, Inches(1.9), Inches(3.05), height=Inches(4.15))

    # 5. Problem
    s = new_slide(prs, bg)
    head, paras, note = t["problem"]
    text(s, Inches(0.8), Inches(1.3), Inches(10), Inches(1), head, size=40, bold=True)
    text(s, Inches(0.8), Inches(2.6), Inches(9.5), Inches(3), paras, size=24, color=MUTED, spacing=1.2)
    text(s, Inches(0.8), Inches(5.8), Inches(9), Inches(0.7), note, size=30, bold=True, color=ORANGE)
    moon = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(10.5), Inches(1.0), Inches(1.9), Inches(1.9))
    moon.fill.solid()
    moon.fill.fore_color.rgb = RGBColor(0xF2, 0xC9, 0x6B)
    moon.line.fill.background()

    # 6. How one run works: 5 steps + running screenshot
    s = new_slide(prs, bg)
    head, steps, img = t["flow"]
    title(s, head)
    for i, (n, h3, p) in enumerate(steps):
        y = Inches(1.45) + i * Inches(1.15)
        card(s, Inches(0.8), y, Inches(5.9), Inches(1.02))
        text(s, Inches(1.0), y, Inches(0.6), Inches(1.02), n, size=30, bold=True, color=ORANGE, anchor=MSO_ANCHOR.MIDDLE)
        text(s, Inches(1.6), y + Inches(0.12), Inches(5.0), Inches(0.4), h3, size=16, bold=True, color=CREAM)
        text(s, Inches(1.6), y + Inches(0.47), Inches(5.0), Inches(0.55), p, size=11, color=MUTED)
    shot(s, img, Inches(7.0), Inches(2.2), width=Inches(5.8), crop=(80, 480, 1920, 690))
    shot(s, img, Inches(7.0), Inches(4.0), width=Inches(5.8), crop=(80, 160, 1920, 470))

    # 7. Real run with stats
    s = new_slide(prs, bg)
    head, sub, labels, img, note = t["run"]
    title(s, head)
    text(s, Inches(0.8), Inches(1.25), Inches(11.7), Inches(0.5), sub, size=16, color=CREAM)
    values = [str(STATS["guests"]), str(STATS["dishes"]), str(STATS["flagged"]),
              f'{STATS["estimate"]} / {STATS["budget"]}', f'{round(STATS["crew_seconds"] / 60, 1)} min']
    for i, (lab, val) in enumerate(zip(labels, values)):
        x = Inches(0.8) + i * Inches(2.37)
        card(s, x, Inches(1.9), Inches(2.2), Inches(1.3))
        text(s, x, Inches(2.0), Inches(2.2), Inches(0.7), val, size=26, bold=True, color=ORANGE, align=PP_ALIGN.CENTER)
        text(s, x, Inches(2.7), Inches(2.2), Inches(0.4), lab, size=12, color=MUTED, align=PP_ALIGN.CENTER)
    shot(s, img, Inches(2.2), Inches(3.4), height=Inches(3.3), crop=(80, 480, 1920, 1080))
    text(s, Inches(0.8), Inches(6.85), Inches(11.7), Inches(0.5), note, size=13, color=CREAM, align=PP_ALIGN.CENTER)

    # 8. Magic Shield
    s = new_slide(prs, bg)
    head, levels, img, note = t["shield"]
    title(s, head)
    for i, (h3, p) in enumerate(levels):
        y = Inches(1.5) + i * Inches(1.2)
        card(s, Inches(0.8), y, Inches(4.6), Inches(1.05), accent=LEVEL[i])
        text(s, Inches(1.1), y + Inches(0.12), Inches(4.2), Inches(0.4), h3, size=17, bold=True, color=LEVEL[i])
        text(s, Inches(1.1), y + Inches(0.52), Inches(4.2), Inches(0.5), p, size=12, color=MUTED)
    shot(s, img, Inches(5.7), Inches(1.5), width=Inches(7.0), crop=(80, 40, 1920, 1080))
    text(s, Inches(0.8), Inches(6.5), Inches(11.7), Inches(0.5), note, size=16, bold=True, color=CREAM, align=PP_ALIGN.CENTER)

    # 9. Shopping and plan
    s = new_slide(prs, bg)
    head, body, a, b = t["plan"]
    title(s, head)
    text(s, Inches(0.8), Inches(1.3), Inches(11.7), Inches(0.9), body, size=15, color=MUTED)
    shot(s, a, Inches(0.8), Inches(2.4), width=Inches(5.75), crop=(80, 40, 1920, 1080))
    shot(s, b, Inches(6.8), Inches(2.4), width=Inches(5.75), crop=(80, 40, 1920, 1080))

    # 10. Limits
    s = new_slide(prs, bg)
    head, can_t, can, cant_t, cant = t["limits"]
    title(s, head)
    for i, (h3, items, color, mark) in enumerate(((can_t, can, LEVEL[3], "✓"), (cant_t, cant, LEVEL[0], "✕"))):
        x = Inches(0.8) + i * Inches(6.0)
        card(s, x, Inches(1.6), Inches(5.7), Inches(5.0))
        text(s, x + Inches(0.5), Inches(1.9), Inches(4.8), Inches(0.6), h3, size=26, bold=True, color=color)
        text(s, x + Inches(0.5), Inches(2.75), Inches(4.8), Inches(3.6), [f"{mark}  {it}" for it in items], size=19, spacing=1.2)

    # 11. Built with Kiro
    s = new_slide(prs, bg)
    head, items, stats = t["kiro"]
    title(s, head)
    for i, (h3, p) in enumerate(items):
        y = Inches(1.5) + i * Inches(1.07)
        card(s, Inches(0.8), y, Inches(7.6), Inches(0.92), accent=ORANGE)
        text(s, Inches(1.15), y, Inches(2.1), Inches(0.92), h3, size=16, bold=True, color=CREAM, anchor=MSO_ANCHOR.MIDDLE)
        text(s, Inches(3.3), y, Inches(4.9), Inches(0.92), p, size=13, color=MUTED, anchor=MSO_ANCHOR.MIDDLE)
    for i, (n, label) in enumerate(stats):
        col, row = i % 2, i // 2
        x, y = Inches(8.85) + col * Inches(2.0), Inches(1.5) + row * Inches(2.6)
        card(s, x, y, Inches(1.8), Inches(2.35))
        text(s, x, y + Inches(0.35), Inches(1.8), Inches(1.0), n, size=46, bold=True, color=ORANGE, align=PP_ALIGN.CENTER)
        text(s, x, y + Inches(1.5), Inches(1.8), Inches(0.6), label, size=14, color=INK, align=PP_ALIGN.CENTER)

    # 12. Install, with QR to the repository
    s = new_slide(prs, bg)
    head, cmds, after, repo, thanks = t["end"]
    text(s, Inches(0.8), Inches(1.2), Inches(8), Inches(1), head, size=40, bold=True)
    card(s, Inches(0.8), Inches(2.45), Inches(8.0), Inches(1.35))
    text(s, Inches(1.05), Inches(2.62), Inches(7.6), Inches(1.1), cmds, size=14, color=CREAM, font=MONO, spacing=1.1)
    text(s, Inches(0.8), Inches(4.05), Inches(7.8), Inches(0.9), after, size=18, color=MUTED)
    text(s, Inches(0.8), Inches(5.0), Inches(7.8), Inches(0.6), repo, size=24, bold=True, color=ORANGE)
    text(s, Inches(0.8), Inches(5.9), Inches(7.8), Inches(0.6), thanks, size=26, bold=True, color=CREAM)
    qr = qrcode.QRCode(border=2, box_size=20)
    qr.add_data("https://github.com/yoplait/boohood-crew")
    qimg = qr.make_image(fill_color=(59, 36, 18), back_color=(248, 221, 170))
    qbuf = io.BytesIO()
    qimg.save(qbuf, "PNG")
    qbuf.seek(0)
    s.shapes.add_picture(qbuf, Inches(9.3), Inches(1.6), Inches(3.4), Inches(3.4))

    out = os.path.join(OUT, f"BooHood-Event-Crew-deck.{lang}.pptx")
    prs.save(out)
    print(out)


if __name__ == "__main__":
    for lang in ("en", "es"):
        build(lang)
    print("DONE")
