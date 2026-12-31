"""assets/raw/sheets/ içindeki baş ve kıyafet tablolarını aynı tuvale hizalar -> public/assets/player/*.webp
Tüm katmanlar aynı 560x560 tuvaldedir: boyun bitişi (280, 370). Gerekli: pillow numpy"""
import pathlib
import sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW, OUT = ROOT / "assets/raw/sheets", ROOT / "public/assets/player"
S, NX, NY = 560, 280, 370
COMMON = "hair_short hair_wavy hair_curly hair_bun hair_buzz hair_ponytail hair_braids hair_long hair_silver hair_undercut hair_pixie hair_blonde".split()
# Yere kadar inen etekler: dokunma. Bilek boyu etekler: altındaki ayaklığı sil
LONG = {"gown", "abaya", "blue", "kaftan", "satin"}
STANDS = {"cape", "cardigan", "pinafore", "jumper", "pleat", "shirtdress"}
HIJABS = "black white grey beige sky olive mustard rust lilac teal stripe check floral silver pearl gold".split()
# tablo, saçlar, ölçek, boyun bitişi (y), yarı boyun, yakadaki yarı boyun
HEADS = [(1, COMMON + "hijab_cream hijab_navy hijab_emerald hijab_pattern".split(), 0.80, 436, 60, 48),
         (2, COMMON + "beard_full beard_bald beard_moustache beard_grey".split(), 0.63, 488, 92, 50),
         (3, ["hijab_" + h for h in HIJABS], 0.80, 436, 60, 48)]
OUTFITS = [(1, "trench patrol denim knit tunic sport leather winter".split()),
           (2, "linen abaya velvet gown night royal hoodie tweed".split()),
           (3, "sage blue kaftan cape check utility cardigan satin".split()),
           (4, "pinafore jumper pleat shirtdress camel longvest blazer power".split())]

# Yakada görünen iç gömlek rengi (yoksa kırık beyaz)
TINT = {"gown": (112, 24, 36), "abaya": (44, 42, 48), "leather": (88, 94, 100), "sport": (236, 240, 238), "patrol": (120, 128, 138), "velvet": (238, 228, 206)}


def grow(m, n):
    return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * n + 1))) > 127


def key(im):
    """Köşedeki düz zemin rengini siler. Yarı saydamlık yalnız zemine komşu kenarda oluşur, iç renkler değişmez."""
    a = np.asarray(im.convert("RGB")).astype(np.float32)
    bg = np.median(np.concatenate([a[:6].reshape(-1, 3), a[:, :6].reshape(-1, 3)]), axis=0)
    d = np.abs(a - bg).max(2)
    edge = grow(d < 45, 3)
    al = np.where(edge, np.clip((d - 45) / 75, 0, 1), 1)[..., None]
    rgb = np.where(al > 0.02, (a - (1 - al) * bg) / np.maximum(al, 0.02), 0)
    near = grow(d < 45, 7)
    spill = np.where(near, np.maximum(np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1], 0), 0)
    rgb[..., 0] -= spill
    rgb[..., 2] -= spill
    return np.clip(np.concatenate([rgb, al * 255], 2), 0, 255)


def shirt(c, cx, cy, tint, seeds):
    """Yakadan görünen manken kumaşını iç gömleğe çevirir"""
    x0, y0 = int(cx - 110), int(cy - 60)
    box = Image.fromarray(c[y0:y0 + 560, x0:x0 + 220, :3].astype(np.uint8), "RGB")
    base = np.asarray(box).astype(int)
    m = np.zeros(base.shape[:2], bool)
    for dx in seeds:
        # Dikiş çizgisi veya gölgeye denk gelmesin: çevredeki en açık noktadan başla
        xs, ys = np.arange(110 + dx - 6, 110 + dx + 7), np.arange(56, 84)
        spot = base[np.ix_(ys, xs)].sum(2)
        j, i = np.unravel_index(spot.argmax(), spot.shape)
        seed = base[ys[j], xs[i]]
        if not (seed[0] > 165 and 25 < seed[0] - seed[2] < 110):  # keten rengi değil
            continue
        t = box.copy()
        ImageDraw.floodfill(t, (int(xs[i]), int(ys[j])), (0, 255, 0), thresh=95)
        m |= (np.asarray(t) != base).any(2)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(5))) > 127
    lum = np.clip(base.mean(2) / 190, 0.25, 1.08)[..., None]
    part = c[y0:y0 + 560, x0:x0 + 220]
    part[..., :3] = np.where(m[..., None], np.clip(np.array(tint) * lum, 0, 255), part[..., :3])


