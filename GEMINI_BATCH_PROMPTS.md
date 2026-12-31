# Gemini toplu görsel istemleri

> Otomatik üretilir (`npm run assets`). İstemlerin kaynağı: `scripts/asset-defs.mjs`

## Nasıl kullanılır

1. İstemleri aşağıdaki sırayla üret. **İlk görsel `scene_antique_shop` stil referansıdır**; beğenmeden diğerlerine geçme.
2. Her istemde yazan **Referans** görselini Gemini'ye ekle ve istemin başına şu cümleyi koy:
   `Use the attached image only as a reference for art style, line weight, palette and light direction. Do not copy its content.`
3. `head_*` ve `outfit_*` tek tek değil tablo halinde üretilir (baş: 4x4, kıyafet: 4x2), `assets/raw/sheets/` içine konur ve `python scripts/build_avatar.py` ile hizalanır. Şapka ve gözlükte 2. adımdaki cümle yerine şunu kullan:
   `Match the attached image exactly in canvas, scale, head position and camera so that the new layer aligns with it.`
4. En-boy oranını Gemini'de istemdeki değere ayarla.
5. Sonucu `assets/raw/<id>.png` olarak kaydet (jpg ve webp de olur), sonra `npm run import-art` çalıştır. Boyutlandırma, kesme ve doğru klasöre koyma otomatiktir.

## Tutarlılık kuralları

- **Kamera:** sahne = göz hizası, portre = düz karşıdan bel üstü, nesne = 30° üstten, My Map = sabit 2:1 izometrik.
- **Işık:** her zaman sol üstten.
- **Kesme:** `transparent_cutout` görseller düz macenta (#FF00FF) zeminde istenir, çünkü görsel modeller gerçek saydamlığı güvenilir vermez. Macenta içe aktarırken silinir.
- **Metin yok:** görselde yazı, sayı veya logo çıkarsa yeniden üret.

## Sahneler

### [x] scene_antique_shop (Antikacı dükkânı)

- Kaydet: `assets/raw/scene_antique_shop.png` → `public/assets/scenes/scene_antique_shop.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `none`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Crime scene: interior of a cluttered old antique shop on a rainy night. Tall walnut shelves on the left and right walls, a glass display counter in the middle, a persian rug on the floor, an overturned chair, a grandfather clock, brass lamps, framed landscape paintings, rain streaking down the shop window at the back. Dense layered foreground, midground and background, with clear flat resting surfaces on shelves, counter, rug and floor for objects to be placed later. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_theatre (Makyaj odası)

- Kaydet: `assets/raw/scene_theatre.png` → `public/assets/scenes/scene_theatre.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A theatre star dressing room at night: a large mirror framed with warm bulbs above a make-up table on the left, a rack of stage costumes on the right, a folding screen, a worn chaise longue, a red carpet, a door to the dark backstage. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_desk (Masa arka planı)

- Kaydet: `assets/raw/ui_desk.png` → `public/assets/scenes/ui_desk.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A detective desk seen straight from above at night: walnut planks, a large empty worn green leather pad in the centre, brass lamp, cup, pen and blank papers only at the edges. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_board (Mantar pano)

- Kaydet: `assets/raw/ui_board.png` → `public/assets/scenes/ui_board.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A cork investigation board seen straight from the front, dark wooden frame, empty centre, a few brass pins, blank scraps and red string at the edges. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_hotel (Otel lobisi)

- Kaydet: `assets/raw/scene_hotel.png` → `public/assets/scenes/scene_hotel.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. The lobby of a grand old hotel at night: reception desk, revolving door, luggage trolley, velvet armchairs, birdcage elevator, staircase. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_circus (Sirk çadırı)

- Kaydet: `assets/raw/scene_circus.png` → `public/assets/scenes/scene_circus.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Inside an old circus tent after the show: sandy ring, striped canvas, magician box, cannon, warm bulbs. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_metro (Metro istasyonu)

- Kaydet: `assets/raw/scene_metro.png` → `public/assets/scenes/scene_metro.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An old underground metro station at midnight: arched tiled ceiling, stopped vintage train, benches, ticket booth. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_dig (Kazı kampı)

- Kaydet: `assets/raw/scene_dig.png` → `public/assets/scenes/scene_dig.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An archaeological dig camp in the desert at sunset: tents, trench with columns and a statue head, tables, jeep. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_cabin (Dağ kulübesi)

- Kaydet: `assets/raw/scene_cabin.png` → `public/assets/scenes/scene_cabin.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Inside a snowed-in mountain cabin at night: stone fireplace, log walls, table, rocking chair, fur rug. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_street (Yağmurlu sokak)

- Kaydet: `assets/raw/scene_street.png` → `public/assets/scenes/scene_street.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An old city street at night in the rain: wet cobblestones, a parked vintage car, a closed kiosk, street lamps, a cafe terrace on the right. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_train (Yemekli vagon)

- Kaydet: `assets/raw/scene_train.png` → `public/assets/scenes/scene_train.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. The dining car of a luxurious old night train with an open aisle, brass lamps, set tables, snowy mountains outside. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_harbor (Sisli liman)

- Kaydet: `assets/raw/scene_harbor.png` → `public/assets/scenes/scene_harbor.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A foggy harbour quay at night: moored fishing boat, ropes, crates, barrels, a crane, a lighthouse beam. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_museum (Müze salonu)

- Kaydet: `assets/raw/scene_museum.png` → `public/assets/scenes/scene_museum.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A grand museum hall at night: marble floor, statues, glass cases, a dinosaur skeleton, moonlight from a skylight. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_park (Şehir parkı)

- Kaydet: `assets/raw/scene_park.png` → `public/assets/scenes/scene_park.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A city park at dawn in autumn: bandstand, benches, a pond with a small bridge, fallen leaves, iron lamps. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_office (Dedektif bürosu)

- Kaydet: `assets/raw/scene_office.png` → `public/assets/scenes/scene_office.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A detective bureau office at night: heavy desk with a green banker lamp, a cork board with blank pinned photographs and red string, filing cabinets, blinds with street light stripes. Slightly soft background, empty centre for a character. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_interrogation (Sorgu odası)

- Kaydet: `assets/raw/scene_interrogation.png` → `public/assets/scenes/scene_interrogation.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An interrogation room with teal concrete walls, a steel table, one hanging lamp with a warm cone of light and a dark one-way mirror. Empty centre for a character. Camera: eye-level wide establishing shot, 35mm lens look, straight horizon, deep focus, everything sharp. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_backyard (Arka bahçe)

- Kaydet: `assets/raw/scene_backyard.png` → `public/assets/scenes/scene_backyard.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A large neglected back garden with a wooden deck, a round pond pit and a soil plot, brick walls and hedges. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_house (Evin içi)

- Kaydet: `assets/raw/scene_house.png` → `public/assets/scenes/scene_house.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. The large empty living room of an old brick townhouse, cutaway view, worn wooden floor, fireplace and tall windows. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] scene_garden (Bahçe (My Map))

