const isCombo = (item) => item.j.length > 1

export default function BigKana({ item }) {
  return <div className={`big kana${isCombo(item) ? ' yo' : ''}`}>{item.j}</div>
}

// Faint kana behind the drawing canvas, for tracing.
export function GuideKana({ item, hidden }) {
  return (
    <div className={`guide kana${isCombo(item) ? ' yo' : ''}`} hidden={hidden}>
      {item.j}
    </div>
  )
}
