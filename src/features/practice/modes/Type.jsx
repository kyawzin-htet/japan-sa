import { useEffect, useRef, useState } from 'react'
import { accepts, noteFor } from '@/data'
import { useT } from '@/shared/i18n'
import { speak } from '@/shared/lib/speech.js'
import BigKana from '../components/BigKana.jsx'
import Reading from '../components/Reading.jsx'
import Sheet from '../components/Sheet.jsx'

// Type the romaji reading of the kana shown.
export default function Type({ card, level, stamped, onScore, onAdvance, onNext }) {
  const t = useT()
  const { item } = card
  const [value, setValue] = useState('')
  const [result, setResult] = useState(null)
  const input = useRef(null)
  useEffect(() => input.current?.focus({ preventScroll: true }), [])

  const submit = (e) => {
    e.preventDefault()
    if (result !== null) return onNext()
    if (!value.trim()) return
    const ok = accepts(item, value)
    setResult(ok)
    onScore(ok)
    speak(item.k)
    if (ok) onAdvance(650)
  }

  return (
    <>
      <Sheet item={item} level={level} stamped={stamped}>
        <BigKana item={item} />
        <div className="read">{result === null ? '' : item.script === 'word' ? <Reading item={item} /> : item.r}</div>
      </Sheet>
      <form className="ctl" onSubmit={submit}>
        <input
          ref={input}
          id="answer"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          placeholder={t('placeholder')}
          aria-label={t('readingLabel')}
        />
        <button className="btn pri">
          {result === false ? t('next') : t('check')}
          <kbd>Enter</kbd>
        </button>
      </form>
      <div className={`msg${result === true ? ' y' : result === false ? ' n' : ''}`} aria-live="polite">
        {result === true && `${t('correct')} ${noteFor(item, t.lang) || ''}`}
        {result === false && t('notQuite', item.j, item.r)}
      </div>
    </>
  )
}