- Kaydet: `assets/raw/scene_garden.png` → `public/assets/scenes/scene_garden.webp`
- Oran: 16:9 · Hedef: 1920x1080 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game map of a neglected walled garden behind an old brick townhouse in daylight. A diamond-shaped paved courtyard fills the centre, its corners at the top, right, bottom and left of the frame. Weeds and fallen leaves around the edges, low stone walls, the house facade and steps at the top left. Three EMPTY prepared places: a round bare foundation in the middle of the courtyard, a rectangular bare patch on its left side, a round soil bed on its right side. No furniture, no fountain, no trees inside the courtyard. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. No people. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

## Karakterler ve avatar katmanları

### [x] char_leyla (Leyla Demir)

- Kaydet: `assets/raw/char_leyla.png` → `public/assets/characters/char_leyla.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Police partner, a confident woman of 32 with olive skin, a dark wavy shoulder-length bob, a small scar through the left eyebrow, a rust-coloured leather jacket over a teal shirt, a plain badge on her belt, a wry half smile. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_cemal (Cemal Arıkan)

- Kaydet: `assets/raw/char_cemal.png` → `public/assets/characters/char_cemal.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Antique dealer, a dignified man of 68 with silver swept-back hair, a trimmed white beard, round brass spectacles, a burgundy cardigan over a cream shirt, a jeweller loupe on a cord, a kind tired gaze. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_nermin (Nermin Arıkan)

- Kaydet: `assets/raw/char_nermin.png` → `public/assets/characters/char_nermin.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Murder suspect, an elegant woman of 41 with an auburn low chignon, sharp cheekbones, a plum wool dress with a high collar, a small silver owl pin on the collar, arms crossed, a guarded look. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_viktor (Viktor Sayan)

- Kaydet: `assets/raw/char_viktor.png` → `public/assets/characters/char_viktor.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Murder suspect, a stout collector of 57 with a bald head, a thick grey moustache, a mustard checked suit, a silver owl pin on the lapel, a pipe in his right hand, a condescending look. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_denizci (Rıza Demirkan)

- Kaydet: `assets/raw/char_denizci.png` → `public/assets/characters/char_denizci.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a bearded sailor of 48 in a navy knit sweater and cap. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_dul (Mualla Seren)

- Kaydet: `assets/raw/char_dul.png` → `public/assets/characters/char_dul.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: an elegant widow of 55 in a black dress with pearls. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_gazeteci (Emre Tunç)

- Kaydet: `assets/raw/char_gazeteci.png` → `public/assets/characters/char_gazeteci.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a young journalist of 29 in a brown jacket with a camera strap. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_doktor (Zeynep Alkan)

- Kaydet: `assets/raw/char_doktor.png` → `public/assets/characters/char_doktor.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a doctor, woman of 42, tied hair, white coat. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_sofor (Hasan Gür)

- Kaydet: `assets/raw/char_sofor.png` → `public/assets/characters/char_sofor.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a taxi driver of 50 with a flat cap, moustache and plaid shirt. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_avukat (Elif Karaca)

- Kaydet: `assets/raw/char_avukat.png` → `public/assets/characters/char_avukat.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a hijab-wearing lawyer, woman of 34, beige hijab, dark green suit. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_asci (Orhan Pala)

- Kaydet: `assets/raw/char_asci.png` → `public/assets/characters/char_asci.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a chef, stout man of 45, white chef jacket. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_kemanci (İrem Solmaz)

- Kaydet: `assets/raw/char_kemanci.png` → `public/assets/characters/char_kemanci.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a violinist, woman of 26, long dark hair, burgundy concert dress. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_profesor (Nevzat Bilge)

- Kaydet: `assets/raw/char_profesor.png` → `public/assets/characters/char_profesor.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a professor of 67, white hair, tweed jacket, bow tie. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_galerici (Lale Ersoy)

- Kaydet: `assets/raw/char_galerici.png` → `public/assets/characters/char_galerici.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a gallery owner, woman of 39, short platinum hair, black turtleneck, big earrings. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_boksor (Cihan Yıldız)

- Kaydet: `assets/raw/char_boksor.png` → `public/assets/characters/char_boksor.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a former boxer of 36, shaved head, grey hoodie. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_hemsire (Sevgi Aydın)

- Kaydet: `assets/raw/char_hemsire.png` → `public/assets/characters/char_hemsire.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person: a nurse of 31, curly brown hair, light blue uniform. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_sihirbaz (Selim Oray)

- Kaydet: `assets/raw/char_sihirbaz.png` → `public/assets/characters/char_sihirbaz.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 44: a magician, thin moustache, purple tailcoat. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_arkeolog (Defne Uçar)

- Kaydet: `assets/raw/char_arkeolog.png` → `public/assets/characters/char_arkeolog.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 37: an archaeologist, woman, sun hat, khaki shirt. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_banker (Kenan Baysal)

- Kaydet: `assets/raw/char_banker.png` → `public/assets/characters/char_banker.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 58: a banker in a grey suit with a gold tie clip. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_muhabir (Meryem Çelik)

- Kaydet: `assets/raw/char_muhabir.png` → `public/assets/characters/char_muhabir.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 30: a hijab-wearing journalist, teal hijab, beige trench coat. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_kondoktor (İsmail Duran)

- Kaydet: `assets/raw/char_kondoktor.png` → `public/assets/characters/char_kondoktor.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 53: a train conductor in a dark blue uniform and cap. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_bale (Nadya Koral)

- Kaydet: `assets/raw/char_bale.png` → `public/assets/characters/char_bale.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 48: a ballet teacher, grey bun, black shawl. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_piyanist (Deniz Akman)

- Kaydet: `assets/raw/char_piyanist.png` → `public/assets/characters/char_piyanist.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 25: a pianist, young man, long black hair, turtleneck. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_yargic (Suzan Erdem)

- Kaydet: `assets/raw/char_yargic.png` → `public/assets/characters/char_yargic.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 60: a judge, woman, short white hair, dark robe. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_rehber (Kemal Taş)

- Kaydet: `assets/raw/char_rehber.png` → `public/assets/characters/char_rehber.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 41: a mountain guide, red beard, orange parka. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_cicekci (Pelin Güneş)

- Kaydet: `assets/raw/char_cicekci.png` → `public/assets/characters/char_cicekci.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 33: a florist, braided brown hair, green apron. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_general (Fahri Tekin)

- Kaydet: `assets/raw/char_general.png` → `public/assets/characters/char_general.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 70: a retired general, white moustache, dark green coat with plain medals. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_modaci (Jale Sönmez)

- Kaydet: `assets/raw/char_modaci.png` → `public/assets/characters/char_modaci.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional person of 45: a fashion designer, black bob, red glasses, white suit. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_selin (Selin Varol)

- Kaydet: `assets/raw/char_selin.png` → `public/assets/characters/char_selin.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional theatre star, a graceful woman of 45 with auburn hair, in an emerald stage gown. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_kerem (Kerem Aksoy)

- Kaydet: `assets/raw/char_kerem.png` → `public/assets/characters/char_kerem.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional theatre director, a man of 52 with swept-back greying hair, black velvet jacket, red silk scarf, silver-handled walking cane, a fresh scratch on his hand. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_derya (Derya Ün)

