// Hiragana rows: [row key, group, "kana+romaji" tokens; "_" marks an empty cell]
const RAW = [
  ['a', 'basic', 'あa いi うu えe おo'],
  ['ka', 'basic', 'かka きki くku けke こko'],
  ['sa', 'basic', 'さsa しshi すsu せse そso'],
  ['ta', 'basic', 'たta ちchi つtsu てte とto'],
  ['na', 'basic', 'なna にni ぬnu ねne のno'],
  ['ha', 'basic', 'はha ひhi ふfu へhe ほho'],
  ['ma', 'basic', 'まma みmi むmu めme もmo'],
  ['ya', 'basic', 'やya _ ゆyu _ よyo'],
  ['ra', 'basic', 'らra りri るru れre ろro'],
  ['wa', 'basic', 'わwa _ _ _ をwo'],
  ['n', 'basic', 'んn _ _ _ _'],
  ['ga', 'dakuten', 'がga ぎgi ぐgu げge ごgo'],
  ['za', 'dakuten', 'ざza じji ずzu ぜze ぞzo'],
  ['da', 'dakuten', 'だda ぢji づzu でde どdo'],
  ['ba', 'dakuten', 'ばba びbi ぶbu べbe ぼbo'],
  ['pa', 'dakuten', 'ぱpa ぴpi ぷpu ぺpe ぽpo'],
  ['kya', 'yoon', 'きゃkya きゅkyu きょkyo'],
  ['sha', 'yoon', 'しゃsha しゅshu しょsho'],
  ['cha', 'yoon', 'ちゃcha ちゅchu ちょcho'],
  ['nya', 'yoon', 'にゃnya にゅnyu にょnyo'],
  ['hya', 'yoon', 'ひゃhya ひゅhyu ひょhyo'],
  ['mya', 'yoon', 'みゃmya みゅmyu みょmyo'],
  ['rya', 'yoon', 'りゃrya りゅryu りょryo'],
  ['gya', 'yoon', 'ぎゃgya ぎゅgyu ぎょgyo'],
  ['ja', 'yoon', 'じゃja じゅju じょjo'],
  ['bya', 'yoon', 'びゃbya びゅbyu びょbyo'],
  ['pya', 'yoon', 'ぴゃpya ぴゅpyu ぴょpyo'],
]

export const GROUPS = [
  { key: 'basic', label: 'Basic', cols: 5 },
  { key: 'dakuten', label: 'Dakuten', cols: 5 },
  { key: 'yoon', label: 'Combos', cols: 3 },
]

export const SCRIPTS = [
  { key: 'hira', label: 'Hiragana', name: 'ひらがな', hash: 'hiragana' },
  { key: 'kata', label: 'Katakana', name: 'カタカナ', hash: 'katakana' },
]

// Katakana sits exactly 0x60 code points above hiragana for every kana used here.
const toKata = (s) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))

const build = (script) =>
  RAW.map(([key, group, s]) => ({
    key,
    group,
    cells: s.split(' ').map((t) => {
      if (t === '_') return null
      const [, h, r] = t.match(/^([^a-z]+)([a-z]+)$/)
      // h: hiragana form, used to look up alternate spellings
      return { j: script === 'kata' ? toKata(h) : h, h, r, row: key, script }
    }),
  }))

const ROWS_BY = { hira: build('hira'), kata: build('kata') }
const ITEMS_BY = Object.fromEntries(Object.entries(ROWS_BY).map(([k, rows]) => [k, rows.flatMap((r) => r.cells.filter(Boolean))]))

export const rowsFor = (script) => ROWS_BY[script]
export const itemsFor = (script) => ITEMS_BY[script]
export const ROWS = ROWS_BY.hira

export const scriptByKey = (key) => SCRIPTS.find((s) => s.key === key)
export const scriptByHash = (hash) => SCRIPTS.find((s) => '#' + s.hash === hash)
