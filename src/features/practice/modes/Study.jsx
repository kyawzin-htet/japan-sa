import { noteFor } from '@/data'
import { useT } from '@/shared/i18n'
import { useKey } from '@/shared/hooks/useKey.js'
import BigKana from '../components/BigKana.jsx'
import Reading from '../components/Reading.jsx'
import RateButtons from '../components/RateButtons.jsx'
import Sheet from '../components/Sheet.jsx'
import { useRate } from '../hooks/useRate.js'

// Flashcard: reveal the reading, then rate yourself.
export default function Study({ card, level, stamped, onReveal, onScore, onAdvance }) {
  const t = useT()
  const { item, reveal } = card
  const rate = useRate(onScore, onAdvance)
  useKey((e) => {
    if (!reveal && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault()
      onReveal()
    } else if (reveal && (e.key === '1' || e.key === '2')) rate(e.key === '2')
  })
  return (
    <>
      <Sheet item={item} level={level} stamped={stamped}>
        <BigKana item={item} annotate={reveal} />
        <div className="read">{reveal && <Reading item={item} />}</div>
      </Sheet>
      <div className="ctl">
        {reveal ? (
          <RateButtons onRate={rate} />
        ) : (
          <button className="btn pri" onClick={onReveal}>
            {t('showReading')}<kbd>Space</kbd>
          </button>
        )}
      </div>
      <div className="msg">{reveal && noteFor(item, t.lang)}</div>
    </>
  )
}
