"""assets/raw/<id>.(png|jpg|webp) dosyalarını kesip boyutlandırarak manifestteki yola koyar. Gerekli: pip install pillow numpy"""
import json, pathlib
import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent


def cutout(im, low=40, span=150):
    a = np.asarray(im.convert("RGBA")).astype(np.float32).copy()
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # Macentalık: kırmızı ve mavinin ikisi de yeşilden ne kadar yüksek
    key = np.clip((np.minimum(r, b) - g - low) / span, 0, 1)
    # Kenarlardaki macenta yansımasını al
    spill = np.maximum(np.minimum(r, b) - g, 0) * (key > 0)
    a[..., 0] -= spill
    a[..., 2] -= spill
    a[..., 3] *= 1 - key
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA")


def cover(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.resize((max(w, round(im.width * s)), max(h, round(im.height * s))), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def fit(im, w, h, bottom):
    box = im.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox()
    if not box:
        raise ValueError("kesimden sonra görsel boş kaldı")
    im = im.crop(box)
    s = min(w / im.width, h / im.height)
    im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    out = Image.new("RGBA", (w, h))
    out.paste(im, ((w - im.width) // 2, h - im.height if bottom else (h - im.height) // 2))
    return out


def main():
    defs = {a["id"]: a for a in json.loads((ROOT / "assets/manifest.json").read_text("utf8"))["assets"]}
    for f in sorted((ROOT / "assets/raw").iterdir()):
        if f.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
            continue
        a = defs.get(f.stem)
        if not a:
            print(f"ATLANDI  {f.name}: manifestte böyle bir id yok")
            continue
        w, h = map(int, a["size"].split("x"))
        try:
            im = Image.open(f)
            if a["background"] == "opaque":
                im = cover(im.convert("RGB"), w, h)
            else:
                # Portrelerde mor kumaş korunur; nesnelerde su ve yaprak kenarı daha sıkı temizlenir
                if im.mode != "RGBA" or im.getextrema()[3][0] == 255:  # tablodan kesilenler zaten saydam
                    im = cutout(im, 10, 90) if a["category"] == "my_map_prop" else cutout(im)
                # Tek portreler ve avatar katmanları hizalı kalır; nesneler ve tablodan gelen kişiler kırpılıp sığdırılır
                sheet_person = a["category"] == "character" and im.height > im.width * 1.5
                im = fit(im, w, h, a["category"] == "my_map_prop" or sheet_person) if a["category"] in ("hidden_item", "my_map_prop") or sheet_person else cover(im, w, h)
            out = ROOT / a["file_path"]
            out.parent.mkdir(parents=True, exist_ok=True)
            im.save(out, quality=90)
            print(f"TAMAM    {f.name} -> {a['file_path']}")
        except Exception as e:
            print(f"HATA     {f.name}: {e}")


if __name__ == "__main__":
    main()