- Kaydet: `assets/raw/char_derya.png` → `public/assets/characters/char_derya.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional actress, a proud woman of 38 with a dark bob, white coat, red scarf, a small scratch on her hand. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_bulent (Bülent Koç)

- Kaydet: `assets/raw/char_bulent.png` → `public/assets/characters/char_bulent.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional theatre critic, a stout man of 61 with a white goatee and round glasses, grey three-piece suit, red scarf, walking cane, flawless hands. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_melis (Melis Tan)

- Kaydet: `assets/raw/char_melis.png` → `public/assets/characters/char_melis.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A fictional costume designer, a young woman of 27 with short curly hair, denim apron, measuring tape around her neck, plasters on her fingers, no scarf. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] char_tolga (Tolga Kaya)

- Kaydet: `assets/raw/char_tolga.png` → `public/assets/characters/char_tolga.webp`
- Oran: 3:4 · Hedef: 900x1200 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Murder suspect, a lanky apprentice of 24 with messy black curls, light stubble, a stained canvas apron over a grey hoodie, varnish on his fingers, a pipe in his left hand, a nervous look. Camera: straight-on, eye level, 85mm lens look. Framing: waist up, body turned slightly to the left, eyes to the viewer, head top at 8% and hips at the bottom edge of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_short (Kısa)

- Kaydet: `assets/raw/head_1_hair_short.png` → `public/assets/player/head_1_hair_short.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with short dark hair with a side part, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_wavy (Dalgalı)

- Kaydet: `assets/raw/head_1_hair_wavy.png` → `public/assets/player/head_1_hair_wavy.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with chestnut waves, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_curly (Kıvırcık)

- Kaydet: `assets/raw/head_1_hair_curly.png` → `public/assets/player/head_1_hair_curly.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with black curls, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_bun (Topuz)

- Kaydet: `assets/raw/head_1_hair_bun.png` → `public/assets/player/head_1_hair_bun.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a copper high bun, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_buzz (Çok kısa)

- Kaydet: `assets/raw/head_1_hair_buzz.png` → `public/assets/player/head_1_hair_buzz.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a buzz cut, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_ponytail (At kuyruğu)

- Kaydet: `assets/raw/head_1_hair_ponytail.png` → `public/assets/player/head_1_hair_ponytail.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a blonde ponytail, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_braids (Örgülü)

- Kaydet: `assets/raw/head_1_hair_braids.png` → `public/assets/player/head_1_hair_braids.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with dark braids, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_long (Uzun düz)

- Kaydet: `assets/raw/head_1_hair_long.png` → `public/assets/player/head_1_hair_long.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with long straight black hair, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_silver (Gümüş)

- Kaydet: `assets/raw/head_1_hair_silver.png` → `public/assets/player/head_1_hair_silver.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with silver hair, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_undercut (Undercut)

- Kaydet: `assets/raw/head_1_hair_undercut.png` → `public/assets/player/head_1_hair_undercut.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a dark undercut, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_pixie (Kızıl kısa)

- Kaydet: `assets/raw/head_1_hair_pixie.png` → `public/assets/player/head_1_hair_pixie.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a short ginger cut, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hair_blonde (Sarı küt)

- Kaydet: `assets/raw/head_1_hair_blonde.png` → `public/assets/player/head_1_hair_blonde.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with medium blonde hair, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_cream (Krem başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_cream.png` → `public/assets/player/head_1_hijab_cream.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a cream hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_navy (Lacivert başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_navy.png` → `public/assets/player/head_1_hijab_navy.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a navy hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_emerald (Zümrüt başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_emerald.png` → `public/assets/player/head_1_hijab_emerald.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with an emerald hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_pattern (Bordo başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_pattern.png` → `public/assets/player/head_1_hijab_pattern.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a burgundy hijab with a gold border covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_black (Siyah başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_black.png` → `public/assets/player/head_1_hijab_black.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a plain black hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_white (Beyaz başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_white.png` → `public/assets/player/head_1_hijab_white.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a plain white hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_grey (Gri başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_grey.png` → `public/assets/player/head_1_hijab_grey.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a light grey jersey hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_beige (Bej başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_beige.png` → `public/assets/player/head_1_hijab_beige.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a beige chiffon hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_sky (Gök mavisi başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_sky.png` → `public/assets/player/head_1_hijab_sky.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a sky blue hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_olive (Zeytin başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_olive.png` → `public/assets/player/head_1_hijab_olive.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with an olive green hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_mustard (Hardal başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_mustard.png` → `public/assets/player/head_1_hijab_mustard.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a mustard yellow hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_rust (Kiremit başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_rust.png` → `public/assets/player/head_1_hijab_rust.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a rust orange hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_lilac (Lila başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_lilac.png` → `public/assets/player/head_1_hijab_lilac.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a pale lilac hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_teal (Petrol başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_teal.png` → `public/assets/player/head_1_hijab_teal.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a dark teal hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_stripe (Çizgili başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_stripe.png` → `public/assets/player/head_1_hijab_stripe.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a navy and white striped hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_check (Ekose başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_check.png` → `public/assets/player/head_1_hijab_check.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a brown checked hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_floral (Çiçekli başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_floral.png` → `public/assets/player/head_1_hijab_floral.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a cream floral printed hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_silver (Gümüş saten başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_silver.png` → `public/assets/player/head_1_hijab_silver.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a silver satin hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_pearl (İncili başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_pearl.png` → `public/assets/player/head_1_hijab_pearl.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a white hijab with a pearl headband, a hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_1_hijab_gold (Altın işlemeli başörtüsü)

- Kaydet: `assets/raw/head_1_hijab_gold.png` → `public/assets/player/head_1_hijab_gold.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional woman detective, about 28, fair skin, freckles, hazel eyes, with a black gold-embroidered hijab covering hair, ears and neck, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_short (Kısa)

- Kaydet: `assets/raw/head_2_hair_short.png` → `public/assets/player/head_2_hair_short.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with short dark hair with a side part, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_wavy (Dalgalı)

- Kaydet: `assets/raw/head_2_hair_wavy.png` → `public/assets/player/head_2_hair_wavy.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with chestnut waves, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_curly (Kıvırcık)

- Kaydet: `assets/raw/head_2_hair_curly.png` → `public/assets/player/head_2_hair_curly.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with black curls, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_bun (Topuz)

- Kaydet: `assets/raw/head_2_hair_bun.png` → `public/assets/player/head_2_hair_bun.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with a copper high bun, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_buzz (Çok kısa)

- Kaydet: `assets/raw/head_2_hair_buzz.png` → `public/assets/player/head_2_hair_buzz.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with a buzz cut, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_ponytail (At kuyruğu)

- Kaydet: `assets/raw/head_2_hair_ponytail.png` → `public/assets/player/head_2_hair_ponytail.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with a blonde ponytail, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_braids (Örgülü)

- Kaydet: `assets/raw/head_2_hair_braids.png` → `public/assets/player/head_2_hair_braids.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with dark braids, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_long (Uzun düz)

- Kaydet: `assets/raw/head_2_hair_long.png` → `public/assets/player/head_2_hair_long.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with long straight black hair, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_silver (Gümüş)

- Kaydet: `assets/raw/head_2_hair_silver.png` → `public/assets/player/head_2_hair_silver.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with silver hair, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_undercut (Undercut)

- Kaydet: `assets/raw/head_2_hair_undercut.png` → `public/assets/player/head_2_hair_undercut.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with a dark undercut, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_pixie (Kızıl kısa)

