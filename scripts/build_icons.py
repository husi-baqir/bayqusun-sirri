"""Uygulama ikonları: public/assets/items/ui_logo.webp -> public/icons/*.png"""
import pathlib
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public/icons"
logo = Image.open(ROOT / "public/assets/items/ui_logo.webp").convert("RGBA")
logo = logo.crop(logo.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox())


def tile(size, part, rounded=False):
    """Koyu ceviz zemin üstünde logo; part = logonun kapladığı oran"""
    s = size * 2
    base = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    wood = Image.composite(Image.new("RGBA", (s, s), (24, 14, 9, 255)), Image.new("RGBA", (s, s), (94, 58, 34, 255)), Image.radial_gradient("L").resize((s, s)))
    mask = Image.new("L", (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, s - 1, s - 1), int(s * 0.2) if rounded else 0, fill=255)
    base.paste(wood, (0, 0), mask)
    w = int(s * part)
    im = logo.resize((w, int(w * logo.height / logo.width)), Image.LANCZOS)
    base.alpha_composite(im, ((s - w) // 2, (s - im.height) // 2))
    return base.resize((size, size), Image.LANCZOS)


OUT.mkdir(parents=True, exist_ok=True)
tile(192, 0.94, True).save(OUT / "icon-192.png")
tile(512, 0.94, True).save(OUT / "icon-512.png")
tile(512, 0.72).save(OUT / "maskable-512.png")
tile(180, 0.9).convert("RGB").save(OUT / "apple-180.png")
logo.resize((64, 64), Image.LANCZOS).save(OUT / "icon-64.png")
