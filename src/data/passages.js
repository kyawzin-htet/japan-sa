// Reading passages. Each passage has four sentences: each sentence is one card, and the four
// together make a paragraph card in the "paragraphs" groups.
// A passage: [key, group ('hira' | 'kata' | 'drill'), English title, sentences, start (on for new learners)].
// A sentence: [kana, romaji, English, Burmese (optional)]. Hiragana passages use only hiragana; katakana passages use
// katakana for names, places and loanwords, with hiragana for the grammar words (は, の, を, です…).
// The 'drill' passages come from the practice worksheet (exercise B). They are shown as one list in worksheet order,
// with no paragraph cards, and they mix scripts the way the worksheet does.
const P = (key, group, title, sentences, start = false) => ({ key, group, title, sentences, start })

const RAW = [
  P('h-intro', 'hira', 'Introducing yourself', [
    ['わたしは さくら です。', 'Watashi wa Sakura desu.', 'I am Sakura.'],
    ['わたしは がくせい です。', 'Watashi wa gakusei desu.', 'I am a student.'],
    ['まいにち にほんごを べんきょうします。', 'Mainichi nihongo o benkyou shimasu.', 'I study Japanese every day.'],
    ['どうぞ よろしく おねがいします。', 'Douzo yoroshiku onegaishimasu.', 'Nice to meet you.'],
  ], true),
  P('h-morning', 'hira', 'Morning', [
    ['あさ ろくじに おきます。', 'Asa rokuji ni okimasu.', 'I get up at six in the morning.'],
    ['かおを あらって、はを みがきます。', 'Kao o aratte, ha o migakimasu.', 'I wash my face and brush my teeth.'],
    ['それから、あさごはんを たべます。', 'Sorekara, asagohan o tabemasu.', 'Then I eat breakfast.'],
    ['よる じゅうじに ねます。', 'Yoru juuji ni nemasu.', 'I go to bed at ten at night.'],
  ]),
  P('h-school', 'hira', 'At school', [
    ['えきから でんしゃで いきます。', 'Eki kara densha de ikimasu.', 'I go from the station by train.'],
    ['がっこうは おおきい です。', 'Gakkou wa ookii desu.', 'The school is big.'],
    ['ともだちと はなします。', 'Tomodachi to hanashimasu.', 'I talk with my friends.'],
    ['じゅぎょうは たのしい です。', 'Jugyou wa tanoshii desu.', 'The classes are fun.'],
  ]),
  P('h-likes', 'hira', 'Things I like', [
    ['わたしは さかなが すきです。', 'Watashi wa sakana ga suki desu.', 'I like fish.'],
    ['でも、にくは すきじゃ ありません。', 'Demo, niku wa suki ja arimasen.', 'But I do not like meat.'],
    ['やさいも たべます。', 'Yasai mo tabemasu.', 'I also eat vegetables.'],
    ['ほんを よむのも すきです。', 'Hon o yomu no mo suki desu.', 'I also like reading books.'],
  ]),
  P('h-cat', 'hira', 'My cat', [
    ['うちに ねこが います。', 'Uchi ni neko ga imasu.', 'We have a cat at home.'],
    ['なまえは たまです。', 'Namae wa Tama desu.', 'Its name is Tama.'],
    ['たまは かわいい です。', 'Tama wa kawaii desu.', 'Tama is cute.'],
    ['たまは いつも ねています。', 'Tama wa itsumo nete imasu.', 'Tama is always sleeping.'],
  ]),
  P('h-weather', 'hira', 'Weather', [
    ['きょうは あめ です。', 'Kyou wa ame desu.', 'It is rainy today.'],
    ['さむいです。', 'Samui desu.', 'It is cold.'],
    ['あしたは はれるでしょう。', 'Ashita wa hareru deshou.', 'Tomorrow it will probably be sunny.'],
    ['かさを もって いきます。', 'Kasa o motte ikimasu.', 'I take an umbrella with me.'],
  ]),
  P('h-family', 'hira', 'Family', [
    ['わたしの かぞくは よにんです。', 'Watashi no kazoku wa yonin desu.', 'My family has four people.'],
    ['ちちは かいしゃいんです。', 'Chichi wa kaishain desu.', 'My father is a company employee.'],
    ['ははは いつも おいしい ごはんを つくります。', 'Haha wa itsumo oishii gohan o tsukurimasu.', 'My mother always makes delicious food.'],
    ['あには とうきょうに すんでいます。', 'Ani wa Toukyou ni sunde imasu.', 'My older brother lives in Tokyo.'],
  ]),
  P('h-weekend', 'hira', 'Weekend', [
    ['どようびは やすみ です。', 'Doyoubi wa yasumi desu.', 'Saturday is a day off.'],
    ['あさ、こうえんを さんぽします。', 'Asa, kouen o sanpo shimasu.', 'In the morning I take a walk in the park.'],
    ['ひるは ともだちと ごはんを たべます。', 'Hiru wa tomodachi to gohan o tabemasu.', 'At noon I eat a meal with my friend.'],
    ['よるは うちで ほんを よみます。', 'Yoru wa uchi de hon o yomimasu.', 'At night I read a book at home.'],
  ]),

  P('k-intro', 'kata', 'Introducing yourself', [
    ['わたしは ケイト です。', 'Watashi wa Keito desu.', 'I am Kate.'],
    ['アメリカから きました。', 'Amerika kara kimashita.', 'I came from America.'],
    ['ロンドンに すんで います。', 'Rondon ni sunde imasu.', 'I live in London.'],
    ['わたしは エンジニア です。', 'Watashi wa enjinia desu.', 'I am an engineer.'],
  ], true),
  P('k-food', 'kata', 'Food and drinks', [
    ['コーヒーを のみます。', 'Koohii o nomimasu.', 'I drink coffee.'],
    ['パンと タマゴを たべます。', 'Pan to tamago o tabemasu.', 'I eat bread and eggs.'],
    ['ケーキが おいしい です。', 'Keeki ga oishii desu.', 'The cake is delicious.'],
    ['ハンバーガーも すきです。', 'Hanbaagaa mo suki desu.', 'I also like hamburgers.'],
  ]),
  P('k-trip', 'kata', 'Trip', [
    ['きのう ホテルに つきました。', 'Kinou hoteru ni tsukimashita.', 'I arrived at the hotel yesterday.'],
    ['ホテルの レストランで ランチを たべました。', 'Hoteru no resutoran de ranchi o tabemashita.', 'I had lunch at the hotel restaurant.'],
    ['とても たのしかった です。', 'Totemo tanoshikatta desu.', 'It was a lot of fun.'],
    ['ホテルから ビーチまで あるきました。', 'Hoteru kara biichi made arukimashita.', 'I walked from the hotel to the beach.'],
  ]),
  P('k-shop', 'kata', 'Shopping', [
    ['ショッピングセンターで シャツを かいました。', 'Shoppingu sentaa de shatsu o kaimashita.', 'I bought a shirt at the shopping center.'],
    ['ねだんは いくら ですか。', 'Nedan wa ikura desu ka.', 'How much is it?'],
    ['ちょっと たかい です。', 'Chotto takai desu.', 'It is a little expensive.'],
    ['カードで はらいました。', 'Kaado de haraimashita.', 'I paid by card.'],
  ]),
  P('k-transport', 'kata', 'Getting around', [
    ['バスと タクシーで いきます。', 'Basu to takushii de ikimasu.', 'I go by bus and taxi.'],
    ['ちかてつは はやい です。', 'Chikatetsu wa hayai desu.', 'The subway is fast.'],
    ['コンビニは ちかくに あります。', 'Konbini wa chikaku ni arimasu.', 'The convenience store is nearby.'],
    ['ホテルまで タクシーで じゅっぷん です。', 'Hoteru made takushii de juppun desu.', 'It takes ten minutes to the hotel by taxi.'],
  ]),
  P('k-hobby', 'kata', 'Hobbies', [
    ['わたしは ギターを ひきます。', 'Watashi wa gitaa o hikimasu.', 'I play the guitar.'],
    ['しゅうまつは テニスを します。', 'Shuumatsu wa tenisu o shimasu.', 'On weekends I play tennis.'],
    ['ピアノも すこし ひけます。', 'Piano mo sukoshi hikemasu.', 'I can also play the piano a little.'],
    ['ゲームも すきです。', 'Geemu mo suki desu.', 'I also like games.'],
  ]),
  P('k-city', 'kata', 'City', [
    ['トーキョーは おおきい まちです。', 'Tookyoo wa ookii machi desu.', 'Tokyo is a big city.'],
    ['ビルと バスが たくさん あります。', 'Biru to basu ga takusan arimasu.', 'There are many buildings and buses.'],
    ['デパートで ふくを かいました。', 'Depaato de fuku o kaimashita.', 'I bought clothes at a department store.'],
    ['ホテルの ベッドは やわらかい です。', 'Hoteru no beddo wa yawarakai desu.', 'The hotel bed is soft.'],
  ]),
  P('k-sports', 'kata', 'Sports', [
    ['サッカーが すき です。', 'Sakkaa ga suki desu.', 'I like soccer.'],
    ['まいしゅう プールに いきます。', 'Maishuu puuru ni ikimasu.', 'I go to the pool every week.'],
    ['スポーツは からだに いい です。', 'Supootsu wa karada ni ii desu.', 'Sports are good for the body.'],
    ['チームの メンバーは ともだち です。', 'Chiimu no menbaa wa tomodachi desu.', 'My teammates are my friends.'],
  ]),

  // Worksheet B, in worksheet order (exercises 1 to 7).
  P('d-1', 'drill', 'Worksheet B', [
    ['やまださんは にほんじんです。', 'Yamada-san wa nihonjin desu.', 'Yamada-san is Japanese.', 'ယမဒါ-ဆန် ဂျပန်လူမျိုး ဖြစ်ပါတယ်။'],
    ['ワットさんは イギリスじんです。', 'Watto-san wa Igirisujin desu.', 'Watt-san is British.', 'ဝပ်-ဆန် ဗြိတိသျှလူမျိုး ဖြစ်ပါတယ်။'],
    ['タワポンさんは タイじんです。', 'Tawapon-san wa Taijin desu.', 'Tawapon-san is Thai.', 'တဝပွန်-ဆန် ထိုင်းလူမျိုး ဖြစ်ပါတယ်။'],
    ['ジュミットさんは ドイツじんです。', 'Jumitto-san wa Doitsujin desu.', 'Jumitto-san is German.', 'ဂျူမစ်တို-ဆန် ဂျာမန်လူမျိုး ဖြစ်ပါတယ်။'],
    ['やまださんは ぎんこういんです。', 'Yamada-san wa ginkouin desu.', 'Yamada-san is a bank employee.', 'ယမဒါ-ဆန်သည် ဘဏ်ဝန်ထမ်း ဖြစ်ပါတယ်။'],
    ['ワットさんは せんせいです。', 'Watto-san wa sensei desu.', 'Watt-san is a teacher.', 'ဝပ်-ဆန်သည် ဆရာ ဖြစ်ပါတယ်။'],
    ['タワポンさんは がくせいです。', 'Tawapon-san wa gakusei desu.', 'Tawapon-san is a student.', 'တဝပွန်-ဆန်သည် ကျောင်းသား ဖြစ်ပါတယ်။'],
    ['ジュミットさんは かいしゃいんです。', 'Jumitto-san wa kaishain desu.', 'Jumitto-san is a company employee.', 'ဂျူမစ်တို-ဆန်သည် ကုမ္ပဏီဝန်ထမ်း ဖြစ်ပါတယ်။'],
    ['やまださんは がくせい じゃ ありません。', 'Yamada-san wa gakusei ja arimasen.', 'Yamada-san is not a student.', 'ယမဒါ-ဆန်သည် ကျောင်းသား မဟုတ်ပါ။'],
    ['ワットさんは ドイツじん じゃ ありません。', 'Watto-san wa Doitsujin ja arimasen.', 'Watt-san is not German.', 'ဝပ်-ဆန်သည် ဂျာမန်လူမျိုး မဟုတ်ပါ။'],
    ['タワポンさんは せんせい じゃ ありません。', 'Tawapon-san wa sensei ja arimasen.', 'Tawapon-san is not a teacher.', 'တဝပွန်-ဆန်သည် ဆရာ မဟုတ်ပါ။'],
    ['ジュミットさんは アメリカじん じゃ ありません。', 'Jumitto-san wa Amerikajin ja arimasen.', 'Jumitto-san is not American.', 'ဂျူမစ်တို-ဆန်သည် အမေရိကန်လူမျိုး မဟုတ်ပါ။'],
    ['やまださんは ぎんこういんですか。 はい、ぎんこういんです。', 'Yamada-san wa ginkouin desu ka. Hai, ginkouin desu.', 'Is Yamada-san a bank employee? Yes, he/she is.', 'ယမဒါ-ဆန်သည် ဘဏ်ဝန်ထမ်း ဟုတ်ပါသလား။ ဟုတ်ကဲ့၊ ဘဏ်ဝန်ထမ်း ဖြစ်ပါတယ်။'],
    ['ワットさんは かいしゃいんですか。 いいえ、かいしゃいん じゃ ありません。', 'Watto-san wa kaishain desu ka. Iie, kaishain ja arimasen.', 'Is Watt-san a company employee? No, he/she is not.', 'ဝပ်-ဆန်သည် ကုမ္ပဏီဝန်ထမ်း ဟုတ်ပါသလား။ မဟုတ်ပါ၊ ကုမ္ပဏီဝန်ထမ်း မဟုတ်ပါ။'],
    ['タワポンさんは せんせいですか。 いいえ、せんせい じゃ ありません。', 'Tawapon-san wa sensei desu ka. Iie, sensei ja arimasen.', 'Is Tawapon-san a teacher? No, he/she is not.', 'တဝပွန်-ဆန်သည် ဆရာ ဟုတ်ပါသလား။ မဟုတ်ပါ၊ ဆရာ မဟုတ်ပါ။'],
    ['ジュミットさんは ドイツじんですか。 はい、ドイツじんです。', 'Jumitto-san wa Doitsujin desu ka. Hai, Doitsujin desu.', 'Is Jumitto-san German? Yes, he/she is.', 'ဂျူမစ်တို-ဆန်သည် ဂျာမန်လူမျိုး ဟုတ်ပါသလား။ ဟုတ်ကဲ့၊ ဂျာမန်လူမျိုး ဖြစ်ပါတယ်။'],
    ['あのかたは どなたですか。 イーさんです。AKCの けんきゅうしゃです。', 'Ano kata wa donata desu ka. Ii-san desu. AKC no kenkyuusha desu.', 'Who is that person? That is Yi-san. He/she is a researcher at AKC.', 'ထိုသူက ဘယ်သူလဲ။ အီ-ဆန်ပါ။ AKC ၏ သုတေသီ ဖြစ်ပါတယ်။'],
    ['あのかたは どなたですか。 ワンさんです。こうべびょういんの いしゃです。', 'Ano kata wa donata desu ka. Wan-san desu. Koube byouin no isha desu.', 'Who is that person? That is Wan-san. He/she is a doctor at Kobe Hospital.', 'ထိုသူက ဘယ်သူလဲ။ ဝမ်-ဆန်ပါ။ ကိုဘေဆေးရုံ၏ ဆရာဝန် ဖြစ်ပါတယ်။'],
    ['あのかたは どなたですか。 カリナさんです。ふじだいがくの がくせいです。', 'Ano kata wa donata desu ka. Karina-san desu. Fujidaigaku no gakusei desu.', 'Who is that person? That is Karina-san. He/she is a student at Fuji University.', 'ထိုသူက ဘယ်သူလဲ။ ကာရီနာ-ဆန်ပါ။ ဖူဂျီတက္ကသိုလ်၏ ကျောင်းသား ဖြစ်ပါတယ်။'],
    ['あのかたは どなたですか。 サントスさんです。ブラジルエアの しゃいんです。', 'Ano kata wa donata desu ka. Santosu-san desu. Burajiru ea no shain desu.', 'Who is that person? That is Santos-san. He/she is an employee of Brazil Air.', 'ထိုသူက ဘယ်သူလဲ။ ဆန်တိုစ်-ဆန်ပါ။ ဘရာဇီလေကြောင်း၏ ဝန်ထမ်း ဖြစ်ပါတယ်။'],
    ['やまださんは ぎんこういんです。 イーさんも ぎんこういんですか。 いいえ、イーさんは ぎんこういん じゃ ありません。', 'Yamada-san wa ginkouin desu. Ii-san mo ginkouin desu ka. Iie, Ii-san wa ginkouin ja arimasen.', 'Yamada-san is a bank employee. Is Yi-san a bank employee too? No, Yi-san is not a bank employee.', 'ယမဒါ-ဆန်သည် ဘဏ်ဝန်ထမ်း ဖြစ်ပါတယ်။ အီ-ဆန်လည်း ဘဏ်ဝန်ထမ်း ဟုတ်ပါသလား။ မဟုတ်ပါ၊ အီ-ဆန်သည် ဘဏ်ဝန်ထမ်း မဟုတ်ပါ။'],
    ['ワットさんは せんせいです。 ワンさんも せんせいですか。 いいえ、ワンさんは せんせい じゃ ありません。', 'Watto-san wa sensei desu. Wan-san mo sensei desu ka. Iie, Wan-san wa sensei ja arimasen.', 'Watt-san is a teacher. Is Wan-san a teacher too? No, Wan-san is not a teacher.', 'ဝပ်-ဆန်သည် ဆရာ ဖြစ်ပါတယ်။ ဝမ်-ဆန်လည်း ဆရာ ဟုတ်ပါသလား။ မဟုတ်ပါ၊ ဝမ်-ဆန်သည် ဆရာ မဟုတ်ပါ။'],
    ['タワポンさんは がくせいです。 カリナさんも がくせいですか。 はい、カリナさんも がくせいです。', 'Tawapon-san wa gakusei desu. Karina-san mo gakusei desu ka. Hai, Karina-san mo gakusei desu.', 'Tawapon-san is a student. Is Karina-san a student too? Yes, Karina-san is a student too.', 'တဝပွန်-ဆန်သည် ကျောင်းသား ဖြစ်ပါတယ်။ ကာရီနာ-ဆန်လည်း ကျောင်းသား ဟုတ်ပါသလား။ ဟုတ်ကဲ့၊ ကာရီနာ-ဆန်လည်း ကျောင်းသား ဖြစ်ပါတယ်။'],
    ['ジュミットさんは ドイツじんです。 サントスさんも ドイツじんですか。 いいえ、サントスさんは ドイツじん じゃ ありません。', 'Jumitto-san wa Doitsujin desu. Santosu-san mo Doitsujin desu ka. Iie, Santosu-san wa Doitsujin ja arimasen.', 'Jumitto-san is German. Is Santos-san German too? No, Santos-san is not German.', 'ဂျူမစ်တို-ဆန်သည် ဂျာမန်လူမျိုး ဖြစ်ပါတယ်။ ဆန်တိုစ်-ဆန်လည်း ဂျာမန်လူမျိုး ဟုတ်ပါသလား။ မဟုတ်ပါ၊ ဆန်တိုစ်-ဆန်သည် ဂျာမန်လူမျိုး မဟုတ်ပါ။'],
    ['やまださんは なんさいですか。 やまださんは さんじゅうはっさいです。', 'Yamada-san wa nansai desu ka. Yamada-san wa sanjuuhassai desu.', 'How old is Yamada-san? Yamada-san is 38 years old.', 'ယမဒါ-ဆန်သည် အသက် ဘယ်လောက်ရှိပါသလဲ။ ယမဒါ-ဆန်သည် အသက် ၃၈ နှစ် ရှိပါတယ်။'],
    ['ワットさんは なんさいですか。 ワットさんは よんじゅうごさいです。', 'Watto-san wa nansai desu ka. Watto-san wa yonjuugosai desu.', 'How old is Watt-san? Watt-san is 45 years old.', 'ဝပ်-ဆန်သည် အသက် ဘယ်လောက်ရှိပါသလဲ။ ဝပ်-ဆန်သည် အသက် ၄၅ နှစ် ရှိပါတယ်။'],
    ['タワポンさんは なんさいですか。 タワポンさんは じゅうきゅうさいです。', 'Tawapon-san wa nansai desu ka. Tawapon-san wa juukyuusai desu.', 'How old is Tawapon-san? Tawapon-san is 19 years old.', 'တဝပွန်-ဆန်သည် အသက် ဘယ်လောက်ရှိပါသလဲ။ တဝပွန်-ဆန်သည် အသက် ၁၉ နှစ် ရှိပါတယ်။'],
    ['ジュミットさんは なんさいですか。 ジュミットさんは ごじゅうにさいです。', 'Jumitto-san wa nansai desu ka. Jumitto-san wa gojuunisai desu.', 'How old is Jumitto-san? Jumitto-san is 52 years old.', 'ဂျူမစ်တို-ဆန်သည် အသက် ဘယ်လောက်ရှိပါသလဲ။ ဂျူမစ်တို-ဆန်သည် အသက် ၅၂ နှစ် ရှိပါတယ်။'],
  ]),
]

