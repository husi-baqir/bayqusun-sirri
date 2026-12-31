import { useState } from 'react'
import { Asset, assetLabel, Avatar } from '../assets/index.tsx'
import { FACES, fits, headOf, suits, WEAR, wearAsset, type WearKey } from '../core/catalog.ts'
import { FaceEditor } from './FaceEditor.tsx'
import { t } from '../i18n/index.ts'
import { useGame } from '../core/store.tsx'
import type { Player } from '../core/state.ts'

function Choice({ title, ids, value, onPick, art = id => id, label = id => assetLabel(art(id)) }: { title: string; ids: string[]; value: string; onPick: (id: string) => void; art?: (id: string) => string; label?: (id: string) => string }) {
  return (
    <fieldset className="choice">
      <legend>{title}</legend>
      {ids.map(id => (
        <button key={id} type="button" aria-pressed={id === value} onClick={() => onPick(id)}>
          <Asset id={art(id)} quiet /><span>{label(id)}</span>
        </button>
      ))}
    </fieldset>
  )
}

const free = (k: WearKey) => WEAR[k].filter(w => !w.price).map(w => w.id)

export function CharacterCreator() {
  const { dispatch } = useGame()
  const [p, set] = useState<Player>({ name: '', face: FACES[0], hair: free('hair')[0], outfit: free('outfit')[0], hat: '', glasses: '' })
  const [step, setStep] = useState<'style' | 'face'>('style')
  const name = p.name.trim()
  return (
    <form className="creator" onSubmit={e => { e.preventDefault(); if (name) dispatch({ type: 'createPlayer', player: { ...p, name } }) }}>
      <div className="creator-preview">
        <div className="brand"><Asset id="ui_logo" quiet /><div><h1>{t('Baykuşun Sırrı')}</h1><p>{t('Dedektif oyunu')}</p></div></div>
        <Avatar player={p} />
      </div>
      <div className="creator-form">
        <h2>{t('Dedektifini oluştur')}</h2>
        <label className="name">{t('Ad')}<input value={p.name} maxLength={18} autoComplete="off" onChange={e => set({ ...p, name: e.target.value })} /></label>
        <div className="tabs" role="tablist">{([['style', 'Saç ve kıyafet'], ['face', 'Yüz']] as const).map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={step === k} onClick={() => setStep(k)}>{t(l)}</button>)}</div>
        {step === 'face' ? <FaceEditor player={p} onChange={look => set({ ...p, look })} /> : <>
        <Choice title={t('Dedektif')} ids={FACES} value={p.face} onPick={face => set({ ...p, face, hair: fits(face, p.hair) ? p.hair : free('hair')[0], outfit: suits(face, p.outfit) ? p.outfit : free('outfit')[0] })} art={f => headOf(f, 'hair_short')} label={f => t(f === 'face_1' ? 'Kadın' : 'Erkek')} />
        <Choice title={t(p.face === 'face_1' ? 'Saç ve başörtüsü' : 'Saç ve sakal')} ids={free('hair').filter(h => fits(p.face, h))} value={p.hair} onPick={hair => set({ ...p, hair })} art={h => wearAsset(p.face, h)} />
        <Choice title={t('Kıyafet')} ids={free('outfit').filter(o => suits(p.face, o))} value={p.outfit} onPick={outfit => set({ ...p, outfit })} /></>}
        <button className="primary" disabled={!name}>{t(name ? 'Göreve başla' : 'Önce adını yaz')}</button>
      </div>
    </form>
  )
}