- Kaydet: `assets/raw/head_2_hair_pixie.png` → `public/assets/player/head_2_hair_pixie.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with a short ginger cut, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_hair_blonde (Sarı küt)

- Kaydet: `assets/raw/head_2_hair_blonde.png` → `public/assets/player/head_2_hair_blonde.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with medium blonde hair, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_beard_full (Sakallı)

- Kaydet: `assets/raw/head_2_beard_full.png` → `public/assets/player/head_2_beard_full.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with dark hair and a full beard, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_beard_bald (Kel ve sakallı)

- Kaydet: `assets/raw/head_2_beard_bald.png` → `public/assets/player/head_2_beard_bald.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with a bald head and a black beard, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_beard_moustache (Bıyıklı)

- Kaydet: `assets/raw/head_2_beard_moustache.png` → `public/assets/player/head_2_beard_moustache.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with dark hair and a moustache, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] head_2_beard_grey (Kır sakallı)

- Kaydet: `assets/raw/head_2_beard_grey.png` → `public/assets/player/head_2_beard_grey.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `char_leyla`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only the head and bare neck of a fictional man detective, about 32, olive skin, brown eyes, strong brow, light stubble, with grey hair and a short grey beard, no clothes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

## Kıyafetler

### [x] hat_beanie (Bere)

- Kaydet: `assets/raw/hat_beanie.png` → `public/assets/player/hat_beanie.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only one accessory, no face, no head, no person, placed exactly where a person in this template would wear it: a rust-red knitted beanie. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] hat_fedora (Fötr şapka)

- Kaydet: `assets/raw/hat_fedora.png` → `public/assets/player/hat_fedora.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only one accessory, no face, no head, no person, placed exactly where a person in this template would wear it: a dark brown felt fedora with a black band. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] hat_beret (Ressam beresi)

- Kaydet: `assets/raw/hat_beret.png` → `public/assets/player/hat_beret.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only one accessory, no face, no head, no person, placed exactly where a person in this template would wear it: a navy wool beret tilted to one side. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] glasses_round (Yuvarlak gözlük)

- Kaydet: `assets/raw/glasses_round.png` → `public/assets/player/glasses_round.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only one accessory, no face, no head, no person, placed exactly where a person in this template would wear it: thin round brass eyeglasses with clear lenses. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] glasses_square (Kemik gözlük)

- Kaydet: `assets/raw/glasses_square.png` → `public/assets/player/glasses_square.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only one accessory, no face, no head, no person, placed exactly where a person in this template would wear it: thick black square-framed eyeglasses with clear lenses. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] glasses_sun (Güneş gözlüğü)

- Kaydet: `assets/raw/glasses_sun.png` → `public/assets/player/glasses_sun.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only one accessory, no face, no head, no person, placed exactly where a person in this template would wear it: dark tinted aviator sunglasses with a gold frame. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_trench (Yağmurluk)

- Kaydet: `assets/raw/outfit_trench.png` → `public/assets/player/outfit_trench.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a worn sand-coloured trench coat over a charcoal waistcoat and white shirt, dark trousers, brown shoes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_patrol (Devriye ceketi)

- Kaydet: `assets/raw/outfit_patrol.png` → `public/assets/player/outfit_patrol.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a short navy field jacket with plain brass buttons over a grey crew-neck, dark trousers, black boots. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_velvet (Kadife takım)

- Kaydet: `assets/raw/outfit_velvet.png` → `public/assets/player/outfit_velvet.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: an elegant bottle-green velvet three-piece suit with a cream shirt and a copper pocket-watch chain, polished shoes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_denim (Kot ceket)

- Kaydet: `assets/raw/outfit_denim.png` → `public/assets/player/outfit_denim.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a washed blue denim jacket over a plain white t-shirt, dark jeans, canvas shoes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_knit (Örgü kazak)

- Kaydet: `assets/raw/outfit_knit.png` → `public/assets/player/outfit_knit.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a chunky rust-orange cable-knit sweater, brown corduroy trousers, suede boots. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_tunic (Uzun tunik)

- Kaydet: `assets/raw/outfit_tunic.png` → `public/assets/player/outfit_tunic.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a modest knee-length teal long-sleeved tunic with a high neckline under an open grey blazer, loose dark trousers, flat shoes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_abaya (Zarif abaya)

- Kaydet: `assets/raw/outfit_abaya.png` → `public/assets/player/outfit_abaya.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a modest flowing long-sleeved black abaya with subtle bronze embroidery on the cuffs, flat shoes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_sport (Spor takım)

- Kaydet: `assets/raw/outfit_sport.png` → `public/assets/player/outfit_sport.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a teal zip-up tracksuit with plain white side stripes, white running shoes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_leather (Deri ceket)

- Kaydet: `assets/raw/outfit_leather.png` → `public/assets/player/outfit_leather.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: an oxblood leather biker jacket over a black shirt, black jeans, heavy boots. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_winter (Kışlık kaban)

- Kaydet: `assets/raw/outfit_winter.png` → `public/assets/player/outfit_winter.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a slate-grey wool overcoat with a thick cream scarf, dark trousers, winter boots. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_linen (Yazlık keten)

- Kaydet: `assets/raw/outfit_linen.png` → `public/assets/player/outfit_linen.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a light sand linen suit over an open-collar pale blue shirt, loafers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_gown (Gala kıyafeti)

- Kaydet: `assets/raw/outfit_gown.png` → `public/assets/player/outfit_gown.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: an elegant burgundy evening jacket with satin lapels and a silver brooch, black trousers, polished shoes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_royal (Altın işlemeli)

- Kaydet: `assets/raw/outfit_royal.png` → `public/assets/player/outfit_royal.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a luxurious black coat with rich gold embroidery and a gold-buttoned waistcoat, black trousers, tall boots. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_night (Gece operasyonu)

- Kaydet: `assets/raw/outfit_night.png` → `public/assets/player/outfit_night.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a matte black roll-neck sweater with a leather shoulder harness, slim dark trousers, soft black boots. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_hoodie (Kapüşonlu)

- Kaydet: `assets/raw/outfit_hoodie.png` → `public/assets/player/outfit_hoodie.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a grey hoodie, dark jeans, white sneakers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_tweed (Tüvit takım)

- Kaydet: `assets/raw/outfit_tweed.png` → `public/assets/player/outfit_tweed.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a brown tweed suit with a waistcoat, polished shoes. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_sage (Adaçayı pardösü)

- Kaydet: `assets/raw/outfit_sage.png` → `public/assets/player/outfit_sage.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a sage green belted long coat with dark trousers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_blue (Mavi keten abaya)

- Kaydet: `assets/raw/outfit_blue.png` → `public/assets/player/outfit_blue.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a dusty blue linen abaya. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_kaftan (İşlemeli kaftan)

- Kaydet: `assets/raw/outfit_kaftan.png` → `public/assets/player/outfit_kaftan.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a burgundy kaftan with gold embroidery. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_cape (Yün pelerin)

- Kaydet: `assets/raw/outfit_cape.png` → `public/assets/player/outfit_cape.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a beige wool cape over a brown turtleneck with a long brown skirt. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_check (Kareli uzun ceket)

