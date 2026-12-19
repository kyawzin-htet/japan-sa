// Phrases and words: greetings, Minna no Nihongo lesson 1, countries and ages.
// A row: { key, group, label (i18n key), start (on for new learners), cells }.
// An entry: [kana, romaji, English, Burmese, extra?]; extra may hold
// kanji (the usual written form), alt (other accepted romaji), en / my (a note in each language).
const W = (key, group, label, entries, start = false) => ({ key, group, label, start, entries })

const RAW = [
  W('w-morning', 'greet', 'rMorning', [
    ['おはようございます', 'ohayou gozaimasu', 'Good morning (polite)', 'မင်္ဂလာနံနက်ခင်းပါ (ယဉ်ကျေး)'],
    ['おはよう', 'ohayou', 'Good morning (casual)', 'မနက်ခင်းပါ (သူငယ်ချင်း၊ မိသားစု)'],
  ], true),
  W('w-day', 'greet', 'rDayNight', [
    ['こんにちは', 'konnichiwa', 'Hello / Good afternoon', 'မင်္ဂလာပါ', { alt: ['konnichiha'], en: 'The final は is read “wa”.', my: 'နောက်ဆုံး は ကို “wa” ဟု ဖတ်သည်။' }],
    ['こんばんは', 'konbanwa', 'Good evening', 'မင်္ဂလာညနေခင်းပါ', { alt: ['kombanwa', 'konbanha'], en: 'The final は is read “wa”.', my: 'နောက်ဆုံး は ကို “wa” ဟု ဖတ်သည်။' }],
    ['おやすみなさい', 'oyasuminasai', 'Good night (polite)', 'အိပ်ကောင်းပါစေ (ယဉ်ကျေး)'],
  ], true),
  W('w-bye', 'greet', 'rBye', [
    ['さようなら', 'sayounara', 'Goodbye', 'နှုတ်ဆက်ပါတယ်'],
    ['またね', 'mata ne', 'See you', 'နောက်မှတွေ့မယ်'],
    ['またあした', 'mata ashita', 'See you tomorrow', 'မနက်ဖြန်တွေ့မယ်'],
    ['またらいしゅう', 'mata raishuu', 'See you next week', 'နောက်အပတ်တွေ့မယ်'],
  ], true),
  W('w-thanks', 'greet', 'rThanks', [
    ['ありがとうございます', 'arigatou gozaimasu', 'Thank you very much', 'ကျေးဇူးအများကြီးတင်ပါတယ်'],
    ['ありがとう', 'arigatou', 'Thanks', 'ကျေးဇူးပဲ'],
    ['すみません', 'sumimasen', 'Excuse me / Sorry', 'ခွင့်လွှတ်ပါ / တစ်ဆိတ်လောက်'],
    ['ごめんなさい', 'gomen nasai', 'I’m sorry', 'တောင်းပန်ပါတယ်'],
    ['ごめん', 'gomen', 'Sorry (casual)', 'တောင်းပန်ပါတယ် (ရင်းနှီး)'],
  ], true),
  W('w-genki', 'greet', 'rGenki', [
    ['おげんきですか', 'ogenki desu ka', 'How are you?', 'နေကောင်းလား', { kanji: 'お元気ですか' }],
    ['げんきです', 'genki desu', 'I’m fine', 'နေကောင်းပါတယ်', { kanji: '元気です' }],
  ], true),

  W('w-meet', 'meetGroup', 'rMeet', [
    ['はじめまして', 'hajimemashite', 'Nice to meet you', 'တွေ့ရတာဝမ်းသာပါတယ်', { kanji: '初めまして', en: 'Said first when introducing yourself.', my: 'မိမိကိုယ်ကို မိတ်ဆက်ရာတွင် ပထမဆုံး ပြောသောစကား။' }],
    ['〜からきました', 'kara kimashita', 'I came from ~', '~က/မှ လာပါတယ်', { kanji: '〜から来ました' }],
    ['どうぞよろしくおねがいします', 'douzo yoroshiku onegaishimasu', 'Pleased to meet you', 'ရင်းရင်းနှီးနှီး ဆက်ဆံပါလို့ တောင်းဆိုပါရစေ', { kanji: 'どうぞよろしくお願いします', alt: ['yoroshiku onegaishimasu', 'douzo yoroshiku', 'yoroshiku'], en: 'Said last when introducing yourself. どうぞ and おねがいします can be left out.', my: 'မိတ်ဆက်စကား၏ အဆုံးတွင် ပြောသည်။ どうぞ နှင့် おねがいします ကို ချန်နိုင်သည်။' }],
  ]),
  W('w-ask', 'meetGroup', 'rAsk', [
    ['しつれいですが', 'shitsurei desu ga', 'Excuse me, but…', 'တစ်ဆိတ်လောက်', { kanji: '失礼ですが', en: 'Used before asking someone’s name or address.', my: 'တစ်ဖက်လူ၏ အမည်၊ လိပ်စာ စသည်ကို မေးမြန်းသောအခါ သုံးသည်။' }],
    ['おなまえは？', 'onamae wa', 'What’s your name?', 'နာမည် ဘယ်လိုခေါ်ပါသလဲ', { kanji: 'お名前は？', alt: ['onamaeha'] }],
    ['こちらは〜さんです', 'kochira wa san desu', 'This is Mr./Ms. ~', 'ဒီဘက်က ~ ပါ', { alt: ['kochiraha san desu'] }],
    ['はい', 'hai', 'Yes', 'ဟုတ်ကဲ့'],
    ['いいえ', 'iie', 'No', 'ဟင့်အင်း'],
  ]),

  W('w-people', 'l1', 'rPeople', [
    ['わたし', 'watashi', 'I', 'ကျွန်ုပ်၊ ကျွန်တော် / ကျွန်မ', { kanji: '私' }],
    ['あなた', 'anata', 'you', 'သင်၊ ခင်ဗျား / ရှင်'],
    ['あのひと', 'ano hito', 'that person, he, she', 'ဟိုလူ', { kanji: 'あの人' }],
    ['あのかた', 'ano kata', 'that person (polite)', 'ဟိုပုဂ္ဂိုလ်', { kanji: 'あの方', en: 'Polite form of あのひと.', my: 'あのひと ၏ ယဉ်ကျေးသောအသုံး။' }],
    ['だれ', 'dare', 'who', 'ဘယ်သူ'],
    ['どなた', 'donata', 'who (polite)', 'ဘယ်ပုဂ္ဂိုလ်', { en: 'Polite form of だれ.', my: 'だれ ၏ ယဉ်ကျေးသောအသုံး။' }],
  ]),
  W('w-suffix', 'l1', 'rSuffix', [
    ['〜さん', 'san', 'Mr./Ms. ~', 'ဦး~၊ ဒေါ်~', { en: 'Added after other people’s names for politeness; never after your own.', my: 'ယဉ်ကျေးမှုကို ဖော်ပြရန် အခြားသူ၏ အမည်နောက်တွင် ထည့်သုံးသည်၊ ကိုယ့်အမည်နောက်တွင် မသုံးပါ။' }],
    ['〜ちゃん', 'chan', '~ (for children)', 'မောင်~၊ မ~', { en: 'Used instead of 〜さん after children’s names.', my: 'ကလေးအမည်များနောက်တွင် 〜さん အစား သုံးသည်။' }],
    ['〜じん', 'jin', '~ (nationality)', '~လူမျိုး', { kanji: '〜人', en: 'e.g. アメリカじん, an American.', my: 'ဥပမာ アメリカじん၊ အမေရိကန်လူမျိုး။' }],
  ]),
  W('w-jobs', 'l1', 'rJobs', [
    ['せんせい', 'sensei', 'teacher, doctor', 'ဆရာ / ဆရာမ', { kanji: '先生', en: 'Not used for your own job.', my: 'မိမိ၏ အလုပ်အကိုင်ကို ရည်ညွှန်းရာတွင် မသုံးပါ။' }],
    ['きょうし', 'kyoushi', 'teacher (as a job)', 'ကျောင်းဆရာ၊ နည်းပြဆရာ', { kanji: '教師' }],
    ['がくせい', 'gakusei', 'student', 'ကျောင်းသား / ကျောင်းသူ', { kanji: '学生' }],
    ['かいしゃいん', 'kaishain', 'company employee', 'ကုမ္ပဏီဝန်ထမ်း', { kanji: '会社員' }],
    ['しゃいん', 'shain', 'employee of ~', 'ကုမ္ပဏီဝန်ထမ်း', { kanji: '社員', en: 'Used with the company’s name, e.g. IMCの しゃいん.', my: 'ကုမ္ပဏီအမည်နှင့် တွဲ၍ သုံးသည်၊ ဥပမာ IMCの しゃいん။' }],
    ['ぎんこういん', 'ginkouin', 'bank employee', 'ဘဏ်ဝန်ထမ်း', { kanji: '銀行員' }],
    ['いしゃ', 'isha', 'doctor', 'ဆရာဝန်', { kanji: '医者' }],
    ['けんきゅうしゃ', 'kenkyuusha', 'researcher', 'သုတေသနပညာရှင်', { kanji: '研究者' }],
  ]),
  W('w-places', 'l1', 'rPlaces', [
    ['だいがく', 'daigaku', 'university', 'တက္ကသိုလ်', { kanji: '大学' }],
    ['びょういん', 'byouin', 'hospital', 'ဆေးရုံ၊ ဆေးခန်း', { kanji: '病院' }],
  ]),
  W('w-age', 'l1', 'rAge', [
    ['〜さい', 'sai', '~ years old', '~နှစ် (အသက်)', { kanji: '〜歳' }],
    ['なんさい', 'nansai', 'how old', 'ဘယ်နှစ်နှစ်', { kanji: '何歳' }],
    ['おいくつ', 'oikutsu', 'how old (polite)', 'အသက်ဘယ်လောက်', { en: 'Polite form of なんさい.', my: 'なんさい ၏ ယဉ်ကျေးသောအသုံး။' }],
  ]),

  W('w-asia', 'country', 'rAsia', [
    ['にほん', 'nihon', 'Japan', 'ဂျပန်', { kanji: '日本', alt: ['nippon'] }],
    ['ミャンマー', 'myanmaa', 'Myanmar', 'မြန်မာ', { alt: ['myanma'] }],
    ['ちゅうごく', 'chuugoku', 'China', 'တရုတ်', { kanji: '中国' }],
    ['かんこく', 'kankoku', 'South Korea', 'ကိုရီးယား', { kanji: '韓国' }],
    ['タイ', 'tai', 'Thailand', 'ထိုင်း'],
    ['インド', 'indo', 'India', 'အိန္ဒိယ'],
    ['インドネシア', 'indoneshia', 'Indonesia', 'အင်ဒိုနီးရှား'],
  ]),
  W('w-west', 'country', 'rWest', [
    ['アメリカ', 'amerika', 'USA', 'အမေရိက'],
    ['イギリス', 'igirisu', 'UK', 'အင်္ဂလိပ်'],
    ['ドイツ', 'doitsu', 'Germany', 'ဂျာမနီ'],
    ['ブラジル', 'burajiru', 'Brazil', 'ဘရာဇီး'],
  ]),
]

