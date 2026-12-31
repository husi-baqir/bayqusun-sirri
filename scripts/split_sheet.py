"""Izgara halindeki tek görseli parçalara ayırır; sınırları nesnelerin arasındaki boşluğa kaydırır, zemini siler.
Kullanım: python scripts/split_sheet.py <görsel> <sütun> <satır> <id> <id> ...   -> assets/raw/<id>.png (atlanacak hücre için -)"""
import pathlib, sys
import numpy as np
from PIL import Image
from build_avatar import key

ROOT = pathlib.Path(__file__).resolve().parent.parent
src, cols, rows, *ids = sys.argv[1:]
cols, rows = int(cols), int(rows)
if len(ids) != cols * rows:
    sys.exit(f"{cols * rows} id gerekli, {len(ids)} verildi")
sheet = key(Image.open(src)).astype("uint8")
H, W = sheet.shape[:2]


def cuts(weight, n):
    """Her sınırı, çevresindeki en boş çizgiye taşı"""
    size, out = len(weight), [0]
    for i in range(1, n):
        mid, r = size * i // n, size // n // 4
        part = weight[mid - r:mid + r]
        best = np.where(part == part.min())[0]
        out.append(mid - r + int(best[np.abs(best - r).argmin()]))
    return out + [size]


solid = sheet[..., 3] > 40
ys = cuts(solid.sum(1), rows)
for r in range(rows):
    xs = cuts(solid[ys[r]:ys[r + 1]].sum(0), cols)
    for c in range(cols):
        name = ids[r * cols + c]
        if name != "-":
            Image.fromarray(sheet[ys[r]:ys[r + 1], xs[c]:xs[c + 1]], "RGBA").save(ROOT / f"assets/raw/{name}.png")
