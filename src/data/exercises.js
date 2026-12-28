// Lesson 2 exercise B (れんしゅうB) from the textbook worksheet.
// Each exercise is one row of sentence cards, numbered as on the worksheet: 1-1, 1-2, … 8-4.
// A sentence: [kana, romaji, English, Burmese]. A question and its answer share one card.
const EX = (n, title, sentences) => ({ n, title, sentences })

const RAW = [
  EX(1, 'Exercise 1 · This is ~', [
    ['これは かばんです。', 'Kore wa kaban desu.', 'This is a bag.', 'ဒါက အိတ် ဖြစ်ပါတယ်။'],
    ['これは かぎです。', 'Kore wa kagi desu.', 'This is a key.', 'ဒါက သော့ ဖြစ်ပါတယ်။'],
    ['あれは テレビです。', 'Are wa terebi desu.', 'That (over there) is a television.', 'ဟိုဟာက ရုပ်မြင်သံကြား ဖြစ်ပါတယ်။'],
  ]),
  EX(2, 'Exercise 2 · Yes / no questions', [
    ['これは とけいですか。 はい、とけいです。', 'Kore wa tokei desu ka. Hai, tokei desu.', 'Is this a watch? Yes, it is.', 'ဒါက နာရီလား။ ဟုတ်ကဲ့၊ နာရီ ဖြစ်ပါတယ်။'],
    ['これは ラジオですか。 いいえ、カメラです。', 'Kore wa rajio desu ka. Iie, kamera desu.', 'Is this a radio? No, it is a camera.', 'ဒါက ရေဒီယိုလား။ မဟုတ်ပါ၊ ကင်မရာ ဖြစ်ပါတယ်။'],
    ['これは えんぴつですか。 いいえ、シャープペンシルです。', 'Kore wa enpitsu desu ka. Iie, shaapu penshiru desu.', 'Is this a pencil? No, it is a mechanical pencil.', 'ဒါက ခဲတံလား။ မဟုတ်ပါ၊ ခဲဆော်ဘောပင် ဖြစ်ပါတယ်။'],
    ['これは いすですか。 はい、いすです。', 'Kore wa isu desu ka. Hai, isu desu.', 'Is this a chair? Yes, it is.', 'ဒါက ထိုင်ခုံလား။ ဟုတ်ကဲ့၊ ထိုင်ခုံ ဖြစ်ပါတယ်။'],
  ]),
  EX(3, 'Exercise 3 · What is this?', [
    ['これは なんですか。 とけいです。', 'Kore wa nan desu ka. Tokei desu.', 'What is this? It is a watch.', 'ဒါက ဘာလဲ။ နာရီ ဖြစ်ပါတယ်။'],
    ['これは なんですか。 カメラです。', 'Kore wa nan desu ka. Kamera desu.', 'What is this? It is a camera.', 'ဒါက ဘာလဲ။ ကင်မရာ ဖြစ်ပါတယ်။'],
    ['これは なんですか。 シャープペンシルです。', 'Kore wa nan desu ka. Shaapu penshiru desu.', 'What is this? It is a mechanical pencil.', 'ဒါက ဘာလဲ။ ခဲဆော်ဘောပင် ဖြစ်ပါတယ်။'],
    ['これは なんですか。 いすです。', 'Kore wa nan desu ka. Isu desu.', 'What is this? It is a chair.', 'ဒါက ဘာလဲ။ ထိုင်ခုံ ဖြစ်ပါတယ်။'],
  ]),
  EX(4, 'Exercise 4 · Choosing between two', [
    ['これは ほんですか、ざっしですか。 ほんです。', 'Kore wa hon desu ka, zasshi desu ka. Hon desu.', 'Is this a book or a magazine? It is a book.', 'ဒါက စာအုပ်လား၊ မဂ္ဂဇင်းလား။ စာအုပ် ဖြစ်ပါတယ်။'],
    ['これは いですか、りですか。 りです。', 'Kore wa i desu ka, ri desu ka. Ri desu.', 'Is this い or り? It is り.', 'ဒါက "い" လား၊ "り" လား။ "り" ဖြစ်ပါတယ်။'],
    ['これは いちですか、ななですか。 ななです。', 'Kore wa ichi desu ka, nana desu ka. Nana desu.', 'Is this one or seven? It is seven.', 'ဒါက တစ်လား၊ ခုနစ်လား။ ခုနစ် ဖြစ်ပါတယ်။'],
    ['これは シですか、ツですか。 シです。', 'Kore wa shi desu ka, tsu desu ka. Shi desu.', 'Is this シ or ツ? It is シ.', 'ဒါက "シ" လား၊ "ツ" လား။ "シ" ဖြစ်ပါတယ်။'],
  ]),
  EX(5, 'Exercise 5 · Whose kind of thing?', [
    ['それは なんの ざっしですか。 くるまの ざっしです。', 'Sore wa nan no zasshi desu ka. Kuruma no zasshi desu.', 'What magazine is that? It is a car magazine.', 'အဲဒါ ဘာမဂ္ဂဇင်းလဲ။ ကားမဂ္ဂဇင်း ဖြစ်ပါတယ်။'],
    ['それは なんの CDですか。 にほんごの CDです。', 'Sore wa nan no shii dii desu ka. Nihongo no shii dii desu.', 'What CD is that? It is a Japanese-language CD.', 'အဲဒါ ဘာ CD လဲ။ ဂျပန်စာ CD ဖြစ်ပါတယ်။'],
    ['それは なんの ざっしですか。 カメラの ざっしです。', 'Sore wa nan no zasshi desu ka. Kamera no zasshi desu.', 'What magazine is that? It is a camera magazine.', 'အဲဒါ ဘာမဂ္ဂဇင်းလဲ။ ကင်မရာမဂ္ဂဇင်း ဖြစ်ပါတယ်။'],
    ['それは なんの ほんですか。 にほんごの ほんです。', 'Sore wa nan no hon desu ka. Nihongo no hon desu.', 'What book is that? It is a Japanese-language book.', 'အဲဒါ ဘာစာအုပ်လဲ။ ဂျပန်စာအုပ် ဖြစ်ပါတယ်။'],
  ]),
  EX(6, 'Exercise 6 · Whose thing?', [
    ['これは だれの かばんですか。 やまださんの かばんです。', 'Kore wa dare no kaban desu ka. Yamada-san no kaban desu.', "Whose bag is this? It is Yamada-san's bag.", 'ဒါက ဘယ်သူ့ အိတ်လဲ။ ယမဒါ-ဆန်၏ အိတ် ဖြစ်ပါတယ်။'],
    ['これは だれの カメラですか。 サントスさんの カメラです。', 'Kore wa dare no kamera desu ka. Santosu-san no kamera desu.', "Whose camera is this? It is Santos-san's camera.", 'ဒါက ဘယ်သူ့ ကင်မရာလဲ။ ဆန်တိုစ်-ဆန်၏ ကင်မရာ ဖြစ်ပါတယ်။'],
    ['これは だれの かさですか。 さとうさんの かさです。', 'Kore wa dare no kasa desu ka. Sato-san no kasa desu.', "Whose umbrella is this? It is Sato-san's umbrella.", 'ဒါက ဘယ်သူ့ ထီးလဲ။ ဆာတို-ဆန်၏ ထီး ဖြစ်ပါတယ်။'],
    ['これは だれの てちょうですか。 ミラさんの てちょうです。', 'Kore wa dare no techou desu ka. Mira-san no techou desu.', "Whose pocket notebook is this? It is Mira-san's.", 'ဒါက ဘယ်သူ့ အိတ်ဆောင်မှတ်စုလဲ။ မီရာ-ဆန်၏ ဖြစ်ပါတယ်။'],
  ]),
  EX(7, 'Exercise 7 · Is this ~\'s?', [
    ['これは ワンさんのですか。 いいえ、ワンさんのじゃありません。', 'Kore wa Wan-san no desu ka. Iie, Wan-san no ja arimasen.', "Is this Wan-san's? No, it is not Wan-san's.", 'ဒါက ဝမ်-ဆန်၏ လား။ မဟုတ်ပါ၊ ဝမ်-ဆန်၏ မဟုတ်ပါ။'],
    ['これは サントスさんのですか。 はい、サントスさんのです。', 'Kore wa Santosu-san no desu ka. Hai, Santosu-san no desu.', "Is this Santos-san's? Yes, it is.", 'ဒါက ဆန်တိုစ်-ဆန်၏ လား။ ဟုတ်ကဲ့၊ ဆန်တိုစ်-ဆန်၏ ဖြစ်ပါတယ်။'],
    ['これは さとうさんのですか。 はい、さとうさんのです。', 'Kore wa Sato-san no desu ka. Hai, Sato-san no desu.', "Is this Sato-san's? Yes, it is.", 'ဒါက ဆာတို-ဆန်၏ လား။ ဟုတ်ကဲ့၊ ဆာတို-ဆန်၏ ဖြစ်ပါတယ်။'],
    ['これは ワットさんのですか。 いいえ、ワットさんのじゃありません。', 'Kore wa Watto-san no desu ka. Iie, Watto-san no ja arimasen.', "Is this Watt-san's? No, it is not Watt-san's.", 'ဒါက ဝပ်-ဆန်၏ လား။ မဟုတ်ပါ၊ ဝပ်-ဆန်၏ မဟုတ်ပါ။'],
  ]),
  EX(8, 'Exercise 8 · Whose ~ is this?', [
    ['このかばんは だれのですか。 やまださんのです。', 'Kono kaban wa dare no desu ka. Yamada-san no desu.', "Whose bag is this? It is Yamada-san's.", 'ဒီအိတ်က ဘယ်သူ့ဟာလဲ။ ယမဒါ-ဆန်၏ ဖြစ်ပါတယ်။'],
    ['このカメラは だれのですか。 サントスさんのです。', 'Kono kamera wa dare no desu ka. Santosu-san no desu.', "Whose camera is this? It is Santos-san's.", 'ဒီကင်မရာက ဘယ်သူ့ဟာလဲ။ ဆန်တိုစ်-ဆန်၏ ဖြစ်ပါတယ်။'],
    ['このかさは だれのですか。 さとうさんのです。', 'Kono kasa wa dare no desu ka. Sato-san no desu.', "Whose umbrella is this? It is Sato-san's.", 'ဒီထီးက ဘယ်သူ့ဟာလဲ။ ဆာတို-ဆန်၏ ဖြစ်ပါတယ်။'],
    ['このてちょうは だれのですか。 ミラさんのです。', 'Kono techou wa dare no desu ka. Mira-san no desu.', "Whose pocket notebook is this? It is Mira-san's.", 'ဒီအိတ်ဆောင်မှတ်စုက ဘယ်သူ့ဟာလဲ။ မီရာ-ဆန်၏ ဖြစ်ပါတယ်။'],
  ]),
]

export const EX_GROUPS = RAW.map(({ n }) => ({ key: `ex${n}`, cols: 1 }))

// One row per exercise. The first row is on for new learners, as the first Reading passage is.
export const EX_ROWS = RAW.map(({ n, title, sentences }) => ({
  key: `ex-${n}`,
  group: `ex${n}`,
  title,
  start: n === 1,
  cells: sentences.map(([j, r, en, my], i) => ({
    j,
    k: j,
    r,
    en,
    my,
    title,
    row: `ex-${n}`,
    group: `ex${n}`,
    script: 'ex',
    long: false,
    no: `${n}-${i + 1}`,
  })),
}))