// Ages 1–30: the counter さい changes the sound of 1, 8 and 10 (いっさい, はっさい, じゅっさい); 20 is はたち.
const UNITS = [
  null,
  ['いっさい', 'issai'],
  ['にさい', 'nisai'],
  ['さんさい', 'sansai'],
  ['よんさい', 'yonsai'],
  ['ごさい', 'gosai'],
  ['ろくさい', 'rokusai'],
  ['ななさい', 'nanasai'],
  ['はっさい', 'hassai'],
  ['きゅうさい', 'kyuusai'],
]
const TENS = [['', ''], ['じゅう', 'juu'], ['にじゅう', 'nijuu'], ['さんじゅう', 'sanjuu']]
const toMyDigits = (n) => String(n).replace(/\d/g, (d) => '၀၁၂၃၄၅၆၇၈၉'[d])

const AGE_NOTES = {
  1: ['いち + さい becomes いっさい.', 'いち + さい သည် いっさい ဖြစ်သွားသည်။'],
  8: ['はち + さい becomes はっさい.', 'はち + さい သည် はっさい ဖြစ်သွားသည်။'],
  0: ['じゅう + さい becomes じゅっさい (also じっさい).', 'じゅう + さい သည် じゅっさい (じっさい လည်း) ဖြစ်သွားသည်။'],
  4: ['Always よんさい, never しさい.', 'အမြဲ よんさい၊ しさい ဟု မသုံးပါ။'],
}