// The sentence groups and the paragraph groups, for each script; Worksheet B is one list of its own.
export const PASS_GROUPS = [
  { key: 'hiraSent', cols: 1 },
  { key: 'kataSent', cols: 1 },
  { key: 'hiraLong', cols: 1 },
  { key: 'kataLong', cols: 1 },
  { key: 'drillSent', cols: 1 },
]

const cell = (j, r, en, title, row, group, long, my) => ({ j, k: j, r, en, title, row, group, script: 'pass', long, my })

// Each passage gives a row of sentence cards, and a row holding the whole passage as one paragraph card.
// Worksheet B is a single row of all its sentences in order, with no paragraph card.
const STORY_ROWS = RAW.filter((p) => p.group !== 'drill').flatMap(({ key, group, title, sentences, start }) => {
  const sg = `${group}Sent`
  const lg = `${group}Long`
  const sentenceRow = { key, group: sg, title, start, cells: sentences.map(([j, r, en]) => cell(j, r, en, title, key, sg, false)) }
  const paragraph = {
    j: sentences.map((s) => s[0]).join(' '),
    r: sentences.map((s) => s[1]).join(' '),
    en: sentences.map((s) => s[2]).join(' '),
  }
  const paragraphRow = {
    key: `${key}-long`,
    group: lg,
    title,
    start: false,
    cells: [cell(paragraph.j, paragraph.r, paragraph.en, title, `${key}-long`, lg, true)],
  }
  return [sentenceRow, paragraphRow]
})

const DRILL = RAW.filter((p) => p.group === 'drill')
const drillRow = {
  key: 'drill',
  group: 'drillSent',
  title: 'Worksheet B',
  start: false,
  // Numbered as on the worksheet: exercise 1 to 7, then the item within it, e.g. 3-2.
  cells: DRILL.flatMap((p) =>
    p.sentences.map(([j, r, en, my], i) => ({ ...cell(j, r, en, p.title, 'drill', 'drillSent', false, my), no: `${Math.floor(i / 4) + 1}-${(i % 4) + 1}` })),
  ),
}

export const PASS_ROWS = [...STORY_ROWS, drillRow]
