import { useEffect, useRef, useState } from 'react'
import { Avatar, Icon, type IconId } from './assets/index.tsx'
import { sfx, useSoundscape } from './audio/sound.ts'
import { CharacterCreator } from './character-creator/CharacterCreator.tsx'
import { Wardrobe } from './character-creator/Wardrobe.tsx'
import { useGame } from './core/store.tsx'
import { num, t, useLang } from './i18n/index.ts'
import { Investigation } from './investigation/Investigation.tsx'
import { MyMap } from './my-map/MyMap.tsx'
import { Settings } from './Settings.tsx'

type Page = 'case' | 'map' | 'wardrobe'
const PAGES: [Page, string, IconId][] = [['case', 'Dava', 'cases'], ['map', 'Evim', 'map'], ['wardrobe', 'Gardırop', 'wardrobe']]
export function App() {
  const { state, dispatch } = useGame()
  const [page, setPage] = useState<Page>('case')
  const [ask, setAsk] = useState(false)
  useLang()
  useSoundscape('noir', 'scene_office')
  const purse = useRef(state.coins)
  useEffect(() => { if (state.coins > purse.current) sfx('coin'); else if (state.coins < purse.current && state.player) sfx('buy'); purse.current = state.coins }, [state.coins, state.player])
  if (!state.player) return <><CharacterCreator /><Settings className="corner" /></>
  return (
    <div className="app">
      <header>
        <Avatar player={state.player} className="mini" /><b className="who">{state.player.name}</b>
        <span className="coins"><Icon id="coin" /><span>{t('{n} altın', { n: num(state.coins) })}</span></span>
        <Settings onReset={() => setAsk(true)} />
      </header>
      <nav>{PAGES.map(([k, l, icon]) => <button key={k} aria-current={page === k ? 'page' : undefined} onClick={() => setPage(k)}><Icon id={icon} /><span>{t(l)}</span></button>)}</nav>
      <main>
        {page === 'case' && <Investigation onGoToMap={() => setPage('map')} />}
        {page === 'map' && <MyMap onGoToCase={() => setPage('case')} />}
        {page === 'wardrobe' && <Wardrobe />}
      </main>
      {ask && <div className="modal" role="dialog" aria-label={t('Yeni oyun')}><div className="panel">
        <h2>{t('Baştan başlansın mı?')}</h2><p>{t('Karakterin, altının ve bahçen silinir.')}</p>
        <div className="row"><button className="primary" autoFocus onClick={() => setAsk(false)}>{t('Oyuna dön')}</button><button className="danger" onClick={() => { setAsk(false); setPage('case'); dispatch({ type: 'reset' }) }}>{t('Sil ve başla')}</button></div>
      </div></div>}
    </div>
  )
}