function age(n) {
  const t = Math.floor(n / 10)
  const u = n % 10
  let k, r, alt
  if (n === 20) {
    ;[k, r, alt] = ['はたち', 'hatachi', ['nijussai', 'nijissai']]
  } else if (u === 0) {
    const [tk, tr] = t > 1 ? [TENS[t][0].slice(0, -3), TENS[t][1].slice(0, -3)] : ['', '']
    ;[k, r, alt] = [`${tk}じゅっさい`, `${tr}jussai`, [`${tr}jissai`]]
  } else {
    ;[k, r, alt] = [TENS[t][0] + UNITS[u][0], TENS[t][1] + UNITS[u][1], []]
  }
  const note =
    n === 20
      ? ['A special word: はたち. にじゅっさい is also heard.', 'အထူးဖတ်နည်း- はたち။ にじゅっさい ဟုလည်း ကြားရသည်။']
      : AGE_NOTES[u] || ['', '']
  return { j: `${n}歳`, k, r, alt, a: k, en: `${n} years old`, my: `${toMyDigits(n)} နှစ်`, noteEn: note[0], noteMy: note[1] }
}

const AGE_ROWS = [
  [1, 5],
  [6, 10],
  [11, 15],
  [16, 20],
  [21, 25],
  [26, 30],
].map(([a, b]) => {
  const key = `${a}–${b}歳`
  const cells = []
  for (let n = a; n <= b; n++) cells.push({ ...age(n), row: key, group: 'ages', script: 'word' })
  return { key, group: 'ages', cells }
})

