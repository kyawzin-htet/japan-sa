// Minna no Nihongo lesson 3: places in this area, rooms and buildings, shopping and money, countries and cities,
// and the practice C and conversation phrases. Same row format as lesson 2 (see lessonRows.js).
import { L, lessonRows } from './lessonRows.js'

const RAW = [
  L('l3-here', 'place', 'l3RHere', [
    ['ここ', 'koko', 'here', 'ဒီနေရာ'],
    ['そこ', 'soko', 'there (near you)', 'အဲဒီနေရာ'],
    ['あそこ', 'asoko', 'over there', 'ဟိုနေရာ'],
    ['どこ', 'doko', 'where', 'ဘယ်နေရာ'],
  ]),
  L('l3-dir', 'place', 'l3RDir', [
    ['こちら', 'kochira', 'this way / this one (polite)', 'ဒီဘက်', { kanji: 'こちら' }],
    ['そちら', 'sochira', 'that way (near you)', 'အဲဒီဘက်'],
    ['あちら', 'achira', 'that way (over there)', 'ဟိုဘက်'],
    ['どちら', 'dochira', 'which way / which one', 'ဘယ်ဘက်'],
  ]),

  L('l3-rooms', 'building', 'l3RRooms', [
    ['きょうしつ', 'kyoushitsu', 'classroom', 'စာသင်ခန်း', { kanji: '教室' }],
    ['しょくどう', 'shokudou', 'cafeteria', 'ထမင်းစားဆောင်', { kanji: '食堂' }],
    ['じむしょ', 'jimusho', 'office', 'ရုံးခန်း', { kanji: '事務所' }],
    ['かいぎしつ', 'kaigishitsu', 'meeting room', 'အစည်းအဝေးခန်း', { kanji: '会議室' }],
    ['うけつけ', 'uketsuke', 'reception', 'ဧည့်ကြိုကောင်တာ', { kanji: '受付' }],
    ['ロビー', 'robii', 'lobby', 'နားနေခန်း'],
    ['へや', 'heya', 'room', 'အခန်း', { kanji: '部屋' }],
    ['トイレ', 'toire', 'toilet', 'အိမ်သာ (သန့်စင်ခန်း)', { kanji: 'お手洗い', en: 'Also called おてあらい.', my: 'おてあらい ဟုလည်း ခေါ်သည်။' }],
  ]),
  L('l3-stairs', 'building', 'l3RStairs', [
    ['かいだん', 'kaidan', 'stairs', 'လှေကား', { kanji: '階段' }],
    ['エレベーター', 'erebeetaa', 'elevator', 'ဓာတ်လှေကား'],
    ['エスカレーター', 'esukareetaa', 'escalator', 'ရွေ့လျားစက်လှေကား'],
    ['じどうはんばいき', 'jidou hanbaiki', 'vending machine', 'အလိုအလျောက်ရောင်းစက်', { kanji: '自動販売機' }],
  ]),
  L('l3-phone', 'building', 'l3RPhone', [
    ['でんわ', 'denwa', 'telephone', 'တယ်လီဖုန်း', { kanji: '電話' }],
    ['おくに', 'o-kuni', "country (someone else's)", 'တိုင်းပြည်၊ နိုင်ငံ', { kanji: 'お国', en: 'The お is optional.', my: 'お ကို ချန်နိုင်သည်။' }],
    ['かいしゃ', 'kaisha', 'company', 'ကုမ္ပဏီ', { kanji: '会社' }],
    ['うち', 'uchi', 'home / my house', 'အိမ်'],
  ]),

  L('l3-shop', 'shop', 'l3RShop', [
    ['くつ', 'kutsu', 'shoes', 'ဖိနပ်', { kanji: '靴' }],
    ['ネクタイ', 'nekutai', 'necktie', 'နက်ကတိုင်'],
    ['ワイン', 'wain', 'wine', 'ဝိုင်အရက်'],
    ['うりば', 'uriba', 'sales floor / counter', 'အရောင်းနေရာ', { kanji: '売り場' }],
    ['ちか', 'chika', 'basement', 'မြေအောက်', { kanji: '地下' }],
    ['〜かい', 'kai ~', '~ floor', '〜ထပ်', { kanji: '〜階', alt: ['gai'], en: 'Written as がい after some numbers, e.g. いっかい, さんがい.', my: 'အချို့ ဂဏန်းများနောက်တွင် がい ဟု ရေးသည်။' }],
    ['なんがい', 'nangai', 'which floor', 'ဘယ်နှစ်ထပ်', { kanji: '何階', alt: ['nankai'] }],
  ]),
  L('l3-money', 'shop', 'l3RMoney', [
    ['〜えん', 'en ~', '~ yen', '〜ယန်း', { kanji: '〜円' }],
    ['いくら', 'ikura', 'how much', 'ဘယ်လောက်'],
    ['ひゃく', 'hyaku', 'hundred', 'တစ်ရာ', { kanji: '百' }],
    ['せん', 'sen', 'thousand', 'တစ်ထောင်', { kanji: '千' }],
    ['まん', 'man', 'ten thousand', 'တစ်သောင်း', { kanji: '万' }],
  ]),

  L('l3-cities', 'cities', 'l3RCities', [
    ['イタリア', 'itaria', 'Italy', 'အီတလီ'],
    ['スイス', 'suisu', 'Switzerland', 'ဆွစ်ဇာလန်'],
    ['フランス', 'furansu', 'France', 'ပြင်သစ်'],
    ['ジャカルタ', 'jakaruta', 'Jakarta', 'ဂျကာတာ'],
    ['バンコク', 'bankoku', 'Bangkok', 'ဘန်ကောက်'],
    ['ベルリン', 'berurin', 'Berlin', 'ဘာလင်'],
  ]),

  L('l3-practice-c', 'practice', 'l3RPracticeC', [
    ['すみません', 'sumimasen', 'excuse me / sorry', 'တစ်ဆိတ်လောက် (တစ်စုံတစ်ဦးကို ခေါ်သောအခါ သုံးသည်)'],
    ['どうも', 'doumo', 'thanks', 'ကျေးဇူးပဲ။'],
  ]),
  L('l3-kaiwa', 'practice', 'l3RKaiwa', [
    ['いらっしゃいませ', 'irasshaimase', 'welcome (said to a customer)', 'ကြိုဆိုပါတယ်။ (ဆိုင်အတွင်းသို့ ဝင်လာသော ဧည့်သည်အား နှုတ်ဆက်ခြင်း)'],
    ['〜を見せてください', '~ o misete kudasai', 'please show me ~', '[〜ကို] ပြပေးပါ။', { kanji: '〜を 見せてください' }],
    ['じゃ', 'ja', 'well then', 'ဒါဖြင့်'],
    ['〜をください', '~ o kudasai', 'please give me ~', '[〜ကို] ပေးပါ။', { kanji: '〜を ください' }],
  ]),
]

export const LESSON3_ROWS = lessonRows('lesson3', RAW)

export const LESSON3_GROUPS = [
  { key: 'place', cols: 0 },
  { key: 'building', cols: 0 },
  { key: 'shop', cols: 0 },
  { key: 'cities', cols: 0 },
  { key: 'practice', cols: 0 },
]
