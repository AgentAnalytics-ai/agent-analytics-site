"""Bake Agent Analytics A onto navy #101C37 plates for favicon / app icons.

The source mark is nearly edge-to-edge — keep generous pad so the A
does not clip in browser tabs (especially 16–32px).
"""
from pathlib import Path

from PIL import Image, ImageDraw

NAVY = (16, 28, 55, 255)  # #101C37
ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "images" / "aa-favicon-a.png"
APP = ROOT / "src" / "app"
PUBLIC = ROOT / "public" / "images"

_raw = Image.open(SRC).convert("RGBA")
# Crop to ink. Source white leg is truncated at the bottom — we inset optically.
_bbox = _raw.getbbox() or (0, 0, _raw.width, _raw.height)
_cropped = _raw.crop(_bbox)


def _mark_with_breathing_room() -> Image.Image:
    """Margin around the A — enough that tabs don’t clip, A still reads large."""
    mw, mh = _cropped.size
    left = int(mw * 0.04)
    right = int(mw * 0.07)
    top = int(mh * 0.04)
    bottom = int(mh * 0.09)
    out = Image.new("RGBA", (mw + left + right, mh + top + bottom), (0, 0, 0, 0))
    out.alpha_composite(_cropped, (left, top))
    return out


mark = _mark_with_breathing_room()


def plate(size: int, radius_ratio: float = 0.22, pad_ratio: float = 0.16) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    r = max(1, int(size * radius_ratio))
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=r, fill=NAVY)

    pad = max(2, int(size * pad_ratio))
    inner = max(1, size - pad * 2)
    mw, mh = mark.size
    scale = min(inner / mw, inner / mh)
    nw, nh = max(1, int(mw * scale)), max(1, int(mh * scale))
    resized = mark.resize((nw, nh), Image.Resampling.LANCZOS)
    x = (size - nw) // 2
    y = (size - nh) // 2
    canvas.alpha_composite(resized, (x, y))
    return canvas


def main() -> None:
    # Navy plate + A — slightly larger mark, still inset for tab chrome
    icon512 = plate(512, radius_ratio=0.22, pad_ratio=0.14)
    icon512.save(APP / "icon.png", optimize=True)
    print("wrote", APP / "icon.png")

    apple = plate(180, radius_ratio=0.22, pad_ratio=0.15).convert("RGB")
    apple.save(APP / "apple-icon.png", optimize=True)
    print("wrote", APP / "apple-icon.png")

    sizes = [16, 32, 48]
    frames = [plate(s, radius_ratio=0.22, pad_ratio=0.18) for s in sizes]
    ico_path = APP / "favicon.ico"
    frames[0].save(
        ico_path,
        format="ICO",
        sizes=[(s, s) for s in sizes],
        append_images=frames[1:],
    )
    print("wrote", ico_path)

    plate(512, pad_ratio=0.14).save(PUBLIC / "aa-favicon-navy.png", optimize=True)
    print("wrote", PUBLIC / "aa-favicon-navy.png")

    preview = plate(128, pad_ratio=0.16)
    preview_path = PUBLIC / "favicon-current-preview.png"
    preview.save(preview_path, optimize=True)
    print("wrote", preview_path)


if __name__ == "__main__":
    main()