- Kaydet: `assets/raw/outfit_check.png` → `public/assets/player/outfit_check.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a black and white checked long jacket over a black turtleneck with wide black trousers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_utility (Zeytin tunik)

- Kaydet: `assets/raw/outfit_utility.png` → `public/assets/player/outfit_utility.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: an olive utility tunic with pockets and olive trousers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_cardigan (Örgü hırka ve elbise)

- Kaydet: `assets/raw/outfit_cardigan.png` → `public/assets/player/outfit_cardigan.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a cream knitted long cardigan over a grey high-neck dress. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_satin (Saten gece abayası)

- Kaydet: `assets/raw/outfit_satin.png` → `public/assets/player/outfit_satin.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a deep teal satin abaya with silver trim. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_pinafore (Lila salopet elbise)

- Kaydet: `assets/raw/outfit_pinafore.png` → `public/assets/player/outfit_pinafore.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a long lavender belted pinafore dress with a front button row over a black long-sleeve top, white sneakers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_jumper (Kot salopet elbise)

- Kaydet: `assets/raw/outfit_jumper.png` → `public/assets/player/outfit_jumper.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a long denim pinafore dress over a white turtleneck, white sneakers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_pleat (Pileli etek ve kazak)

- Kaydet: `assets/raw/outfit_pleat.png` → `public/assets/player/outfit_pleat.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a cream oversized sweater with a long brown pleated skirt. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_shirtdress (Çizgili gömlek elbise)

- Kaydet: `assets/raw/outfit_shirtdress.png` → `public/assets/player/outfit_shirtdress.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a long belted blue and white striped shirt dress. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_camel (Camel kaban)

- Kaydet: `assets/raw/outfit_camel.png` → `public/assets/player/outfit_camel.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a long camel coat over a white turtleneck and wide cream trousers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_longvest (Uzun yelek takım)

- Kaydet: `assets/raw/outfit_longvest.png` → `public/assets/player/outfit_longvest.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a long black sleeveless vest over a white shirt with wide black trousers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_blazer (Lacivert iş takımı)

- Kaydet: `assets/raw/outfit_blazer.png` → `public/assets/player/outfit_blazer.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a long navy blazer over a white high-neck blouse with wide navy trousers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] outfit_power (Gri iş takımı)

- Kaydet: `assets/raw/outfit_power.png` → `public/assets/player/outfit_power.webp`
- Oran: 1:1 · Hedef: 560x560 · Arka plan: `transparent_cutout` · Referans: `head_1_hair_short`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Only clothing on an invisible person, no head, no neck, no hands, upper body part of this outfit: a tailored light grey long blazer over a black turtleneck with wide grey trousers. Alignment template, square canvas: strictly frontal and symmetrical, vertical centre line at 50% width, top of skull at 14% height, eye line at 36%, chin at 54%, neck base at 64%, shoulders spanning 14% to 86% width and cropped by the bottom edge. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_trench (Yağmurluk (harita))

- Kaydet: `assets/raw/body_trench.png` → `public/assets/player/body_trench.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_trench`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a worn sand-coloured trench coat over a charcoal waistcoat and white shirt, dark trousers, brown shoes. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_patrol (Devriye ceketi (harita))

- Kaydet: `assets/raw/body_patrol.png` → `public/assets/player/body_patrol.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_patrol`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a short navy field jacket with plain brass buttons over a grey crew-neck, dark trousers, black boots. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_velvet (Kadife takım (harita))

- Kaydet: `assets/raw/body_velvet.png` → `public/assets/player/body_velvet.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_velvet`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing an elegant bottle-green velvet three-piece suit with a cream shirt and a copper pocket-watch chain, polished shoes. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_denim (Kot ceket (harita))

- Kaydet: `assets/raw/body_denim.png` → `public/assets/player/body_denim.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_denim`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a washed blue denim jacket over a plain white t-shirt, dark jeans, canvas shoes. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_knit (Örgü kazak (harita))

- Kaydet: `assets/raw/body_knit.png` → `public/assets/player/body_knit.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_knit`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a chunky rust-orange cable-knit sweater, brown corduroy trousers, suede boots. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_tunic (Uzun tunik (harita))

- Kaydet: `assets/raw/body_tunic.png` → `public/assets/player/body_tunic.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_tunic`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a modest knee-length teal long-sleeved tunic with a high neckline under an open grey blazer, loose dark trousers, flat shoes. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_abaya (Zarif abaya (harita))

- Kaydet: `assets/raw/body_abaya.png` → `public/assets/player/body_abaya.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_abaya`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a modest flowing long-sleeved black abaya with subtle bronze embroidery on the cuffs, flat shoes. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_sport (Spor takım (harita))

- Kaydet: `assets/raw/body_sport.png` → `public/assets/player/body_sport.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_sport`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a teal zip-up tracksuit with plain white side stripes, white running shoes. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_leather (Deri ceket (harita))

- Kaydet: `assets/raw/body_leather.png` → `public/assets/player/body_leather.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_leather`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing an oxblood leather biker jacket over a black shirt, black jeans, heavy boots. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_winter (Kışlık kaban (harita))

- Kaydet: `assets/raw/body_winter.png` → `public/assets/player/body_winter.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_winter`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a slate-grey wool overcoat with a thick cream scarf, dark trousers, winter boots. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_linen (Yazlık keten (harita))

- Kaydet: `assets/raw/body_linen.png` → `public/assets/player/body_linen.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_linen`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a light sand linen suit over an open-collar pale blue shirt, loafers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_gown (Gala kıyafeti (harita))

- Kaydet: `assets/raw/body_gown.png` → `public/assets/player/body_gown.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_gown`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing an elegant burgundy evening jacket with satin lapels and a silver brooch, black trousers, polished shoes. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_royal (Altın işlemeli (harita))

- Kaydet: `assets/raw/body_royal.png` → `public/assets/player/body_royal.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_royal`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a luxurious black coat with rich gold embroidery and a gold-buttoned waistcoat, black trousers, tall boots. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_night (Gece operasyonu (harita))

- Kaydet: `assets/raw/body_night.png` → `public/assets/player/body_night.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_night`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a matte black roll-neck sweater with a leather shoulder harness, slim dark trousers, soft black boots. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_hoodie (Kapüşonlu (harita))

- Kaydet: `assets/raw/body_hoodie.png` → `public/assets/player/body_hoodie.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_hoodie`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a grey hoodie, dark jeans, white sneakers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_tweed (Tüvit takım (harita))

- Kaydet: `assets/raw/body_tweed.png` → `public/assets/player/body_tweed.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_tweed`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a brown tweed suit with a waistcoat, polished shoes. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_sage (Adaçayı pardösü (harita))

- Kaydet: `assets/raw/body_sage.png` → `public/assets/player/body_sage.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_sage`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a sage green belted long coat with dark trousers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_blue (Mavi keten abaya (harita))

- Kaydet: `assets/raw/body_blue.png` → `public/assets/player/body_blue.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_blue`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a dusty blue linen abaya. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_kaftan (İşlemeli kaftan (harita))

- Kaydet: `assets/raw/body_kaftan.png` → `public/assets/player/body_kaftan.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_kaftan`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a burgundy kaftan with gold embroidery. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_cape (Yün pelerin (harita))

- Kaydet: `assets/raw/body_cape.png` → `public/assets/player/body_cape.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_cape`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a beige wool cape over a brown turtleneck with a long brown skirt. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_check (Kareli uzun ceket (harita))

- Kaydet: `assets/raw/body_check.png` → `public/assets/player/body_check.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_check`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a black and white checked long jacket over a black turtleneck with wide black trousers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_utility (Zeytin tunik (harita))

- Kaydet: `assets/raw/body_utility.png` → `public/assets/player/body_utility.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_utility`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing an olive utility tunic with pockets and olive trousers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_cardigan (Örgü hırka ve elbise (harita))

- Kaydet: `assets/raw/body_cardigan.png` → `public/assets/player/body_cardigan.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_cardigan`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a cream knitted long cardigan over a grey high-neck dress. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_satin (Saten gece abayası (harita))

- Kaydet: `assets/raw/body_satin.png` → `public/assets/player/body_satin.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_satin`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a deep teal satin abaya with silver trim. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_pinafore (Lila salopet elbise (harita))

- Kaydet: `assets/raw/body_pinafore.png` → `public/assets/player/body_pinafore.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_pinafore`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a long lavender belted pinafore dress with a front button row over a black long-sleeve top, white sneakers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_jumper (Kot salopet elbise (harita))

- Kaydet: `assets/raw/body_jumper.png` → `public/assets/player/body_jumper.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_jumper`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a long denim pinafore dress over a white turtleneck, white sneakers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_pleat (Pileli etek ve kazak (harita))

- Kaydet: `assets/raw/body_pleat.png` → `public/assets/player/body_pleat.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_pleat`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a cream oversized sweater with a long brown pleated skirt. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_shirtdress (Çizgili gömlek elbise (harita))

- Kaydet: `assets/raw/body_shirtdress.png` → `public/assets/player/body_shirtdress.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_shirtdress`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a long belted blue and white striped shirt dress. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_camel (Camel kaban (harita))

- Kaydet: `assets/raw/body_camel.png` → `public/assets/player/body_camel.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_camel`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a long camel coat over a white turtleneck and wide cream trousers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_longvest (Uzun yelek takım (harita))

- Kaydet: `assets/raw/body_longvest.png` → `public/assets/player/body_longvest.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_longvest`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a long black sleeveless vest over a white shirt with wide black trousers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_blazer (Lacivert iş takımı (harita))

- Kaydet: `assets/raw/body_blazer.png` → `public/assets/player/body_blazer.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_blazer`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a long navy blazer over a white high-neck blouse with wide navy trousers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] body_power (Gri iş takımı (harita))

- Kaydet: `assets/raw/body_power.png` → `public/assets/player/body_power.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `outfit_power`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Headless full-body paper doll for a small game character, neutral adult build, open collar, wearing a tailored light grey long blazer over a black turtleneck with wide grey trousers. One standing figure, feet at 95% height, collar at 24% height. Camera: seen slightly from above, facing the viewer. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

