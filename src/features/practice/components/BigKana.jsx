import { soundsOf } from '@/data'

// Phrases shrink to fit the square: --len is the characters on the longest line,
// and phrases over 8 characters wrap onto two lines.
function size(item) {
  // Reading sentences wrap across lines at a smaller size.
  if (item.script === 'pass') return { cls: item.long ? ' pl' : ' ps' }
  if (item.script === 'word') {
    const n = [...item.j].length
    return { cls: ' w', style: { '--len': n > 8 ? Math.ceil(n / 2) : n } }
  }
  return { cls: item.j.length > 1 ? ' yo' : '' }
}

// With annotate (after Show), each passage character gets its sound written above it.
export default function BigKana({ item, annotate = false }) {
  const { cls, style } = size(item)
  if (annotate && item.script === 'pass')
    return (
      <div className={`big kana ann${cls}`} style={style}>
        {soundsOf(item.j).map((u, i) => (u.r ? <ruby key={i}>{u.ch}<rt>{u.r}</rt></ruby> : u.ch))}
      </div>
    )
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
