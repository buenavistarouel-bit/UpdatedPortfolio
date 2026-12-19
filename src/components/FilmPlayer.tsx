import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { X } from '@/components/slab'

/**
 * The portfolio film in a native modal dialog: Escape, focus trap and focus
 * return come from <dialog>. Phones in portrait get the 9:16 cut. Nothing
 * downloads until the visitor presses play.
 */
export default function FilmPlayer({ className, children }: { className: string; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [tall, setTall] = useState(false)

  const open = () => {
    setTall(window.matchMedia('(orientation: portrait) and (max-width: 767px)').matches)
    dialogRef.current?.showModal()
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}))
  }

  return (
    <>
      <button type="button" className={className} onClick={open}>
        {children}
      </button>
      <dialog
        ref={dialogRef}
        className={`film${tall ? ' film--tall' : ''}`}
        aria-label="Portfolio film"
        onClose={() => videoRef.current?.pause()}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close()
        }}
      >
        <button type="button" className="film__close" onClick={() => dialogRef.current?.close()} aria-label="Close film">
          <X size={18} aria-hidden="true" />
        </button>
        <video
          ref={videoRef}
          className="film__video"
          src={tall ? '/film/portfolio-film-tall.mp4' : '/film/portfolio-film-wide.mp4'}
          poster={tall ? '/film/poster-tall.jpg' : '/film/poster-wide.jpg'}
          controls
          playsInline
          preload="none"
        />
      </dialog>
    </>
  )
}
