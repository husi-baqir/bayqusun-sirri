import type { CaseDef } from './types.ts'

export const COMBO_MS = 6000
export const MAX_COMBO = 5
export const MISS_PENALTY = 200

export const scoreFor = (combo: number) => 1000 * combo
export const nextCombo = (combo: number, sinceLastMs: number) => (sinceLastMs <= COMBO_MS ? Math.min(MAX_COMBO, combo + 1) : 1)
export const starsFor = (score: number) => (score >= 12000 ? 3 : score >= 7000 ? 2 : 1)
/** İlk çözüm tam, tekrar oynama az para verir. */
export const sceneReward = (stars: number, firstTime: boolean) => stars * (firstTime ? 40 : 20)
export const arrestReward = (c: CaseDef, wrong: number) => Math.max(c.minReward, c.solveReward - wrong * c.wrongPenalty)

export function shuffle<T>(list: readonly T[], rnd: () => number = Math.random): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** İlk turda deliller her zaman hedeftir ve listede önce kurban gelir. */
export function buildRound(c: CaseDef, first: boolean, rnd: () => number = Math.random) {
  const spots = shuffle(c.spots, rnd)
  const placed = [...(first ? [c.body] : []), ...c.items.map((it, i) => ({ ...it, ...spots[i] }))]
  const must = first ? c.evidence.map(e => e.item).filter(id => id !== c.body.id) : []
  const rest = shuffle(c.items.map(i => i.id).filter(id => !must.includes(id)), rnd)
  const lead = first ? [c.body.id] : []
  return { placed, targets: [...lead, ...shuffle([...must, ...rest].slice(0, c.targetsPerRound - lead.length), rnd)] }
}

/** 9 parçalık karışım; hiçbir zaman çözülmüş başlamaz. */
export function puzzleStart(rnd: () => number = Math.random) {
  const t = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8], rnd)
  return isSolved(t) ? [1, 0, ...t.slice(2)] : t
}
export const isSolved = (t: number[]) => t.every((v, i) => v === i)
