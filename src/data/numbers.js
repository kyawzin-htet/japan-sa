// Number rows: [row key, group, "kanji:romaji:kana:value[:other accepted romaji]" tokens; "_" marks an empty cell]
const RAW = [
  ['1–5', 'basic', '一:ichi:いち:1 二:ni:に:2 三:san:さん:3 四:yon:よん:4:shi 五:go:ご:5'],
  ['6–10', 'basic', '六:roku:ろく:6 七:nana:なな:7:shichi 八:hachi:はち:8 九:kyuu:きゅう:9:ku 十:juu:じゅう:10'],
  ['0+', 'basic', '零:rei:れい:0:zero 百:hyaku:ひゃく:100 千:sen:せん:1000 一万:ichiman:いちまん:10000 _'],
  ['11–15', 'tens', '十一:juuichi:じゅういち:11 十二:juuni:じゅうに:12 十三:juusan:じゅうさん:13 十四:juuyon:じゅうよん:14:juushi 十五:juugo:じゅうご:15'],
  ['16–19', 'tens', '十六:juuroku:じゅうろく:16 十七:juunana:じゅうなな:17:juushichi 十八:juuhachi:じゅうはち:18 十九:juukyuu:じゅうきゅう:19:juuku _'],
  ['20–60', 'tens', '二十:nijuu:にじゅう:20 三十:sanjuu:さんじゅう:30 四十:yonjuu:よんじゅう:40 五十:gojuu:ごじゅう:50 六十:rokujuu:ろくじゅう:60'],
  ['70–90', 'tens', '七十:nanajuu:ななじゅう:70:shichijuu 八十:hachijuu:はちじゅう:80 九十:kyuujuu:きゅうじゅう:90 _ _'],
  ['×100', 'sound', '二百:nihyaku:にひゃく:200 三百:sanbyaku:さんびゃく:300 六百:roppyaku:ろっぴゃく:600 八百:happyaku:はっぴゃく:800 九百:kyuuhyaku:きゅうひゃく:900'],
  ['×1000', 'sound', '二千:nisen:にせん:2000 三千:sanzen:さんぜん:3000 五千:gosen:ごせん:5000 八千:hassen:はっせん:8000 九千:kyuusen:きゅうせん:9000'],
  ['371–3274', 'more', 'さんびゃくななじゅういち:sanbyakunanajuuichi:さんびゃくななじゅういち:371:sanbyakushichijuuichi よんひゃくはちじゅう:yonhyakuhachijuu:よんひゃくはちじゅう:480 せんはっぴゃく:senhappyaku:せんはっぴゃく:1800 せんきゅうじゅう:senkyuujuu:せんきゅうじゅう:1090 さんぜんにひゃくななじゅうよん:sanzennihyakunanajuuyon:さんぜんにひゃくななじゅうよん:3274:sanzennihyakunanajuushi'],
  ['890–33970', 'more', 'いちまんきゅうじゅうろく:ichimankyuujuuroku:いちまんきゅうじゅうろく:10096 にせんにじゅういち:nisennijuuichi:にせんにじゅういち:2021 はっぴゃくきゅうじゅう:happyakukyuujuu:はっぴゃくきゅうじゅう:890 _ さんまんさんぜんきゅうひゃくななじゅう:sanmansanzenkyuuhyakunanajuu:さんまんさんぜんきゅうひゃくななじゅう:33970:sanmansanzenkyuuhyakushichijuu'],
]

export const NUM_GROUPS = [
  { key: 'basic', cols: 5 },
  { key: 'tens', cols: 5 },
  { key: 'two', cols: 5 },
  { key: 'sound', cols: 5 },
  { key: 'more', cols: 5 },
]

const fromRaw = ([key, group, s]) => ({
  key,
  group,
  cells: s.split(' ').map((t) => {
    if (t === '_') return null
    const [j, r, k, d, alt] = t.split(':')
    // k: kana reading, spoken aloud; d: the value in digits; alt: other accepted romaji
    return { j, r, k, d: Number(d).toLocaleString('en'), alt: alt ? alt.split('/') : [], row: key, script: 'num' }
  }),
})

// Digits 1–9: kanji, then [romaji, kana] readings, the usual one first.
const DIGITS = [
  null,
  ['一', ['ichi', 'いち']],
  ['二', ['ni', 'に']],
  ['三', ['san', 'さん']],
  ['四', ['yon', 'よん'], ['shi', 'し']],
  ['五', ['go', 'ご']],
  ['六', ['roku', 'ろく']],
  ['七', ['nana', 'なな'], ['shichi', 'しち']],
  ['八', ['hachi', 'はち']],
  ['九', ['kyuu', 'きゅう'], ['ku', 'く']],
]

// Only nana stands in for 7 in the tens (ななじゅう); yon for 4, kyuu for 9.
const TENS_READINGS = { 7: [['nana', 'なな'], ['shichi', 'しち']] }

// One number from 21 to 99: tens digit + じゅう + units digit, e.g. 26 → 二十六, にじゅうろく.
function twoDigit(n, row) {
  const t = Math.floor(n / 10)
  const u = n % 10
  const [tj] = DIGITS[t]
  const [uj, ...units] = DIGITS[u]
  const tens = TENS_READINGS[t] || [DIGITS[t][1]]
  const readings = tens.flatMap(([tr]) => units.map(([ur]) => `${tr}juu${ur}`))
  const [tr, tk] = tens[0]
  const [ur, uk] = units[0]
  return { j: `${tj}十${uj}`, r: `${tr}juu${ur}`, k: `${tk}じゅう${uk}`, d: String(n), alt: readings.slice(1), row, script: 'num' }
}

// 21–99 without the round tens, two chart rows per ten: 21–25 and 26–29, and so on.
const TWO_DIGIT_ROWS = [2, 3, 4, 5, 6, 7, 8, 9].flatMap((t) =>
  [
    [1, 5],
    [6, 9],
  ].map(([a, b]) => {
    const key = `${t}${a}–${t}${b}`
    const cells = []
    for (let u = a; u <= b; u++) cells.push(twoDigit(t * 10 + u, key))
    while (cells.length < 5) cells.push(null)
    return { key, group: 'two', cells }
  }),
)

export const NUM_ROWS = [...RAW.map(fromRaw), ...TWO_DIGIT_ROWS]
