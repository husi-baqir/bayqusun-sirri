import { useEffect, useSyncExternalStore } from 'react'
import { Engine, type Fx } from './engine.ts'
import { AIR, type Air, type Mood } from './score.ts'

const KEY = 'shadows-of-truth/sound'
export interface SoundPrefs { on: boolean; music: number; fx: number }
const DEFAULT: SoundPrefs = { on: true, music: 0.6, fx: 0.7 }
const level = (v: unknown, d: number) => (typeof v === 'number' && v >= 0 && v <= 1 ? v : d)
function load(): SoundPrefs {
  try { const p = JSON.parse(localStorage.getItem(KEY) ?? '{}'); return { on: p?.on !== false, music: level(p?.music, DEFAULT.music), fx: level(p?.fx, DEFAULT.fx) } } catch { return DEFAULT }
}
let prefs = load(), ctx: AudioContext | null = null, engine: Engine | null = null
const listeners = new Set<() => void>()

interface Place { mood: Mood; air: Air }
/** Üst üste açılan ekranlar: en son açılanın müziği çalar */
const stack: Place[] = []
let mood: Mood | null = null, air: Air = 'none', barNo = 0, nextAt = 0

function levels() {
  if (!engine || !ctx) return
  const t = ctx.currentTime, on = prefs.on ? 1 : 0
  engine.music.gain.setTargetAtTime(prefs.music * 0.85 * on, t, 0.05)
  engine.air.gain.setTargetAtTime(prefs.fx * 0.75 * on, t, 0.05)
  engine.fx.gain.setTargetAtTime(prefs.fx * on, t, 0.02)
}
function sync() {
  const top = stack.at(-1)
  if (!engine || !ctx || !top) return
  if (top.mood !== mood) { mood = top.mood; barNo = 0; engine.startMood(); nextAt = ctx.currentTime + 0.25 }
  if (top.air !== air) { air = top.air; engine.startAir(air) }
}
function tick() {
  if (!engine || !ctx || !mood || ctx.state !== 'running') return
  if (nextAt < ctx.currentTime) nextAt = ctx.currentTime + 0.1 // sekme uyuduysa birikmiş ölçüleri atla
  while (nextAt < ctx.currentTime + 0.7) nextAt += engine.bar(mood, barNo++, nextAt)
}
/** Tarayıcı ancak kullanıcı dokununca ses açmaya izin verir */
function wake() {
  if (!ctx) {
    try { ctx = new AudioContext() } catch { return }
    engine = new Engine(ctx); levels(); sync(); setInterval(tick, 150)
  }
  if (ctx.state === 'suspended' && !document.hidden) void ctx.resume()
}
if (typeof window !== 'undefined') {
  for (const e of ['pointerdown', 'keydown'] as const) window.addEventListener(e, wake, { capture: true })
  document.addEventListener('visibilitychange', () => { if (ctx) void (document.hidden ? ctx.suspend() : ctx.resume()) })
  document.addEventListener('click', e => { const b = (e.target as Element).closest?.('button'); if (b && !b.disabled && !b.matches('.hidden-item,.slot,.tiles button')) sfx('click') }, true)
}

export function sfx(name: Fx, lvl = 1) { if (ctx?.state === 'running' && prefs.on) engine!.play(name, lvl) }
export function speak(who: string, face: string, text: string) {
  if (ctx?.state !== 'running' || !prefs.on) return
  let h = 0; for (const c of who) h = (h * 31 + c.charCodeAt(0)) >>> 0
  engine!.murmur(who === 'player' ? (face === 'face_1' ? 225 : 128) : 115 + (h % 12) * 11, text.length)
}
export function setSound(p: Partial<SoundPrefs>) {
  prefs = { ...prefs, ...p }; levels(); listeners.forEach(l => l())
  try { localStorage.setItem(KEY, JSON.stringify(prefs)) } catch { /* depolama kapalı */ }
}
export const useSoundPrefs = () => useSyncExternalStore(l => { listeners.add(l); return () => listeners.delete(l) }, () => prefs)
/** Ekran açıkken bu müzik ve ortam sesi çalar */
export function useSoundscape(m: Mood, scene?: string) {
  useEffect(() => {
    const p: Place = { mood: m, air: scene ? AIR[scene] ?? 'none' : 'none' }
    stack.push(p); sync()
    return () => { stack.splice(stack.indexOf(p), 1); queueMicrotask(sync) }
  }, [m, scene])
}
/** Yalnız geliştirme: kontrol için durum */
export const soundState = () => ({ ctx: ctx?.state ?? 'none', mood, air, bars: barNo, prefs })
