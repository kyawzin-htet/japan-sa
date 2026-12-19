import { useSyncExternalStore } from 'react'

// Sound on/off for the whole app, remembered in this browser.
const KEY = 'japansa.sound'
let on = true
try {
  on = localStorage.getItem(KEY) !== 'off'
} catch {
  /* storage unavailable */
}
const listeners = new Set()

export function setSoundOn(value) {
  on = value
  if (!on) {
    try {
      speechSynthesis.cancel()
    } catch {
      /* speech not available */
    }
  }
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

// True while sound is on; re-renders when it is switched.
export const useSoundOn = () => useSyncExternalStore(subscribe, () => on)

// Reads Japanese text aloud with the browser's speech synthesis, if available and sound is on.
export function speak(text) {
  if (!on) return
  try {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'ja-JP'
    u.rate = 0.8
    speechSynthesis.cancel()
    speechSynthesis.speak(u)
  } catch {
    /* speech not available */
  }
}
