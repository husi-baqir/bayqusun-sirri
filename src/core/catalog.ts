// Oyuncu seçenekleri ve fiyatlar
export const FACES = ['face_1', 'face_2']
/** Başörtüleri kadın yüzünde, sakallar erkek yüzünde */
export const fits = (face: string, hair: string) => !hair.startsWith(face === 'face_1' ? 'beard_' : 'hijab_')
/** Yüz ve saç tek görseldir; hizaları asla kaymaz */
export const headOf = (face: string, hair: string) => `head_${face.slice(5)}_${hair}`
/** Yüz parçaları: 0 = kendi hali, 1-4 = seçenek */
export type PartKey = 'eyes' | 'brows' | 'nose' | 'mouth'
export type Look = Record<PartKey, number> & { tone: number }
export const PARTS: { key: PartKey; name: string; options: Record<string, string[]> }[] = [
  { key: 'eyes', name: 'Göz', options: { face_1: ['Küçük kahve', 'İri yeşil', 'Badem mavi', 'Ağır kapaklı'], face_2: ['Küçük kahve', 'İri yeşil', 'Kısık mavi', 'Ağır kapaklı'] } },
  { key: 'brows', name: 'Kaş', options: { face_1: ['İnce kavisli', 'Gür', 'Düz', 'Kısa'], face_2: ['İnce düz', 'Gür', 'Kavisli', 'Çatık'] } },
  { key: 'nose', name: 'Burun', options: { face_1: ['Küçük', 'Uzun', 'Geniş', 'Kemerli'], face_2: ['Küçük', 'Uzun', 'Geniş', 'Kemerli'] } },
  { key: 'mouth', name: 'Ağız', options: { face_1: ['İnce', 'Dolgun', 'Gülümseyen', 'Kırmızı'], face_2: ['İnce', 'Dolgun', 'Gülümseyen', 'Ciddi'] } },
]
/** Ten renkleri; ilki çizimin kendi rengi */
export const TONES = ['', '#ecd3bd', '#d9b394', '#b08a70', '#80604f']
export const PLAIN: Look = { eyes: 0, brows: 0, nose: 0, mouth: 0, tone: 0 }

/** Gardırop parçasının görsel id'si */
export const wearAsset = (face: string, id: string) => (/^(hair|hijab|beard)_/.test(id) ? headOf(fits(face, id) ? face : FACES.find(f => fits(f, id))!, id) : id)

/** Gardıroptaki her şey. Fiyatı 0 olan parça başlangıçta seçilebilir. */
export type WearKey = 'outfit' | 'hair' | 'hat' | 'glasses'
export interface Wear { id: string; price: number }
const list = (o: Record<string, number>): Wear[] => Object.entries(o).map(([id, price]) => ({ id, price }))
export const WEAR: Record<WearKey, Wear[]> = {
  outfit: list({ outfit_trench: 0, outfit_denim: 0, outfit_tunic: 0, outfit_pinafore: 0, outfit_patrol: 60, outfit_knit: 80, outfit_hoodie: 100, outfit_blue: 110, outfit_jumper: 110, outfit_pleat: 130, outfit_sport: 120, outfit_utility: 140, outfit_cardigan: 160, outfit_shirtdress: 170, outfit_leather: 180, outfit_sage: 200, outfit_camel: 210, outfit_winter: 220, outfit_tweed: 240, outfit_linen: 250, outfit_abaya: 260, outfit_longvest: 270, outfit_check: 280, outfit_velvet: 300, outfit_blazer: 320, outfit_cape: 340, outfit_gown: 380, outfit_power: 400, outfit_kaftan: 420, outfit_night: 450, outfit_satin: 550, outfit_royal: 700 }),
  hair: list({ hair_short: 0, hair_wavy: 0, hair_curly: 0, hair_bun: 0, hijab_cream: 0, hijab_navy: 0, beard_full: 0, beard_moustache: 60, beard_bald: 100, beard_grey: 140, hair_buzz: 60, hair_ponytail: 80, hair_braids: 100, hair_long: 120, hair_silver: 160, hair_undercut: 160, hair_pixie: 140, hair_blonde: 140, hijab_grey: 60, hijab_black: 60, hijab_white: 70, hijab_beige: 80, hijab_sky: 90, hijab_olive: 90, hijab_mustard: 100, hijab_rust: 100, hijab_emerald: 120, hijab_lilac: 120, hijab_teal: 130, hijab_stripe: 150, hijab_pattern: 160, hijab_check: 170, hijab_floral: 190, hijab_silver: 220, hijab_pearl: 260, hijab_gold: 300 }),
  hat: list({ hat_beanie: 80, hat_fedora: 150, hat_beret: 150 }),
  glasses: list({ glasses_round: 70, glasses_square: 90, glasses_sun: 140 }),
}
export const WEAR_KEYS = Object.keys(WEAR) as WearKey[]
/** Bunlar çıkarılabilir; boş metin = takılı değil */
export const OPTIONAL: WearKey[] = ['hat', 'glasses']
/** Yere yakın etekler: yürürken bacak ayrılmaz, etek salınır */
/** Elbise ve abayalar yalnız kadın dedektif için */
export const suits = (face: string, outfit: string) => face === 'face_1' || !isSkirt(outfit)
export const isSkirt = (outfit: string) => /_(abaya|gown|blue|kaftan|cape|cardigan|satin|pinafore|jumper|pleat|shirtdress)$/.test(outfit)
export const bodyOf = (outfit: string) => outfit.replace('outfit_', 'body_')