## Gizli nesneler ve deliller

### [x] item_body_covered (Kurbanın bedeni)

- Kaydet: `assets/raw/item_body_covered.png` → `public/assets/items/item_body_covered.webp`
- Oran: 16:9 · Hedef: 1024x576 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A person lying on the ground completely covered by a plain white sheet, nothing visible but the shape. Discreet and tasteful, no blood. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_cases (Dava ikonu)

- Kaydet: `assets/raw/ui_cases.png` → `public/assets/items/ui_cases.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a manila case folder. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_map (Ev ikonu)

- Kaydet: `assets/raw/ui_map.png` → `public/assets/items/ui_map.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a small brick house with garden. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_wardrobe (Gardırop ikonu)

- Kaydet: `assets/raw/ui_wardrobe.png` → `public/assets/items/ui_wardrobe.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a trench coat on a wooden hanger. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_coin (Altın ikonu)

- Kaydet: `assets/raw/ui_coin.png` → `public/assets/items/ui_coin.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a stack of gold coins. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_search (Arama ikonu)

- Kaydet: `assets/raw/ui_search.png` → `public/assets/items/ui_search.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a magnifying glass. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_lab (Laboratuvar ikonu)

- Kaydet: `assets/raw/ui_lab.png` → `public/assets/items/ui_lab.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a bubbling lab flask. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_suspects (Şüpheli ikonu)

- Kaydet: `assets/raw/ui_suspects.png` → `public/assets/items/ui_suspects.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a mugshot photo card. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_cuffs (Kelepçe ikonu)

- Kaydet: `assets/raw/ui_cuffs.png` → `public/assets/items/ui_cuffs.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: handcuffs. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_talk (Konuşma ikonu)

- Kaydet: `assets/raw/ui_talk.png` → `public/assets/items/ui_talk.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: speech bubbles. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_broom (Süpürge ikonu)

- Kaydet: `assets/raw/ui_broom.png` → `public/assets/items/ui_broom.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a garden broom. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_lock (Kilit ikonu)

- Kaydet: `assets/raw/ui_lock.png` → `public/assets/items/ui_lock.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a brass padlock. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_hint (İpucu ikonu)

- Kaydet: `assets/raw/ui_hint.png` → `public/assets/items/ui_hint.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a glowing light bulb. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_sound (Ses ikonu)

- Kaydet: `assets/raw/ui_sound.png` → `public/assets/items/ui_sound.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a brass phonograph horn. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_globe (Dil ikonu)

- Kaydet: `assets/raw/ui_globe.png` → `public/assets/items/ui_globe.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a world globe on a stand. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_badge (Rozet ikonu)

- Kaydet: `assets/raw/ui_badge.png` → `public/assets/items/ui_badge.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a gold star badge. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_stamp (Damga ikonu)

- Kaydet: `assets/raw/ui_stamp.png` → `public/assets/items/ui_stamp.webp`
- Oran: 1:1 · Hedef: 192x192 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game interface icon: a wooden stamp. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] ui_logo (Oyun logosu)

- Kaydet: `assets/raw/ui_logo.png` → `public/assets/items/ui_logo.webp`
- Oran: 1:1 · Hedef: 768x768 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Game logo emblem: a silver owl with amber eyes seen from the front, wings half spread, holding a brass magnifying glass, inside a round brass and green leather medallion with keyholes. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_glass (Zehirli kadeh)

- Kaydet: `assets/raw/item_glass.png` → `public/assets/items/item_glass.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A small crystal liqueur glass with amber residue. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_torn_poster (Yırtık kulis fotoğrafı)

- Kaydet: `assets/raw/item_torn_poster.png` → `public/assets/items/item_torn_poster.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A pile of torn pieces of a colour theatre photograph. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_cane_tip (Baston lastiği)

- Kaydet: `assets/raw/item_cane_tip.png` → `public/assets/items/item_cane_tip.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A worn black rubber tip of a walking cane. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_chess (Satranç taşı)

- Kaydet: `assets/raw/item_chess.png` → `public/assets/items/item_chess.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A polished dark wooden chess knight. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_fan (Yelpaze)

- Kaydet: `assets/raw/item_fan.png` → `public/assets/items/item_fan.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An open black lace hand fan with gold ribs. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_wig (Peruk)

