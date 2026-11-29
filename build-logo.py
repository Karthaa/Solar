"""Make a transparent, trimmed web version of the official Greenline Solar Plus logo.
The artwork itself is not altered: only the plain light background around it is made transparent.
Usage: python3 scripts/build-logo.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
src = Image.open(ROOT / "assets/originals/greenline-logo-original.png").convert("RGBA")
# Drop the decorative light-green glow in the top-right corner of the supplied file (outside the artwork).
src = src.crop((120, 40, 650, src.height))
from collections import deque

px = src.load()
w, h = src.size


def bg_amount(r, g, b):
    mx, mn = max(r, g, b), min(r, g, b)
    sat = (mx - mn) / mx if mx else 0
    lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
    # Light, low-saturation pixels are background. Ramp the edge to keep anti-aliasing smooth.
    return min(1.0, max(0.0, (lum - 0.80) / 0.10)) * min(1.0, max(0.0, (0.30 - sat) / 0.10))


# Flood-fill from the border so only the surrounding background is removed, never light areas inside the artwork.
seen = [[False] * w for _ in range(h)]
q = deque([(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)])
while q:
    x, y = q.popleft()
    if seen[y][x]:
        continue
    seen[y][x] = True
    r, g, b, a = px[x, y]
    amt = bg_amount(r, g, b)
    if amt <= 0:
        continue
    px[x, y] = (r, g, b, round(a * (1 - amt)))
    if amt < 0.5:
        continue  # soft edge pixel: stop spreading here
    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx]:
            q.append((nx, ny))

alpha = src.getchannel("A").point(lambda v: 255 if v > 60 else 0)
bbox = alpha.getbbox()
logo = src.crop((max(0, bbox[0] - 4), max(0, bbox[1] - 4), min(w, bbox[2] + 4), min(h, bbox[3] + 4)))
out = ROOT / "public/brand"
out.mkdir(parents=True, exist_ok=True)
logo.save(out / "greenline-logo.png", optimize=True)
logo.save(out / "greenline-logo.webp", "WEBP", quality=92, method=6)
print("logo", logo.size)

# Square icon from the circular mark, for favicons
mark_box = (170, 15, 350, 195)
mark = src.crop(mark_box)
mb = mark.getbbox()
mark = mark.crop(mb)
side = max(mark.size) + 16
sq = Image.new("RGBA", (side, side), (255, 255, 255, 255))
sq.alpha_composite(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
sq.resize((512, 512), Image.LANCZOS).save(out / "icon-512.png")
sq.resize((180, 180), Image.LANCZOS).save(ROOT / "src/app/apple-icon.png")
sq.resize((48, 48), Image.LANCZOS).save(ROOT / "src/app/icon.png")
print("mark", mark.size)
