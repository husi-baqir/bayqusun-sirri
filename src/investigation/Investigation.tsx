import { useEffect, useState, type ReactNode } from 'react'
import { Asset, assetLabel, Icon, type IconId } from '../assets/index.tsx'
import { newCase, type CaseProgress } from '../core/state.ts'
import { num, t } from '../i18n/index.ts'
import { sfx } from '../audio/sound.ts'
import { useGame } from '../core/store.tsx'
import { caseAt, currentCase } from './cases.ts'
import type { CaseDef, Evidence, Line } from './types.ts'
import { Dialogue } from './Dialogue.tsx'
import { HiddenScene } from './HiddenScene.tsx'
import { arrestReward, sceneReward, starsFor } from './logic.ts'
import { PhotoPuzzle } from './PhotoPuzzle.tsx'

type Tab = 'scene' | 'lab' | 'suspects'
type View = { k: 'hub' } | { k: 'hunt' } | { k: 'photo' } | { k: 'talk'; lines: Line[]; scene: string; then?: () => void }
interface Notice { title: string; body: ReactNode; image?: string; next?: () => void; sound?: 'paper' }

const Stars = ({ n }: { n: number }) => <span className="stars" aria-label={t('{n} yıldız', { n })}>{[1, 2, 3].map(i => <i key={i} className={i <= n ? 'on' : ''}>★</i>)}</span>

/** Dava seçimi: sıradaki dava, önceki çözülünce açılır */
export function Investigation({ onGoToMap }: { onGoToMap: () => void }) {
  const { state } = useGame()
  const [at, setAt] = useState<number | null>(() => (currentCase(state.cases) ? null : 0))
  if (at !== null) return <CaseFile key={caseAt(at).id} def={caseAt(at)} onGoToMap={onGoToMap} onBack={() => setAt(null)} />
  const next = currentCase(state.cases)
  return (
    <section className="case-list">
      <h2>{t('Dava dosyaları')}</h2>
      <p className="soft">{t('{n} dava çözdün. Her çözülen dosya yenisini açar, dosyalar gittikçe zorlaşır.', { n: next })}</p>
      <ol>{[next, next + 1, ...Array.from({ length: next }, (_, i) => next - 1 - i)].map(i => {
        const c = caseAt(i), open = i <= next, p = state.cases[c.id], solved = !!p?.solved
        return <li key={c.id} className={`folder ${open ? '' : 'locked'} ${solved ? 'solved' : ''}`}>
          <span className="folder-tab">{t('Dava {n}', { n: i + 1 })}</span>
          <div className="photo"><Asset id={c.scene} quiet />{!open && <Icon id="lock" />}</div>
          {solved && <span className="stamp">{t('Çözüldü')}</span>}
          <div className="folder-text"><h3>{open ? c.title : t('Kilitli dosya')}</h3>
            {open ? <><Stars n={p?.sceneStars ?? 0} /><p>{solved ? t('Çözüldü. Katil: {ad}', { ad: assetLabel(c.killer) }) : t('{s} şüpheli, {d} delil. Ödül: {n} altın', { s: c.suspects.length, d: c.evidence.length, n: num(c.solveReward) })}</p></> : <p>{t('Önce {n}. davayı çöz.', { n: i })}</p>}
            <button className={i === next && !solved ? 'primary' : ''} disabled={!open} onClick={() => setAt(i)}>{t(solved ? 'Dosyaya bak' : p ? 'Devam et' : 'Davayı aç')}</button></div>
        </li>
      })}</ol>
    </section>
  )
}

