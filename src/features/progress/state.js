import { ALL_ROWS, ROWS, scriptByHash } from '@/data'
import { today } from '@/shared/lib/date.js'
import { loadProgress } from './storage.js'

export const onlyBasic = () => Object.fromEntries(ALL_ROWS.map((r) => [r.key, r.group === 'basic']))

// A new progress state; with sample, it is pre-filled so the chart has something to show.
export function fresh(sample) {
  const st = { script: 'hira', mode: 'learn', group: 'basic', on: { a: true, ka: true, sa: true, ta: true, '1–5': true, '6–10': true }, s: {}, day: today(), n: 0, ok: 0, streak: 0, best: 0, sample }
  if (sample) {
    const seed = { a: [5, 5, 4, 5, 4], ka: [4, 3, 4, 2, 3], sa: [3, 1, 2, 2, 1], ta: [2, 0, 1, 1, 0] }
    for (const k in seed)
      ROWS.find((r) => r.key === k).cells.forEach((c, i) => (st.s[c.j] = { b: seed[k][i], c: seed[k][i] * 2, w: i % 3 }))
    Object.assign(st, { n: 24, ok: 20, streak: 4, best: 11 })
  }
  return st
}

// Saved progress, with daily counters reset on a new day and the script taken from the URL hash.
export function init() {
  let st = loadProgress() || fresh(true)
  if (st.day !== today()) st = { ...st, day: today(), n: 0, ok: 0 }
  // Rows added since the progress was saved (e.g. numbers) start with only their basic rows on.
  const missing = ALL_ROWS.filter((r) => !(r.key in st.on))
  if (missing.length) st = { ...st, on: { ...Object.fromEntries(missing.map((r) => [r.key, r.group === 'basic'])), ...st.on } }
  const h = scriptByHash(location.hash)
  if (h) st = { ...st, script: h.key }
  return st
}
