// Minna no Nihongo lesson 2: demonstratives, nouns, languages and useful expressions.
// A row: { key, group, label (i18n key), start (on for new learners), cells }.
// An entry: [kana, romaji, English, Burmese, extra?]; extra may hold
// kanji (the usual written form), alt (other accepted romaji), en / my (a note in each language).
const L = (key, group, label, entries) => ({ key, group, label, start: false, entries })

const RAW = [
  L('l2-kore', 'demo', 'l2RKore', [
    ['これ', 'kore', 'this (near me)', 'ဒါ (ပြောသူ၏ အနီးဘက်၌ ရှိသောအရာ)'],
    ['それ', 'sore', 'that (near you)', 'အဲဒါ (နားသူ၏ အနီးဘက်၌ ရှိသောအရာ)'],
    ['あれ', 'are', 'that (over there)', 'ဟိုဟာ (ပြောသူ၊ နားသူ နှစ်ဦးစလုံးနှင့် ဝေးသော နေရာ၌ ရှိသောအရာ)'],
  ]),
  L('l2-kono', 'demo', 'l2RKono', [
    ['この〜', 'kono ~', 'this ~', 'ဒီ〜', { en: 'Put before a noun: この本 = this book.', my: 'နာမ်ရှေ့တွင် ထားသည်။ この本 = ဒီစာအုပ်။' }],
    ['その〜', 'sono ~', 'that ~ (near you)', 'အဲဒီ〜', { en: 'Put before a noun: その本 = that book (near you).' }],
    ['あの〜', 'ano ~', 'that ~ (over there)', 'ဟို〜', { en: 'Put before a noun: あの本 = that book (over there).' }],
  ]),

  L('l2-books', 'things', 'l2RBooks', [
    ['ほん', 'hon', 'book', 'စာအုပ်', { kanji: '本' }],
    ['じしょ', 'jisho', 'dictionary', 'အဘိဓာန်', { kanji: '辞書' }],
    ['ざっし', 'zasshi', 'magazine', 'မဂ္ဂဇင်း', { kanji: '雑誌' }],
    ['しんぶん', 'shinbun', 'newspaper', 'သတင်းစာ', { kanji: '新聞' }],
  ]),
  L('l2-stationery', 'things', 'l2RStationery', [
    ['ノート', 'nooto', 'notebook', 'မှတ်စုစာအုပ်'],
    ['てちょう', 'techou', 'pocket notebook / planner', 'အိတ်ဆောင်မှတ်စု', { kanji: '手帳' }],
    ['めいし', 'meishi', 'business card', 'လိပ်စာကတ်', { kanji: '名刺' }],
    ['カード', 'kaado', 'card', 'ကတ် (ခရက်ဒစ်)'],
  ]),
  L('l2-pens', 'things', 'l2RPens', [
    ['えんぴつ', 'enpitsu', 'pencil', 'ခဲတံ', { kanji: '鉛筆' }],
    ['ボールペン', 'booru pen', 'ballpoint pen', 'ဘောပင်'],
    ['シャープペンシル', 'shaapu penshiru', 'mechanical pencil', 'ခဲဆော်ဘောပင်'],
  ]),
  L('l2-items', 'things', 'l2RItems', [
    ['かぎ', 'kagi', 'key', 'သော့ (သော့ချောင်း၊ သော့အိမ်)', { kanji: '鍵' }],
    ['とけい', 'tokei', 'watch / clock', 'နာရီ', { kanji: '時計' }],
    ['かさ', 'kasa', 'umbrella', 'ထီး', { kanji: '傘' }],
    ['かばん', 'kaban', 'bag', 'အိတ် / လွယ်အိတ်'],
  ]),
  L('l2-devices', 'things', 'l2RDevices', [
    ['CD', 'shii dii', 'CD', 'စီဒီ'],
    ['テレビ', 'terebi', 'television', 'ရုပ်မြင်သံကြားတီဗွီ'],
    ['ラジオ', 'rajio', 'radio', 'ရေဒီယို'],
    ['カメラ', 'kamera', 'camera', 'ကင်မရာ'],
    ['コンピューター', 'konpyuutaa', 'computer', 'ကွန်ပျူတာ'],
    ['くるま', 'kuruma', 'car', 'ကားယာဉ်', { kanji: '車' }],
  ]),
  L('l2-furniture', 'things', 'l2RFurniture', [
    ['つくえ', 'tsukue', 'desk', 'စာကြည့်ခုံ၊ စာရေးခုံ', { kanji: '机' }],
    ['いす', 'isu', 'chair', 'ထိုင်ခုံ'],
  ]),
  L('l2-food', 'things', 'l2RFood', [
    ['チョコレート', 'chokoreeto', 'chocolate', 'ချောကလက်'],
    ['コーヒー', 'kohii', 'coffee', 'ကော်ဖီ'],
  ]),

  L('l2-lang', 'lang', 'l2RLang', [
    ['えいご', 'eigo', 'English (language)', 'အင်္ဂလိပ်စာ', { kanji: '英語' }],
    ['にほんご', 'nihongo', 'Japanese (language)', 'ဂျပန်စာ', { kanji: '日本語' }],
    ['〜ご', 'go', '~ (language)', '〜စာ၊ 〜ဘာသာ', { kanji: '〜語', en: 'e.g. ちゅうごくご, Chinese.', my: 'ဥပမာ ちゅうごくご၊ တရုတ်ဘာသာ။' }],
    ['なん', 'nan', 'what', 'ဘာ', { kanji: '何', alt: ['nani'] }],
  ]),

  L('l2-talk', 'talk', 'l2RTalk', [
    ['おみやげ', 'omiyage', 'souvenir', 'အပြန်လက်ဆောင်၊ အမှတ်တရလက်ဆောင်', { kanji: 'お土産', en: 'The お is optional.', my: 'お ကို ချန်နိုင်သည်။' }],
    ['そう', 'sou', 'so / like that', 'အဲဒီလို'],
    ['あのう', 'anou', 'um… / excuse me…', 'အဲ... ဟို... (အားနာသော စိတ်ဖြင့် တစ်ဖက်သားကို လှမ်းခေါ်သော စကား)', { alt: ['anoo'] }],
    ['えっ', 'e', 'eh? / oh?', 'ဟင် (မထင်မှတ်ထားသော အရာကို ကြားလိုက်ရသောအခါ သုံးသည်)'],
    ['あ', 'a', 'oh! (suddenly noticing)', 'အယ် (ရုတ်တရက် သတိပြုမိသောအခါ သုံးသည်)'],
    ['どうぞ', 'douzo', 'please / here you are', 'ယူပါ။ လက်ခံပါ။ (ပစ္စည်းတစ်ခုကို လက်ခံယူစေလိုသောအခါ သုံးသည်)'],
    ['どうもありがとうございます', 'doumo arigatou gozaimasu', 'thank you very much', 'ကျေးဇူးတင်ပါတယ်။', { kanji: 'どうも ありがとうございます' }],
    ['そうですか', 'sou desu ka', 'I see. / is that so?', 'ဟုတ်လား။', { kanji: 'そうですか。' }],
    ['ちがいます', 'chigaimasu', "that's not right / no, it isn't", 'မဟုတ်ဘူး။', { kanji: '違います' }],
  ]),
  L('l2-convo', 'talk', 'l2RConvo', [
    ['これからおせわになります', 'korekara osewa ni narimasu', "I'll be in your care from now on", 'အခုချိန်ကစပြီး အကူအညီရယူပါရစေ။', { kanji: 'これから お世話になります', en: 'Said when meeting someone you will work or study with.', my: 'အခုချိန်ကစ၍ ပြတ်သား ဆက်ဆံရမည့် လူနှင့် ပထမဆုံး အကြိမ် တွေ့သောအခါ ပြောသော နှုတ်ဆက်စကား။' }],
    ['こちらこそよろしくおねがいします', 'kochira koso yoroshiku onegaishimasu', 'likewise, please take care of me', 'ကျွန်တော်/ကျွန်မဘက်ကလည်း ရင်းရင်းနှီးနှီး ရှိချင်ပါတယ်။', { kanji: 'こちらこそ よろしく お願いします', alt: ['kochira koso yoroshiku onegaishimasu'], en: 'The reply to どうぞよろしくおねがいします.', my: 'どうぞよろしくおねがいします ကို ပြန်၍ တုံ့ပြန်ခြင်း။' }],
  ]),
]

const fromRaw = ({ key, group, label, start, entries }) => ({
  key,
  group,
  label,
  start,
  cells: entries.map(([j, r, en, my, x = {}]) => ({
    j,
    // k: spoken aloud (without the 〜 placeholder)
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
    script: 'lesson2',
  })),
})

export const LESSON2_ROWS = RAW.map(fromRaw)

export const LESSON2_GROUPS = [
  { key: 'demo', cols: 0 },
  { key: 'things', cols: 0 },
  { key: 'lang', cols: 0 },
  { key: 'talk', cols: 0 },
]
