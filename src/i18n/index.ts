import { useSyncExternalStore } from 'react'
import { STORY_AZ } from './story.az.ts'
import { STORY_EN } from './story.en.ts'
import { UI } from './ui.ts'

export type Lang = 'tr' | 'az' | 'en'
export const LANGS: { id: Lang; name: string }[] = [{ id: 'az', name: 'Azərbaycanca' }, { id: 'tr', name: 'Türkçe' }, { id: 'en', name: 'English' }]
/** Kaynak dil Türkçedir: metnin kendisi sözlük anahtarıdır. Eksik çeviri Türkçe görünür, testler eksik bırakmaz. */
const books: Record<Exclude<Lang, 'tr'>, Map<string, string>> = {
  az: new Map([...Object.entries(STORY_AZ), ...UI.map(([tr, az]) => [tr, az] as [string, string])]),
  en: new Map([...Object.entries(STORY_EN), ...UI.map(([tr, , en]) => [tr, en] as [string, string])]),
}
const KEY = 'shadows-of-truth/lang'
const known = (v: unknown): v is Lang => LANGS.some(l => l.id === v)
function first(): Lang {
  try { const v = localStorage.getItem(KEY); if (known(v)) return v } catch { /* depolama kapalı */ }
  const nav = typeof navigator === 'undefined' ? 'tr' : (navigator.language ?? 'tr').slice(0, 2)
  return known(nav) ? nav : typeof window === 'undefined' ? 'tr' : 'en'
}
let lang: Lang = first()
const listeners = new Set<() => void>()
const mark = () => { if (typeof document !== 'undefined') { document.documentElement.lang = lang; document.title = t('Baykuşun Sırrı') } }
mark()

export const getLang = () => lang
export function setLang(l: Lang) {
  lang = l; mark(); listeners.forEach(f => f())
  try { localStorage.setItem(KEY, l) } catch { /* depolama kapalı */ }
}
export const useLang = () => useSyncExternalStore(f => { listeners.add(f); return () => listeners.delete(f) }, getLang)
export const has = (l: Exclude<Lang, 'tr'>, text: string) => books[l].has(text)

/** Çevirir ve {ad} gibi yerleri doldurur */
export function t(text: string, vars?: Record<string, string | number>): string {
  const s = lang === 'tr' ? text : books[lang].get(text) ?? text
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s
}
export const num = (n: number) => n.toLocaleString(lang === 'en' ? 'en' : 'tr')
export const lower = (s: string) => s.toLocaleLowerCase(lang)
/** "Elif Hanım" -> "Elif xanım" / "Ms. Karaca" */
export function honorific(hon: string, full: string): string {
  const woman = hon.endsWith('Hanım'), given = hon.replace(/ (Hanım|Bey)$/, '')
  return lang === 'tr' ? hon : lang === 'az' ? `${given} ${woman ? 'xanım' : 'bəy'}` : `${woman ? 'Ms.' : 'Mr.'} ${full.split(' ').at(-1)}`
}
