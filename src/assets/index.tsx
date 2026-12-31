import type { CSSProperties } from 'react'
import manifest from '../../assets/manifest.json'
import { headOf, PARTS, PLAIN, TONES } from '../core/catalog.ts'
import { t } from '../i18n/index.ts'
import type { Player } from '../core/state.ts'

const byId = new Map(manifest.assets.map(a => [a.id, a]))
export const assetLabel = (id: string) => t(byId.get(id)?.label ?? id)
/** Dosya hazırsa adresi, değilse null */
export function assetUrl(id: string): string | null {
  const a = byId.get(id)
  return a?.status === 'ready' ? import.meta.env.BASE_URL + a.file_path.replace(/^public\//, '') : null
}

/** Gezinirken yandan ve arkadan görünüş: public/assets/player/<view>/<id>.webp */
export type View = 'front' | 'side' | 'back'
export const viewUrl = (view: 'side' | 'back', id: string) => `${import.meta.env.BASE_URL}assets/player/${view}/${id}.webp`

/** Gerçek görsel; yoksa etiketli kutu. */
export function Asset({ id, className = '', style, quiet }: { id: string; className?: string; style?: CSSProperties; quiet?: boolean }) {
  const url = assetUrl(id), a = byId.get(id)
  if (url) return <img className={`asset ${className}`} style={style} src={url} alt={quiet ? '' : assetLabel(id)} draggable={false} />
  return <span className={`asset ph ph-${a?.category ?? 'none'} ${id} ${className}`} style={style} aria-hidden={quiet}><span>{assetLabel(id)}</span></span>
}

export type IconId = 'cases' | 'map' | 'wardrobe' | 'coin' | 'search' | 'lab' | 'suspects' | 'cuffs' | 'talk' | 'broom' | 'lock' | 'hint' | 'sound' | 'globe' | 'badge' | 'stamp'
export const Icon = ({ id }: { id: IconId }) => <img className="icon" src={assetUrl(`ui_${id}`) ?? undefined} alt="" draggable={false} />

/** Ten rengi: baş görselinin yalnız ten pikselleri boyanır */
export function Tone({ player, view = '' }: { player: Player; view?: '' | 'side/' | 'back/' }) {
  const tone = TONES[player.look?.tone ?? 0]
  if (!tone) return null
  const mask = `url("${import.meta.env.BASE_URL}assets/player/tone/${view}${headOf(player.face, player.hair)}.webp") center/100% 100%`
  return <i className="layer tone" style={{ background: tone, mask, WebkitMask: mask }} />
}

/** Kıyafet + baş (yüz ve saç); tüm katmanlar aynı kare tuvalde hizalı (scripts/build_avatar.py) */
export function Avatar({ player, className = '', headOnly }: { player: Player; className?: string; headOnly?: boolean }) {
  const look = player.look ?? PLAIN, n = player.face.slice(5)
  return (
    <span className={`avatar ${headOnly ? 'head-only' : ''} ${className}`} role="img" aria-label={player.name || t('Dedektif')}>
      {!headOnly && <Asset id={player.outfit} className="layer outfit" quiet />}
      <span className={`headbox ${player.face}`}>
        <Asset id={headOf(player.face, player.hair)} className="layer" quiet />
        {/* Sakal ve bıyık ağzın çevresini kaplar: ağız seçimi orada uygulanmaz */}
        {PARTS.map(p => look[p.key] > 0 && !(p.key === 'mouth' && player.hair.startsWith('beard_')) &&
          <img key={p.key} className="layer" src={`${import.meta.env.BASE_URL}assets/player/parts/${p.key}_${n}_${look[p.key]}.webp`} alt="" draggable={false} />)}
        <Tone player={player} />
        {player.glasses && assetUrl(player.glasses) && <Asset id={player.glasses} className="layer glasses" quiet />}
        {player.hat && assetUrl(player.hat) && <Asset id={player.hat} className="layer hat" quiet />}
      </span>
    </span>
  )
}
