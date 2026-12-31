import { useState } from 'react'
import { Icon } from './assets/index.tsx'
import { setSound, sfx, useSoundPrefs } from './audio/sound.ts'
import { LANGS, setLang, t, useLang } from './i18n/index.ts'

/** Dil, ses ve yeni oyun */
export function Settings({ className = '', onReset }: { className?: string; onReset?: () => void }) {
  const p = useSoundPrefs(), lang = useLang(), [open, setOpen] = useState(false)
  return (
    <span className={`settings ${className}`} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <button type="button" className="settings-button" aria-label={t('Ayarlar')} aria-expanded={open} onClick={() => setOpen(!open)}><Icon id="globe" /></button>
      {open && <><span className="settings-back" onClick={() => setOpen(false)} /><div className="settings-panel" role="group" aria-label={t('Ayarlar')}>
        <b><Icon id="globe" />{t('Dil')}</b>
        <div className="langs">{LANGS.map(l => <button key={l.id} type="button" lang={l.id} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>{l.name}</button>)}</div>
        <b><Icon id="sound" />{t('Müzik')}</b>
        <input type="range" min="0" max="1" step="0.05" aria-label={t('Müzik')} value={p.music} disabled={!p.on} onChange={e => setSound({ music: +e.target.value })} />
        <b><Icon id="talk" />{t('Efektler')}</b>
        <input type="range" min="0" max="1" step="0.05" aria-label={t('Efektler')} value={p.fx} disabled={!p.on} onChange={e => setSound({ fx: +e.target.value })} onPointerUp={() => sfx('found')} />
        <button type="button" onClick={() => setSound({ on: !p.on })}>{t(p.on ? 'Sesi kapat' : 'Sesi aç')}</button>
        {onReset && <button type="button" className="danger" onClick={() => { setOpen(false); onReset() }}>{t('Yeni oyun')}</button>}
      </div></>}
    </span>
  )
}
