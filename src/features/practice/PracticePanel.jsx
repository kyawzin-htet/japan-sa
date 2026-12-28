import { isSentenceScript } from '@/data'
import { level, scriptOf } from '@/features/progress'
import { useT } from '@/shared/i18n'
import { speak } from '@/shared/lib/speech.js'
import SegmentedControl from '@/shared/components/SegmentedControl.jsx'
import { EmptySheet } from './components/Sheet.jsx'
import { MODES, modeByKey } from './modes/index.js'
import './practice.css'

export default function PracticePanel({ st, deck, onMode }) {
  const t = useT()
  const { card } = deck
  // Reading passages are studied on the flashcard only.
  const passages = isSentenceScript(scriptOf(st))
  const modes = passages ? MODES.filter((m) => m.key === 'learn') : MODES
  const mode = passages ? 'learn' : st.mode
  const { View } = modeByKey(mode)

  return (
    <section id="practice" aria-label={t('practice')}>
      <SegmentedControl label={t('mode')} options={modes.map((m) => ({ key: m.key, label: t(m.key) }))} value={mode} onChange={onMode} />
      {card.item ? (
        <View
          key={`${st.mode}-${card.id}`}
          card={card}
          level={level(st, card.item.j)}
          stamped={deck.stamped}
          onReveal={() => {
            deck.reveal()
            speak(card.item.k)
          }}
          onScore={deck.score}
          onAdvance={deck.advance}
          onNext={deck.next}
        />
      ) : (
        <EmptySheet />
      )}
    </section>
  )
}
