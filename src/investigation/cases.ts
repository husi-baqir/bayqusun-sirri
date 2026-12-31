import type { GameState } from '../core/state.ts'
import { case1 } from './case1.ts'
import { case2 } from './case2.ts'
import { case3 } from './case3.ts'
import { case4 } from './case4.ts'
import { case5 } from './case5.ts'
import { generate } from './endless.ts'
import { getLang, t } from '../i18n/index.ts'
import type { CaseDef, Line } from './types.ts'

/** Elle yazılmış davalar; bunlar bitince oyun yeni dava üretir. */
export const STORY: CaseDef[] = [case1, case2, case3, case4, case5].map((c, i) => {
  // Dosyalarda katil hep ilk yazılı; ekranda yeri her davada değişsin
  const s = c.suspects, k = [1, 3, 2, 0, 4][i] % s.length, rest = s.filter(x => x.id !== c.killer)
  return { ...c, suspects: [...rest.slice(0, k), s.find(x => x.id === c.killer)!, ...rest.slice(k)] }
})
/** Elle yazılmış davayı seçili dile çevirir */
const translate = (c: CaseDef): CaseDef => {
  const say = (l: Line[]) => l.map(x => ({ ...x, text: t(x.text) }))
  return {
    ...c, title: t(c.title), traits: Object.fromEntries(Object.entries(c.traits).map(([k, v]) => [k, t(v)])), intro: say(c.intro), confession: say(c.confession),
    evidence: c.evidence.map(e => ({ ...e, found: t(e.found), report: t(e.report) })), suspects: c.suspects.map(s => ({ ...s, role: t(s.role), talk: say(s.talk) })),
  }
}
const made = new Map<string, CaseDef>()
/** i. dava, seçili dilde. Üretilen davanın içeriği dile göre değişmez, yalnız metni çevrilir. */
export function caseAt(i: number): CaseDef {
  const key = `${getLang()}${i}`
  if (!made.has(key)) made.set(key, i < STORY.length ? translate(STORY[i]) : generate(i - STORY.length))
  return made.get(key)!
}
/** Oyuncunun sıradaki davası: ilk çözülmemiş dosya */
export function currentCase(cases: GameState['cases']) { let i = 0; while (cases[caseAt(i).id]?.solved) i++; return i }
/** Bir dava, kendinden önceki çözülünce açılır. */
export const isOpen = (i: number, cases: GameState['cases']) => i <= currentCase(cases)
