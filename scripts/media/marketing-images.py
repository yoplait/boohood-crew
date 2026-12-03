"""Marketing images from REAL dashboard captures (R7.2): social card 1200x630, square post 1080x1080,
story 1080x1920. Output: 06-marketing/images/. Usage: make images"""
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
IMG = os.path.join(ROOT, "05-hackathon", "presentation", "img")
OUT = os.path.join(ROOT, "06-marketing", "images")
LOGO = os.path.join(ROOT, "assets", "icon", "logo.png")
INK, CREAM, ORANGE, VIOLET, CARD, LINE = (244, 236, 255), (255, 215, 168), (255, 171, 82), (169, 139, 214), (30, 24, 54), (59, 47, 94)
TAG = "AI-powered community celebrations. One crew. Endless possibilities."
NOTE = "Dietary awareness, never certification."


def font(size, bold=True):
    for path, idx in (("/System/Library/Fonts/Avenir Next.ttc", 2 if bold else 0), ("/System/Library/Fonts/Helvetica.ttc", 1 if bold else 0)):
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size, index=idx)
            except OSError:
                pass
    return ImageFont.load_default()


def sky(w, h):
    img = Image.new("RGB", (w, h), (13, 11, 26))
    glow = Image.new("RGB", (w, h), (0, 0, 0))
    d = ImageDraw.Draw(glow)
    d.ellipse((int(w * 0.55), -int(h * 0.45), int(w * 1.2), int(h * 0.45)), fill=(70, 36, 110))
    d.ellipse((-int(w * 0.3), int(h * 0.6), int(w * 0.3), int(h * 1.3)), fill=(90, 36, 14))
    return Image.blend(img, glow.filter(ImageFilter.GaussianBlur(min(w, h) // 5)), 0.9)


def wrap(d, text, fnt, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=fnt) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    return lines + [cur]


def block(d, x, y, text, fnt, fill, width, gap):
    for line in wrap(d, text, fnt, width):
        d.text((x, y), line, font=fnt, fill=fill)
        y += gap
    return y


def window(img, name, box, crop):
    """Paste a cropped real screenshot inside a framed window at box=(x, y, w)."""
    x, y, w = box
    shot = Image.open(os.path.join(IMG, name)).convert("RGB").crop(crop)
    shot = shot.resize((w, int(w * shot.height / shot.width)))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((x - 10, y - 34, x + w + 10, y + shot.height + 10), radius=18, fill=CARD, outline=LINE, width=3)
    for i, c in enumerate(((255, 95, 87), (254, 188, 46), (40, 200, 64))):
        d.ellipse((x + 6 + i * 22, y - 24, x + 20 + i * 22, y - 10), fill=c)
    img.paste(shot, (x, y))
    return y + shot.height


def logo(img, x, y, size):
    lg = Image.open(LOGO).convert("RGBA").resize((size, size))
    img.paste(lg, (x, y), lg)


def social_card():
    w, h = 1200, 630
    img = sky(w, h)
    d = ImageDraw.Draw(img)
    logo(img, 60, 60, 96)
    d.text((60, 185), "BooHood Event Crew", font=font(44), fill=ORANGE)
    y = block(d, 60, 260, TAG, font(28), CREAM, 470, 38)
    block(d, 60, y + 20, "Six Kiro Crew agents plan your neighbourhood celebration.", font(22, False), INK, 470, 30)
    d.text((60, h - 70), NOTE, font=font(20), fill=VIOLET)
    window(img, "crew-done.png", (600, 130, 560), (80, 480, 1920, 1080))
    img.save(os.path.join(OUT, "social-card.png"))


def square_post():
    w = h = 1080
    img = sky(w, h)
    d = ImageDraw.Draw(img)
    logo(img, 70, 70, 110)
    d.text((200, 82), "BooHood Event Crew", font=font(52), fill=ORANGE)
    d.text((202, 150), "A native Kiro Crew app", font=font(28, False), fill=CREAM)
    y = window(img, "crew-done.png", (70, 290, 940), (80, 480, 1920, 760))
    y = window(img, "magic-shield.png", (70, y + 70, 940), (100, 120, 1920, 500))
    block(d, 70, y + 40, "Rules decide allergens. The AI can only raise a warning.", font(34), INK, 940, 44)
    d.text((70, h - 70), NOTE + "  ·  github.com/yoplait/boohood-crew", font=font(22), fill=VIOLET)
    img.save(os.path.join(OUT, "square-post.png"))


def story():
    w, h = 1080, 1920
    img = sky(w, h)
    d = ImageDraw.Draw(img)
    logo(img, 70, 120, 140)
    d.text((70, 300), "BooHood", font=font(96), fill=ORANGE)
    d.text((70, 410), "Event Crew", font=font(96), fill=ORANGE)
    y = block(d, 70, 560, "One form. Six AI agents. A full plan for your neighbourhood celebration.", font(42), INK, 940, 56)
    y = window(img, "form-christmas.png", (70, y + 80, 940), (80, 160, 1920, 470))
    y = window(img, "crew-done.png", (70, y + 70, 940), (80, 480, 1920, 720))
    y = window(img, "magic-shield.png", (70, y + 70, 940), (100, 120, 1920, 500))
    block(d, 70, y + 60, "Rules decide allergens. The AI can only raise a warning.", font(38), CREAM, 940, 50)
    d.text((70, h - 160), NOTE, font=font(30), fill=VIOLET)
    d.text((70, h - 110), "github.com/yoplait/boohood-crew", font=font(30), fill=INK)
    img.save(os.path.join(OUT, "story.png"))


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    social_card()
    square_post()
    story()
    print("DONE", sorted(os.listdir(OUT)))