- Kaydet: `assets/raw/item_wig.png` → `public/assets/items/item_wig.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A white powdered baroque wig. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_opera_glasses (Opera dürbünü)

- Kaydet: `assets/raw/item_opera_glasses.png` → `public/assets/items/item_opera_glasses.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Brass and mother-of-pearl opera glasses. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_bouquet (Gül buketi)

- Kaydet: `assets/raw/item_bouquet.png` → `public/assets/items/item_bouquet.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A bouquet of wilted red roses with a ribbon. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_candle (Şamdan)

- Kaydet: `assets/raw/item_candle.png` → `public/assets/items/item_candle.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A brass candle holder with a half-burnt candle. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_heel (Sahne ayakkabısı)

- Kaydet: `assets/raw/item_heel.png` → `public/assets/items/item_heel.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A single glittering silver high-heel shoe. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_body2 (Kurbanın bedeni)

- Kaydet: `assets/raw/item_body2.png` → `public/assets/items/item_body2.webp`
- Oran: 16:9 · Hedef: 1024x576 · Arka plan: `transparent_cutout` · Referans: `char_selin`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. The same fictional theatre actress lying motionless on her side with closed eyes, as if asleep, in a long emerald stage gown, full body visible. Discreet and tasteful, no blood. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] evidence_photo2 (Birleştirilmiş kulis fotoğrafı)

- Kaydet: `assets/raw/evidence_photo2.png` → `public/assets/items/evidence_photo2.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Full-frame faded photograph without a border: a person seen from behind at a dim backstage door, red silk scarf around the neck, no face visible. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_letter_opener (Mektup açacağı)

- Kaydet: `assets/raw/item_letter_opener.png` → `public/assets/items/item_letter_opener.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An ornate brass letter opener with a carved ivory-coloured handle and a small dark red stain on the tip. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_torn_photo (Yırtık fotoğraf)

- Kaydet: `assets/raw/item_torn_photo.png` → `public/assets/items/item_torn_photo.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A small pile of torn pieces of an old sepia photograph. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_ash (Tütün külü)

- Kaydet: `assets/raw/item_ash.png` → `public/assets/items/item_ash.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A small green glass ashtray with pipe tobacco ash and a burnt match. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_pocket_watch (Cep saati)

- Kaydet: `assets/raw/item_pocket_watch.png` → `public/assets/items/item_pocket_watch.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An open silver pocket watch with a cracked glass and a blank dial with simple tick marks. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_key (Paslı anahtar)

- Kaydet: `assets/raw/item_key.png` → `public/assets/items/item_key.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A large rusty old iron key with a clover-shaped bow. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_mask (Venedik maskesi)

- Kaydet: `assets/raw/item_mask.png` → `public/assets/items/item_mask.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A white and gold venetian half mask with a chipped edge. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_compass (Pusula)

- Kaydet: `assets/raw/item_compass.png` → `public/assets/items/item_compass.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A brass nautical compass with an open lid and an unlabelled star-shaped rose. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_teacup (Porselen fincan)

- Kaydet: `assets/raw/item_teacup.png` → `public/assets/items/item_teacup.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A cracked blue and white porcelain tea cup on a saucer. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_doll (Eski bebek)

- Kaydet: `assets/raw/item_doll.png` → `public/assets/items/item_doll.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A small antique cloth doll with button eyes and a faded yellow dress. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_gramophone (Gramofon)

- Kaydet: `assets/raw/item_gramophone.png` → `public/assets/items/item_gramophone.webp`
- Oran: 1:1 · Hedef: 512x512 · Arka plan: `transparent_cutout` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A miniature gramophone with a dented copper horn. Camera: three-quarter view from 30 degrees above. The single object is centred and fills about 85% of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] item_body (Kurbanın bedeni)

- Kaydet: `assets/raw/item_body.png` → `public/assets/items/item_body.webp`
- Oran: 16:9 · Hedef: 1024x576 · Arka plan: `transparent_cutout` · Referans: `char_cemal`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. The same fictional elderly antique dealer as in the reference portrait lying motionless on his side with closed eyes, as if asleep, one arm stretched out, full body visible. Discreet and not graphic: no wound, no blood, no weapon. Camera: eye level, slightly above. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] evidence_photo (Birleştirilmiş fotoğraf)

- Kaydet: `assets/raw/evidence_photo.png` → `public/assets/items/evidence_photo.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `opaque` · Referans: `scene_antique_shop`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Full-frame old sepia photograph, edge to edge without a border: a gloved left hand pinning a small silver owl pin on a dark wool collar, a blurred antique shop with shelves and a grandfather clock behind. No face visible. Camera: close-up, eye level. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

## My Map eşyaları

### [x] gazebo_white (Beyaz kameriye)

- Kaydet: `assets/raw/gazebo_white.png` → `public/assets/my-map/gazebo_white.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A white wooden octagonal garden gazebo with climbing roses. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] gazebo_pergola (Asmalı pergola)

- Kaydet: `assets/raw/gazebo_pergola.png` → `public/assets/my-map/gazebo_pergola.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A brown wooden pergola covered in green vines with hanging lanterns and cushions. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] gazebo_glass (Cam sera)

- Kaydet: `assets/raw/gazebo_glass.png` → `public/assets/my-map/gazebo_glass.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A small victorian glass greenhouse with plants inside. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] pond_lily (Nilüfer göleti)

- Kaydet: `assets/raw/pond_lily.png` → `public/assets/my-map/pond_lily.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A round natural pond with water lilies, reeds and stones. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] pond_koi (Köprülü gölet)

- Kaydet: `assets/raw/pond_koi.png` → `public/assets/my-map/pond_koi.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A round pond with orange koi fish and a small red arched bridge. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] pond_pool (Mozaik havuz)

- Kaydet: `assets/raw/pond_pool.png` → `public/assets/my-map/pond_pool.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A round blue mosaic pool with small fountains. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] patch_veg (Sebze bahçesi)

- Kaydet: `assets/raw/patch_veg.png` → `public/assets/my-map/patch_veg.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A raised vegetable bed with tomatoes, pumpkins and a scarecrow. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] patch_sunflower (Ayçiçekleri)

- Kaydet: `assets/raw/patch_sunflower.png` → `public/assets/my-map/patch_sunflower.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A raised bed of tall sunflowers with a wooden bee hive. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] patch_tent (Kamp köşesi)

- Kaydet: `assets/raw/patch_tent.png` → `public/assets/my-map/patch_tent.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A cozy canvas tent with string lights and a small camp fire. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] sofa_leather (Deri kanepe)

- Kaydet: `assets/raw/sofa_leather.png` → `public/assets/my-map/sofa_leather.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A brown leather chesterfield sofa with a plaid blanket. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] sofa_velvet (Kadife kanepe)

- Kaydet: `assets/raw/sofa_velvet.png` → `public/assets/my-map/sofa_velvet.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An emerald velvet sofa with gold cushions. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] sofa_corner (Köşe koltuk)

- Kaydet: `assets/raw/sofa_corner.png` → `public/assets/my-map/sofa_corner.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A cream corner sofa with colourful cushions. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] desk_detective (Dedektif masası)

