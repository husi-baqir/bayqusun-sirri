import { useState } from 'react'
import { Asset, assetLabel, Avatar, Icon } from '../assets/index.tsx'
import { FACES, fits, OPTIONAL, suits, WEAR, wearAsset, type WearKey } from '../core/catalog.ts'
import { FaceEditor } from './FaceEditor.tsx'
import { t } from '../i18n/index.ts'
import { useGame } from '../core/store.tsx'

const TABS: [WearKey, string][] = [['outfit', 'Kıyafet'], ['hair', 'Saç ve başörtüsü'], ['hat', 'Şapka'], ['glasses', 'Gözlük']]

export function Wardrobe() {
  const { state, dispatch } = useGame()
  const [tab, setTab] = useState<WearKey>('outfit')
  const [face, setFace] = useState(false)
  const [trying, setTrying] = useState<string | null>(null)
  const p = state.player!
  const wear = (id: string) => { setTrying(null); dispatch({ type: 'updatePlayer', patch: { [tab]: id } }) }
  return (
    <section className="wardrobe">
      <div className="creator-preview">
        <Avatar player={trying ? { ...p, [tab]: trying } : p} />
        <p aria-live="polite">{trying ? t('Deniyorsun: {ad}', { ad: assetLabel(wearAsset(p.face, trying)) }) : p.name}</p>
        <button onClick={() => { setTrying(null); dispatch({ type: 'updatePlayer', patch: { face: FACES[(FACES.indexOf(p.face) + 1) % FACES.length] } }) }}>{t('Dedektifi değiştir')}</button>
      </div>
      <div className="rack">
        <h2>{t('Gardırop')}</h2>
        <div className="tabs" role="tablist">{TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={!face && k === tab} onClick={() => { setTab(k); setTrying(null); setFace(false) }}>{t(l)}</button>)}
          <button role="tab" aria-selected={face} onClick={() => { setFace(true); setTrying(null) }}>{t('Yüz')}</button></div>
        {face ? <FaceEditor player={p} onChange={look => dispatch({ type: 'updatePlayer', patch: { look } })} /> : <ul className="cards">
          {WEAR[tab].filter(w => (tab === 'hair' ? fits(p.face, w.id) : tab === 'outfit' ? suits(p.face, w.id) : true)).map(w => {
            const owned = state.owned.includes(w.id), on = p[tab] === w.id, short = w.price - state.coins
            return (
              <li key={w.id} className={on ? 'on' : ''}>
                <Asset id={wearAsset(p.face, w.id)} quiet /><b>{assetLabel(wearAsset(p.face, w.id))}</b>
                {on ? (OPTIONAL.includes(tab) ? <button onClick={() => wear('')}>{t('Çıkar')}</button> : <button disabled>{t('Üzerinde')}</button>)
                  : owned ? <button onClick={() => wear(w.id)}>{t('Kullan')}</button>
                  : <div className="row"><button aria-pressed={trying === w.id} onClick={() => setTrying(trying === w.id ? null : w.id)}>{t('Dene')}</button>
                      <button className="buy" disabled={short > 0} onClick={() => { setTrying(null); dispatch({ type: 'buyWear', key: tab, id: w.id }) }}><Icon id="coin" />{short > 0 ? t('{n} altın eksik', { n: short }) : t('{n} altına al', { n: w.price })}</button></div>}
              </li>
            )
          })}
        </ul>}
      </div>
    </section>
  )
}
