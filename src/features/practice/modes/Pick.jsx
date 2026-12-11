import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { useKey } from '@/shared/hooks/useKey.js'
import { speak } from '@/shared/lib/speech.js'
import Sheet from '../components/Sheet.jsx'

// Pick the kana for the romaji shown, from four choices.
export default function Pick({ card, level, stamped, onScore, onAdvance }) {
  const t = useT()
  const { item, choices } = card
  const [picked, setPicked] = useState(null)
  const choose = (i) => {
    if (picked !== null) return
    const ok = choices[i] === item
    setPicked(i)
    onScore(ok)
    speak(item.j)
    onAdvance(ok ? 700 : 1700)
  }
  useKey((e) => /^[1-4]$/.test(e.key) && choose(+e.key - 1))
  const chosen = picked !== null ? choices[picked] : null

  return (
    <>
      <Sheet item={item} level={level} stamped={stamped} sound={false}>
        <div className="big latin">{item.r}</div>
      </Sheet>
      <div className="opts">
        {choices.map((c, i) => (
          <button
            key={c.j}
            className={`opt kana${picked !== null && c === item ? ' right' : ''}${picked === i && c !== item ? ' wrong' : ''}`}
            onClick={() => choose(i)}
          >
            <small>{i + 1}</small>
            {c.j}
          </button>
        ))}
      </div>
      <div className={`msg${chosen ? (chosen === item ? ' y' : ' n') : ''}`} aria-live="polite">
        {chosen &&
          (chosen === item
            ? t('pickRight', item.j, item.r)
            : t('pickWrong', chosen.j, chosen.r, item.j, item.r))}
      </div>
    </>
  )
}
