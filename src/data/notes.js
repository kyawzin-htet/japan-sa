import { isWord } from './kana.js'
import { wordNote } from './words.js'

// Extra hints shown after a reading is revealed.
const NOTES = {
  は: 'Also read “wa” as the topic particle.',
  へ: 'Also read “e” as the direction particle.',
  を: 'Pronounced “o”; used only as the object particle.',
  ぢ: 'Rare; じ is the usual spelling of “ji”.',
  づ: 'Rare; ず is the usual spelling of “zu”.',
  ん: 'Before b, m, p it sounds like “m”.',
}

const KATA_NOTES = {
  シ: 'Look-alike of ツ: シ’s dots sit on the left and its long stroke rises from the bottom.',
  ツ: 'Look-alike of シ: ツ’s dots sit along the top and its long stroke falls from the top.',
  ソ: 'Look-alike of ン: ソ’s short stroke is near-vertical and its long stroke falls from the top.',
  ン: 'Look-alike of ソ: ン’s short stroke is flatter and its long stroke rises from the bottom. Before b, m, p it sounds like “m”.',
  ヲ: 'Rare in modern writing; mostly seen in all-katakana text.',
  ヂ: 'Rare; ジ is the usual spelling of “ji”.',
  ヅ: 'Rare; ズ is the usual spelling of “zu”.',
  ク: 'Compare ワ: ク’s first stroke slants down-left, ワ’s is a short vertical.',
  ワ: 'Compare ク: ワ’s first stroke is a short vertical, ク’s slants down-left.',
  ノ: 'A single stroke: compare メ, which crosses it.',
}

const NOTES_MY = {
  は: 'အကြောင်းအရာပြ particle အဖြစ် “wa” ဟုလည်း ဖတ်သည်။',
  へ: 'ဦးတည်ရာပြ particle အဖြစ် “e” ဟုလည်း ဖတ်သည်။',
  を: '“o” ဟု အသံထွက်သည်၊ ကံပုဒ်ပြ particle အဖြစ်သာ သုံးသည်။',
  ぢ: 'ရှားပါးသည်၊ “ji” အတွက် じ ကို အများအားဖြင့် သုံးသည်။',
  づ: 'ရှားပါးသည်၊ “zu” အတွက် ず ကို အများအားဖြင့် သုံးသည်။',
  ん: 'b, m, p ရှေ့တွင် “m” ကဲ့သို့ အသံထွက်သည်။',
}

const KATA_NOTES_MY = {
  シ: 'ツ နှင့် ဆင်တူသည်- シ ၏ အစက်များသည် ဘယ်ဘက်တွင်ရှိပြီး အချက်ရှည်သည် အောက်မှ အပေါ်သို့ တက်သည်။',
  ツ: 'シ နှင့် ဆင်တူသည်- ツ ၏ အစက်များသည် အပေါ်ဘက်တွင်ရှိပြီး အချက်ရှည်သည် အပေါ်မှ အောက်သို့ ဆင်းသည်။',
  ソ: 'ン နှင့် ဆင်တူသည်- ソ ၏ အချက်တိုသည် ဒေါင်လိုက်နီးပါးဖြစ်ပြီး အချက်ရှည်သည် အပေါ်မှ ဆင်းသည်။',
  ン: 'ソ နှင့် ဆင်တူသည်- ン ၏ အချက်တိုသည် ပိုပြားပြီး အချက်ရှည်သည် အောက်မှ တက်သည်။ b, m, p ရှေ့တွင် “m” ကဲ့သို့ အသံထွက်သည်။',
  ヲ: 'ခေတ်သစ် အရေးအသားတွင် ရှားပါးသည်၊ ခါတာခါနာ သီးသန့်စာများတွင် အများဆုံး တွေ့ရသည်။',
  ヂ: 'ရှားပါးသည်၊ “ji” အတွက် ジ ကို အများအားဖြင့် သုံးသည်။',
  ヅ: 'ရှားပါးသည်၊ “zu” အတွက် ズ ကို အများအားဖြင့် သုံးသည်။',
  ク: 'ワ နှင့် နှိုင်းယှဉ်ပါ- ク ၏ ပထမအချက်သည် ဘယ်အောက်သို့ စောင်းဆင်းပြီး ワ ၏ အချက်မှာ ဒေါင်လိုက် တိုသည်။',
  ワ: 'ク နှင့် နှိုင်းယှဉ်ပါ- ワ ၏ ပထမအချက်သည် ဒေါင်လိုက် တိုပြီး ク ၏ အချက်မှာ ဘယ်အောက်သို့ စောင်းဆင်းသည်။',
  ノ: 'အချက်တစ်ချက်တည်း- ၎င်းကို ဖြတ်ထားသော メ နှင့် နှိုင်းယှဉ်ပါ။',
}

// Sound changes in numbers, keyed by numeral.
const NUM_NOTES = {
  三百: '“hyaku” becomes “byaku” after san.',
  六百: 'roku + hyaku becomes “roppyaku”.',
  八百: 'hachi + hyaku becomes “happyaku”.',
  三千: '“sen” becomes “zen” after san.',
  八千: 'hachi + sen becomes “hassen”.',
  零: '〇 is also used for zero, as in phone numbers and years.',
}

const NUM_NOTES_MY = {
  三百: 'san နောက်တွင် “hyaku” သည် “byaku” ဖြစ်သွားသည်။',
  六百: 'roku + hyaku သည် “roppyaku” ဖြစ်သွားသည်။',
  八百: 'hachi + hyaku သည် “happyaku” ဖြစ်သွားသည်။',
  三千: 'san နောက်တွင် “sen” သည် “zen” ဖြစ်သွားသည်။',
  八千: 'hachi + sen သည် “hassen” ဖြစ်သွားသည်။',
  零: 'ဖုန်းနံပါတ်နှင့် ခုနှစ်များတွင် သုညအတွက် 〇 ကိုလည်း သုံးသည်။',
}

// Numbers: the value in digits, other readings, then any sound-change note.
function numNote(item, lang) {
  const my = lang === 'my'
  const alt = item.alt.map((a) => `“${a}”`).join(', ')
  const parts = [`= ${item.d}.`]
  if (alt) parts.push(my ? `${alt} ဟုလည်း ဖတ်သည်။` : `Also read ${alt}.`)
  const extra = (my ? NUM_NOTES_MY : NUM_NOTES)[item.j]
  if (extra) parts.push(extra)
  return parts.join(' ')
}

export const noteFor = (item, lang = 'en') => {
  if (item.script === 'num') return numNote(item, lang)
  if (isWord(item)) return wordNote(item, lang)
  const kata = item.script === 'kata'
  const notes = lang === 'my' ? (kata ? KATA_NOTES_MY : NOTES_MY) : kata ? KATA_NOTES : NOTES
  return notes[item.j]
}

// Pick mode: the prompt shown on the card, and the answer shown on each option.
export const promptOf = (item, lang = 'en') => (isWord(item) ? (lang === 'my' ? item.my : item.en) : item.r)
export const answerOf = (item) => item.a || item.j
