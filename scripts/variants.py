"""Creates the width variants that lib/imageLoader.ts asks for."""
import glob, os, re
from PIL import Image
WIDTHS = [200, 400, 800, 1200, 1600]
for d in ("screens", "details"):
    for f in glob.glob(f"public/images/{d}/*.webp"):
        if re.search(r"-w\d+\.webp$", f):
            continue
        im = Image.open(f).convert("RGB")
        for w in WIDTHS:
            t = f[:-5] + f"-w{w}.webp"
            k = min(w, im.width)
            im.resize((k, round(im.height * k / im.width)), Image.LANCZOS).save(t, quality=84, method=6)