function CaseFile({ def, onGoToMap, onBack }: { def: CaseDef; onGoToMap: () => void; onBack: () => void }) {
  const { state, dispatch } = useGame()
  const c = state.cases[def.id] ?? newCase()
  const patch = (p: Partial<CaseProgress>, reward?: number) => dispatch({ type: 'case', caseId: def.id, patch: p, reward })
  const [tab, setTab] = useState<Tab>('scene')
  const [view, setView] = useState<View>({ k: 'hub' })
  const [notice, setNotice] = useState<Notice | null>(null)
  const [who, setWho] = useState(0)
  const [now, setNow] = useState(Date.now())
  useEffect(() => { if (notice?.sound) sfx(notice.sound) }, [notice])
  const waiting = Object.values(c.lab).some(end => end > now)
  useEffect(() => { if (!waiting) return; const id = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(id) }, [waiting])

  const hub = () => setView({ k: 'hub' })
  const traits = def.evidence.filter(e => c.clues.includes(e.item)).map(e => e.trait)
  const allClues = traits.length === def.evidence.length, allTalked = def.suspects.every(s => c.interrogated.includes(s.id))
  const progress = Math.round(((c.sceneStars ? 1 : 0) + c.clues.length + c.interrogated.length + (c.solved ? 1 : 0)) / (2 + def.evidence.length + def.suspects.length) * 100)

  const clue = (e: Evidence, extra: Partial<CaseProgress> = {}) => {
    sfx('clue')
    patch({ clues: [...new Set([...c.clues, e.item])], ...extra })
    setNotice({ title: t('Katil profiline eklendi'), image: e.kind === 'photo' ? def.photo : e.item, body: <><p>{e.report}</p><p className="trait">{def.traits[e.trait]}</p></> })
  }
  const finishScene = (score: number, seconds: number) => {
    const stars = starsFor(score), first = !c.sceneStars, reward = sceneReward(stars, first)
    sfx('stars')
    patch({ sceneStars: Math.max(c.sceneStars, stars), bestScore: Math.max(c.bestScore, score) }, reward)
    hub()
    const evidenceCards = def.evidence.reduceRight<(() => void) | undefined>((next, e) => () => setNotice({ title: t('Yeni delil: {ad}', { ad: assetLabel(e.item) }), image: e.item, body: <p>{e.found}</p>, next, sound: 'paper' }), () => { setNotice(null); setTab('lab') })
    setNotice({ title: t('Olay yeri incelendi'), body: <><Stars n={stars} /><p>{t('{n} puan, {s} saniye', { n: num(score), s: seconds })}</p><p className="trait reward"><Icon id="coin" />{t('+{n} altın', { n: reward })}</p></>, next: first ? evidenceCards : undefined })
  }
  const arrest = () => {
    const s = def.suspects[who]
    if (s.id !== def.killer) {
      sfx('wrong')
      patch({ wrongArrests: c.wrongArrests + 1 })
      const missing = traits.filter(x => !s.traits.includes(x)).length
      return setNotice({ title: t('Yanlış kişi'), image: s.id, body: <p>{t('{ad} profildeki {n} özelliğe uymuyor. Ödülün {p} altına düştü. İfadeleri yeniden oku.', { ad: assetLabel(s.id), n: missing, p: arrestReward(def, c.wrongArrests + 1) })}</p> })
    }
    const reward = arrestReward(def, c.wrongArrests)
    setView({ k: 'talk', scene: 'scene_interrogation', lines: def.confession, then: () => {
      sfx('solved')
      patch({ solved: true }, reward)
      setNotice({ title: t('Dava çözüldü'), image: def.killer, body: <><p>{t('Katil: {ad}', { ad: assetLabel(def.killer) })}</p><p className="trait reward"><Icon id="coin" />{t('+{n} altın', { n: reward })}</p></>, next: () => { setNotice(null); onBack(); onGoToMap() } })
    } })
  }

  if (!c.introSeen) return <Dialogue key="intro" lines={def.intro} scene="scene_office" onDone={() => patch({ introSeen: true })} />
  if (view.k === 'hunt') return <HiddenScene def={def} first={!c.sceneStars} onFinish={finishScene} onExit={hub} />
  if (view.k === 'talk') return <Dialogue lines={view.lines} scene={view.scene} onDone={() => { hub(); view.then?.() }} />

  const s = def.suspects[who], talked = c.interrogated.includes(s.id)
  const found = traits.length
  return (
    <section className="case">
      <aside className="file sheet">
        <button className="ghost back" onClick={onBack}><Icon id="cases" />{t('Dava dosyaları')}</button>
        <h2>{def.title}</h2>
        <div className="bar" role="progressbar" aria-label={t('Dava ilerlemesi')} aria-valuenow={progress}><i style={{ width: `${progress}%` }} /></div>
        <div className="file-pics">
          <figure><Asset id={def.victim} quiet /><figcaption>{t('Kurban')}</figcaption></figure>
          <figure>{c.clues.includes(def.weapon) ? <Asset id={def.weapon} quiet /> : <span className="unknown">?</span>}<figcaption>{t('Silah')}</figcaption></figure>
          <figure>{c.solved ? <Asset id={def.killer} quiet /> : <span className="unknown">?</span>}<figcaption>{t('Katil')}</figcaption></figure>
        </div>
        <details className="profile" open={window.innerWidth > 760 || undefined}>
          <summary><h3>{t('Katil profili')}</h3><b>{found}/{def.evidence.length}</b></summary>
          <ul className="traits">{def.evidence.map(e => <li key={e.trait} className={traits.includes(e.trait) ? 'on' : ''}>{traits.includes(e.trait) ? def.traits[e.trait] : t('Bilinmiyor')}</li>)}</ul>
        </details>
      </aside>
      <div className="desk">
        <div className="tabs folder-tabs" role="tablist">
          {([['scene', 'Olay yeri', 'search'], ['lab', 'Laboratuvar', 'lab'], ['suspects', 'Şüpheliler', 'suspects']] as [Tab, string, IconId][]).map(([k, l, icon]) =>
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}><Icon id={icon} /><span>{t(l)}</span></button>)}
        </div>
        <div className={`board board-${tab}`}>
        {tab === 'scene' && <div className="scene-card">
          <div className="photo big"><Asset id={def.scene} quiet /></div>
          <div className="sheet note"><h3>{assetLabel(def.scene)}</h3><Stars n={c.sceneStars} />
            <p>{c.sceneStars ? t('En iyi: {n} puan. Tekrar oynayınca yıldız başına 20 altın.', { n: num(c.bestScore) }) : t('Listedeki {n} nesneyi bul. Hızlı bulursan çarpan artar, boşa dokunursan sıfırlanır.', { n: def.targetsPerRound })}</p>
            <button className="primary" onClick={() => setView({ k: 'hunt' })}><Icon id="search" />{t(c.sceneStars ? 'Tekrar ara' : 'İncele')}</button></div>
        </div>}
        {tab === 'lab' && (!c.sceneStars ? <p className="empty sheet">{t('Henüz delil yok. Önce olay yerini incele.')}</p> : <ul className="cards evidence">
          {def.evidence.map(e => {
            const got = c.clues.includes(e.item), ends = c.lab[e.item]
            return <li key={e.item} className={got ? 'on' : ''}><div className="specimen"><Asset id={e.item} quiet /></div><b>{assetLabel(e.item)}</b>
              {got ? <p>{e.report}</p>
                : e.kind === 'photo' ? <button className="primary" onClick={() => setView({ k: 'photo' })}>{t('Birleştir')}</button>
                : !ends ? <button className="primary" onClick={() => { const start = Date.now(); sfx('lab'); setNow(start); patch({ lab: { ...c.lab, [e.item]: start + e.seconds * 1000 } }) }}><Icon id="lab" />{t('Analiz et')}</button>
                : ends > now ? <button disabled className="working"><i style={{ width: `${100 - ((ends - now) / (e.seconds * 1000)) * 100}%` }} /><span>{t('{n} sn', { n: Math.ceil((ends - now) / 1000) })}</span></button>
                : <button className="primary" onClick={() => clue(e)}>{t('Raporu aç')}</button>}
            </li>
          })}
        </ul>)}
        {tab === 'suspects' && (!c.sceneStars ? <p className="empty sheet">{t('Şüpheli yok. Önce olay yerini incele.')}</p> : <div className="suspects">
          <div className="lineup">{def.suspects.map((x, i) => <button key={x.id} aria-pressed={i === who} onClick={() => setWho(i)}><Asset id={x.id} quiet /><span>{assetLabel(x.id)}</span>{c.interrogated.includes(x.id) && <Icon id="talk" />}</button>)}</div>
          <div className="suspect">
            <Asset id={s.id} quiet />
            <div className="sheet note"><h3>{assetLabel(s.id)}</h3><p>{t('{meslek}, {yas} yaşında', { meslek: s.role, yas: s.age })}</p>
              {talked ? <ul className="notes">{s.talk.filter(l => l.who !== 'player').map(l => <li key={l.text}>“{l.text}”</li>)}</ul> : <p>{t('Henüz ifadesi alınmadı.')}</p>}
              <div className="row">
                <button className={talked ? '' : 'primary'} onClick={() => setView({ k: 'talk', scene: 'scene_interrogation', lines: s.talk, then: () => patch({ interrogated: [...new Set([...c.interrogated, s.id])] }) })}><Icon id="talk" />{t(talked ? 'Tekrar sorgula' : 'Sorgula')}</button>
                {!c.solved && <button className="danger" disabled={!allClues || !allTalked} onClick={arrest}><Icon id="cuffs" />{t('Tutukla')}</button>}
              </div>
              {!c.solved && !(allClues && allTalked) && <small>{t('Tutuklama için katil profilini tamamla ve bütün şüphelileri sorgula.')}</small>}
              {c.solved && <small>{t(s.id === def.killer ? 'Suçlu bulundu.' : 'Serbest bırakıldı.')}</small>}
            </div>
          </div>
        </div>)}
        </div>
      </div>
      {view.k === 'photo' && <PhotoPuzzle photo={def.photo} onExit={hub} onDone={() => { hub(); clue(def.evidence.find(e => e.kind === 'photo')!, { photoRestored: true }) }} />}
      {notice && <div className="modal" role="dialog" aria-label={notice.title}><div className="panel" key={notice.title}>
        <h2>{notice.title}</h2>{notice.image && <Asset id={notice.image} quiet />}{notice.body}
        <button className="primary" autoFocus onClick={notice.next ?? (() => setNotice(null))}>{t('Devam')}</button>
      </div></div>}
    </section>
  )
}
