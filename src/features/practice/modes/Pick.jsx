import { useState } from 'react'
import { answerOf, promptOf } from '@/data'
import { useT } from '@/shared/i18n'
import { useKey } from '@/shared/hooks/useKey.js'
import { speak } from '@/shared/lib/speech.js'
import Sheet from '../components/Sheet.jsx'

// Pick the kana for the romaji shown (for phrases, the meaning shown), from four choices.
export default function Pick({ card, level, stamped, onScore, onAdvance }) {
  const t = useT()
  const { item, choices } = card
  const [picked, setPicked] = useState(null)
  const choose = (i) => {
    if (picked !== null) return
    const ok = choices[i] === item
    setPicked(i)
    onScore(ok)
    speak(item.k)
    onAdvance(ok ? 700 : 1700)
  }
  useKey((e) => /^[1-4]$/.test(e.key) && choose(+e.key - 1))
  const chosen = picked !== null ? choices[picked] : null
  const word = item.script === 'word'
  const p = (i) => promptOf(i, t.lang)

  return (
    <>
      <Sheet item={item} level={level} stamped={stamped} sound={false}>
        <div className={`big ${word ? 'mean' : 'latin'}`}>{p(item)}</div>
      </Sheet>
      <div className={`opts${word ? ' w' : ''}`}>
        {choices.map((c, i) => (
          <button
            key={c.j}
            className={`opt kana${picked !== null && c === item ? ' right' : ''}${picked === i && c !== item ? ' wrong' : ''}`}
            onClick={() => choose(i)}
          >
            <small>{i + 1}</small>
            {answerOf(c)}
          </button>
        ))}
      </div>
      <div className={`msg${chosen ? (chosen === item ? ' y' : ' n') : ''}`} aria-live="polite">
        {chosen &&
          (chosen === item
            ? t('pickRight', answerOf(item), p(item))
            : t('pickWrong', answerOf(chosen), p(chosen), answerOf(item), p(item)))}
      </div>
    </>
  )
}
