import { scriptByKey } from '@/data'
import { Chart } from '@/features/chart'
import { PracticePanel, useDeck } from '@/features/practice'
import { scriptOf, useProgress } from '@/features/progress'
import { LangProvider, useT } from '@/shared/i18n'
import { speak } from '@/shared/lib/speech.js'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import { useScriptHash } from './hooks/useScriptHash.js'

export default function App() {
  return (
    <LangProvider>
      <Main />
    </LangProvider>
  )
}

function Main() {
  const t = useT()
  const [st, dispatch] = useProgress()
  const deck = useDeck(st, dispatch)
  const script = scriptByKey(scriptOf(st))
  const setScript = (key) => dispatch({ type: 'script', script: key })
  useScriptHash(script, t(script.key), setScript)

  const setMode = (mode) => {
    dispatch({ type: 'mode', mode })
    deck.next()
  }
  // Tapping a kana on the chart opens it as a revealed study card.
  const select = (item) => {
    dispatch({ type: 'mode', mode: 'learn' })
    deck.show(item, true)
    speak(item.j)
  }

  return (
    <div className="wrap">
      <Header st={st} script={script} onScript={setScript} />

      <div className="grid">
        <PracticePanel st={st} deck={deck} onMode={setMode} />
        <Chart
          st={st}
          current={deck.card.item}
          onGroup={(group) => dispatch({ type: 'group', group })}
          onToggleRow={(row) => dispatch({ type: 'toggleRow', row })}
          onSelect={select}
        />
      </div>

      <Footer sample={st.sample} onAllBasic={() => dispatch({ type: 'allBasic' })} onReset={() => dispatch({ type: 'reset' })} />
    </div>
  )
}
