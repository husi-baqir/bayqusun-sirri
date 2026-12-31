import { useState } from 'react'
import { t as tr } from '../i18n/index.ts'
import { sfx } from '../audio/sound.ts'
import { assetUrl } from '../assets/index.tsx'
import { isSolved, puzzleStart } from './logic.ts'

export function PhotoPuzzle({ photo, onDone, onExit }: { photo: string; onDone: () => void; onExit: () => void }) {
  const [tiles, setTiles] = useState(puzzleStart)
  const [sel, setSel] = useState<number | null>(null)
  const url = assetUrl(photo), ok = isSolved(tiles)
  const tap = (i: number) => {
    if (ok) return
    sfx('tile')
    if (sel === null) return setSel(i)
    const t = [...tiles]; [t[i], t[sel]] = [t[sel], t[i]]
    setTiles(t); setSel(null)
    if (isSolved(t)) sfx('hint')
  }
  return (
    <div className="modal" role="dialog" aria-label={tr('Fotoğrafı birleştir')}><div className="panel puzzle">
      <h2>{tr(ok ? 'Fotoğraf birleşti' : 'Fotoğrafı birleştir')}</h2>
      <p>{tr(ok ? 'Fotoğraftaki kişiye dikkat et.' : 'Yer değiştirmek için iki parçaya sırayla dokun.')}</p>
      <div className={`tiles ${ok ? 'ok' : ''}`}>
        {tiles.map((t, i) => (
          <button key={t} aria-pressed={sel === i} data-n={t + 1} aria-label={tr('Parça {n}', { n: t + 1 })} onClick={() => tap(i)}
            style={url ? { backgroundImage: `url("${url}")`, backgroundSize: '300% 300%', backgroundPosition: `${(t % 3) * 50}% ${Math.floor(t / 3) * 50}%` } : undefined}>{url ? '' : t + 1}</button>
        ))}
      </div>
      <div className="row"><button className="ghost" onClick={onExit}>{tr('Kapat')}</button><button className="primary" disabled={!ok} onClick={onDone}>{tr('Raporu al')}</button></div>
    </div></div>
  )
}
