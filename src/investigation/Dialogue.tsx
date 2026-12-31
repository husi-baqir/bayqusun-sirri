import { useEffect, useState } from 'react'
import { speak, useSoundscape } from '../audio/sound.ts'
import { Asset, assetLabel, Avatar } from '../assets/index.tsx'
import { t } from '../i18n/index.ts'
import { useGame } from '../core/store.tsx'
import type { Line } from './types.ts'

export function Dialogue({ lines, scene, onDone }: { lines: Line[]; scene: string; onDone: () => void }) {
  const { state } = useGame()
  const [i, setI] = useState(0)
  const player = state.player!, line = lines[i], me = line.who === 'player'
  useSoundscape('talk', scene)
  useEffect(() => speak(line.who, player.face, line.text), [line, player.face])
  return (
    <div className="dialogue" role="dialog" aria-label={t('Konuşma')}>
      <Asset id={scene} className="bg" quiet />
      <div className={`speaker ${me ? 'right' : ''}`} key={line.who}>{me ? <Avatar player={player} /> : <Asset id={line.who} quiet />}</div>
      {line.show && <figure className="polaroid"><Asset id={line.show} quiet /><figcaption>{assetLabel(line.show)}</figcaption></figure>}
      <div className="speech">
        <b>{me ? player.name : assetLabel(line.who)}</b>
        <p aria-live="polite">{line.text.replace('{ad}', player.name)}</p>
        <div className="row">
          {lines.length > 1 && i < lines.length - 1 && <button className="ghost" onClick={onDone}>{t('Atla')}</button>}
          <button className="primary" autoFocus onClick={() => (i + 1 < lines.length ? setI(i + 1) : onDone())}>{t('Devam')}</button>
        </div>
      </div>
    </div>
  )
}
