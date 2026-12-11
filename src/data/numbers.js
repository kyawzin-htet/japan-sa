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
]

export const NUM_GROUPS = [
  { key: 'basic', cols: 5 },
  { key: 'tens', cols: 5 },
  { key: 'sound', cols: 5 },
]

export const NUM_ROWS = RAW.map(([key, group, s]) => ({
  key,
  group,
  cells: s.split(' ').map((t) => {
    if (t === '_') return null
    const [j, r, k, d, alt] = t.split(':')
    // k: kana reading, spoken aloud; d: the value in digits; alt: other accepted romaji
    return { j, r, k, d: Number(d).toLocaleString('en'), alt: alt ? alt.split('/') : [], row: key, script: 'num' }
  }),
}))
