"""Build responsive, optimised web images from the original project photographs.

Originals live in assets/originals/ (kept untouched, full quality, not served).
Outputs go to public/images/projects/<slug>/ as WebP at several widths plus a JPEG fallback.
The full frame is always kept (no destructive crop), so the GPS/date stamp that proves
where and when the photo was taken stays visible in the project detail view.

Usage: python3 scripts/build-project-images.py
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "originals"
OUT = ROOT / "public" / "images" / "projects"

PHOTOS = {
    "pananchery-rooftop": "pananchery-rooftop-2025-09-23.png",
    "nenmanikkara-inverter": "nenmanikkara-inverter-2025-08-19.png",
}
# The Kunnath Clinic, Thiruvallakavu and battery-bank photos arrived as 1152 px WhatsApp JPEGs
# (assets/originals/WhatsApp Image 2026-11-30 ...). They are already web-sized, so they are served
# unchanged as public/images/projects/<dir>/1152.jpg (ProjectPhoto format "jpeg").
WIDTHS = [480, 768, 1080, 1536]


def main() -> None:
    for slug, filename in PHOTOS.items():
        im = ImageOps.exif_transpose(Image.open(SRC / filename)).convert("RGB")
        dest = OUT / slug
        dest.mkdir(parents=True, exist_ok=True)
        widths = sorted({w for w in WIDTHS if w < im.width} | {im.width})
        for w in widths:
            h = round(im.height * w / im.width)
            im.resize((w, h), Image.LANCZOS).save(dest / f"{w}.webp", "WEBP", quality=82, method=6)
        fallback_w = min(1080, im.width)
        im.resize((fallback_w, round(im.height * fallback_w / im.width)), Image.LANCZOS).save(
            dest / f"{fallback_w}.jpg", "JPEG", quality=84, optimize=True, progressive=True
        )
        print(slug, im.size)

    # Social share image (1200x630) from the Pananchery rooftop array, cropped to the panels.
    im = Image.open(SRC / PHOTOS["pananchery-rooftop"]).convert("RGB")
    box_w = im.width
    box_h = round(box_w * 630 / 1200)
    top = 240  # keeps the palms and the full array, drops the GPS stamp
    og = im.crop((0, top, box_w, top + box_h)).resize((1200, 630), Image.LANCZOS)
    og.save(ROOT / "public" / "og-image.jpg", "JPEG", quality=85, optimize=True)


if __name__ == "__main__":
    main()
