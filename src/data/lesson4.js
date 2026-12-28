// Minna no Nihongo lesson 4: daily verbs, places in town, time and days, events, weekdays and connecting phrases.
// Same row format as lesson 2 (see lessonRows.js).
import { L, lessonRows } from './lessonRows.js'

const RAW = [
  L('l4-verbs', 'verbs', 'l4RVerbs', [
    ['おきます', 'okimasu', 'get up', 'ထသည်', { kanji: '起きます' }],
    ['ねます', 'nemasu', 'go to bed / sleep', 'အိပ်သည်', { kanji: '寝ます' }],
    ['はたらきます', 'hatarakimasu', 'work', 'အလုပ်လုပ်သည်', { kanji: '働きます' }],
    ['やすみます', 'yasumimasu', 'take a rest / day off', 'အနားယူသည်', { kanji: '休みます' }],
    ['べんきょうします', 'benkyou shimasu', 'study', 'လေ့လာသည်', { kanji: '勉強します' }],
    ['おわります', 'owarimasu', 'finish / end', 'ပြီးဆုံးသည်', { kanji: '終わります' }],
  ]),

  L('l4-places', 'places', 'l4RPlaces', [
    ['デパート', 'depaato', 'department store', 'ဆိုင်ကြီး'],
    ['ぎんこう', 'ginkou', 'bank', 'ဘဏ်', { kanji: '銀行' }],
    ['ゆうびんきょく', 'yuubinkyoku', 'post office', 'စာတိုက်', { kanji: '郵便局' }],
    ['としょかん', 'toshokan', 'library', 'စာကြည့်တိုက်', { kanji: '図書館' }],
    ['びじゅつかん', 'bijutsukan', 'art museum', 'အနုပညာပြတိုက်', { kanji: '美術館' }],
  ]),

  L('l4-time', 'time', 'l4RTime', [
    ['いま', 'ima', 'now', 'အခု', { kanji: '今' }],
    ['〜じ', 'ji ~', '~ o’clock', '〜နာရီ', { kanji: '〜時' }],
    ['〜ふん', 'fun ~', '~ minutes', '〜မိနစ်', { kanji: '〜分', alt: ['pun'], en: 'Written as ぷん after some numbers, e.g. いっぷん, さんぷん.', my: 'အချို့ ဂဏန်းများနောက်တွင် ぷん ဟု ရေးသည်။' }],
    ['はん', 'han', 'half', 'ခွဲ', { kanji: '半' }],
    ['なんじ', 'nanji', 'what time', 'ဘယ်နာရီ', { kanji: '何時' }],
    ['なんぷん', 'nanpun', 'how many minutes', 'ဘယ်မိနစ်', { kanji: '何分' }],
  ]),
  L('l4-dayparts', 'time', 'l4RDayParts', [
    ['ごぜん', 'gozen', 'AM / morning', 'နံနက်ပိုင်း (AM)', { kanji: '午前' }],
    ['ごご', 'gogo', 'PM / afternoon', 'မွန်းလွဲပိုင်း (PM)', { kanji: '午後' }],
    ['あさ', 'asa', 'morning', 'နံနက်', { kanji: '朝' }],
    ['ひる', 'hiru', 'daytime / noon', 'နေ့လည်', { kanji: '昼' }],
    ['ばん (よる)', 'ban (yoru)', 'evening / night', 'ည', { kanji: '晩 (夜)' }],
  ]),
  L('l4-reldays', 'time', 'l4RRelDays', [
    ['おととい', 'ototoi', 'day before yesterday', 'တမြန်နေ့က'],
    ['きのう', 'kinou', 'yesterday', 'မနေ့က', { kanji: '昨日' }],
    ['きょう', 'kyou', 'today', 'ယနေ့', { kanji: '今日' }],
    ['あした', 'ashita', 'tomorrow', 'မနက်ဖြန်', { kanji: '明日' }],
    ['あさって', 'asatte', 'day after tomorrow', 'သန်ဘက်ခါ', { kanji: '明後日' }],
    ['けさ', 'kesa', 'this morning', 'ဒီနေ့မနက်', { kanji: '今朝' }],
    ['こんばん', 'konban', 'tonight', 'ဒီနေ့ည', { kanji: '今晩' }],
    ['やすみ', 'yasumi', 'holiday / rest day', 'အားလပ်ရက်', { kanji: '休み' }],
    ['ひるやすみ', 'hiru yasumi', 'lunch break', 'နေ့လည်နားချိန်', { kanji: '昼休み' }],
  ]),

  L('l4-events', 'events', 'l4REvents', [
    ['しけん', 'shiken', 'exam', 'စာမေးပွဲ', { kanji: '試験' }],
    ['かいぎ', 'kaigi', 'meeting', 'အစည်းအဝေး', { kanji: '会議' }],
    ['えいが', 'eiga', 'movie', 'ရုပ်ရှင်', { kanji: '映画' }],
  ]),
  L('l4-every', 'events', 'l4REvery', [
    ['まいあさ', 'maiasa', 'every morning', 'မနက်တိုင်း', { kanji: '毎朝' }],
    ['まいばん', 'maiban', 'every night', 'ညတိုင်း', { kanji: '毎晩' }],
    ['まいにち', 'mainichi', 'every day', 'နေ့တိုင်း', { kanji: '毎日' }],
  ]),

  L('l4-weekdays', 'weekdays', 'l4RWeekdays', [
    ['げつようび', 'getsuyoubi', 'Monday', 'တနင်္လာနေ့', { kanji: '月曜日' }],
    ['かようび', 'kayoubi', 'Tuesday', 'အင်္ဂါနေ့', { kanji: '火曜日' }],
    ['すいようび', 'suiyoubi', 'Wednesday', 'ဗုဒ္ဓဟူးနေ့', { kanji: '水曜日' }],
    ['もくようび', 'mokuyoubi', 'Thursday', 'ကြာသပတေးနေ့', { kanji: '木曜日' }],
    ['きんようび', 'kinyoubi', 'Friday', 'သောကြာနေ့', { kanji: '金曜日' }],
    ['どようび', 'doyoubi', 'Saturday', 'စနေနေ့', { kanji: '土曜日' }],
    ['にちようび', 'nichiyoubi', 'Sunday', 'တနင်္ဂနွေနေ့', { kanji: '日曜日' }],
    ['なんようび', 'nanyoubi', 'which day of the week', 'ဘယ်နေ့', { kanji: '何曜日' }],
  ]),

  L('l4-grammar', 'grammar', 'l4RGrammar', [
    ['〜から', 'kara', 'from ~', '〜မှ'],
    ['〜まで', 'made', 'until ~ / to ~', '〜အထိ'],
    ['〜と〜', 'to', '~ and ~', '〜နှင့်〜'],
    ['ばんごう', 'bangou', 'number', 'နံပါတ်', { kanji: '番号' }],
    ['なんばん', 'nanban', 'which number', 'ဘယ်နံပါတ်', { kanji: '何番' }],
    ['たいへんですね', 'taihen desu ne', "that's tough, isn't it?", 'မလွယ်ဘူးနော်။ ဒုက္ခပဲနော်။', { kanji: '大変ですね' }],
  ]),
]

export const LESSON4_ROWS = lessonRows('lesson4', RAW)

export const LESSON4_GROUPS = [
  { key: 'verbs', cols: 0 },
  { key: 'places', cols: 0 },
  { key: 'time', cols: 0 },
  { key: 'events', cols: 0 },
  { key: 'weekdays', cols: 0 },
  { key: 'grammar', cols: 0 },
]
