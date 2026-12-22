// Reading passages. Each passage has four sentences: each sentence is one card, and the four
// together make a paragraph card in the "paragraphs" groups.
// A passage: [key, group ('hira' | 'kata'), English title, sentences, start (on for new learners)].
// A sentence: [kana, romaji, English]. Hiragana passages use only hiragana; katakana passages use
// katakana for names, places and loanwords, with hiragana for the grammar words (は, の, を, です…).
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
]

// The sentence groups and the paragraph groups, for each script.
export const PASS_GROUPS = [
  { key: 'hiraSent', cols: 1 },
  { key: 'kataSent', cols: 1 },
  { key: 'hiraLong', cols: 1 },
  { key: 'kataLong', cols: 1 },
]

const cell = (j, r, en, title, row, group, long) => ({ j, k: j, r, en, title, row, group, script: 'pass', long })

// Each passage gives a row of sentence cards, and a row holding the whole passage as one paragraph card.
export const PASS_ROWS = RAW.flatMap(({ key, group, title, sentences, start }) => {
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
