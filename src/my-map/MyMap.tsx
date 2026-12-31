import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { Asset, assetLabel, assetUrl, Avatar, Icon, Tone, viewUrl, type View } from '../assets/index.tsx'
import { bodyOf, AREAS, areaTasks, headOf, isClean, isSkirt, type Area, type Slot, type Task } from '../core/catalog.ts'
import { num, t } from '../i18n/index.ts'
import { sfx, useSoundscape } from '../audio/sound.ts'
import { useGame } from '../core/store.tsx'
import type { Player } from '../core/state.ts'
import { dist, findPath, walkable, type Pt } from './path.ts'

const CLEAN_MS = 1500
const SPEED = 15 // sahne genişliğinin yüzdesi / saniye

/** step: yürüyüş evresi (radyan), 0 = duruyor. Yan görsel sağa bakar, sola giderken aynalanır. */
function Walker({ player, step, view, flip }: { player: Player; step: number; view: View; flip: boolean }) {
  const s = Math.sin(step), bob = step ? Math.abs(Math.cos(step)) : 0, skirt = isSkirt(player.outfit), body = bodyOf(player.outfit)
  const vars = {
    '--s': s.toFixed(3), '--l': Math.max(0, s).toFixed(3), '--r': Math.max(0, -s).toFixed(3), '--bob': bob.toFixed(3), '--on': step ? 1 : 0,
    // Yandan: adım açılıp kapanır; dururken ayaklar yarı açık
    '--open': (step ? 0.3 + 0.7 * Math.abs(s) : 0.42).toFixed(3),
  } as CSSProperties
  const sheer = view !== 'front'
  const parts = view === 'side' ? ['stride', 'trunk'] : [...(skirt ? ['skirt'] : ['leg-l', 'leg-r']), 'torso', 'arm-l', 'arm-r']
  const src = sheer ? viewUrl(view, body) : assetUrl(body)!
  return (
    <span className={`walker ${view} ${skirt ? 'long' : ''} ${step ? 'moving' : 'idle'}`} style={{ ...vars, transform: view === 'side' && flip ? 'scaleX(-1)' : undefined }}>
      <span className="figure">
        <span className={sheer ? 'wide' : 'narrow'}>{parts.map(part => <img key={part} className={`body ${part}`} src={src} alt="" draggable={false} />)}</span>
        {sheer ? <span className="avatar" role="img" aria-label={player.name}>
          <img className="layer" src={viewUrl(view, headOf(player.face, player.hair))} alt="" draggable={false} />
          <Tone player={player} view={view === 'side' ? 'side/' : 'back/'} />
          {player.hat && <Asset id={player.hat} className={`layer hat ${player.face}`} quiet />}
        </span> : <Avatar player={player} headOnly />}
      </span>
    </span>
  )
}

/** Gidilen yöne göre görünüş */
export const facing = (dx: number, dy: number): View => (Math.abs(dx) >= Math.abs(dy) * 0.45 ? 'side' : dy < 0 ? 'back' : 'front')

function Litter({ id, x, y, z, width, busy, onClick }: { id: string; x: number; y: number; z: number; width: number; busy: boolean; onClick: () => void }) {
  return (
    <button className={`slot litter ${busy ? 'busy' : ''}`} aria-label={t('{ad}: temizle', { ad: assetLabel(id) })} style={{ left: `${x}%`, top: `${y}%`, width: `${width}%`, zIndex: Math.round(z * 10) }} onClick={e => { e.stopPropagation(); onClick() }}>
      <Asset id={id} quiet />
      {busy ? <><i className="dust" /><i className="dust" /><i className="dust" /></> : <em><Icon id="broom" />{t('Temizle')}</em>}
    </button>
  )
}

const ZOOMS = [1, 1.5, 2.1]

