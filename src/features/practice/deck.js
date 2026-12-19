import { itemsFor } from '@/data'
import { level, scriptOf } from '@/features/progress'
import { randomItem, shuffle, weightedPick } from '@/shared/lib/random.js'

// Weighted pick: weaker kana come up more often; never repeats the current card.
export function pickNext(st, current) {
  const pool = itemsFor(scriptOf(st)).filter((i) => st.on[i.row])
  if (!pool.length) return null
  const cand = pool.length > 1 ? pool.filter((i) => i !== current) : pool
  return weightedPick(cand, (i) => (6 - level(st, i.j)) ** 2)
}

// Four options with distinct readings, preferring kana from the selected rows.
// Phrases are matched by chart group (greetings with greetings, ages with ages) instead of length.
export function makeChoices(item, on) {
  const word = item.script === 'word'
  const all = itemsFor(item.script).filter((i) => i.r !== item.r)
  const same = word ? all.filter((i) => i.group === item.group) : all.filter((i) => i.j.length === item.j.length)
  const near = same.filter((i) => on[i.row])
  const src = near.length >= 3 ? near : same.length >= 3 ? same : all
  const d = []
  while (d.length < 3) {
    const x = randomItem(src)
    if (!d.some((y) => y.r === x.r)) d.push(x)
  }
  return shuffle([item, ...d])
}
