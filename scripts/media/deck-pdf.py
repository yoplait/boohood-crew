"""PDF exports of the decks without LibreOffice: each slide is rendered by macOS Quick Look
(`qlmanage`, no windows) from a one-slide copy, then the pages are joined with Pillow.
Also used to review the layout. Output: 05-hackathon/presentation/*.pdf. Usage: make deck"""
import glob
import os
import shutil
import subprocess
import tempfile

from PIL import Image
from pptx import Presentation

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "05-hackathon", "presentation")

for lang in ("en", "es"):
    src = os.path.join(OUT, f"BooHood-Event-Crew-deck.{lang}.pptx")
    tmp = tempfile.mkdtemp(prefix="bh-deck-")
    n = len(Presentation(src).slides)
    for keep in range(n):
        prs = Presentation(src)
        ids = prs.slides._sldIdLst
        for i, sid in reversed(list(enumerate(list(ids)))):
            if i != keep:
                ids.remove(sid)
        prs.save(os.path.join(tmp, f"{keep + 1:02d}.pptx"))
    subprocess.run(["qlmanage", "-t", "-s", "1920", "-o", tmp, *sorted(glob.glob(os.path.join(tmp, "*.pptx")))],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL)
    pages = [Image.open(p).convert("RGB") for p in sorted(glob.glob(os.path.join(tmp, "*.pptx.png")))]
    if len(pages) != n:
        raise SystemExit(f"{lang}: rendered {len(pages)} of {n} slides")
    pdf = os.path.join(OUT, f"BooHood-Event-Crew-deck.{lang}.pdf")
    pages[0].save(pdf, save_all=True, append_images=pages[1:], resolution=144)
    shutil.rmtree(tmp)
    print(pdf, n, "pages")