def place(a, scale, cx, cy):
    """(cx, cy) noktası tuvaldeki boyun noktasına gelsin"""
    im = Image.fromarray(a.astype(np.uint8), "RGBA")
    return im.transform((S, S), Image.AFFINE, (1 / scale, 0, cx - NX / scale, 0, 1 / scale, cy - NY / scale), Image.BICUBIC)


def unpole(im):
    """Bacakların arasındaki manken direğini ve ayaklığını siler"""
    a = np.asarray(im).copy()
    al = a[..., 3] > 60
    for y in range(420, 900):
        # direk: ortada, iki yanı boş ince şerit
        x0 = x1 = 165
        while x0 > 145 and al[y, x0]: x0 -= 1
        while x1 < 185 and al[y, x1]: x1 += 1
        if 3 < x1 - x0 < 30 and x0 > 145 and x1 < 185:
            a[y, x0 - 1:x1 + 2, 3] = 0
    c = a[..., :3].astype(int)
    a[828:882, 137:193, 3] = 0  # ayaklık: iki ayağın arasındaki boşluk
    # bacak arasında kalan zemin gölgesi
    pink = (c[..., 0] > 95) & (c[..., 1] < 70) & (c[..., 0] - c[..., 1] > 65)
    pink[:440] = pink[:, :140] = pink[:, 191:] = False
    a[..., 3][grow(pink, 1)] = 0
    return Image.fromarray(a, "RGBA")


def bodies(n, names):
    """Boydan kıyafetler: 330x924 kutu, boyun bitişi (165, 118)"""
    sheet = key(Image.open(RAW / f"bodies_{n}.jpg"))
    k = sheet.shape[1] / 2688
    solid = sheet[..., 3] > 128
    top = np.where(solid.sum(1) > 20)[0][0]
    row = np.where(solid[top + int(30 * k)])[0]  # askı uçları boyunların tam ortasında
    pegs = [g for g in np.split(row, np.where(np.diff(row) > 40)[0] + 1)]
    assert len(pegs) == 8, f"{n}: 8 figure expected, got {len(pegs)}"
    mask = Image.fromarray((solid * 255).astype(np.uint8))
    for g, o in zip(pegs, names):
        cx = (g[0] + g[-1]) / 2
        # Etekler komşu sütuna taşabilir: sütunla değil, bağlı bölgeyle ayır
        m = mask.copy()
        ImageDraw.floodfill(m, (int(cx), int(top + 30 * k)), 77)
        own = grow(np.asarray(m) == 77, 2)
        x0, x1 = max(0, int(cx - 240 * k)), int(cx + 240 * k)
        c = sheet[:, x0:x1].copy()
        c[..., 3] *= own[:, x0:x1]
        im = Image.fromarray(c.astype(np.uint8), "RGBA")
        im = im.transform((330, 924), Image.AFFINE, (k, 0, cx - x0 - 165 * k, 0, k, top), Image.BICUBIC)
        if o in STANDS:  # etek altında yalnız direk ve ayaklık görünür
            a = np.asarray(im).copy()
            a[798:882, 139:191, 3] = 0
            im = Image.fromarray(a, "RGBA")
        elif o not in LONG:
            im = unpole(im)
        im.save(OUT / f"body_{o}.webp", quality=90)