export interface Variant { id: string; price: number }
export interface Slot {
  id: string; name: string
  /** Sahne yüzdesi: eşyanın yere bastığı nokta */ x: number; y: number
  /** Eşya görselinin alt kenarı (sahne yüzdesi) */ base: number
  /** Sahne genişliğinin yüzdesi */ width: number
  /** Karakterin geçemediği elips yarıçapları */ rx: number; ry: number
  /** Karakterin etkileşim için durduğu nokta */ stand: { x: number; y: number }
  line: string; variants: Variant[]
  /** Yer açılmadan önce temizlenmesi gereken çöp */ litter: string
}
/** Yuvalardan bağımsız, köşede bekleyen çöpler */
export interface Mess { id: string; art: string; name: string; x: number; y: number; width: number; stand: { x: number; y: number } }
/** Haritanın bir bölümü; bölümler dava çözdükçe açılır */
export interface Area {
  id: string; name: string; scene: string; /** Açılması için gereken çözülmüş dava sayısı */ needs: number
  /** Yürünebilir sınır (sahne yüzdesi) */ yard: { x: number; y: number }[]
  start: { x: number; y: number }; hello: string; /** Karakter genişliği (sahne yüzdesi) */ hero: number
  slots: Slot[]; mess: Mess[]
}
export const AREAS: Area[] = [
  { id: 'garden', name: 'Ön bahçe', scene: 'scene_garden', needs: 0, start: { x: 50, y: 80 }, hello: 'Bu bahçeyi toparlamanın zamanı geldi.', hero: 3.9,
    yard: [{ x: 50, y: 20 }, { x: 89, y: 54 }, { x: 71, y: 72 }, { x: 66, y: 80 }, { x: 51, y: 91 }, { x: 36, y: 80 }, { x: 28, y: 72 }, { x: 11, y: 54 }],
    slots: [
      { id: 'bench', name: 'Bank', x: 26.5, y: 56, base: 59, width: 13, rx: 7, ry: 7, stand: { x: 33, y: 67 }, line: 'Burada oturup dosyaları okuyabilirim.',
        variants: [{ id: 'bench_oak', price: 120 }, { id: 'bench_stone', price: 200 }, { id: 'bench_swing', price: 320 }], litter: 'litter_planks' },
      { id: 'fountain', name: 'Çeşme', x: 50, y: 55, base: 60, width: 17, rx: 10.5, ry: 11, stand: { x: 50, y: 72 }, line: 'Su sesi düşünmeme yardım ediyor.',
        variants: [{ id: 'fountain_classic', price: 250 }, { id: 'fountain_owl', price: 400 }, { id: 'fountain_modern', price: 600 }], litter: 'litter_leaves' },
      { id: 'tree', name: 'Ağaç', x: 73.5, y: 57, base: 61, width: 16, rx: 7.5, ry: 8, stand: { x: 66, y: 68 }, line: 'Gölgesi güzel olacak.',
        variants: [{ id: 'tree_willow', price: 100 }, { id: 'tree_magnolia', price: 180 }, { id: 'tree_maple', price: 260 }], litter: 'litter_branches' },
      { id: 'lamp', name: 'Fener', x: 38, y: 36, base: 37, width: 10, rx: 2.5, ry: 3, stand: { x: 43, y: 40 }, line: 'Geceleri burası çok karanlık oluyor.',
        variants: [{ id: 'lamp_iron', price: 90 }, { id: 'lamp_stone', price: 140 }, { id: 'lamp_paper', price: 190 }], litter: 'litter_weeds' },
      { id: 'table', name: 'Masa', x: 63, y: 36, base: 40, width: 11, rx: 4.5, ry: 5, stand: { x: 57, y: 40 }, line: 'Leyla ile burada çay içebiliriz.',
        variants: [{ id: 'table_tea', price: 160 }, { id: 'table_picnic', price: 220 }, { id: 'table_parasol', price: 300 }], litter: 'litter_sacks' },
      { id: 'flowers', name: 'Çiçeklik', x: 36, y: 77, base: 78, width: 9, rx: 4, ry: 4, stand: { x: 43, y: 76 }, line: 'Biraz renk iyi gelir.',
        variants: [{ id: 'flowers_tulip', price: 80 }, { id: 'flowers_rose', price: 150 }, { id: 'flowers_lavender', price: 200 }], litter: 'litter_pots' },
    ],
    mess: [
      { id: 'crates', art: 'litter_crates', name: 'Kırık kasalar', x: 78, y: 46, width: 8, stand: { x: 74, y: 44 } },
      { id: 'rubble', art: 'litter_rubble', name: 'Moloz', x: 62, y: 79, width: 9, stand: { x: 56, y: 78 } },
    ] },
  { id: 'house', name: 'Evin içi', scene: 'scene_house', needs: 1, start: { x: 50, y: 80 }, hello: 'Eski ev... Burayı yuva yapacağım.', hero: 4.4,
    yard: [{ x: 50, y: 39 }, { x: 80, y: 64 }, { x: 50, y: 89 }, { x: 20, y: 64 }],
    slots: [
      { id: 'sofa', name: 'Kanepe', x: 34, y: 66, base: 72, width: 15, rx: 6.5, ry: 6.5, stand: { x: 42, y: 71 }, line: 'Uzun gecelerden sonra uzanacak bir yer lazım.',
        variants: [{ id: 'sofa_leather', price: 220 }, { id: 'sofa_velvet', price: 340 }, { id: 'sofa_corner', price: 420 }], litter: 'litter_boxes' },
      { id: 'desk', name: 'Köşe', x: 51, y: 54, base: 60, width: 14, rx: 6.5, ry: 7, stand: { x: 51, y: 65 }, line: 'Buraya kendime ait bir köşe kurayım.',
        variants: [{ id: 'desk_detective', price: 280 }, { id: 'desk_dining', price: 320 }, { id: 'desk_piano', price: 650 }], litter: 'litter_planks' },
      { id: 'shelf', name: 'Duvar kenarı', x: 68, y: 64, base: 68, width: 13, rx: 5.5, ry: 6, stand: { x: 60, y: 69 }, line: 'Bu duvar çok boş duruyor.',
        variants: [{ id: 'shelf_books', price: 260 }, { id: 'shelf_cabinet', price: 380 }, { id: 'shelf_aquarium', price: 560 }], litter: 'litter_sacks' },
    ],
    mess: [{ id: 'house_rubble', art: 'litter_rubble', name: 'Dökülen sıva', x: 40, y: 78, width: 6, stand: { x: 46, y: 78 } }] },
  { id: 'back', name: 'Arka bahçe', scene: 'scene_backyard', needs: 2, start: { x: 40, y: 76 }, hello: 'Arkada koca bir bahçe daha varmış!', hero: 3.6,
    yard: [{ x: 50, y: 17 }, { x: 62, y: 22 }, { x: 72, y: 31 }, { x: 80, y: 36 }, { x: 94, y: 50 }, { x: 96, y: 58 }, { x: 80, y: 74 }, { x: 62, y: 86 }, { x: 45, y: 86 }, { x: 28, y: 75 }, { x: 8, y: 62 }, { x: 4, y: 55 }, { x: 8, y: 48 }, { x: 28, y: 32 }, { x: 40, y: 20 }],
    slots: [
      { id: 'gazebo', name: 'Kameriye', x: 21, y: 54, base: 64, width: 22, rx: 13, ry: 12, stand: { x: 34, y: 67 }, line: 'Bu ahşap zemin boşuna yapılmamış.',
        variants: [{ id: 'gazebo_pergola', price: 480 }, { id: 'gazebo_white', price: 620 }, { id: 'gazebo_glass', price: 900 }], litter: 'litter_leaves' },
      { id: 'pond', name: 'Gölet', x: 50, y: 57, base: 66, width: 23, rx: 12.5, ry: 11.5, stand: { x: 50, y: 74 }, line: 'Bu çukur bir gölet olmak istiyor.',
        variants: [{ id: 'pond_lily', price: 420 }, { id: 'pond_koi', price: 700 }, { id: 'pond_pool', price: 1000 }], litter: 'litter_branches' },
      { id: 'patch', name: 'Bostan', x: 80, y: 57, base: 67, width: 21, rx: 13, ry: 12, stand: { x: 68, y: 71 }, line: 'Toprak hazır, tohum bekliyor.',
        variants: [{ id: 'patch_veg', price: 300 }, { id: 'patch_sunflower', price: 380 }, { id: 'patch_tent', price: 540 }], litter: 'litter_weeds' },
    ],
    mess: [
      { id: 'back_crates', art: 'litter_crates', name: 'Çürük kasalar', x: 46, y: 28, width: 8, stand: { x: 52, y: 32 } },
      { id: 'back_pots', art: 'litter_pots', name: 'Kırık saksılar', x: 64, y: 79, width: 7, stand: { x: 58, y: 80 } },
    ] },
]
export const SLOTS = AREAS.flatMap(a => a.slots)

