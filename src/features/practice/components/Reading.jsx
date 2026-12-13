// The reading under a card: romaji, or for a number its kana with the romaji below.
export default function Reading({ item }) {
  if (item.script !== 'num') return item.r
  return (
    <>
      <span className="kana">{item.k}</span>
      <small>{item.r}</small>
    </>
  )
}
