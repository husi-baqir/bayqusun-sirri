import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Asset, assetLabel, Icon } from '../assets/index.tsx'
import { num, t } from '../i18n/index.ts'
import { sfx, useSoundscape } from '../audio/sound.ts'
import type { CaseDef } from './types.ts'
import { buildRound, COMBO_MS, MISS_PENALTY, nextCombo, scoreFor } from './logic.ts'

const VISIBLE = 4
interface Pop { key: number; x: number; y: number; text: string; bad?: boolean }

export function HiddenScene({ def, first, onFinish, onExit }: { def: CaseDef; first: boolean; onFinish: (score: number, seconds: number) => void; onExit: () => void }) {
  useSoundscape('hunt', def.scene)
  const [round] = useState(() => buildRound(def, first))
  const port = useRef<HTMLDivElement>(null)
  // Dar ekranda sahne taşar: kurbandan başla
  useEffect(() => { const v = port.current; if (v) v.scrollLeft = (def.body.x / 100) * v.scrollWidth - v.clientWidth / 2 }, [def])
  const [found, setFound] = useState<string[]>([])
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [hints, setHints] = useState(3)
  const [hint, setHint] = useState<string | null>(null)
  const [pops, setPops] = useState<Pop[]>([])
  const [secs, setSecs] = useState(0)
  const started = useRef(Date.now()), last = useRef(0), key = useRef(0)
  const left = round.targets.filter(t => !found.includes(t)), listed = left.slice(0, VISIBLE), done = !left.length

  useEffect(() => {
    if (done) { const id = setTimeout(() => onFinish(score, Math.round((Date.now() - started.current) / 1000)), 900); return () => clearTimeout(id) }
    const id = setInterval(() => {
      setSecs(Math.floor((Date.now() - started.current) / 1000))
      if (Date.now() - last.current > COMBO_MS) setCombo(0)
    }, 250)
    return () => clearInterval(id)
    // onFinish her çizimde yenilenir; yalnız bitiş anı önemli
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  const pop = (p: Omit<Pop, 'key'>) => { const k = ++key.current; setPops(l => [...l, { ...p, key: k }]); setTimeout(() => setPops(l => l.filter(q => q.key !== k)), 900) }
  const miss = (x: number, y: number) => { if (done) return; sfx('miss'); setCombo(0); last.current = 0; setScore(s => Math.max(0, s - MISS_PENALTY)); pop({ x, y, text: `−${MISS_PENALTY}`, bad: true }) }
  const onScene = (e: MouseEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); miss(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100) }
  const pick = (id: string, x: number, y: number) => {
    if (!listed.includes(id)) return miss(x, y)
    const now = Date.now(), c = nextCombo(combo, now - last.current)
    last.current = now; sfx('found', c)
    setCombo(c); setScore(s => s + scoreFor(c)); setFound(f => [...f, id]); setHint(null)
    pop({ x, y, text: `+${scoreFor(c)}${c > 1 ? ` x${c}` : ''}` })
  }

  return (
    <div className="hunt">
      <div className="hunt-top">
        <button className="ghost" onClick={onExit}>{t('Çık')}</button>
        <span>{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</span>
        <span className="combo" aria-label={t('Çarpan {n}', { n: combo })}>{[1, 2, 3, 4, 5].map(n => <i key={n} className={n <= combo ? 'on' : ''}>x{n}</i>)}</span>
        <span className="score">{t('{n} puan', { n: num(score) })}</span>
      </div>
      <div className="scroller" ref={port}><div className="stage" onClick={onScene}>
        <Asset id={def.scene} className="bg" quiet />
        {round.placed.filter(p => !found.includes(p.id)).map(p => (
          <button key={p.id} className={`hidden-item ${p.id === def.body.id ? 'body-item' : ''} ${hint === p.id ? 'hint' : ''}`} aria-label={assetLabel(p.id)}
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.width}%` }} onClick={e => { e.stopPropagation(); pick(p.id, p.x, p.y) }}>
            <Asset id={p.id} quiet />
          </button>
        ))}
        {pops.map(p => <span key={p.key} className={`pop ${p.bad ? 'bad' : ''}`} style={{ left: `${p.x}%`, top: `${p.y}%` }}>{p.text}</span>)}
      </div></div>
      <div className="hunt-list">
        <b>{found.length}/{round.targets.length}</b>
        <ul>{listed.map(id => <li key={id}><Asset id={id} quiet /><span>{assetLabel(id)}</span></li>)}</ul>
        <button className="hint-button" disabled={!hints || done || !!hint} onClick={() => { sfx('hint'); setHints(hints - 1); setHint(listed[0]) }}><Icon id="hint" />{t('İpucu ({n})', { n: hints })}</button>
      </div>
    </div>
  )
}
