"""One-off bake for hybrid-visual-effects assets. Requires Pillow."""
from __future__ import annotations

import math
import random
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).parent
SRC = ROOT / "nebula_source.jpg"
OUT_NEBULA = ROOT / "nebula_color.png"
OUT_FILAMENT = ROOT / "filament_noise.png"


def crop_square(img: Image.Image) -> Image.Image:
    w, h = img.size
    side = min(w, h)
    left = (w - side) // 2
    top = (h - side) // 2
    return img.crop((left, top, left + side, top + side))


def bake_nebula() -> None:
    img = Image.open(SRC).convert("RGB")
    img = crop_square(img).resize((1024, 1024), Image.Resampling.LANCZOS)
    img = ImageEnhance.Color(img).enhance(1.15)
    img = ImageEnhance.Contrast(img).enhance(1.08)
    img.save(OUT_NEBULA, optimize=True)
    print("Wrote", OUT_NEBULA, OUT_NEBULA.stat().st_size)


def bake_filament() -> None:
    neb = Image.open(OUT_NEBULA).convert("L")
    edges = neb.filter(ImageFilter.FIND_EDGES)
    edges = ImageEnhance.Contrast(edges).enhance(2.2)
    rnd = Image.new("L", (512, 512))
    px = rnd.load()
    rng = random.Random(42)
    for y in range(512):
        for x in range(512):
            n = (
                math.sin(x * 0.09) * math.cos(y * 0.11)
                + math.sin((x + y) * 0.05) * 0.5
                + rng.random() * 0.35
            )
            px[x, y] = int((n * 0.5 + 0.5) * 255)
    small = edges.resize((512, 512), Image.Resampling.LANCZOS)
    out = Image.blend(small, rnd, 0.45)
    out = out.filter(ImageFilter.GaussianBlur(radius=0.6))
    out.save(OUT_FILAMENT, optimize=True)
    print("Wrote", OUT_FILAMENT, OUT_FILAMENT.stat().st_size)


if __name__ == "__main__":
    if not SRC.exists() or SRC.stat().st_size < 1000:
        raise SystemExit(f"Missing {SRC}")
    bake_nebula()
    bake_filament()