def view_bodies(view, n, names):
    """Yan (sağa adım) ve arka görünüş: 460x924 kutu, boyun ortası x=230, yer çizgisi alt kenar"""
    sheet = key(Image.open(RAW / f"{view}_{n}.jpg"))
    H, W = sheet.shape[:2]
    k = W / 2688
    solid = sheet[..., 3] > 128
    # Figürleri 1/4 boyutlu maskede ayır (hızlı), sonra büyütüp gerçek maskeyle kesiştir
    small = Image.fromarray((solid[: H // 4 * 4, : W // 4 * 4].reshape(H // 4, 4, W // 4, 4).mean((1, 3)) > 0.6).astype(np.uint8) * 255)
    row, figs = int(H // 4 * 0.39), []
    for x in range(W // 4):
        if small.getpixel((x, row)) != 255:
            continue
        ImageDraw.floodfill(small, (x, row), 77)
        m = np.asarray(small) == 77
        small.paste(0, mask=Image.fromarray(m.astype(np.uint8) * 255))
        if m.sum() > 2500 * k * k:
            big = np.zeros(solid.shape, bool)
            big[: H // 4 * 4, : W // 4 * 4] = m.repeat(4, 0).repeat(4, 1)
            figs.append(grow(big, 4) & solid)
    if len(figs) != 8:
        raise SystemExit(f"{view}_{n}: 8 figure expected, got {len(figs)}")
    (OUT / view).mkdir(exist_ok=True)
    for own, o in zip(figs, names):
        rows = np.where(own.sum(1) > 4)[0]
        top, foot = rows[0], rows[-1]
        band = np.where(own[top + int(22 * k)])[0]
        cx = (band[0] + band[-1]) / 2 + (28 * k if o == "winter" and view == "side" else 0)
        x0 = max(0, int(cx - 300 * k))
        c = sheet[:, x0:int(cx + 300 * k)].copy()
        c[..., 3] *= grow(own, 2)[:, x0:int(cx + 300 * k)]
        im = Image.fromarray(c.astype(np.uint8), "RGBA")
        im.transform((460, 924), Image.AFFINE, (k, 0, cx - x0 - 230 * k, 0, k, foot - 921 * k), Image.BICUBIC).save(OUT / view / f"body_{o}.webp", quality=90)


# tablo -> (saç listesi, ölçek, boyun bitişi, boyun ortası x)
VIEW_HEADS = {"side": {1: (0.80, 440, 222), 2: (0.63, 474, 220), 3: (0.80, 440, 222)}, "back": {1: (0.80, 436, 256), 2: (0.63, 450, 256), 3: (0.80, 436, 256)}}


def view_heads(view, n, hairs):
    sheet = key(Image.open(RAW / f"h{view}_{n}.jpg"))
    q = sheet.shape[0] // 4
    scale, neck, cx = VIEW_HEADS[view][n]
    yy, xx = np.mgrid[0:q, 0:q]
    (OUT / view).mkdir(exist_ok=True)
    for i, h in enumerate(hairs):
        c = sheet[q * (i // 4):q * (i // 4 + 1), q * (i % 4):q * (i % 4 + 1)].copy()
        if not h.startswith("hijab_"):
            r, g, b = c[..., 0], c[..., 1], c[..., 2]
            skin = (r > 90) & (r - b > 35) & (r > g) & (g > b * 0.9)
            c[..., 3] *= 1 - np.clip(yy - (neck + 6 - ((xx - cx) / 20.0) ** 2), 0, 3) / 3 * skin
        c[..., 3] *= np.clip((q - 4 - yy) / 20, 0, 1)
        if view == "back" and n == 1 and h in ("hair_short", "hair_bun", "hair_buzz", "hair_silver", "hair_undercut", "hair_pixie", "hair_blonde", "hair_ponytail"):
            c[..., 3] *= ~((yy > neck - 34) & (np.abs(xx - cx) > 62))  # çizimde kalan omuz çizgisi
        place(c, scale, cx, neck).save(OUT / view / f"head_{2 if n == 2 else 1}_{h}.webp", quality=92)


def heads(n, hairs, scale, neck, half, fit_to):
    """neck: boynun bittiği satır, half: çizimdeki yarı boyun genişliği, fit_to: yakada olması gereken yarı genişlik"""
    sheet = key(Image.open(RAW / f"heads_{n}.jpg"))
    q = sheet.shape[0] // 4
    yy, xx = np.mgrid[0:q, 0:q]
    # Çeneden yakaya doğru boynu incelt
    t = np.clip((np.arange(q) - (neck - 60)) / 45, 0, 1)
    squeeze = 1 + (half / (fit_to / scale) - 1) * t * t * (3 - 2 * t)
    src = np.clip(np.rint(q / 2 + (xx - q / 2) * squeeze[:, None]), 0, q - 1).astype(int)
    for i, h in enumerate(hairs):
        c = sheet[q * (i // 4):q * (i // 4 + 1), q * (i % 4):q * (i % 4 + 1)].copy()
        if not h.startswith("hijab_"):
            c = c[yy, src]
            r, g, b = c[..., 0], c[..., 1], c[..., 2]
            skin = (r > 90) & (r - b > 35) & (r > g) & (g > b * 0.9)
            dx = np.abs(xx - q / 2) * squeeze[:, None] / half
            line = np.where(dx < 1.06, neck + 4 - 26 * dx ** 2, neck - 48)  # yuvarlak yaka, omuzlar dışarıda
            hairy = h in ("hair_braids", "hair_long")
            cut = np.clip(yy - line, 0, 2) / 2
            c[..., 3] *= 1 - cut * (skin | (not hairy))
            c[..., 3] *= np.clip((q - 6 - yy) / 26, 0, 1)
        place(c, scale, q / 2, neck).save(OUT / f"head_{2 if n == 2 else 1}_{h}.webp", quality=92)


# Yüz parçaları tablosu: satır = parça, sütun = 4 seçenek. Kutu: hücrede (x0, y0, x1, y1), kenarı yumuşar
PARTS = {1: {"eyes": (166, 214, 346, 270), "brows": (172, 182, 340, 226), "nose": (218, 236, 294, 322), "mouth": (206, 318, 306, 366)},
         2: {"eyes": (168, 236, 346, 276), "brows": (152, 204, 360, 243), "nose": (214, 252, 298, 334), "mouth": (200, 338, 312, 382)}}


def parts(n):
    sheet = np.asarray(Image.open(RAW / f"parts_{n}.jpg").convert("RGB")).astype(np.float32)
    q = sheet.shape[0] // 4
    _, _, scale, neck, _, _ = HEADS[n - 1]
    (OUT / "parts").mkdir(exist_ok=True)
    for r, name in enumerate(("eyes", "brows", "nose", "mouth")):
        x0, y0, x1, y1 = PARTS[n][name]
        mask = Image.new("L", (q, q))
        ImageDraw.Draw(mask).rounded_rectangle((x0 + 7, y0 + 6, x1 - 7, y1 - 6), 14, fill=255)
        mask = np.asarray(mask.filter(ImageFilter.GaussianBlur(5))).astype(np.float32)
        for c in range(4):
            cell = np.dstack([sheet[q * r:q * (r + 1), q * c:q * (c + 1)], mask])
            place(cell, scale, q / 2, neck).save(OUT / "parts" / f"{name}_{n}_{c + 1}.webp", quality=92)


def tones():
    """Ten rengi maskeleri: her baş, aynı yüzün kazınmış saçlı haliyle karşılaştırılır; onunla aynı kalan ten pikselleri maskedir"""
    def load(f):
        return np.asarray(Image.open(f).convert("RGBA").resize((280, 280), Image.LANCZOS)).astype(np.float32)

    def warm(a):
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        return (a[..., 3] > 200) & (r > 110) & (r > g) & (g > b) & (r - b > 25)

    for folder in (OUT, OUT / "side", OUT / "back"):
        for n in (1, 2):
            base = folder / f"head_{n}_hair_buzz.webp"
            if not base.exists():
                continue
            ref = load(base)
            skin = warm(ref)
            skin[:112] &= ref[:112, :, 0] > 165  # kazınmış saçın gölgesi ten değil
            scarf = folder / "head_1_hijab_navy.webp"
            opening = warm(load(scarf)) if n == 1 and scarf.exists() else skin  # şalın yüz açıklığı
            for f in folder.glob(f"head_{n}_*.webp"):
                a = load(f)
                same = np.abs(a[..., :3] - ref[..., :3]).max(2) < 34
                if "_hijab_" in f.name:
                    same &= grow(opening, 2)
                ok = skin & warm(a) & same
                m = Image.fromarray((ok * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.MinFilter(17)).filter(ImageFilter.GaussianBlur(1.3))
                out = np.zeros((280, 280, 4), np.uint8)
                out[..., 3] = np.minimum(np.asarray(m), a[..., 3])
                # Kapanan boşluklara göz akı, saç ve koyu çizgi girmesin
                far = (np.abs(a[..., :3] - ref[..., :3]).max(2) > 60) & ~warm(a) & (a[..., :3].mean(2) > 100)
                white = (a[..., :3].min(2) > 185) & (a[..., 0] - a[..., 2] < 28)
                drop = far | white | (~grow(opening, 3) if "_hijab_" in f.name else False)
                out[..., 3] = np.where(drop, 0, out[..., 3])
                d = OUT / "tone" / folder.relative_to(OUT)
                d.mkdir(parents=True, exist_ok=True)
                Image.fromarray(out, "RGBA").save(d / f.name, quality=80)


def tops(n, names):
    sheet = key(Image.open(RAW / f"outfits_{n}.jpg"))
    k = sheet.shape[1] / 2688
    for i, o in enumerate(names):
        cx, cy = (390 + 637 * (i % 4)) * k, (236 + 714 * (i // 4)) * k
        x0, x1 = max(0, int(cx - 318 * k)), int(cx + 318 * k)
        y0, y1 = (0, int(752 * k)) if i < 4 else (int(766 * k), sheet.shape[0])
        c = sheet[y0:y1, x0:x1].copy()
        cx, cy = cx - x0, cy - y0
        if o in TINT or o in ("trench", "patrol", "denim", "tunic", "sport", "leather", "winter", "velvet", "tweed"):
            shirt(c, cx, cy, TINT.get(o, (232, 230, 224)), (-16, 16) if o == "trench" else (-34, -16, 16, 34))
        place(c, 1 / k, cx, cy).save(OUT / f"outfit_{o}.webp", quality=92)


# Aksesuar: genişlik, kadın yüzünde alt kenar (şapka) veya merkez (gözlük) yüksekliği
EXTRAS = [("hat_beanie", 204, 184), ("hat_fedora", 276, 178), ("hat_beret", 224, 170),
          ("glasses_round", 148, 216), ("glasses_square", 150, 216), ("glasses_sun", 152, 220)]


def extras():
    sheet = key(Image.open(RAW / "extras.jpg"))
    h, w = sheet.shape[0] // 2, sheet.shape[1] // 3
    for i, (o, width, y) in enumerate(EXTRAS):
        c = sheet[h * (i // 3):h * (i // 3 + 1), w * (i % 3):w * (i % 3 + 1)]
        c = c[int(h * 0.12) if i > 2 else 0:]  # üst sıradan taşan çizgiler
        ys, xs = np.where(c[..., 3] > 60)
        im = Image.fromarray(c[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(np.uint8), "RGBA")
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        out = Image.new("RGBA", (S, S))
        out.paste(im, (NX - width // 2, y - (im.height if o.startswith("hat") else im.height // 2)))
        out.save(OUT / f"{o}.webp", quality=92)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = [(heads, a) for a in HEADS if (RAW / f"heads_{a[0]}.jpg").exists()] + [(tops, a) for a in OUTFITS if (RAW / f"outfits_{a[0]}.jpg").exists()]
    jobs += [(bodies, a) for a in OUTFITS if (RAW / f"bodies_{a[0]}.jpg").exists()]
    for v in ("side", "back"):
        jobs += [(view_bodies, (v, *a)) for a in OUTFITS if (RAW / f"{v}_{a[0]}.jpg").exists()]
        jobs += [(view_heads, (v, a[0], a[1])) for a in HEADS if (RAW / f"h{v}_{a[0]}.jpg").exists()]
    jobs += [(parts, (n,)) for n in PARTS if (RAW / f"parts_{n}.jpg").exists()]
    if (RAW / "extras.jpg").exists():
        jobs.append((extras, ()))
    if only := sys.argv[1:]:  # örnek: build_avatar.py heads_3 bodies_4
        jobs = [(f, a) for f, a in jobs if (f"{'h' if f is view_heads else ''}{a[0]}_{a[1]}" if f in (view_bodies, view_heads) else f.__name__.replace("tops", "outfits") + (f"_{a[0]}" if a else "")) in only]
    with ProcessPoolExecutor(max_workers=3) as pool:
        for f in [pool.submit(fn, *a) for fn, a in jobs]:
            f.result()
    if not sys.argv[1:] or "tones" in sys.argv:
        tones()
    print("avatar layers ready")


if __name__ == "__main__":
    main()
