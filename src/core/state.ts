import { PARTS, PLAIN, TONES, type Look, FACES, fits, isClean, DIRTY, OPTIONAL, suits, SLOTS, WEAR, WEAR_KEYS, type WearKey } from './catalog.ts'

export interface Player { name: string; look?: Look; face: string; hair: string; outfit: string; hat: string; glasses: string }
export interface CaseProgress {
  introSeen: boolean
  sceneStars: number
  bestScore: number
  /** delil id -> laboratuvar analizinin biteceği zaman (ms) */
  lab: Record<string, number>
  photoRestored: boolean
  /** Raporu okunmuş deliller */
  clues: string[]
  interrogated: string[]
  wrongArrests: number
  solved: boolean
}
export interface GameState {
  version: 1
  player: Player | null
  coins: number
  cases: Record<string, CaseProgress>
  owned: string[]
  garden: Record<string, string>
  /** Kaldırılmış çöpler */
  cleaned: string[]
}
export type Action =
  | { type: 'createPlayer'; player: Player }
  | { type: 'updatePlayer'; patch: Partial<Player> }
  | { type: 'case'; caseId: string; patch: Partial<CaseProgress>; reward?: number }
  | { type: 'buyWear'; key: WearKey; id: string }
  | { type: 'placeProp'; slot: string; variant: string }
  | { type: 'clean'; id: string }
  | { type: 'reset' }

export const SAVE_KEY = 'shadows-of-truth/save'
export const newCase = (): CaseProgress => ({ introSeen: false, sceneStars: 0, bestScore: 0, lab: {}, photoRestored: false, clues: [], interrogated: [], wrongArrests: 0, solved: false })
export const newGame = (): GameState => ({ version: 1, player: null, coins: 0, cases: {}, owned: WEAR_KEYS.flatMap(k => WEAR[k]).filter(w => !w.price).map(w => w.id), garden: {}, cleaned: [] })

export const variantPrice = (slot: string, variant: string) => SLOTS.find(s => s.id === slot)?.variants.find(v => v.id === variant)?.price

const canWear = (k: WearKey, id: string, owned: string[]) => (id === '' ? OPTIONAL.includes(k) : owned.includes(id) && WEAR[k].some(w => w.id === id))

/** Yüz değişince ona uymayan saç ve kıyafet varsayılana döner */
const dress = (p: Player): Player => ({ ...p, hair: fits(p.face, p.hair) ? p.hair : WEAR.hair[0].id, outfit: suits(p.face, p.outfit) ? p.outfit : WEAR.outfit[0].id })

export function reducer(s: GameState, a: Action): GameState {
  switch (a.type) {
    case 'createPlayer':
      return { ...s, player: dress(a.player) }
    case 'updatePlayer':
      if (!s.player || WEAR_KEYS.some(k => { const v = a.patch[k]; return v !== undefined && !canWear(k, v, s.owned) })) return s
      return { ...s, player: dress({ ...s.player, ...a.patch }) }
    case 'case': // Para kazandıran tek eylem
      return { ...s, coins: s.coins + Math.max(0, a.reward ?? 0), cases: { ...s.cases, [a.caseId]: { ...(s.cases[a.caseId] ?? newCase()), ...a.patch } } }
    case 'buyWear': {
      const w = WEAR[a.key].find(w => w.id === a.id)
      if (!w || !s.player || s.owned.includes(a.id) || s.coins < w.price) return s
      return { ...s, coins: s.coins - w.price, owned: [...s.owned, a.id], player: dress({ ...s.player, [a.key]: a.id }) }
    }
    case 'placeProp': {
      const price = variantPrice(a.slot, a.variant), slot = SLOTS.find(x => x.id === a.slot)
      if (price === undefined || !slot || !isClean(slot, s.cleaned, s.garden)) return s
      const has = s.owned.includes(a.variant)
      if (!has && s.coins < price) return s
      return { ...s, coins: has ? s.coins : s.coins - price, owned: has ? s.owned : [...s.owned, a.variant], garden: { ...s.garden, [a.slot]: a.variant } }
    }
    case 'clean': // Temizlik bedava, altın da kazandırmaz
      return !DIRTY.includes(a.id) || s.cleaned.includes(a.id) ? s : { ...s, cleaned: [...s.cleaned, a.id] }
    case 'reset':
      return newGame()
  }
}

const obj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0)

/** Eski kayıtlarda yüz ayarı yoktur: sıfırlar çizimin kendi yüzüdür */
const parseLook = (v: unknown): Look => {
  const o = obj(v) ? v : {}, at = (k: string, max: number) => { const n = num(o[k]); return Number.isInteger(n) && n <= max ? n : 0 }
  return { ...PLAIN, ...Object.fromEntries(PARTS.map(p => [p.key, at(p.key, 4)])), tone: at('tone', TONES.length - 1) }
}

/** Bozuk veya eski kayıt oyunu çökertmesin: tanınmayan her alan varsayılana döner. */
export function parseSave(raw: string | null): GameState {
  const base = newGame()
  if (!raw) return base
  let d: unknown
  try { d = JSON.parse(raw) } catch { return base }
  if (!obj(d) || d.version !== 1) return base
  const owned = [...new Set([...base.owned, ...strs(d.owned)])]
  const p = d.player
  const wear = (k: WearKey) => { const v = obj(p) ? p[k] : ''; return typeof v === 'string' && canWear(k, v, owned) ? v : OPTIONAL.includes(k) ? '' : WEAR[k][0].id }
  const player: Player | null = obj(p) && typeof p.name === 'string' && p.name.trim()
    ? dress({
        name: p.name.slice(0, 18), look: parseLook(p.look),
        face: FACES.find(f => f === p.face) ?? FACES[0],
        hair: wear('hair'), outfit: wear('outfit'), hat: wear('hat'), glasses: wear('glasses'),
      })
    : null
  const cases: GameState['cases'] = {}
  if (obj(d.cases)) for (const [id, c] of Object.entries(d.cases)) if (obj(c))
    cases[id] = {
      introSeen: c.introSeen === true, sceneStars: Math.min(3, num(c.sceneStars)), bestScore: num(c.bestScore),
      lab: obj(c.lab) ? Object.fromEntries(Object.entries(c.lab).map(([k, v]) => [k, num(v)])) : {},
      photoRestored: c.photoRestored === true, clues: strs(c.clues), interrogated: strs(c.interrogated),
      wrongArrests: num(c.wrongArrests), solved: c.solved === true,
    }
  const garden: GameState['garden'] = {}
  if (obj(d.garden)) for (const [slot, v] of Object.entries(d.garden)) if (typeof v === 'string' && variantPrice(slot, v) !== undefined) garden[slot] = v
  return { version: 1, player, coins: num(d.coins), cases, owned, garden, cleaned: [...new Set(strs(d.cleaned))].filter(id => DIRTY.includes(id)) }
}