const fromRaw = ({ key, group, label, start, entries }) => ({
  key,
  group,
  label,
  start,
  cells: entries.map(([j, r, en, my, x = {}]) => ({
    j,
    // k: spoken aloud (without the 〜 placeholder); a: shown as a Pick answer
    k: j.replace(/[〜？]/g, ''),
    a: j,
    r,
    alt: x.alt || [],
    en,
    my,
    kanji: x.kanji,
    noteEn: x.en,
    noteMy: x.my,
    row: key,
    label,
    group,
    script: 'word',
  })),
})

export const WORD_ROWS = [...RAW.map(fromRaw), ...AGE_ROWS]

export const WORD_GROUPS = [
  { key: 'greet', cols: 0 },
  { key: 'meetGroup', cols: 0 },
  { key: 'l1', cols: 0 },
  { key: 'country', cols: 0 },
  { key: 'ages', cols: 5 },
]

// Meaning, kanji form and any note, in the chosen language.
export function wordNote(item, lang) {
  const my = lang === 'my'
  // The Burmese meaning is already shown under the reading, so in Burmese only the extras follow.
  const parts = my ? [] : [`${item.en}.`.replace(/([?？…])\.$/, '$1')]
  if (item.kanji) parts.push(my ? `ခန်းဂျီ- ${item.kanji}` : `Kanji: ${item.kanji}`)
  const note = my ? item.noteMy : item.noteEn
  if (note) parts.push(note)
  return parts.join(' · ')
}
