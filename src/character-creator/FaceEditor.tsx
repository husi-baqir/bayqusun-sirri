import { Avatar } from '../assets/index.tsx'
import { PARTS, PLAIN, TONES, type Look } from '../core/catalog.ts'
import { t } from '../i18n/index.ts'
import type { Player } from '../core/state.ts'

/** Göz, kaş, burun, ağız ve ten seçimi; her düğme o yüzü gösterir */
export function FaceEditor({ player, onChange }: { player: Player; onChange: (look: Look) => void }) {
  const look = player.look ?? PLAIN, bearded = player.hair.startsWith('beard_')
  const random = () => { const r = (n: number) => Math.floor(Math.random() * n); onChange({ eyes: r(5), brows: r(5), nose: r(5), mouth: r(5), tone: r(TONES.length) }) }
  return (
    <div className="face-editor">
      <fieldset className="tones"><legend>{t('Ten rengi')}</legend>
        {TONES.map((tone, i) => <button key={i} type="button" aria-label={t('Ten {n}', { n: i + 1 })} aria-pressed={look.tone === i} onClick={() => onChange({ ...look, tone: i })}><i style={{ background: '#eebd97' }} /><i style={{ background: tone || 'transparent' }} /></button>)}
      </fieldset>
      {PARTS.map(p => (
        <fieldset key={p.key} className="parts" disabled={p.key === 'mouth' && bearded}><legend>{p.key === 'mouth' && bearded ? t('{ad} (sakalla değişmez)', { ad: t(p.name) }) : t(p.name)}</legend>
          {['Doğal', ...p.options[player.face]].map((label, i) => (
            <button key={label} type="button" aria-pressed={look[p.key] === i} onClick={() => onChange({ ...look, [p.key]: i })}>
              <span className={`crop ${p.key} ${player.face}`}><Avatar player={{ ...player, hat: '', glasses: '', look: { ...look, [p.key]: i } }} headOnly /></span><span>{t(label)}</span>
            </button>
          ))}
        </fieldset>
      ))}
      <button type="button" className="ghost" onClick={random}>{t('Rastgele yüz')}</button>
    </div>
  )
}
