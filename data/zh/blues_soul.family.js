// Data for the genre listening guide: the "Blues & Soul" family (index.html renders whatever is in FAMILIES).
// Drafted 2026-12-02 by a research agent for Taiwanese junior-high readers (no music background), same shape
// and reading level as edm.family.js. Facts were web-checked (Wikipedia zh/en, Grammy.com, Mississippi Blues
// Trail and others); single-source or oral-history claims are worded with hedges such as "reportedly" or "the usual story is that".
// `prompt` / `lyrics` are exact copies of the Suno request in lab/data/gen/manifest.*.json.
// `takes`, `clips` and `compare.note` are placeholders (__TAKES__ / __LOOP__ / __NOTE__) that a script fills in later.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
(window.FAMILIES = window.FAMILIES || {}).blues_soul =
  {
    id: "blues_soul",
    name: "藍調與靈魂",
    en: "Blues & Soul",
    tagline: "從棉花田和教會出發，一路唱到今天流行歌裡的那股「感情」",
    intro: [
      "藍調與靈魂是一大家子的美國黑人音樂。它們的共同點是：歌聲很有感情，常常像在對你說心事；節奏讓人想點頭、拍手或跳舞。今天你在流行歌裡聽到的很多唱法和節奏，都可以往回追到這一家。",
      "故事要從 19 世紀末、20 世紀初的美國南方說起。很多黑人在棉花田裡辛苦工作，他們在田裡唱勞動歌，在教會唱靈歌（spirituals，黑人基督徒唱的宗教歌曲）。這些歌慢慢長出兩條路：一條是唱生活苦悶的藍調（blues），另一條是在教會讚美上帝的福音音樂（gospel）。",
      "1910 年代起，幾百萬南方黑人搬到北方的大城市找工作，這叫「大遷徙」（Great Migration）。藍調跟著他們進了城：在芝加哥插上電、變得又大聲又粗獷；另一邊加上薩克斯風和更強的鼓，變成適合跳舞的節奏藍調（rhythm and blues）。",
      "1950 年代，有人把教會福音的熱情唱法，搬進談情說愛的流行歌裡，這就是靈魂樂（soul）。靈魂樂再把節奏推到最前面，長出了放克（funk）；放克和靈魂樂又走進舞廳，變成迪斯可（disco）。",
      "1980 年代以後，R&B 加進鼓機、合成器和嘻哈，變成我們今天常說的 R&B（當代節奏藍調）；1990 年代末，又有一批歌手回頭找 1970 年代靈魂樂的溫暖聲音，叫做新靈魂樂（neo soul）。這一頁的九種曲風，就是這棵家族樹上的九根枝幹。"
    ],
    terms: [
      { term: "12-bar blues", zh: "十二小節藍調", explain: "藍調最常見的歌曲骨架：一段歌固定 12 小節，和弦照固定順序換，唱完一段再從頭來。歌詞也常是「第一句、把第一句再唱一次、第三句回應」，就像先把心事說兩遍，最後再說出結論。" },
      { term: "blue note", zh: "藍調音", explain: "故意唱得或彈得比正常音高「低一點點」的音，聽起來有點歪、有點憂鬱。藍調那種「心裡有事」的味道，很大一部分就是從這些音來的。" },
      { term: "slide guitar", zh: "滑音吉他", explain: "不用手指按弦，而是用一個玻璃瓶頸、金屬管或刀子壓在弦上滑來滑去，聲音會像人在嘆氣或哭喊一樣連續地彎上彎下。套在手指上的玻璃管常叫 bottleneck（瓶頸）。" },
      { term: "call and response", zh: "一呼一應", explain: "一個人先唱一句（呼），一群人或樂器再回一句（應），像在對話。黑人教會裡牧師和會眾、領唱和詩班常這樣你一句我一句，後來整個藍調和靈魂樂家族都在用。" },
      { term: "shuffle", zh: "搖擺跳躍節奏", explain: "把每一拍分成「長、短」兩下，聽起來像「噠—嗒、噠—嗒」，有點像馬兒小跑步。很多藍調和早期節奏藍調都用這種節奏。" },
      { term: "backbeat", zh: "強調第 2、4 拍", explain: "一小節有 4 拍，把重重的小鼓「啪」放在第 2 和第 4 拍。聽眾跟著拍手時，也會自然拍在這兩拍。節奏藍調把它打得特別響，後來成為搖滾和流行歌的基本節奏。" },
      { term: "groove", zh: "律動", explain: "一首歌的節奏讓人身體想跟著動的那種感覺。不是看打得多快或多複雜，而是鼓、低音、吉他「咬」在一起時，你會忍不住開始點頭。" },
      { term: "horn section", zh: "管樂組", explain: "樂團裡一起吹奏的幾支喇叭類樂器，通常是小號、薩克斯風、長號。在靈魂樂和放克裡，他們常一起吹出短短、有力的「叭！叭！」，像在幫歌手加油。" },
      { term: "Hammond organ", zh: "哈蒙德風琴", explain: "1935 年開始生產的一種電風琴，原本是賣給教會、當作比較便宜的管風琴替代品。它的聲音可以很溫暖，也可以很尖、很有勁，是福音、靈魂樂常聽到的鍵盤聲。" },
      { term: "melisma", zh: "轉音", explain: "一個字不是只唱一個音，而是在上面連續繞好幾個音，像唱歌時「打轉」。福音歌手很會這樣唱，後來成了 R&B 歌手的招牌功夫。" },
      { term: "Rhodes", zh: "Rhodes 電鋼琴", explain: "一種老式電鋼琴，用小鐵片發聲再經過電路放大，聲音圓圓的、軟軟的，有點像鈴鐺加上鋼琴。1970 年代的靈魂樂和後來的新靈魂樂很愛用。" }
    ],
    lanes: [
      { id: "roots", label: "勞動歌／靈歌", start: 1870, parent: null },
      { id: "blues", label: "Blues（藍調）", start: 1900, parent: "roots" },
      { id: "delta_blues", label: "Delta Blues", start: 1926, parent: "blues" },
      { id: "gospel", label: "Gospel", start: 1930, parent: "roots" },
      { id: "rhythm_and_blues", label: "Rhythm and Blues", start: 1945, parent: "blues" },
      { id: "chicago_blues", label: "Chicago Blues", start: 1946, parent: "delta_blues" },
      { id: "soul", label: "Soul", start: 1954, parent: "rhythm_and_blues" },
      { id: "funk", label: "Funk", start: 1965, parent: "soul" },
      { id: "disco", label: "Disco", start: 1970, parent: "soul" },
      { id: "contemporary_rnb", label: "Contemporary R&B", start: 1980, parent: "soul" },
      { id: "neo_soul", label: "Neo Soul", start: 1995, parent: "soul" }
    ],
    timeline: [
      { year: 1903, lane: "blues", title: "火車站的怪聲音", text: "常見的說法是，大約 1903 年，樂隊指揮 W.C. Handy 在密西西比州 Tutwiler 小鎮等火車時，聽到一個黑人用刀子壓著吉他弦滑著彈、邊彈邊唱。他後來說那是他聽過最奇怪的音樂。Handy 之後把藍調寫成樂譜出版，被稱為「藍調之父」（但藍調不是他發明的）。" },
      { year: 1929, lane: "delta_blues", title: "Charley Patton 錄音", text: "Charley Patton 在 1929 年 6 月第一次替 Paramount 唱片公司錄音。他常被稱為三角洲藍調早期最重要的人物之一。" },
      { year: 1932, lane: "gospel", title: "〈Take My Hand, Precious Lord〉", text: "Thomas A. Dorsey 的妻子在生產時過世，他在悲傷中寫下〈Take My Hand, Precious Lord〉（親愛的主，牽我的手）。同一年，他也參與創辦芝加哥的福音詩班聯合會。" },
      { year: 1936, lane: "delta_blues", title: "Robert Johnson 的兩次錄音", text: "Robert Johnson 在 1936 年（San Antonio）和 1937 年（Dallas）各錄了一次音，一共只留下 29 首歌。1938 年他就過世了，年僅 27 歲。" },
      { year: 1948, lane: "chicago_blues", title: "Muddy Waters 走紅", text: "搬到芝加哥的 Muddy Waters 錄的〈I Can't Be Satisfied〉成為暢銷曲，他也開始在芝加哥的俱樂部受到歡迎。" },
      { year: 1949, lane: "rhythm_and_blues", title: "「節奏藍調」取代舊稱", text: "1949 年 6 月，美國音樂雜誌 Billboard 把黑人音樂排行榜原本的名字「Race Records」（種族唱片，帶有歧視意味）改成「Rhythm & Blues」。一般認為，這個新名字是當時在 Billboard 工作的 Jerry Wexler 提出的。" },
      { year: 1954, lane: "soul", title: "Ray Charles〈I Got a Woman〉", text: "Ray Charles 在 1954 年 11 月錄下〈I Got a Woman〉，旋律改編自一首福音歌，卻唱著談情說愛的歌詞。1955 年 1 月它衝上 R&B 榜第一名，常被視為靈魂樂的原型之一。" },
      { year: 1963, lane: "gospel", title: "華盛頓大遊行", text: "爭取黑人平等權利的「華盛頓大遊行」上，福音歌手 Mahalia Jackson 在金恩博士（Martin Luther King Jr.）演講前獻唱。據說她在演講中對金恩喊「跟他們說說那個夢！」，金恩接著說出了著名的「我有一個夢」（不過她喊了什麼，各種記載說法不一）。" },
      { year: 1965, lane: "funk", title: "James Brown 的新節奏", text: "James Brown 發行〈Papa's Got a Brand New Bag〉，在 R&B 榜拿下 8 週冠軍，也讓他拿到第一座葛萊美獎。這首歌常被認為是放克成形的關鍵作品。" },
      { year: 1968, lane: "soul", title: "去世後才拿到的冠軍", text: "Otis Redding 在 1967 年 12 月因飛機失事過世，幾天前才錄好〈(Sittin' On) The Dock of the Bay〉。1968 年 3 月，這首歌登上美國 Billboard Hot 100 冠軍，是這個排行榜上第一首在歌手去世後才拿到的冠軍單曲。" },
      { year: 1970, lane: "disco", title: "The Loft 派對", text: "1970 年 2 月 14 日，David Mancuso 在紐約自己的住處辦了第一場 The Loft 派對。這是只有受邀才能進去的私人舞會，不賣任何東西，只放音樂讓大家跳舞，影響了後來很多 disco 和 house 的 DJ。" },
      { year: 1977, lane: "disco", title: "disco 的大爆發", text: "Donna Summer 的〈I Feel Love〉幾乎全用合成器做出伴奏，拿下英國單曲榜冠軍。同年底，電影《週末夜狂熱》（Saturday Night Fever）的原聲帶推出，在美國專輯榜連續 24 週第一名，全球賣出超過 4,000 萬張。" },
      { year: 1987, lane: "contemporary_rnb", title: "New jack swing 有了名字", text: "記者 Barry Michael Cooper 在介紹製作人 Teddy Riley 的文章裡，創造了「new jack swing」這個詞，用來形容把 R&B 歌聲和嘻哈鼓機節奏混在一起的新聲音。" },
      { year: 1997, lane: "contemporary_rnb", title: "R&B 來到華語流行樂", text: "陶喆在台灣發行首張同名專輯《陶喆》，常被視為把 R&B 帶進華語流行音樂的重要推手。" },
      { year: 1999, lane: "neo_soul", title: "Lauryn Hill 拿下五座葛萊美", text: "Lauryn Hill 憑專輯《The Miseducation of Lauryn Hill》在一晚拿下五座葛萊美獎，包括「年度專輯」。這是嘻哈歌手第一次拿到年度專輯，她也創下當時女性歌手單晚得獎最多的紀錄。" },
      { year: 2021, lane: "soul", title: "史上最偉大的歌", text: "美國音樂雜誌 Rolling Stone（滾石）更新「史上最偉大的 500 首歌」名單，第一名是 Aretha Franklin 1967 年唱紅的〈Respect〉。" }
    ],
    rhythms_heading: "先認識 4 種鼓點",
    rhythms_note: "這一家的音樂從「搖擺的藍調」一路走到「整齊的舞廳」。先聽聽這四種鼓點，你會發現每一代都在前一代的節奏上，換一個地方加重。",
    rhythms: [
      {
        id: "shuffle",
        term: "shuffle",
        zh: "搖擺跳躍節奏",
        meaning: "每一拍不是平均分成兩半，而是「長、短」兩下，聽起來像「噠—嗒、噠—嗒」，像馬兒在小跑步。仔細聽 hi-hat（鼓組裡「嚓嚓」響的小銅鈸）：它是一跛一跛的，不是平平的「嚓、嚓、嚓、嚓」。小鼓仍然落在第 2、4 拍。芝加哥藍調和很多早期節奏藍調都靠這種節奏。（因為「長短」的比例沒辦法用下面那種平均分格的鼓譜畫準，這裡就不畫鼓譜了。）",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["6a390cd4-c283-4cbf-a08a-964d5fb9f3c0", "49e708a2-d3a6-41d9-a5c5-184e92aae2f0"]
      },
      {
        id: "backbeat",
        term: "backbeat",
        zh: "強調第 2、4 拍",
        meaning: "一小節 4 拍，大鼓簡單地踩在第 1、3 拍，響亮的小鼓「啪」打在第 2、4 拍，變成「咚、啪、咚、啪」。1950 年代的節奏藍調把小鼓打得特別大聲，讓人很想跟著拍手。後來的搖滾樂和流行歌，幾乎都用這個當基礎。",
        pattern: { bpm: 120, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x......." }, caption: "看中間那排小鼓：一小節兩下，分別在第 2 拍和第 4 拍。大鼓在第 1、3 拍，兩個輪流出現，就是最基本的「咚、啪、咚、啪」。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["76e34572-8d3b-4bf0-803e-8c31dfd7a275", "06863ec4-7ba0-4fc2-bd42-481596d26348"]
      },
      {
        id: "funk_groove",
        term: "funk groove",
        zh: "放克律動",
        meaning: "放克把重心放在每一小節的第一拍（James Brown 叫它「the one」），大鼓常常出現在意想不到的位置，hi-hat 每一格都在打。小鼓除了第 2、4 拍那兩下重重的，中間還有很多輕輕的小點綴，叫 ghost notes（幽靈音），像在小聲碎念。整體聽起來又緊又跳，讓人肩膀自己動起來。",
        pattern: { bpm: 105, rows: { hat: "xxxxxxxxxxxxxxxx", snare: "....x..x.x..x...", kick: "x.x.......x..x.." }, caption: "大鼓一開頭連踩兩下，強調第一拍，後面又在不規則的地方冒出來。小鼓第 2、4 拍是重的，其他幾下要想像成很輕的幽靈音。hi-hat 每一格都打，像在快速碎步。這是簡化的範例，真正的放克鼓手會不斷加變化。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["03fea126-464f-4c3e-9df2-e677504ff181", "bfa59712-2f5c-420c-8964-a951690aa0a5"]
      },
      {
        id: "disco_beat",
        term: "disco beat",
        zh: "迪斯可鼓點",
        meaning: "每一拍都踩一下大鼓（four-on-the-floor，「咚、咚、咚、咚」），兩下大鼓中間有一聲打開的 hi-hat「嘶—」，小鼓在第 2、4 拍。整齊又穩定，誰都跟得上。後來的 house 等電子舞曲，幾乎原封不動接下了這個鼓點。",
        pattern: { bpm: 118, rows: { hat: "x.o.x.o.x.o.x.o.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "最下面的大鼓每一拍都有，排得整整齊齊。最上面的 hi-hat 在大鼓之間「打開」（o），拖出長長的「嘶—」，所以聽起來是「咚—嘶—咚—嘶」。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["c7d98319-2021-4a00-a4f1-f2092a1900ca", "154c8f36-48b8-440b-8b2e-4c64ddfca014"]
      }
    ],
    genres: [
      {
        id: "delta_blues",
        name: "Delta Blues",
        zh: "三角洲藍調",
        name_origin: "Delta 是「三角洲」的意思，但這裡指的不是河口，而是美國密西西比州西北部、密西西比河和 Yazoo 河之間的一大片平原，當地叫它 the Delta。Blues 原本有「憂鬱、心情低落」的意思，台灣多譯作「藍調」，也有人音譯成「布魯斯」。",
        one_liner: "一個人、一把吉他、一隻踩地的腳，用粗粗的嗓子把生活的苦一句一句唱出來。",
        born: [
          "三角洲藍調在 20 世紀初誕生於密西西比三角洲。這裡土地肥沃，到處是棉花田，但在田裡工作的黑人大多非常貧窮，生活也受到很多不公平的對待。",
          "他們把田裡的勞動歌、教會的靈歌和自己的生活心事混在一起，常常一個人抱著吉他自彈自唱。1920 年代後期，唱片公司發現黑人聽眾也會買唱片，才開始替這些歌手錄音，我們今天才聽得到這種音樂。"
        ],
        listen_for: [
          { title: "一個人自彈自唱", text: "通常只有一位歌手加一把木吉他，有時再加一支口琴，沒有整組樂團。" },
          { title: "像在哭的吉他", text: "滑音吉他用玻璃瓶頸或金屬管在弦上滑，聲音會連續地彎上彎下，好像在跟歌聲一起嘆氣。" },
          { title: "說兩遍的歌詞", text: "第一句唱完，再把同一句唱一次，第三句才說出結果，這是 12 小節藍調的典型寫法。" },
          { title: "粗糙的老錄音", text: "早期錄音只有一支麥克風、音質沙沙的，歌聲沙啞又直接，還常聽得到用腳踩地板打拍子。" }
        ],
        story: [
          "Robert Johnson 是三角洲藍調最有名的人物。他一生只錄過兩次音（1936 年和 1937 年），留下 29 首歌，1938 年就以 27 歲的年紀過世。有一個流傳很廣的傳說：他在半夜的十字路口和魔鬼做交易，換來高超的吉他技巧。不過研究他的人指出，這個故事大多是他死後才被編出來的，原本還是另一位樂手 Tommy Johnson 的傳說。",
          "1961 年，唱片公司把他的歌整理成合輯《King of the Delta Blues Singers》重新發行，傳到英國後影響了一大批年輕搖滾樂手。吉他手 Eric Clapton 就說，他是「史上最重要的藍調歌手」。"
        ],
        descendants: "很多三角洲藍調樂手後來搬到北方城市，把吉他插上電，長出了芝加哥藍調。英國的搖滾樂團也大量翻唱這些老歌，三角洲藍調因此成為搖滾樂的源頭之一。",
        bpm_range: [60, 110],
        vocals: true,
        lyrics: "Woke up this morning, river running high\nWoke up this morning, river running high\nGot mud on my shoes and a long road to try\nLord, that old sun's gonna find me by and by",
        lyrics_zh: "早上醒來河水漲得好高，鞋子沾滿泥巴，前面還有好長的路要走，但太陽總有一天會照到我。（這是為這個示範寫的原創歌詞。）",
        prompt: "Delta blues, 1930s Mississippi, solo male singer with acoustic slide guitar, bottleneck slide, raw weathered voice, foot stomp, lo-fi mono recording, slow 12-bar blues, 80 bpm",
        prompt_zh: "三角洲藍調／1930 年代的密西西比州／男歌手一個人自彈自唱，彈木吉他滑音／用瓶頸套管滑弦／粗糙、飽經風霜的嗓音／用腳踩地打拍子／音質粗糙的單聲道老錄音／慢速的 12 小節藍調／每分鐘 80 拍",
        takes: [
          { id: "79d2c793-ae07-4480-a7eb-142484ef7aff", duration: 30, bpm: 82.6, key: "Ab major", meter: "4/4", heard: ["song", "male vocals", "harmonica", "slide guitar", "blues"] },
          { id: "b910b8ec-530d-40db-91e8-e4276e5e777d", duration: 30, bpm: 81.9, key: "D minor", meter: "4/4", heard: ["song", "male vocals", "harmonica", "slide guitar", "blues", "acoustic"] }
        ]
      },
      {
        id: "chicago_blues",
        name: "Chicago Blues",
        zh: "芝加哥藍調",
        name_origin: "名字就是「在芝加哥發展出來的藍調」。中文維基百科沒有這個曲風的專門條目，也沒有固定的中文名稱，「芝加哥藍調」是照字面翻譯的說法。因為它用電吉他、插電口琴，也常被歸在「電藍調」（electric blues）這一類。",
        one_liner: "把鄉下的藍調插上電、搬進城市的小酒館，口琴吹得像在吼，整個樂團又大聲又帶勁。",
        born: [
          "1910 年代起，幾百萬南方黑人北上找工作，芝加哥是最重要的目的地之一。三角洲藍調也跟著這群人進了城。",
          "Muddy Waters 就是其中一位。1941 年，民俗音樂研究者 Alan Lomax 還在密西西比州的農場替他錄音；1943 年他搬到芝加哥，隔年買了第一把電吉他。他說，在吵鬧的俱樂部裡彈木吉他，根本沒有人聽得到。從此藍調變成了插電的樂團音樂，他也常被稱為「現代芝加哥藍調之父」。"
        ],
        listen_for: [
          { title: "插電的口琴", text: "口琴對著麥克風吹，再接上擴音器，聲音變得又粗又破，像一隻在吼叫的動物。" },
          { title: "破破的電吉他", text: "電吉他音量開大，聲音有點沙沙的破音（overdrive），比三角洲藍調的木吉他凶很多。" },
          { title: "整組樂團", text: "除了吉他和口琴，還有鋼琴、低音提琴和鼓，大家一起把節奏撐起來。" },
          { title: "搖擺的 shuffle", text: "鼓常打「噠—嗒、噠—嗒」的 shuffle 節奏，一跛一跛地往前走，讓人想跟著晃。" }
        ],
        story: [
          "口琴手 Little Walter 嫌樂團裡的電吉他太大聲，把他的口琴蓋過去了。於是他想到一個辦法：手裡握著一支小麥克風，跟口琴一起捧在嘴邊，再接到擴音器上，還故意把音量推到機器快受不了，做出前所未有的粗獷音色。",
          "1952 年，他的口琴演奏曲〈Juke〉在 Billboard R&B 榜拿下 8 週冠軍，到現在仍是唯一登上這個榜冠軍的口琴演奏曲。"
        ],
        descendants: "芝加哥藍調透過 Chess 等唱片公司傳遍美國，影響了早期搖滾樂手 Chuck Berry。在英國，它啟發了一整代藍調搖滾樂團：英國搖滾樂團 The Rolling Stones 的團名，就是取自 Muddy Waters 的歌〈Rollin' Stone〉。",
        bpm_range: [70, 130],
        vocals: true,
        lyrics: "I rode that train up north, a suitcase in my hand\nYes, I rode that train up north, a suitcase in my hand\nCity lights are buzzing, I plugged in with the band\nGonna play it loud tonight, make you understand",
        lyrics_zh: "我提著行李搭火車北上，城市的燈火嗡嗡作響，我跟樂團插上電，今晚要大聲演奏讓你明白。（這是為這個示範寫的原創歌詞。）",
        prompt: "Chicago blues, 1950s, electric band, amplified harmonica, overdriven electric guitar, piano, upright bass, shuffle drums, gritty male vocal, 12-bar blues, 110 bpm",
        prompt_zh: "芝加哥藍調／1950 年代／插電的樂團／接上擴音器的口琴／帶破音的電吉他／鋼琴／直立式低音提琴／shuffle 節奏的鼓／粗獷的男聲／12 小節藍調／每分鐘 110 拍",
        takes: [
          { id: "80817fc7-752e-4dbc-a34f-0fbcda8281d4", duration: 30.68, bpm: 208.4, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "blues", "rock"] },
          { id: "694d9636-7a3b-41f8-a152-1b9a677dc207", duration: 28.8, bpm: 211.8, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "blues", "1950s"] }
        ]
      },
      {
        id: "gospel",
        name: "Gospel",
        zh: "福音音樂",
        name_origin: "Gospel 的意思是「福音」，也就是基督教裡「好消息」的意思，所以中文叫「福音音樂」。這一頁指的是美國黑人教會的福音音樂（Black gospel）；中文維基百科沒有它的專門條目，一般就叫「福音音樂」或「黑人福音」。",
        one_liner: "整個詩班和歌手你一句我一句地唱，加上拍手和風琴，熱烈得像整座教堂都在發光。",
        born: [
          "黑人福音音樂的根，是黑人教會裡的靈歌和詩歌。會眾常一邊拍手、跺腳，一邊用一呼一應的方式唱歌。",
          "1930 年代的芝加哥，Thomas A. Dorsey 讓它變成一種流行的音樂。他以前是彈藍調的鋼琴手，藝名叫 Georgia Tom，後來把藍調的節奏和感情帶進教會歌曲。他寫了大約 3,000 首歌，常被稱為「福音音樂之父」。"
        ],
        listen_for: [
          { title: "領唱和詩班對話", text: "一位歌手先唱出一句，整個詩班再大聲回應，一來一往越唱越熱烈。" },
          { title: "很大的嗓門", text: "主唱常用全身力氣唱，聲音又高又亮，還會在一個字上轉好幾個音（melisma）。" },
          { title: "風琴和鋼琴", text: "常聽到哈蒙德風琴長長地鋪著和弦，鋼琴在旁邊敲出節奏。" },
          { title: "拍手和鈴鼓", text: "大家一起拍手、搖鈴鼓，通常拍在第 2、4 拍，整首歌充滿歡樂。" }
        ],
        story: [
          "Mahalia Jackson 被很多人稱為「福音女王」。她年輕時到芝加哥，受到 Dorsey 指導。她立誓只唱福音歌，就算有人出高價請她唱藍調或流行歌，她也拒絕。她 1947 年的〈Move On Up a Little Higher〉據報導賣出約八百萬張，常被稱為史上最暢銷的福音歌曲。",
          "1963 年，爭取黑人平等權利的「華盛頓大遊行」上，她在金恩博士演講前獻唱。據說金恩演講到一半，她在旁邊喊「跟他們說說那個夢！」，金恩便放下講稿，說出了著名的「我有一個夢」。不過她到底喊了什麼、有沒有真的影響演講，各種記載說法不一。"
        ],
        descendants: "很多靈魂樂歌手都是在教會唱歌長大的。Aretha Franklin 1972 年在洛杉磯一間教會錄的福音現場專輯《Amazing Grace》，賣出超過兩百萬張，常被稱為史上最暢銷的福音現場專輯。1969 年 Edwin Hawkins Singers 的〈Oh Happy Day〉打進美國單曲榜第 4 名，常被認為帶出了更現代、更流行的福音音樂。",
        vocals: true,
        lyrics: "[Lead] There's a light on the hill, shining for me\n[Choir] Shining, shining!\n[Lead] Lift your hands, let your heart be free\n[Choir] Oh, glory, we're gonna rise and sing!",
        lyrics_zh: "領唱：山上有一道光為我照亮／詩班：照亮、照亮！／領唱：舉起雙手，讓心自由／詩班：榮耀啊，我們要起來歌唱！（這是為這個示範寫的原創歌詞。）",
        prompt: "Black gospel, 1960s church choir, powerful female lead vocal, call and response with choir, Hammond organ, piano, handclaps, tambourine, joyful, uplifting, 120 bpm",
        prompt_zh: "黑人福音音樂／1960 年代的教會詩班／很有力量的女聲領唱／領唱和詩班一呼一應／哈蒙德風琴／鋼琴／拍手聲／鈴鼓／歡樂／讓人振奮／每分鐘 120 拍",
        takes: [
          { id: "1107480b-840c-41ca-9316-0c7c2ea46cf1", duration: 29.8, bpm: 117.7, key: "Eb major", meter: "4/4", heard: ["song", "male and female vocals"] },
          { id: "3b083b85-f2f6-466d-a2ca-ba4ace1ddbbd", duration: 29.6, bpm: 117.2, key: "Bb major", meter: "4/4", heard: ["song", "male and female vocals"] }
        ]
      },
      {
        id: "rhythm_and_blues",
        name: "Rhythm and Blues",
        zh: "節奏藍調",
        name_origin: "Rhythm and blues 就是「節奏」加「藍調」，簡寫 R&B。1949 年，美國的 Billboard 雜誌用它取代帶有歧視意味的舊名稱「Race Records」（種族唱片）。注意：今天大家說的「R&B」大多是指 1980 年代以後的當代節奏藍調；這張卡片講的是 1940～50 年代、最早的那種。",
        one_liner: "薩克斯風在嘶吼、鋼琴在滾動、小鼓重重地打在第 2、4 拍，是讓人跳到滿身大汗的派對音樂。",
        born: [
          "1940 年代，大型爵士樂團太貴、請不起了，於是出現只有五、六個人的小樂團，把爵士、藍調和 boogie-woogie（一種左手不停滾動的快速鋼琴彈法）混在一起，專門給人跳舞。這種音樂叫 jump blues（跳躍藍調），是節奏藍調的起點。",
          "最具代表性的是 Louis Jordan，他被稱為「點唱機之王」，歌聲像在喊、歌詞幽默，講的是城市生活。他一共有 18 首歌拿下黑人音樂排行榜冠軍。"
        ],
        listen_for: [
          { title: "嘶吼的薩克斯風", text: "次中音薩克斯風吹得又粗又響，像在「嘎嘎」大叫（honking），常有一大段獨奏。" },
          { title: "滾動的鋼琴", text: "鋼琴的左手一直「咚噠咚噠」地滾，右手在上面敲出熱鬧的節奏。" },
          { title: "響亮的反拍", text: "小鼓重重打在第 2、4 拍（backbeat），讓人想跟著拍手。" },
          { title: "像在喊的歌聲", text: "歌手常用喊的方式唱，又有勁又好玩，整首歌就是為了讓人跳舞。" }
        ],
        story: [
          "1951 年，Ike Turner 的樂團在製作人 Sam Phillips 的錄音室錄下〈Rocket 88〉，由薩克斯風手 Jackie Brenston 主唱。很多人說它是「最早的搖滾歌曲之一」，但 Ike Turner 自己說：「我覺得〈Rocket 88〉就是 R&B。」",
          "同一年，美國 Cleveland 的電台 DJ Alan Freed 開始把他播的節奏藍調叫做「rock and roll」。所以在 1950 年代，這兩個名字常常混著用。歌手 Fats Domino 在 1957 年就說過，大家現在叫搖滾的東西，其實就是節奏藍調。"
        ],
        descendants: "節奏藍調直接長出了搖滾樂：Chuck Berry 說他是學 Louis Jordan 的做法，只是把歌詞換成青少年愛聽的車子和女孩。另一條路是把福音唱法加進節奏藍調，變成了靈魂樂。",
        bpm_range: [120, 180],
        vocals: true,
        lyrics: "Well, the band is jumping and the floor is hot\nCome on, baby, show me what you got\nSaxophone's a-honking, piano's rolling too\nGonna shake this joint till the night is through",
        lyrics_zh: "樂團跳起來了、舞池好熱，來吧讓我看看你的本事，薩克斯風在叫、鋼琴在滾，我們要跳到天亮。（這是為這個示範寫的原創歌詞。）",
        prompt: "1950s rhythm and blues, jump blues, honking tenor saxophone, boogie-woogie piano, walking upright bass, strong backbeat, shouting male vocal, danceable, 140 bpm",
        prompt_zh: "1950 年代節奏藍調／跳躍藍調（jump blues）／粗獷嘶吼的次中音薩克斯風／boogie-woogie 風格的鋼琴／一步一步走的低音提琴（walking bass）／強烈的第 2、4 拍小鼓／像在喊的男聲／適合跳舞／每分鐘 140 拍",
        takes: [
          { id: "ee8934cb-2367-472c-944e-eac9b556cc23", duration: 30, bpm: 137.1, key: "Eb major", meter: "4/4", heard: ["song", "male vocals", "piano", "blues"] },
          { id: "6214e518-1fb0-4da4-acec-ccb3334c56b9", duration: 29.6, bpm: 140.7, key: "C major", meter: "4/4", heard: ["song", "male vocals", "piano", "harmonica", "blues"] }
        ]
      },
      {
        id: "soul",
        name: "Soul",
        zh: "靈魂樂",
        name_origin: "Soul 是「靈魂」的意思，中文叫「靈魂樂」，也有人音譯成「騷靈樂」。這個名字是在說：歌手用整個靈魂、像在教會裡那樣全心全意地唱。這張卡片的示範是美國南方的「Southern soul」（南方靈魂樂），以 Memphis 為代表。",
        one_liner: "把教會裡的熱情唱法拿來唱愛情，配上有力的管樂和風琴，每一句都像掏心掏肺。",
        born: [
          "1950 年代中期，Ray Charles 把一首福音歌改成談戀愛的歌詞，錄成〈I Got a Woman〉。教會的唱法、加上節奏藍調的樂團，這種組合後來被叫做靈魂樂。",
          "1960 年代，南方城市 Memphis 的 Stax 唱片公司成為南方靈魂樂的大本營。它的錄音室樂團 Booker T. & the M.G.'s 有兩位黑人、兩位白人團員，在種族隔離還很嚴重的年代，這是很少見的組合。他們替 Otis Redding 等歌手伴奏，自己的演奏曲〈Green Onions〉也拿下 R&B 榜冠軍。"
        ],
        listen_for: [
          { title: "掏心的歌聲", text: "歌手唱得很用力、很激動，會嘶喊、會轉音，像在教會裡作見證。" },
          { title: "短促的管樂", text: "小號和薩克斯風一起吹出短短的「叭、叭！」，回應歌手的每一句。" },
          { title: "風琴和乾淨的吉他", text: "風琴在背後鋪著和弦，電吉他彈出乾淨、短短的節奏。" },
          { title: "穩穩的反拍", text: "小鼓穩穩打在第 2、4 拍，速度通常不快，讓歌聲有空間發揮。" }
        ],
        story: [
          "1967 年 12 月，Otis Redding 搭乘的小飛機失事，他不幸過世。幾天前，他才在 Stax 的錄音室錄好〈(Sittin' On) The Dock of the Bay〉。這首歌在隔年 3 月登上美國單曲榜冠軍，成為這個排行榜上第一首歌手過世後才拿到的冠軍。",
          "〈Respect〉原本是 Otis Redding 1965 年的歌。1967 年 Aretha Franklin 重新改編，加上了拼字「R-E-S-P-E-C-T」那一段（據錄音師說，這是她妹妹 Carolyn 的點子），結果拿下美國單曲榜冠軍，還成為黑人民權運動和女性權利運動的代表歌曲。"
        ],
        descendants: "靈魂樂把節奏越推越重，長出了放克；它的弦樂和舞曲節奏流進了迪斯可。1980 年代以後的當代 R&B，以及 1990 年代末的新靈魂樂，也都是靈魂樂的後代。同一時期，北方 Detroit 的 Motown 唱片公司則走出更亮麗、更流行的另一種靈魂樂。",
        bpm_range: [70, 120],
        vocals: true,
        lyrics: "Every morning when the sun climbs high\nI think about you and I wonder why\nMy heart keeps beating like a marching drum\nCome on home, darling, won't you come",
        lyrics_zh: "每天早上太陽升高時，我都想著你、想不通為什麼；我的心像行進的鼓一樣跳個不停，親愛的，快回家吧。（這是為這個示範寫的原創歌詞。）",
        prompt: "1960s Southern soul, Memphis sound, passionate male vocal, punchy horn section, electric organ, clean rhythm guitar, steady backbeat, heartfelt, 100 bpm",
        prompt_zh: "1960 年代南方靈魂樂／Memphis 的聲音／充滿熱情的男聲／有力、短促的管樂組／電風琴／乾淨的節奏吉他／穩定的第 2、4 拍小鼓／發自內心／每分鐘 100 拍",
        takes: [
          { id: "01b3c12b-113b-41e6-9f37-4a4096d6c740", duration: 30.76, bpm: 99.3, key: "Eb major", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "blues"] },
          { id: "dd6e0309-b855-434d-9e8a-7c103f1c6b55", duration: 29.92, bpm: 98.6, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "blues"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "soul",
          note: "這兩段只給了「soul」一個字。分析模型聽完，一段標成藍調（blues），另一段沒有標出任何曲風；上面寫得很詳細的兩段，也都被標成藍調，沒有一段被標成 soul。這有兩個原因：靈魂樂和藍調本來就是很近的親戚；而且分析模型的標籤只是「它覺得像什麼」，不是標準答案。請用自己的耳朵比一比。",
          takes: [
          { id: "a6534ea5-8cd8-4f1e-9634-21122d740b74", duration: 30.76, bpm: 87.2, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "blues"] },
          { id: "72b9295e-3b78-4521-b300-f73dc556979c", duration: 29.8, bpm: 107.3, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "guitar", "blues"] }
        ]
        }
      },
      {
        id: "funk",
        name: "Funk",
        zh: "放克",
        name_origin: "中文音譯成「放克」，台灣也常直接說 Funk。funky 這個字原本是形容「很重的氣味」，後來在爵士樂手的俚語裡，變成「很有感覺、很帶勁」的意思，就像音樂人努力演奏到滿身大汗的那股勁。",
        one_liner: "每一樣樂器都在打節奏，第一拍重重地落下，低音像彈簧一樣跳，讓人沒辦法站著不動。",
        born: [
          "放克在 1960 年代中期，從美國黑人的靈魂樂、節奏藍調、爵士和福音混合出來。",
          "最關鍵的人是 James Brown。他要求樂團把重音放在每一小節的第一拍，也就是「the one」。1965 年的〈Papa's Got a Brand New Bag〉在 R&B 榜拿下 8 週冠軍，常被認為是放克成為獨立曲風的重要作品。"
        ],
        listen_for: [
          { title: "重重的第一拍", text: "每一小節的第一拍特別重，整個樂團一起「碰！」地落下。" },
          { title: "會跳的低音", text: "電貝斯常用拇指「打」低音、手指「勾」高音（slap bass），聲音像在打鼓一樣有彈性。" },
          { title: "刷刷的吉他", text: "電吉他把弦悶住，刷出短短的「七、七、七」，再加上會「哇哇」叫的效果器（wah-wah）。" },
          { title: "像打擊樂的鍵盤", text: "常有一種叫 clavinet 的電子鍵盤，聲音尖尖、一頓一頓的，例如 Stevie Wonder 的〈Superstition〉。" }
        ],
        story: [
          "Sly and the Family Stone 的貝斯手 Larry Graham，被認為是用電貝斯彈 slap 的開創者，他自己叫它「thumpin' and pluckin'」（拇指重擊加手指勾弦）。據說是因為他早年跟媽媽的樂團演出時，團裡沒有鼓手，他只好想辦法讓貝斯也像鼓一樣打出節奏。",
          "James Brown 1970 年的〈Funky Drummer〉裡，鼓手 Clyde Stubblefield 打了一小段獨奏鼓。後來嘻哈製作人一再取樣（把別人唱片的一小段剪下來，放進自己的歌裡）這段鼓，它成了史上被取樣最多次的錄音之一。"
        ],
        descendants: "George Clinton 帶領的 Parliament 和 Funkadelic 把放克玩得更迷幻、更誇張，叫做 P-Funk。很多早期迪斯可樂手都是從放克出身；1970 年代末以後，嘻哈更大量取樣放克唱片的鼓和低音。",
        bpm_range: [95, 120],
        pattern: { bpm: 105, rows: { hat: "xxxxxxxxxxxxxxxx", snare: "....x..x.x..x...", kick: "x.x.......x..x.." }, caption: "大鼓一開始連踩兩下，把第一拍「the one」撐得很重，之後在不規則的位置冒出來。小鼓第 2、4 拍是重的，其他幾下是很輕的幽靈音。這是簡化的典型範例，實際的歌會有很多變化。" },
        vocals: true,
        lyrics: "Get up! Get on the one!\nFeel that bass, we've just begun\nHey! Shake it left, shake it right\nEverybody on the floor tonight",
        lyrics_zh: "起來！跟著第一拍！感受那低音，我們才剛開始；往左搖、往右搖，今晚大家都來跳舞。（這是為這個示範寫的原創歌詞。）",
        prompt: "1970s funk, syncopated slap bass, tight drums with heavy emphasis on the first beat, scratchy wah rhythm guitar, clavinet, stabbing horn section, shouted male vocal, groovy, 105 bpm",
        prompt_zh: "1970 年代放克／重拍錯開的 slap 貝斯／緊湊、特別強調第一拍的鼓／刷刷作響、加了 wah 效果的節奏吉他／clavinet 電子鍵盤／像刺一下一樣短促的管樂組／用喊的男聲／律動感很強／每分鐘 105 拍",
        takes: [
          { id: "91b621de-c10b-41fe-8422-03c19cad7948", duration: 30.6, bpm: 105.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "funk"] },
          { id: "b549477c-ee3f-4aa4-a776-06081b25c57c", duration: 29.6, bpm: 104.8, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "funk"] }
        ]
      },
      {
        id: "disco",
        name: "Disco",
        zh: "迪斯可",
        name_origin: "Disco 來自法文 discothèque（放唱片跳舞的地方，也就是舞廳）。中文維基百科稱「迪斯可」，也有人寫成「迪斯科」，香港則叫「的士高」。",
        one_liner: "閃亮的鏡面球下，大鼓每拍一下、弦樂華麗地飄，是讓所有人一起跳到天亮的舞廳音樂。",
        born: [
          "迪斯可在 1970 年代初，從紐約、費城等城市的夜生活裡長出來。早期的舞客有很多是黑人、拉丁裔和同志。1970 年 2 月，David Mancuso 在紐約家中辦起只放音樂、不賣東西的 The Loft 派對，影響了很多後來的 DJ。",
          "另一個源頭是費城的靈魂樂。鼓手 Earl Young 在 1973 年的〈The Love I Lost〉等錄音裡，大鼓每拍都踩、hi-hat 打得又多又響，被視為迪斯可鼓點的發明人之一。這種整齊的節奏，也讓 DJ 很容易把兩首歌接在一起。"
        ],
        listen_for: [
          { title: "四拍踩到底", text: "大鼓每一拍都「咚」一下，從頭到尾不停（four-on-the-floor）。" },
          { title: "拍間的嘶聲", text: "兩下大鼓中間，有一聲打開的 hi-hat「嘶—」，聽起來是「咚—嘶—咚—嘶」。" },
          { title: "跳八度的低音", text: "低音一下低、一下高（相差八度），「嘟嘟、嘟嘟」地彈跳，非常好跳。" },
          { title: "華麗的弦樂", text: "常有一整組小提琴拉出華麗的旋律，加上刷得很細的吉他「七卡七卡」（chicken scratch）。" }
        ],
        story: [
          "1977 年是迪斯可最瘋狂的一年。電影《週末夜狂熱》（Saturday Night Fever）的原聲帶在美國專輯榜連續 24 週第一名，全球賣出超過 4,000 萬張，還拿下葛萊美「年度專輯」，到今天仍是唯一得到這個獎的迪斯可專輯。",
          "同一年，Donna Summer 和製作人 Giorgio Moroder 的〈I Feel Love〉幾乎全用合成器做出伴奏。據歌手 David Bowie 回憶，音樂人 Brian Eno 聽到後跟他說：這就是「未來的聲音」。後來它被認為是影響電子舞曲最深的唱片之一。"
        ],
        descendants: "1979 年的「炸毀 disco 之夜」之後，迪斯可在美國主流退燒，葛萊美的「最佳迪斯可錄音」獎也只在 1980 年頒過一次（得主是 Gloria Gaynor 的〈I Will Survive〉）。但它沒有消失：在芝加哥長成了 house，也影響了嘻哈和電子舞曲。2020 年代初，Dua Lipa 等歌手又讓迪斯可風格重新流行起來。",
        bpm_range: [100, 130],
        pattern: { bpm: 118, rows: { hat: "x.o.x.o.x.o.x.o.", snare: "....x.......x...", kick: "x...x...x...x...", bass: "x.x.x.x.x.x.x.x." }, caption: "大鼓每一拍都有；hi-hat 在兩拍中間打開（o），拖出「嘶—」。最下面的低音一直在彈，實際上是一下低、一下高，跳來跳去的八度低音。" },
        vocals: true,
        lyrics: "Under the mirror ball, the night comes alive\nGlitter on my shoes, I'm ready to fly\nDance with me, dance till the morning light\nSpinning round and round, everything's all right",
        lyrics_zh: "在鏡面球底下夜晚活了過來，鞋子閃閃發亮，我準備好要飛，和我一起跳到天亮，轉呀轉一切都很美好。（這是為這個示範寫的原創歌詞。）",
        prompt: "1970s disco, four-on-the-floor kick, open hi-hat on the offbeat, octave bassline, lush string section, chicken-scratch rhythm guitar, glamorous female vocal, dancefloor, 118 bpm",
        prompt_zh: "1970 年代迪斯可／每拍一下的大鼓／open hi-hat 落在兩拍中間／跳八度的低音旋律／華麗豐富的弦樂組／刷得又細又快的節奏吉他（chicken scratch）／閃亮迷人的女聲／舞池音樂／每分鐘 118 拍",
        takes: [
          { id: "d00619c9-5a31-427c-9533-ec010ef1ed9b", duration: 30.76, bpm: 120, key: "G minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "synthesizer", "violin", "disco", "house"] },
          { id: "4e68caa0-0757-403f-81dc-f913fe9b2fba", duration: 30.76, bpm: 125, key: "C minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "synthesizer", "disco", "house"] }
        ]
      },
      {
        id: "contemporary_rnb",
        name: "Contemporary R&B",
        zh: "當代節奏藍調",
        name_origin: "中文維基百科叫「當代節奏藍調」，但台灣幾乎都直接說「R&B」。今天大家說的 R&B，通常就是指這一種：1980 年代以後，加進了鼓機、合成器和嘻哈節奏的節奏藍調。",
        one_liner: "滑順的歌聲在鼓機節奏上轉來轉去，好幾層和聲疊在一起，又甜又精緻。",
        born: [
          "1970 年代末到 1980 年代，R&B 開始加入流行、迪斯可和放克的元素，製作越來越精緻。Janet Jackson 1986 年的專輯《Control》等作品，把舞曲節奏和電子聲音帶了進來。",
          "1987 年，記者 Barry Michael Cooper 用「new jack swing」形容製作人 Teddy Riley 的音樂：用鼓機做出帶搖擺感的嘻哈節奏，上面放 R&B 的歌聲。1990 年代初，Sean Combs 為 Mary J. Blige 1992 年的首張專輯《What's the 411?》打出「hip-hop soul」（嘻哈靈魂）的名號，R&B 和嘻哈從此越走越近。"
        ],
        listen_for: [
          { title: "滑順的轉音", text: "歌手常在一個字上轉好幾個音（melisma），聲音滑順、控制得很精準。" },
          { title: "好幾層和聲", text: "同一句話疊上好幾層人聲和聲，聽起來又厚又甜。" },
          { title: "鼓機的節奏", text: "鼓聲大多是鼓機或電腦做的，乾淨、整齊，常帶有嘻哈的味道。" },
          { title: "電鋼琴和合成器低音", text: "背景常有柔和的電鋼琴，低音是合成器做的，圓圓的、很飽滿。" }
        ],
        story: [
          "1990 年代是 R&B 歌姬的年代。Whitney Houston 1992 年翻唱的〈I Will Always Love You〉在美國單曲榜連續 14 週第一名，創下當時的紀錄。她和 Mariah Carey 那種又高又會轉音的唱法，影響了之後無數歌手。",
          "R&B 也傳到了台灣。1997 年，陶喆發行首張專輯《陶喆》，常被視為把 R&B 帶進華語流行音樂的重要推手。今天很多華語歌手的轉音和節奏感，都看得到 R&B 的影子。"
        ],
        descendants: "1990 年代末，一部分歌手回頭找老靈魂樂的溫暖聲音，形成新靈魂樂。2010 年代以後，R&B 又加入更多電子音色、自動修音（Auto-Tune）和 trap 的鼓。也有人認為，Bruno Mars 的〈Finesse〉（2016）和 NewJeans 等 K-pop 團體，讓 new jack swing 的節奏重新流行。",
        bpm_range: [60, 110],
        vocals: true,
        lyrics: "Late night, phone light, thinking of you\nEvery little word you say feels true\nBaby, stay a while, don't let go\nGot me singing soft and slow",
        lyrics_zh: "深夜裡看著手機的光想著你，你說的每句話都好真，再多陪我一下別放手，讓我輕輕地慢慢唱。（這是為這個示範寫的原創歌詞。）",
        prompt: "1990s contemporary R&B, new jack swing influence, smooth female vocal with melisma, layered vocal harmonies, drum machine groove, electric piano, synth bass, slick production, 95 bpm",
        prompt_zh: "1990 年代當代節奏藍調／帶一點 new jack swing 的影響／滑順、帶轉音的女聲／好幾層疊在一起的人聲和聲／鼓機打出的律動／電鋼琴／合成器低音／製作精緻光滑／每分鐘 95 拍",
        takes: [
          { id: "a1291362-2a26-474e-98d8-f08db5cf7555", duration: 30.76, bpm: 106.5, key: "Bb minor", meter: "4/4", heard: ["song", "female vocals", "R&B", "new jack swing", "1990s"] },
          { id: "b9a5ea53-dc0f-4d51-a19c-5d18dd6f80ea", duration: 30.68, bpm: 102.3, key: "Eb minor", meter: "4/4", heard: ["song", "female vocals", "new jack swing", "1990s"] }
        ]
      },
      {
        id: "neo_soul",
        name: "Neo Soul",
        zh: "新靈魂樂",
        name_origin: "Neo 是「新的」意思，neo soul 就是「新一代的靈魂樂」。這個名字是 1990 年代末唱片公司主管 Kedar Massenburg 為了宣傳而取的。中文維基百科沒有專門條目，也沒有固定的中文名稱，「新靈魂樂」是照字面翻譯，台灣多直接說 neo soul。",
        one_liner: "像星期天早上窩在沙發聽老唱片：溫暖的電鋼琴、慵懶的鼓，歌聲輕輕地貼在你耳邊。",
        born: [
          "1990 年代中期，有些年輕歌手覺得當時的 R&B 太光滑、太商業，於是回頭去找 1970 年代 Marvin Gaye、Stevie Wonder 那種溫暖、有思想的靈魂樂，再加進爵士和嘻哈。",
          "D'Angelo 1995 年的專輯《Brown Sugar》常被認為是這個名字的起點，接著有 Maxwell、Erykah Badu 1997 年的《Baduizm》，以及 Lauryn Hill 1998 年的《The Miseducation of Lauryn Hill》。比起用電腦拼貼，這些歌手更喜歡請樂手真的一起演奏。"
        ],
        listen_for: [
          { title: "溫暖的電鋼琴", text: "常聽到 Rhodes 電鋼琴圓圓軟軟的聲音，彈著帶有爵士味的和弦。" },
          { title: "慵懶的鼓", text: "鼓故意打得比拍子「晚一點點」，聽起來懶懶的、有點醉醺醺，非常放鬆。" },
          { title: "貼近耳邊的歌聲", text: "歌手常用氣聲輕輕地唱，像在跟你說悄悄話，不追求飆高音。" },
          { title: "老唱片的溫度", text: "聲音常故意做得有點舊、有點暖，像在聽黑膠唱片。" }
        ],
        story: [
          "1990 年代末，D'Angelo、樂團 The Roots 的鼓手 Questlove、嘻哈製作人 J Dilla 等人常在一起做音樂，被稱為 Soulquarians。J Dilla 做節奏時常不把鼓對齊到電腦的格子上，讓鼓聲有點晚、有點拖。據說 Questlove 曾表示，這改變了他打鼓的方式。D'Angelo 2000 年的專輯《Voodoo》就用了這種感覺：據 Questlove 說，J Dilla 鼓勵他們保留沒對齊格子、像真人一樣不完美的節奏。",
          "1999 年，Lauryn Hill 的《The Miseducation of Lauryn Hill》在葛萊美拿下五座獎，包括「年度專輯」，讓這種溫暖、有想法的聲音被全世界聽見。"
        ],
        descendants: "2000 年代以後，新靈魂樂在主流排行榜上退燒，但影響一直延續。John Legend、Frank Ocean、Tyler, the Creator 等歌手的作品裡，都聽得到它的溫暖和弦和慵懶節奏；J Dilla 那種「晚一點」的鼓，也影響了後來的嘻哈和 lo-fi 音樂。",
        bpm_range: [70, 100],
        vocals: true,
        lyrics: "Sunday morning, incense in the air\nCoffee in my cup, no need to care\nSlow it down, let the rhythm breathe\nFind a little peace inside of me",
        lyrics_zh: "星期天早上，空氣裡有薰香，杯裡有咖啡，什麼都不用煩惱，放慢腳步讓節奏呼吸，在心裡找到一點平靜。（這是為這個示範寫的原創歌詞。）",
        prompt: "neo soul, late 1990s, warm Rhodes electric piano, laid-back behind-the-beat drums, deep mellow bass, jazzy chords, intimate breathy female vocal, vinyl warmth, 85 bpm",
        prompt_zh: "新靈魂樂／1990 年代末／溫暖的 Rhodes 電鋼琴／慵懶、故意晚一點點的鼓／低沉柔和的低音／帶爵士味的和弦／親密、帶氣聲的女聲／像黑膠唱片一樣溫暖的質感／每分鐘 85 拍",
        takes: [
          { id: "c76549d4-59e6-4cd9-b31c-e4cdd3c8f4e4", duration: 30.76, bpm: 84.1, key: "A minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "R&B"] },
          { id: "4061e484-c0d1-4abc-ad78-b1bc377ff3d6", duration: 30.76, bpm: 84.8, key: "F minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "R&B"] }
        ]
      }
    ],
    pairs: [
      { a: "delta_blues", b: "chicago_blues", difference: "請注意有幾個人在演奏、有沒有插電。三角洲藍調通常只有一個人和一把木吉他，聲音安靜又粗糙；芝加哥藍調是整組樂團，電吉他和插電口琴又大聲又破，鼓還會打 shuffle 節奏。" },
      { a: "gospel", b: "soul", difference: "兩個的唱法非常像，都很熱情、會轉音，也都有一呼一應。差別在唱的內容和伴奏：福音唱的是上帝和信仰，常有整個詩班和教會風琴；靈魂樂唱的是愛情和生活，伴奏是有管樂、電吉他和鼓的流行樂團。" },
      { a: "funk", b: "disco", difference: "請注意大鼓。迪斯可的大鼓每一拍都踩，平平穩穩，配上華麗的弦樂；放克的大鼓會跳來跳去、特別強調第一拍，低音和吉他也一頓一頓的，比較「咬」、比較粗。" },
      { a: "rhythm_and_blues", b: "contemporary_rnb", difference: "名字都叫 R&B，但相差了好幾十年。1950 年代的節奏藍調是真人樂團現場演奏，有嘶吼的薩克斯風和滾動的鋼琴，歌聲像在喊；1990 年代的當代 R&B 用鼓機和合成器，歌聲滑順、轉音多、和聲一層又一層。" },
      { a: "contemporary_rnb", b: "neo_soul", difference: "兩個都很柔、都有漂亮的歌聲。當代 R&B 的聲音乾淨、光滑，鼓機打得整整齊齊；新靈魂樂故意做得比較舊、比較暖，常用真的樂手和 Rhodes 電鋼琴，鼓聲懶懶地落在拍子後面一點。" }
    ]
  }
;
