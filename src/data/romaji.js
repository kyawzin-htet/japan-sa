// Other accepted romaji spellings (Nihon-shiki / typing conventions)
const ALT = {
  し: 'si', ち: 'ti', つ: 'tu', ふ: 'hu', じ: 'zi', ぢ: 'di', づ: 'du', を: 'o', ん: 'nn',
  しゃ: 'sya', しゅ: 'syu', しょ: 'syo', ちゃ: 'tya cya', ちゅ: 'tyu cyu', ちょ: 'tyo cyo',
  じゃ: 'jya zya', じゅ: 'jyu zyu', じょ: 'jyo zyo',
}

// True when the typed romaji matches the item's reading or an accepted alternative.
export function accepts(item, input) {
  const v = input.trim().toLowerCase()
  return v === item.r || (ALT[item.h] || '').split(' ').includes(v)
}