export interface Task { id: string; /** Çeviri kalıbı; {ad} yerine name gelir */ text: string; name: string; kind: 'broom' | 'map'; done: boolean; slot?: string; mess?: string }
/** Bölümün görevleri: önce temizlik, sonra süsleme */
export function areaTasks(area: Area, cleaned: string[], garden: Record<string, string>): Task[] {
  return [
    ...area.slots.flatMap(s => [
      { id: `clean-${s.id}`, text: '{ad} yerini temizle', name: s.name, kind: 'broom' as const, done: isClean(s, cleaned, garden), slot: s.id },
      { id: `place-${s.id}`, text: '{ad} seç', name: s.name, kind: 'map' as const, done: !!garden[s.id], slot: s.id },
    ]),
    ...area.mess.map(m => ({ id: `clean-${m.id}`, text: '{ad}: kaldır', name: m.name, kind: 'broom' as const, done: cleaned.includes(m.id), mess: m.id })),
  ]
}
export const isClean = (s: Slot, cleaned: string[], garden: Record<string, string>) => !!garden[s.id] || cleaned.includes(s.id)
/** Temizlenebilen her yerin anahtarı */
export const DIRTY = AREAS.flatMap(a => [...a.slots.map(s => s.id), ...a.mess.map(m => m.id)])
