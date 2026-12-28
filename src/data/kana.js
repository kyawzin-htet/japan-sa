import { NUM_GROUPS, NUM_ROWS } from './numbers.js'
import { WORD_GROUPS, WORD_ROWS } from './words.js'
import { LESSON2_GROUPS, LESSON2_ROWS } from './lesson2.js'
import { LESSON3_GROUPS, LESSON3_ROWS } from './lesson3.js'
import { LESSON4_GROUPS, LESSON4_ROWS } from './lesson4.js'
import { FLOOR_GROUPS, FLOOR_ROWS } from './floors.js'
import { PASS_GROUPS, PASS_ROWS } from './passages.js'
import { EX_GROUPS, EX_ROWS } from './exercises.js'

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

const KANA_GROUPS = [
  { key: 'basic', cols: 5 },
  { key: 'dakuten', cols: 5 },
  { key: 'yoon', cols: 3 },
]

// chart: the i18n key of the chart's title
export const SCRIPTS = [
  { key: 'hira', label: 'Hiragana', name: 'ひらがな', hash: 'hiragana', chart: 'chartTitle' },
  { key: 'kata', label: 'Katakana', name: 'カタカナ', hash: 'katakana', chart: 'chartTitle' },
  { key: 'num', label: 'Numbers', name: '数字', hash: 'numbers', chart: 'numChartTitle' },
  { key: 'word', label: 'Phrases', name: '言葉', hash: 'phrases', chart: 'wordChartTitle' },
  { key: 'lesson2', label: 'Lesson 2', name: '第2課', hash: 'lesson-2', chart: 'lesson2ChartTitle' },
  { key: 'lesson3', label: 'Lesson 3', name: '第3課', hash: 'lesson-3', chart: 'lesson3ChartTitle' },
  { key: 'lesson4', label: 'Lesson 4', name: '第4課', hash: 'lesson-4', chart: 'lesson4ChartTitle' },
  { key: 'floors', label: 'Floors', name: '階数', hash: 'floors', chart: 'floorsChartTitle' },
  { key: 'pass', label: 'Reading', name: '読解', hash: 'reading', chart: 'passChartTitle' },
  { key: 'ex', label: 'Exercise B', name: 'れんしゅうB', hash: 'exercise-b', chart: 'exChartTitle' },
]

// Katakana sits exactly 0x60 code points above hiragana for every kana used here.
const toKata = (s) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))

// Romaji for every kana in both scripts, keyed by the character (or yoon pair): used to annotate passages.
const SOUND = {}
for (const [, , s] of RAW)
  for (const t of s.split(' ')) {
    if (t === '_') continue
    const [, h, r] = t.match(/^([^a-z]+)([a-z]+)$/)
    SOUND[h] = r
    SOUND[toKata(h)] = r
  }

// Splits kana text into units, each with the sound it makes: a yoon pair is one unit (きゃ = kya).
// A small っ doubles the next consonant and ー lengthens the vowel; other characters have no sound here.
export function soundsOf(text) {
  const chars = [...text]
  const out = []
  for (let i = 0; i < chars.length; i++) {
    const pair = chars[i] + (chars[i + 1] || '')
    if ('ゃゅょャュョ'.includes(chars[i + 1]) && SOUND[pair]) {
      out.push({ ch: pair, r: SOUND[pair] })
      i++
    } else if ('っッ'.includes(chars[i])) out.push({ ch: chars[i], r: 'double' })
    else if (chars[i] === 'ー') out.push({ ch: chars[i], r: 'long' })
    else out.push({ ch: chars[i], r: SOUND[chars[i]] || null })
  }
  return out
}

const build = (script) =>
  RAW.map(([key, group, s]) => ({
    key,
    group,
    cells: s.split(' ').map((t) => {
      if (t === '_') return null
      const [, h, r] = t.match(/^([^a-z]+)([a-z]+)$/)
      // h: hiragana form, used to look up alternate spellings
      const j = script === 'kata' ? toKata(h) : h
      // k: what is spoken aloud
      return { j, h, r, k: j, row: key, script }
    }),
  }))

const ROWS_BY = { hira: build('hira'), kata: build('kata'), num: NUM_ROWS, word: WORD_ROWS, lesson2: LESSON2_ROWS, lesson3: LESSON3_ROWS, lesson4: LESSON4_ROWS, floors: FLOOR_ROWS, pass: PASS_ROWS, ex: EX_ROWS }
const GROUPS_BY = { hira: KANA_GROUPS, kata: KANA_GROUPS, num: NUM_GROUPS, word: WORD_GROUPS, lesson2: LESSON2_GROUPS, lesson3: LESSON3_GROUPS, lesson4: LESSON4_GROUPS, floors: FLOOR_GROUPS, pass: PASS_GROUPS, ex: EX_GROUPS }
const ITEMS_BY = Object.fromEntries(Object.entries(ROWS_BY).map(([k, rows]) => [k, rows.flatMap((r) => r.cells.filter(Boolean))]))

export const rowsFor = (script) => ROWS_BY[script]
export const groupsFor = (script) => GROUPS_BY[script]
export const ALL_ROWS = Object.values(ROWS_BY).flat()
// Rows switched on for a new learner and by “Practise all basic”.
export const isStartRow = (r) => r.group === 'basic' || !!r.start
export const itemsFor = (script) => ITEMS_BY[script]
export const ROWS = ROWS_BY.hira

// Phrases and lesson 2 vocabulary share the same card layout: English meaning, romaji and Burmese.
const WORD_SCRIPTS = ['word', 'lesson2', 'lesson3', 'lesson4', 'floors']
export const isWord = (item) => WORD_SCRIPTS.includes(item.script)

// Full sentences (reading passages and exercise B) show their romaji and English, one sentence per card.
export const isSentenceScript = (key) => key === 'pass' || key === 'ex'
export const isSentence = (item) => isSentenceScript(item.script)

export const scriptByKey = (key) => SCRIPTS.find((s) => s.key === key)
export const scriptByHash = (hash) => SCRIPTS.find((s) => '#' + s.hash === hash)
