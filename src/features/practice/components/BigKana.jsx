// Phrases shrink to fit the square: --len is the characters on the longest line,
// and phrases over 8 characters wrap onto two lines.
function size(item) {
  if (item.script === 'word') {
    const n = [...item.j].length
    return { cls: ' w', style: { '--len': n > 8 ? Math.ceil(n / 2) : n } }
  }
  return { cls: item.j.length > 1 ? ' yo' : '' }
}

export default function BigKana({ item }) {
  const { cls, style } = size(item)
  return (
    <div className={`big kana${cls}`} style={style}>
      {item.j}
    </div>
  )
}

// Faint kana behind the drawing canvas, for tracing.
export function GuideKana({ item, hidden }) {
  const { cls, style } = size(item)
  return (
    <div className={`guide kana${cls}`} style={style} hidden={hidden}>
      {item.j}
    </div>
  )
}
