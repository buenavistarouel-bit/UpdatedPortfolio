/**
 * Background music: one shared player, off until the visitor presses play.
 * Browsers block audio that starts by itself, and it should not anyway.
 * Track: "Wallpaper" by Kevin MacLeod (incompetech.com), CC BY 4.0.
 */

export const MUSIC_CREDIT = {
  text: 'Music: "Wallpaper" by Kevin MacLeod (incompetech.com), CC BY 4.0',
  href: 'https://incompetech.com',
}

const EVENT = 'musicchange'
let audio: HTMLAudioElement | null = null

function player() {
  if (!audio) {
    audio = new Audio('/music/wallpaper.mp3')
    audio.loop = true
    audio.volume = 0.35
    audio.preload = 'none'
  }
  return audio
}

export const isPlaying = () => !!audio && !audio.paused

export async function toggleMusic() {
  const a = player()
  if (a.paused) await a.play().catch(() => {})
  else a.pause()
  window.dispatchEvent(new CustomEvent(EVENT, { detail: !a.paused }))
}

export function onMusicChange(cb: (playing: boolean) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<boolean>).detail)
  window.addEventListener(EVENT, handler)
  return () => window.removeEventListener(EVENT, handler)
}
