import { groupsFor, isSentence, isWord, rowsFor, scriptByKey } from '@/data'
import { level, scriptOf } from '@/features/progress'
import SegmentedControl from '@/shared/components/SegmentedControl.jsx'
import { useT } from '@/shared/i18n'
import './chart.css'

// Gojūon chart: a mastery map whose rows toggle what is practised.
export default function Chart({ st, current, onGroup, onToggleRow, onSelect }) {
  const t = useT()
  const script = scriptByKey(scriptOf(st))
  const groups = groupsFor(script.key)
  const group = groups.find((g) => g.key === st.group) || groups[0]
  const rows = rowsFor(script.key).filter((r) => r.group === group.key)

  return (
    <section className={`chart ${script.key}`} aria-label={t('chart')}>
      <div className="chead">
        <h2>{t(script.chart)}</h2>
        <SegmentedControl label={t('chartGroup')} options={groups.map((g) => ({ key: g.key, label: t(g.key) }))} value={group.key} onChange={onGroup} />
      </div>

      <div className={`tbl ${script.key} ${group.key}`}>
        {rows.map((r) => (
          <div key={r.key} className={`r${st.on[r.key] ? '' : ' off'}`} style={{ '--n': group.cols }}>
            <button className="rl" aria-pressed={!!st.on[r.key]} onClick={() => onToggleRow(r.key)}>
              {r.title || (r.label ? t(r.label) : r.key)}
            </button>
            {r.cells.map((c, i) => {
              if (!c) return <span className="e" key={i} />
              const l = level(st, c.j)
              // Three-character numerals (二十六) get a smaller face and just the digits below.
              const word = isWord(c)
              // Reading sentences show their romaji under a long line of kana.
              const pass = isSentence(c)
              const long = !word && !pass && c.j.length > 2
              // Phrases show their romaji, ages their kana reading.
              const sub = pass ? c.r : word ? (c.k !== c.j && /\d/.test(c.j) ? c.k : c.r) : long ? c.d : c.d ? `${c.d} · ${c.r}` : c.r
              return (
                <button
                  key={c.j}
                  className={`c${l >= 4 ? ' hi' : ''}${current === c ? ' cur' : ''}`}
                  style={{ '--l': l >= 4 ? 6.67 : l * 1.2 }}
                  aria-label={t('cellLabel', c.j, c.r, l)}
                  onClick={() => onSelect(c)}
                >
                  {c.no && <small className="no">{c.no}</small>}
                  <span className={`kana${long ? ' long' : ''}`}>{c.j}</span>
                  <small>{sub}</small>
                  {pass && c.my && (
                    <small className="my" lang="my">
                      {c.my}
                    </small>
                  )}
                  {word && c.group !== 'ages' && (
                    <small className="my" lang="my">
                      {c.my}
                    </small>
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <div className="legend">
        {t('mastery')}
        {[0, 30, 60, 100].map((p) => (
          <i key={p} style={{ background: `color-mix(in srgb, var(--ind) ${p}%, var(--bg))` }} />
        ))}
        {t('legend')}
      </div>
    </section>
  )
}