/** Bölüm seçici + seçili bölüm */
export function MyMap({ onGoToCase }: { onGoToCase: () => void }) {
  const { state } = useGame()
  const [id, setId] = useState(AREAS[0].id)
  const solved = Object.values(state.cases).filter(c => c.solved).length
  const area = AREAS.find(a => a.id === id)!
  const nav = <nav className="areas" aria-label={t('Bölümler')}>{AREAS.map(a => {
    const left = a.needs - solved
    return <button key={a.id} aria-pressed={a.id === id} disabled={left > 0} onClick={() => setId(a.id)}>{left > 0 && <Icon id="lock" />}{t(a.name)}{left > 0 && <small>{t('{n} dava daha', { n: left })}</small>}</button>
  })}</nav>
  return <AreaMap key={id} area={area} nav={nav} onGoToCase={onGoToCase} />
}

function AreaMap({ area, nav, onGoToCase }: { area: Area; nav: ReactNode; onGoToCase: () => void }) {
  const { state, dispatch } = useGame()
  useSoundscape(area.id === 'house' ? 'home' : 'garden', area.scene)
  const [zoom, setZoom] = useState(1)
  const port = useRef<HTMLDivElement>(null), drag = useRef<{ x: number; y: number; l: number; t: number; moved: boolean } | null>(null)
  const [pos, setPos] = useState<Pt>(area.start)
  const [flip, setFlip] = useState(false)
  const [view, setView] = useState<View>('front')
  const [step, setStep] = useState(0)
  const [open, setOpen] = useState<Slot | null>(null)
  const [pick, setPick] = useState<string | null>(null)
  const [say, setSay] = useState(t(area.hello))
  const [walking, setWalking] = useState(false)
  const [cleaning, setCleaning] = useState<string | null>(null)
  const [tasksOpen, setTasksOpen] = useState(() => window.innerWidth > 760)
  const broom = useRef<ReturnType<typeof setTimeout>>(undefined)
  const at = useRef(pos), timer = useRef<ReturnType<typeof setInterval>>(undefined)
  useEffect(() => () => { clearInterval(timer.current); clearTimeout(broom.current) }, [])
  useEffect(() => { if (!say) return; const id = setTimeout(() => setSay(''), 3500); return () => clearTimeout(id) }, [say])

  // Yakınlaştırılmış haritada kamera karakteri izler
  useEffect(() => {
    const v = port.current
    if (!v || drag.current || (v.scrollWidth <= v.clientWidth && v.scrollHeight <= v.clientHeight)) return
    const x = (pos.x / 100) * v.scrollWidth, y = (pos.y / 100) * v.scrollHeight
    v.scrollLeft += (x - v.clientWidth / 2 - v.scrollLeft) * (walking ? 0.12 : 1)
    v.scrollTop += (y - v.clientHeight * 0.6 - v.scrollTop) * (walking ? 0.12 : 1)
    // Dururken yalnız yakınlık değişince ortala; kullanıcı haritayı serbestçe gezebilsin
  }, [walking ? pos : null, zoom])
  const grab = (e: PointerEvent) => { const v = port.current!; if (e.pointerType === 'mouse' && v.scrollWidth > v.clientWidth) drag.current = { x: e.clientX, y: e.clientY, l: v.scrollLeft, t: v.scrollTop, moved: false } }
  const pull = (e: PointerEvent) => {
    const d = drag.current, v = port.current!
    if (!d || !e.buttons) return
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) d.moved = true
    if (d.moved) { v.scrollLeft = d.l - (e.clientX - d.x); v.scrollTop = d.t - (e.clientY - d.y) }
  }
  const walk = (to: Pt, then?: () => void, loud = 1) => {
    let foot = 0
    clearInterval(timer.current); setWalking(true)
    const path = findPath(at.current, to, area)
    let last = performance.now(), gone = 0
    timer.current = setInterval(() => {
      const t = performance.now()
      let step = ((t - last) / 1000) * SPEED
      last = t; gone += step
      while (path.length && step > 0) {
        const d = dist(at.current, path[0])
        const dx = path[0].x - at.current.x, dy = ((path[0].y - at.current.y) * 9) / 16
        if (d > 0.4) { setView(facing(dx, dy)); if (Math.abs(dx) > 0.2) setFlip(dx < 0) }
        if (d <= step) { step -= d; at.current = path.shift()! }
        else { const k = step / d, a = at.current; at.current = { x: a.x + (path[0].x - a.x) * k, y: a.y + (path[0].y - a.y) * k }; step = 0 }
      }
      setPos(at.current); setStep(gone * 1.25 + 0.01)
      const f = Math.floor((gone * 1.25) / Math.PI)
      if (f > foot) { foot = f; sfx('step', loud) }
      if (!path.length) { clearInterval(timer.current); setStep(0); setWalking(false); setView('front'); then?.() }
    }, 16)
  }
  const close = () => { setOpen(null); setPick(null) }
  const onGround = (e: MouseEvent<HTMLDivElement>) => {
    const dragged = drag.current?.moved
    drag.current = null
    if (cleaning || dragged) return
    if (open) return close()
    const r = e.currentTarget.getBoundingClientRect()
    walk({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }
  // Boş kalınca kendi kendine gezinsin
  useEffect(() => {
    if (walking || open || cleaning) return
    const t = setTimeout(() => {
      for (let i = 0; i < 40; i++) {
        const a = Math.random() * Math.PI * 2, r = 8 + Math.random() * 16
        const to = { x: at.current.x + Math.cos(a) * r, y: at.current.y + Math.sin(a) * r }
        if (walkable(to, area)) return walk(to, undefined, 0.45)
      }
    }, 3500 + Math.random() * 3500)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walking, open, cleaning])
  const clean = (id: string, stand: Pt) => {
    if (cleaning) return
    close()
    walk(stand, () => {
      sfx('sweep'); setCleaning(id); setSay(t('Kolları sıvayalım!'))
      broom.current = setTimeout(() => { setCleaning(null); dispatch({ type: 'clean', id }); setSay(t('Tertemiz oldu!')) }, CLEAN_MS)
    })
  }
  const visit = (s: Slot) => {
    if (cleaning) return
    if (!isClean(s, state.cleaned, state.garden)) return clean(s.id, s.stand)
    close(); walk(s.stand, () => { setOpen(s); setPick(state.garden[s.id] ?? s.variants[0].id); setSay(t(s.line)) })
  }
  const goTask = (x: Task) => {
    if (window.innerWidth <= 760) setTasksOpen(false) // dar ekranda liste seçimi örtmesin
    const s = area.slots.find(s => s.id === x.slot), m = area.mess.find(m => m.id === x.mess)
    if (s) visit(s)
    if (m) clean(m.id, m.stand)
  }

  const chosen = open?.variants.find(v => v.id === pick), owned = !!chosen && state.owned.includes(chosen.id)
  const placed = !!open && state.garden[open.id] === pick, short = chosen && !owned ? chosen.price - state.coins : 0
  const tasks = areaTasks(area, state.cleaned, state.garden), done = tasks.filter(x => x.done).length
  // Yerleştirme görevi, yeri temizlenmeden görünmez
  const next = tasks.filter(x => !x.done && (!x.id.startsWith('place-') || tasks.find(c => c.id === `clean-${x.slot}`)!.done)).slice(0, 4)
  return (
    <section className="map">
      <div className="map-top">{nav}<span>{t('Görev: {a}/{b}', { a: done, b: tasks.length })}</span><div className="bar"><i style={{ width: `${(done / tasks.length) * 100}%` }} /></div></div>
      <div className={`tasks ${tasksOpen ? 'open' : ''}`}>
        <button className="tasks-head" aria-expanded={tasksOpen} onClick={() => setTasksOpen(!tasksOpen)}>{t('Görevler')} <b>{tasks.length - done}</b></button>
        {tasksOpen && (next.length ? <ul>{next.map(x => <li key={x.id}><Icon id={x.kind} /><span>{t(x.text, { ad: t(x.name) })}</span><button disabled={!!cleaning} onClick={() => goTask(x)}>{t('Git')}</button></li>)}</ul> : <p>{t('Burası tamamlandı. Eşyaları dilediğin gibi değiştirebilirsin.')}</p>)}
      </div>
      <div className="zoom"><button aria-label={t('Yakınlaştır')} disabled={zoom === ZOOMS.at(-1)} onClick={() => setZoom(ZOOMS[ZOOMS.indexOf(zoom) + 1])}>+</button><button aria-label={t('Uzaklaştır')} disabled={zoom === 1} onClick={() => setZoom(ZOOMS[ZOOMS.indexOf(zoom) - 1])}>−</button></div>
      <div className={`scroller ${zoom > 1 ? 'zoomed' : ''}`} ref={port} onPointerDown={grab} onPointerMove={pull}><div className="stage" style={{ '--zoom': zoom } as CSSProperties} onClick={onGround}>
        <Asset id={area.scene} className="bg" quiet />
        {area.slots.map(s => {
          const id = open?.id === s.id && pick ? pick : state.garden[s.id]
          if (!isClean(s, state.cleaned, state.garden)) return <Litter key={s.id} id={s.litter} x={s.x} y={s.base} z={s.y} width={Math.min(s.width, 11)} busy={cleaning === s.id} onClick={() => visit(s)} />
          return (
            <button key={s.id} className={`slot ${id ? '' : 'vacant'} ${open?.id === s.id && !placed ? 'preview' : ''}`} aria-label={id ? `${t(s.name)}: ${assetLabel(id)}` : t('{ad}: boş', { ad: t(s.name) })}
              style={{ left: `${s.x}%`, top: `${s.base}%`, width: `${s.width}%`, zIndex: Math.round(s.y * 10) }} onClick={e => { e.stopPropagation(); visit(s) }}>
              {id ? <Asset key={id} id={id} quiet /> : <span>+ {t(s.name)}</span>}
            </button>
          )
        })}
        {area.mess.filter(m => !state.cleaned.includes(m.id)).map(m => <Litter key={m.id} id={m.art} x={m.x} y={m.y + 2} z={m.y} width={m.width} busy={cleaning === m.id} onClick={() => clean(m.id, m.stand)} />)}
        <div className={`hero ${cleaning ? 'sweeping' : ''}`} style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: `${area.hero}%`, zIndex: Math.round(pos.y * 10) }}>
          {say && <span className="bubble">{say}</span>}
          <Walker player={state.player!} step={step} view={view} flip={flip} />
        </div>
      </div></div>
      {open && chosen && <div className="picker" role="dialog" aria-label={t('{ad} seç', { ad: t(open.name) })}>
        <div className="variants">{open.variants.map(v => (
          <button key={v.id} aria-pressed={v.id === pick} onClick={() => setPick(v.id)}><Asset id={v.id} quiet /><small>{state.owned.includes(v.id) ? t('Senin') : <><Icon id="coin" />{num(v.price)}</>}</small></button>
        ))}</div>
        <div className="row">
          <button className="ghost" onClick={close}>{t('Vazgeç')}</button>
          {short > 0 ? <button className="primary" onClick={onGoToCase}>{t('{n} altın eksik, davaya git', { n: num(short) })}</button>
            : <button className="primary" disabled={placed} onClick={() => { sfx('place'); dispatch({ type: 'placeProp', slot: open.id, variant: chosen.id }); close(); setSay(t('{ad}! Çok yakıştı.', { ad: assetLabel(chosen.id) })) }}>{placed ? t('Yerinde') : owned ? t('Yerleştir') : t('{n} altına al', { n: num(chosen.price) })}</button>}
        </div>
      </div>}
    </section>
  )
}
