import { useEffect, useState } from 'react'
import { SpeakerHigh, SpeakerSlash } from '@/components/slab'
import { isPlaying, onMusicChange, toggleMusic } from '@/lib/music'

/** Play / pause for the background music. `row` renders the phone menu row. */
export default function MusicToggle({ className, row = false }: { className: string; row?: boolean }) {
  const [playing, setPlaying] = useState(isPlaying)
  useEffect(() => onMusicChange(setPlaying), [])
  const Icon = playing ? SpeakerHigh : SpeakerSlash

  return (
    <button
      type="button"
      className={className}
      onClick={() => void toggleMusic()}
      {...(row ? { role: 'switch', 'aria-checked': playing } : { 'aria-pressed': playing })}
      aria-label={row ? undefined : playing ? 'Pause background music' : 'Play background music'}
    >
      <Icon size={row ? 19 : 20} weight={row ? 'fill' : 'regular'} aria-hidden="true" />
      {row && <span className="qmenu__label">Background music</span>}
      {row && <span className="qmenu__switch" aria-hidden="true" />}
    </button>
  )
}
