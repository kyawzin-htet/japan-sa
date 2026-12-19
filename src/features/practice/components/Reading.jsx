// The reading under a card: romaji, or for a number (or an age) its kana with the romaji below.
// Phrases also show their Burmese meaning underneath.
export default function Reading({ item }) {
  const my = item.script === 'word' && (
    <small className="my" lang="my">
      {item.my}
    </small>
  )
  if (item.script === 'word' && !/\d/.test(item.j)) {
    return (
      <>
        {item.r}
        {my}
      </>
    )
  }
  if (item.script !== 'num' && item.k === item.j) return item.r
  return (
    <>
      <span className="kana">{item.k}</span>
      <small>{item.r}</small>
      {my}
    </>
  )
}