- Kaydet: `assets/raw/desk_detective.png` → `public/assets/my-map/desk_detective.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A dark wooden desk with a green banker lamp, typewriter and an armchair. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] desk_piano (Kuyruklu piyano)

- Kaydet: `assets/raw/desk_piano.png` → `public/assets/my-map/desk_piano.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A black grand piano with a stool. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] desk_dining (Yemek masası)

- Kaydet: `assets/raw/desk_dining.png` → `public/assets/my-map/desk_dining.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A round oak dining table with four chairs and flowers. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] shelf_books (Kitaplık)

- Kaydet: `assets/raw/shelf_books.png` → `public/assets/my-map/shelf_books.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A tall oak bookcase full of books with a ladder. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] shelf_cabinet (Antika vitrin)

- Kaydet: `assets/raw/shelf_cabinet.png` → `public/assets/my-map/shelf_cabinet.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An antique glass cabinet with porcelain and a clock. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] shelf_aquarium (Akvaryum)

- Kaydet: `assets/raw/shelf_aquarium.png` → `public/assets/my-map/shelf_aquarium.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A large lit aquarium on a wooden stand. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_boxes (Eski kutular)

- Kaydet: `assets/raw/litter_boxes.png` → `public/assets/my-map/litter_boxes.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Old cardboard boxes with dust sheets. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_planks (Kırık tahtalar)

- Kaydet: `assets/raw/litter_planks.png` → `public/assets/my-map/litter_planks.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A messy pile of broken wooden planks with rusty nails. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_leaves (Yaprak yığını)

- Kaydet: `assets/raw/litter_leaves.png` → `public/assets/my-map/litter_leaves.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A big heap of dry autumn leaves with twigs. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_branches (Kuru dallar)

- Kaydet: `assets/raw/litter_branches.png` → `public/assets/my-map/litter_branches.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A tangled heap of dead dry branches. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_weeds (Yabani otlar)

- Kaydet: `assets/raw/litter_weeds.png` → `public/assets/my-map/litter_weeds.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A clump of tall overgrown weeds and thistles. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_sacks (Çöp çuvalları)

- Kaydet: `assets/raw/litter_sacks.png` → `public/assets/my-map/litter_sacks.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Three tied burlap rubbish sacks. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_pots (Kırık saksılar)

- Kaydet: `assets/raw/litter_pots.png` → `public/assets/my-map/litter_pots.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Broken terracotta pots with spilled soil. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_crates (Kırık kasalar)

- Kaydet: `assets/raw/litter_crates.png` → `public/assets/my-map/litter_crates.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. Smashed old wooden crates. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] litter_rubble (Moloz)

- Kaydet: `assets/raw/litter_rubble.png` → `public/assets/my-map/litter_rubble.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A small heap of broken bricks and rubble. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] bench_oak (Meşe bank)

- Kaydet: `assets/raw/bench_oak.png` → `public/assets/my-map/bench_oak.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A sturdy garden bench of warm oak planks with black iron legs. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] bench_stone (Taş bank)

- Kaydet: `assets/raw/bench_stone.png` → `public/assets/my-map/bench_stone.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A curved white stone garden bench with carved leaf ornaments and a little moss. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] bench_swing (Salıncak bank)

- Kaydet: `assets/raw/bench_swing.png` → `public/assets/my-map/bench_swing.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A teal wooden garden swing bench with a striped canopy and cream cushions. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] fountain_classic (Klasik çeşme)

- Kaydet: `assets/raw/fountain_classic.png` → `public/assets/my-map/fountain_classic.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A round two-tier limestone fountain with clear water. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] fountain_owl (Baykuşlu çeşme)

- Kaydet: `assets/raw/fountain_owl.png` → `public/assets/my-map/fountain_owl.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. An octagonal dark stone fountain topped with a bronze owl, water running from its base, water lilies in the basin. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] fountain_modern (Modern çeşme)

- Kaydet: `assets/raw/fountain_modern.png` → `public/assets/my-map/fountain_modern.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A minimalist fountain of three stacked slate cubes with a thin sheet of water and small warm lights. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] tree_willow (Salkım söğüt)

- Kaydet: `assets/raw/tree_willow.png` → `public/assets/my-map/tree_willow.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A small weeping willow in a round bed of blue flowers. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] tree_magnolia (Manolya)

- Kaydet: `assets/raw/tree_magnolia.png` → `public/assets/my-map/tree_magnolia.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A blossoming magnolia tree with creamy white flowers in a round bed of ferns. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] tree_maple (Kızıl akçaağaç)

- Kaydet: `assets/raw/tree_maple.png` → `public/assets/my-map/tree_maple.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A red japanese maple in a round bed of pale gravel and small rocks. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] lamp_iron (Demir fener)

- Kaydet: `assets/raw/lamp_iron.png` → `public/assets/my-map/lamp_iron.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A black victorian cast-iron street lamp with a warm glowing glass lantern. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] lamp_stone (Taş fener)

- Kaydet: `assets/raw/lamp_stone.png` → `public/assets/my-map/lamp_stone.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A carved stone japanese lantern. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] lamp_paper (Kâğıt fenerler)

- Kaydet: `assets/raw/lamp_paper.png` → `public/assets/my-map/lamp_paper.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A wooden post with three hanging colourful paper lanterns. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] table_tea (Çay masası)

- Kaydet: `assets/raw/table_tea.png` → `public/assets/my-map/table_tea.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A round white wrought-iron table with two matching chairs and a tea set. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] table_picnic (Piknik masası)

- Kaydet: `assets/raw/table_picnic.png` → `public/assets/my-map/table_picnic.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A rustic wooden picnic table with a fruit bowl. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] table_parasol (Şemsiyeli masa)

- Kaydet: `assets/raw/table_parasol.png` → `public/assets/my-map/table_parasol.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A small table with a big yellow parasol and two wicker chairs. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] flowers_tulip (Laleler)

- Kaydet: `assets/raw/flowers_tulip.png` → `public/assets/my-map/flowers_tulip.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A round brick bed full of red and yellow tulips. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] flowers_rose (Gül bahçesi)

- Kaydet: `assets/raw/flowers_rose.png` → `public/assets/my-map/flowers_rose.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A heart-shaped stone bed of white and red roses. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

### [x] flowers_lavender (Lavanta)

- Kaydet: `assets/raw/flowers_lavender.png` → `public/assets/my-map/flowers_lavender.webp`
- Oran: 1:1 · Hedef: 1024x1024 · Arka plan: `transparent_cutout` · Referans: `scene_garden`

```text
Original painterly 2D game art for a detective mystery: clean dark ink contours, richly layered hand-painted shading, believable materials with wear and scratches, muted teal shadows against warm amber lamplight, light always coming from the upper left. A tiered wooden planter with lavender and herbs. Camera: fixed isometric view, 2:1 dimetric projection, 30 degrees above, no perspective convergence. The whole object is visible and rests on an invisible ground plane, its base centred horizontally at the bottom of the frame. Isolated on a perfectly flat, uniform pure magenta background (#FF00FF) with crisp edges, no cast shadow, no floor, no gradient, no glow. Never use magenta or hot pink inside the subject. Absolutely no text, letters, numbers, logos, signatures or watermarks anywhere in the image.
```

