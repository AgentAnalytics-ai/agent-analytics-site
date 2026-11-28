"""Bake Agent Analytics A onto navy #101C37 plates for favicon / app icons."""
from pathlib import Path

from PIL import Image, ImageDraw

NAVY = (16, 28, 55, 255)  # #101C37
ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "images" / "aa-favicon-a.png"
APP = ROOT / "src" / "app"
PUBLIC = ROOT / "public" / "images"

mark = Image.open(SRC).convert("RGBA")


def plate(size: int, radius_ratio: float = 0.22, pad_ratio: float = 0.14) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    r = int(size * radius_ratio)
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=r, fill=NAVY)

    pad = int(size * pad_ratio)
    inner = size - pad * 2
    mw, mh = mark.size
    scale = min(inner / mw, inner / mh)
    nw, nh = max(1, int(mw * scale)), max(1, int(mh * scale))
    resized = mark.resize((nw, nh), Image.Resampling.LANCZOS)
    x = (size - nw) // 2
    y = (size - nh) // 2
    canvas.alpha_composite(resized, (x, y))
    return canvas


def main() -> None:
    icon512 = plate(512)
    icon512.save(APP / "icon.png", optimize=True)
    print("wrote", APP / "icon.png")

    apple = plate(180, radius_ratio=0.22, pad_ratio=0.16).convert("RGB")
    apple.save(APP / "apple-icon.png", optimize=True)
    print("wrote", APP / "apple-icon.png")

    sizes = [16, 32, 48]
    frames = [plate(s, radius_ratio=0.2, pad_ratio=0.12) for s in sizes]
    ico_path = APP / "favicon.ico"
    frames[0].save(
        ico_path,
        format="ICO",
        sizes=[(s, s) for s in sizes],
        append_images=frames[1:],
    )
    print("wrote", ico_path)

    plate(512).save(PUBLIC / "aa-favicon-navy.png", optimize=True)
    print("wrote", PUBLIC / "aa-favicon-navy.png")


if __name__ == "__main__":
    main()
