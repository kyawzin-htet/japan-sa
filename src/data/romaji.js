// Other accepted romaji spellings (Nihon-shiki / typing conventions)
const ALT = {
  し: 'si', ち: 'ti', つ: 'tu', ふ: 'hu', じ: 'zi', ぢ: 'di', づ: 'du', を: 'o', ん: 'nn',
  しゃ: 'sya', しゅ: 'syu', しょ: 'syo', ちゃ: 'tya cya', ちゅ: 'tyu cyu', ちょ: 'tyo cyo',
  じゃ: 'jya zya', じゅ: 'jyu zyu', じょ: 'jyo zyo',
}

// Long vowels may be typed doubled (juu), with a macron (jū) or short (ju).
const plain = (s) => s.replace(/ū/g, 'uu').replace(/ō/g, 'ou').replace(/uu/g, 'u').replace(/ou/g, 'o')

// True when the typed romaji matches the item's reading or an accepted alternative.
export function accepts(item, input) {
  const v = plain(input.trim().toLowerCase().replace(/[\s'’?？.!-]+/g, ''))
  const ok = [item.r, ...(item.alt || []), ...(ALT[item.h] || '').split(' ').filter(Boolean)]
  return ok.some((r) => plain(r.replace(/\s+/g, '')) === v)
}
