import type { Area } from '../core/catalog.ts'
/** Yolun bilmesi gerekenler: sınır ve engeller */
export type Ground = Pick<Area, 'yard' | 'slots'>
export interface Pt { x: number; y: number }

export const COLS = 64, ROWS = 36

const inYard = (p: Pt, YARD: Pt[]) => {
  let ok = false
  for (let i = 0, j = YARD.length - 1; i < YARD.length; j = i++) {
    const a = YARD[i], b = YARD[j]
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) ok = !ok
  }
  return ok
}
export const walkable = (p: Pt, g: Ground) =>
  inYard(p, g.yard) && !g.slots.some(s => ((p.x - s.x) / s.rx) ** 2 + ((p.y - (s.y - 2)) / s.ry) ** 2 < 1)

const centre = (i: number): Pt => ({ x: ((i % COLS) + 0.5) * (100 / COLS), y: (Math.floor(i / COLS) + 0.5) * (100 / ROWS) })
/** Ekranda görünen mesafe (16:9) */
export const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, ((a.y - b.y) * 9) / 16)

function clear(a: Pt, b: Pt, g: Ground) {
  const n = Math.ceil(dist(a, b) / 0.5)
  for (let i = 1; i < n; i++) if (!walkable({ x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n }, g)) return false
  return true
}

/** Tıklanan noktaya (ya da en yakın yürünebilir yere) engellerin çevresinden giden yol. */
export function findPath(from: Pt, to: Pt, g: Ground): Pt[] {
  const free = Array.from({ length: COLS * ROWS }, (_, i) => walkable(centre(i), g))
  const nearest = (p: Pt, ok: (i: number) => boolean) => { let best = -1, d = Infinity; for (let i = 0; i < free.length; i++) { const e = dist(centre(i), p); if (e < d && ok(i)) { d = e; best = i } } return best }
  const start = nearest(from, i => free[i])
  if (start < 0) return []
  const prev = new Map<number, number>([[start, -1]])
  const queue = [start]
  for (let q = 0; q < queue.length; q++) {
    const c = queue[q], cx = c % COLS, cy = Math.floor(c / COLS)
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const x = cx + dx, y = cy + dy, n = y * COLS + x
      if (x < 0 || y < 0 || x >= COLS || y >= ROWS || !free[n] || prev.has(n)) continue
      prev.set(n, c); queue.push(n)
    }
  }
  // Hedef: gidilebilen yerlerin en yakını
  const goal = nearest(to, i => prev.has(i))
  const end = walkable(to, g) && clear(centre(goal), to, g) ? to : centre(goal)
  const pts: Pt[] = [end]
  for (let c = goal; c !== -1; c = prev.get(c)!) pts.unshift(centre(c))
  // Gereksiz dönüşleri at
  const out: Pt[] = []
  let at = from
  for (let i = 0; i < pts.length; ) {
    let j = pts.length - 1
    while (j > i && !clear(at, pts[j], g)) j--
    out.push(pts[j]); at = pts[j]; i = j + 1
  }
  return out
}
