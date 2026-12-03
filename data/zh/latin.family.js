// Data for the genre listening guide: the Latin & Caribbean family.
// Drafted 2026-12-02 by a research agent for Taiwanese junior-high readers (no music background), following
// lab/data/gen/BRIEF_family.md and matching the tone of edm.family.js. Facts were web-checked (Wikipedia
// in several languages, UNESCO ICH pages, other references); single-source claims are worded with hedges such as "reportedly" or "the usual story is that".
// `prompt` / `lyrics` / `compare.prompt` are exact copies of the manifest strings (lab/data/gen/manifest.C.json).
// takes / clips / compare notes are placeholders (__TAKES__, __LOOP__, __NOTE__) that a script fills in later.
// `pattern` rows are a simplified one-bar grid: 16 steps, 4 steps per beat. x = hit, o = open hi-hat, . = rest.
// Patterns are given only where a 16-step grid fits (son clave, one drop, dembow). Note: one son clave cycle is
// 16 pulses, usually notated as two 4/4 bars (or one 2/2 bar); here it is squeezed into one 16-step row and the
// caption says so. 3/4 mariachi, tango,
// batucada, cumbia, bachata etc. have no grid on purpose.
(window.FAMILIES = window.FAMILIES || {}).latin =
  {
    id: "latin",
    name: "拉丁與加勒比",
    en: "Latin & Caribbean",
    tagline: "非洲的鼓、歐洲的吉他和小號、美洲的土地，混出全世界最會讓人扭動的音樂",
    intro: [
      "這一頁的音樂來自中南美洲和加勒比海（中美洲東邊那片有很多島嶼的海）。它們聽起來各有各的味道，但大多有一個共同的祖譜：三種文化混在一起。",
      "第一種是當地原住民的文化。第二種是歐洲殖民者帶來的文化，主要是西班牙和葡萄牙，他們帶來了吉他、小提琴、歌謠和語言。第三種是非洲文化：好幾百年間，大批非洲人被當成奴隸強行運到美洲，他們把鼓、節奏和一唱一和的唱法也帶了過來。這段歷史很沉重，但這些音樂正是在這樣的混合中誕生的。",
      "古巴的 son 是很多拉丁舞曲的源頭，後來到了紐約變成 salsa。巴西有熱鬧的森巴，再變出輕聲細語的 bossa nova。阿根廷和烏拉圭有探戈，墨西哥有穿著牛仔服的街頭樂隊 mariachi，哥倫比亞有 cumbia，多明尼加有 bachata。",
      "加勒比海上的牙買加說的是英語，嚴格說不算「拉丁」，但它的音樂和拉丁音樂互相影響很深，所以也放在這一頁。牙買加從 ska 一路變成 reggae 和 dancehall；dancehall 的鼓點又傳到巴拿馬和波多黎各，長出了今天全世界都在聽的 reggaeton。",
      "這一頁的十二種曲風，有好幾種已經被聯合國教科文組織（UNESCO）列為「人類非物質文化遺產」。聽的時候，可以特別注意每一種音樂的「節奏骨架」：很多時候，光聽打擊樂器就能分出它們是誰。"
    ],
    terms: [
      { term: "clave", zh: "克拉維節奏／響棒", explain: "clave 是兩根硬木棒，互相敲會發出清脆的「喀」。它敲的那組固定節奏也叫 clave。西班牙文 clave 有「鑰匙」的意思，因為整個樂團都要對準這組節奏來演奏。" },
      { term: "syncopation", zh: "切分音", explain: "故意把重音放在不是正拍的地方，讓節奏聽起來有點「不按牌理出牌」。就像走路時突然墊一下腳，整個人就晃起來了。拉丁音樂到處都是切分音。" },
      { term: "offbeat", zh: "反拍", explain: "數拍子時「一、二、三、四」是正拍，正拍和正拍中間的「與」就是反拍。ska 和 reggae 的吉他專門打在反拍上，聽起來是「（一）恰（二）恰」。" },
      { term: "call and response", zh: "一唱一和", explain: "一個人先唱一句，一群人再回一句，像在對話。這種唱法跟著非洲文化來到美洲，在 son、salsa、森巴裡都很常聽到。" },
      { term: "percussion", zh: "打擊樂器", explain: "用敲、拍、搖、刮來發聲的樂器，例如鼓、沙鈴、牛鈴、木棒。拉丁音樂常常有一大群打擊樂器，各打各的小節奏，疊在一起變成很熱鬧的一片。" },
      { term: "maracas", zh: "沙鈴", explain: "裡面裝了種子或小石子的搖鈴，搖起來「沙、沙、沙」。在 son 和 cumbia 裡都聽得到。" },
      { term: "3/4 time", zh: "三拍子", explain: "每三拍一組，數起來是「一、二、三，一、二、三」，像華爾滋舞曲的「咚、恰、恰」。大部分流行歌是四拍一組，所以三拍子聽起來會有一種轉圈圈的感覺。" },
      { term: "carnival", zh: "嘉年華", explain: "天主教國家在大齋期（一段要節制的日子）開始前舉辦的大型狂歡節。巴西里約熱內盧的嘉年華最有名，有盛大的森巴遊行。" },
      { term: "sound system", zh: "音響系統／流動舞會", explain: "牙買加特有的街頭派對：一群人把超大的喇叭和唱盤搬到空地或舞廳，放唱片給大家跳舞。ska、reggae、dancehall 都是在 sound system 文化裡長大的。" },
      { term: "riddim", zh: "伴奏節奏", explain: "牙買加英語，就是 rhythm（節奏）的意思，指一首歌去掉人聲後的伴奏。牙買加的習慣是：同一個 riddim 可以給很多不同的歌手拿去唱，做出很多首不同的歌。" },
      { term: "deejay／toasting", zh: "牙買加式說唱", explain: "在牙買加，deejay 不只是放歌的人，而是拿著麥克風、跟著 riddim 一邊說一邊唱、帶動氣氛的人，這種唱法叫 toasting。常見的說法是，它也影響了後來美國的饒舌（hip hop）。" },
      { term: "UNESCO intangible heritage", zh: "人類非物質文化遺產", explain: "聯合國教科文組織（UNESCO）的名錄，保護那些「看不見、摸不著」的文化，例如音樂、舞蹈、節慶、手藝。這一頁的 son、探戈、mariachi、bachata、reggae，還有巴伊亞的圓圈森巴，都在名錄上。" }
    ],
    lanes: [
      { id: "son_cubano", label: "Son Cubano", start: 1880, parent: null },
      { id: "salsa", label: "Salsa", start: 1964, parent: "son_cubano" },
      { id: "samba", label: "Samba", start: 1917, parent: null },
      { id: "bossa_nova", label: "Bossa Nova", start: 1958, parent: "samba" },
      { id: "tango", label: "Tango", start: 1880, parent: null },
      { id: "mariachi", label: "Mariachi", start: 1852, parent: null },
      { id: "cumbia", label: "Cumbia", start: 1940, parent: null },
      { id: "bachata", label: "Bachata", start: 1962, parent: null },
      { id: "ska", label: "Ska", start: 1959, parent: null },
      { id: "rocksteady", label: "Rocksteady", start: 1966, parent: "ska" },
      { id: "reggae", label: "Reggae", start: 1968, parent: "rocksteady" },
      { id: "dancehall", label: "Dancehall", start: 1979, parent: "reggae" },
      { id: "reggaeton", label: "Reggaeton", start: 1990, parent: "dancehall" }
    ],
    timeline: [
      { year: 1909, lane: "son_cubano", title: "son 來到哈瓦那", text: "大約在這一年，原本流行在古巴東部山區的 son，傳到了首都哈瓦那。1917 年，第一批 son 的唱片在這裡錄下。" },
      { year: 1917, lane: "samba", title: "〈Pelo Telefone〉", text: "Donga 登記版權的〈Pelo Telefone〉（打電話）在 1917 年初發行唱片，並在當年嘉年華大紅。它常被稱為第一首錄成唱片的森巴，不過學者發現更早就有標成「森巴」的錄音，所以「第一首」仍有爭論。" },
      { year: 1917, lane: "tango", title: "探戈開始「唱故事」", text: "歌手 Carlos Gardel 錄下〈Mi noche triste〉（我悲傷的夜晚）。這首歌把探戈從跳舞用的音樂，變成可以唱出完整故事的歌，這種探戈叫 tango-canción（探戈歌曲）。" },
      { year: 1947, lane: "cumbia", title: "cumbia 穿上燕尾服", text: "哥倫比亞樂團指揮 Lucho Bermúdez 在首都波哥大正式推出自己的大樂團。他把海邊鄉村的 cumbia 和 porro 改編成大樂團版本，讓城市裡的中產階級也開始跳這些音樂。" },
      { year: 1958, lane: "bossa_nova", title: "〈Chega de Saudade〉", text: "巴西歌手兼吉他手 João Gilberto 發行單曲〈Chega de Saudade〉。他輕聲的唱法和特別的吉他節奏，一般被視為 bossa nova 的起點。" },
      { year: 1962, lane: "bachata", title: "最早的 bachata 唱片", text: "多明尼加歌手 José Manuel Calderón 錄下〈Borracho de amor〉（為愛而醉），常被認為是最早的 bachata 錄音之一。" },
      { year: 1964, lane: "ska", title: "ska 紅遍英美", text: "牙買加少女歌手 Millie Small 的〈My Boy Lollipop〉在英國和美國排行榜都衝到第 2 名，是牙買加音樂第一首大賣的國際暢銷曲。" },
      { year: 1965, lane: "bossa_nova", title: "bossa nova 拿下葛萊美", text: "美國薩克斯風手 Stan Getz 和 João Gilberto 合作的專輯《Getz/Gilberto》拿下葛萊美「年度專輯」，裡面的〈The Girl from Ipanema〉也拿下「年度製作」。" },
      { year: 1968, lane: "reggae", title: "reggae 有了名字", text: "Toots and the Maytals 發行〈Do the Reggay〉，是第一首用到 reggae 這個字的流行歌，等於幫這種新音樂取了名字。" },
      { year: 1973, lane: "salsa", title: "salsa 擠爆洋基球場", text: "紐約唱片公司 Fania 旗下的明星樂團 Fania All-Stars 在洋基球場演出，據報導有超過四萬名觀眾。" },
      { year: 1973, lane: "reggae", title: "Bob Marley 走向世界", text: "Bob Marley and the Wailers 在英國唱片公司 Island 發行專輯《Catch a Fire》，接著到國外巡迴，讓 reggae 開始被全世界聽見。" },
      { year: 1985, lane: "dancehall", title: "電子琴做出的 riddim", text: "製作人 King Jammy 為歌手 Wayne Smith 製作〈Under Mi Sleng Teng〉，節奏來自一台 Casio 電子琴內建的預設節奏。它是牙買加最早的數位音樂作品之一，從此 dancehall 進入電子鼓機的時代。" },
      { year: 1990, lane: "reggaeton", title: "dembow 節奏的名字", text: "牙買加 dancehall 歌手 Shabba Ranks 的歌〈Dem Bow〉用了一段由製作雙人組 Steely & Clevie 做的 riddim。這段節奏後來傳到波多黎各，成了 reggaeton 的招牌鼓點，也因這首歌被叫做 dembow。" },
      { year: 1997, lane: "son_cubano", title: "Buena Vista Social Club", text: "一群古巴老樂手 1996 年在哈瓦那錄的專輯《Buena Vista Social Club》發行，隔年拿下葛萊美獎，掀起全世界重新認識古巴 son 的熱潮。" },
      { year: 2011, lane: "mariachi", title: "mariachi 列入 UNESCO", text: "「Mariachi，弦樂、歌唱與小號」被聯合國教科文組織列入人類非物質文化遺產代表作名錄。" },
      { year: 2026, lane: "reggaeton", title: "西班牙語專輯首奪年度專輯", text: "波多黎各歌手 Bad Bunny 的《Debí Tirar Más Fotos》拿下第 68 屆葛萊美「年度專輯」，是史上第一張得到這個獎的西班牙語專輯。一週後，他在美式足球超級盃中場秀登台演出。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "拉丁和加勒比音樂的身分證，常常藏在打擊樂器裡。下面四段是請 Suno 只做節奏、不要旋律的示範（實際做出來的樣子，請自己聽聽看）：兩段是牙買加和波多黎各的鼓組節奏，另外兩段是古巴的木棒和巴西的森巴鼓隊。",
    rhythms: [
      {
        id: "son_clave",
        term: "son clave（3-2）",
        zh: "古巴 clave 節奏",
        meaning: "兩根硬木棒敲出的五下「喀」：前半先敲三下（喀—喀—喀），後半再敲兩下（喀、喀），所以叫 3-2。它就像整首歌的鑰匙或地基，鋼琴、低音、鼓都要對著它走。son 和 salsa 的底下，幾乎都有這組節奏在跑。",
        pattern: { bpm: 100, rows: { snare: "x..x..x...x.x..." }, caption: "這裡借用「小鼓／拍手」那一排來代表木棒 clave。一整組 clave 剛好是 16 個小格，所以這裡把它畫成一排；不過在樂譜上，它通常寫成兩個小節（每小節四拍），所以這張圖的播放速度不一定和真正的音樂一樣，請看它的「疏密比例」就好。看前半：三下，間隔有點不平均；後半：兩下，靠得比較近。唸成「喀..喀..喀...喀.喀」，多唸幾次就會記住。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["a3e0fdcd-a5b8-4d98-bc8e-c75d3c73794a", "580f2f6f-fec3-4fd4-a589-c61e6a729377"]
      },
      {
        id: "samba_batucada",
        term: "batucada",
        zh: "森巴鼓隊",
        meaning: "一大群人一起打的森巴打擊樂，嘉年華遊行時最常聽到。最低的是大鼓 surdo，「咚—咚—」像心跳一樣撐住節奏；小手鼓 tamborim 打出又快又尖的碎拍；agogô 是兩顆一高一低的鈴，「叮、噹」交替。很多層節奏同時進行，聽起來像一整條街在震動。這是好幾種鼓一起演奏，不是一套鼓組，所以這裡不畫格子圖。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["299454a8-72d0-4ddc-ab09-32184aca0c97", "eb63dde8-2c52-428a-97a8-0776f8c5fe0b"]
      },
      {
        id: "one_drop",
        term: "one drop",
        zh: "空掉第一拍的 reggae 鼓",
        meaning: "大部分音樂會在第 1 拍重重踩一下大鼓，reggae 的 one drop 卻故意把第 1 拍「空掉」，改成在第 3 拍讓大鼓和小鼓邊框（「喀」的一聲）同時打下去。聽起來很放鬆、很慢，好像整首歌在悠哉地晃。Bob Marley 樂團的鼓手 Carlton Barrett 讓這種打法廣為流行。",
        pattern: { bpm: 75, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "........x.......", kick: "........x......." }, caption: "看最下面兩排：大鼓和小鼓都只有一下，而且是一起落在正中間的第 3 拍，第 1 拍反而什麼都沒有。上面的 hi-hat 平平穩穩地「次、次、次、次」，負責把時間撐住。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["7ad8afe6-5e77-4db5-b137-46717cd5928a", "4b3d2a7f-d709-4fb8-a21c-9ff025e3bc08"]
      },
      {
        id: "dembow",
        term: "dembow",
        zh: "reggaeton 鼓點",
        meaning: "reggaeton 最招牌的鼓點：大鼓每一拍都踩，小鼓則落在故意錯開的位置，形成「咚—恰咚恰、咚—恰咚恰」。這個節奏來自 1990 年前後的牙買加 dancehall，名字取自 Shabba Ranks 的歌〈Dem Bow〉。你在手機短影音裡很可能已經聽過幾百次了。",
        pattern: { bpm: 95, rows: { snare: "...x..x....x..x.", kick: "x...x...x...x..." }, caption: "大鼓每一拍都有，跟 house 一樣穩。差別在小鼓：每半小節打兩下，第一下在第 1 拍快結束的地方，第二下在第 2 拍的中間，所以聽起來一跳一跳的。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["43afff6a-646a-4e51-8983-b8257742d562", "083f458f-0662-4a2a-bc3e-39825e6c5c45"]
      }
    ],
    genres: [
      {
        id: "son_cubano",
        name: "Son Cubano",
        zh: "古巴頌樂",
        name_origin: "中文維基百科沒有這種音樂的條目，也沒有固定的中文名（其他條目裡有人寫「古巴頌樂」，也有人寫「古巴和聲」），這裡暫用「古巴頌樂」，平常多直接說 son 或 son cubano（古巴的 son）。son 是西班牙文，來自拉丁文 sonus（聲音），意思是「好聽的聲音」。19 世紀末，古巴東部的人開始用這個字稱呼山區流行的音樂。",
        one_liner: "木棒「喀、喀」打著 clave，吉他彈著小旋律，主唱和合唱一問一答，古巴舞曲的老祖宗。",
        born: [
          "Son 在 19 世紀後期誕生於古巴東部的山區。它把西班牙傳來的吉他和歌謠，跟非洲傳來的節奏和打擊樂器混在一起。",
          "大約 1909 年，son 傳到了首都哈瓦那。1920 年，樂團 Sexteto Habanero（哈瓦那六重奏）定下了經典的六人編制：吉他、tres、木棒 clave、小鼓 bongó、沙鈴和低音。1920 年代後期到 1930 年代，很多樂團再加上一把小號，變成七人樂團；到了 1940 年代，樂手 Arsenio Rodríguez 又加入了康加鼓、鋼琴和更多小號，把 son 變得更大聲、更熱鬧。"
        ],
        listen_for: [
          { title: "木棒的 clave", text: "仔細聽，有兩根木棒在敲「喀..喀..喀...喀.喀」，它就是整首歌的骨架。" },
          { title: "tres 吉他", text: "tres 是古巴特有的吉他，只有三組弦，聲音又亮又脆。它會一直重複一小段跳來跳去的旋律。" },
          { title: "一唱一和", text: "主唱唱一句，合唱團回一句，歌的後半段常常一直這樣你來我往。" },
          { title: "小鼓和沙鈴", text: "bongó 是兩個綁在一起的小鼓，用手打出「嗒啦嗒啦」的碎拍；沙鈴則「沙、沙」地搖。" }
        ],
        story: [
          "1996 年，美國吉他手 Ry Cooder 和古巴音樂家 Juan de Marcos González 在哈瓦那找來一群年紀很大、早已被遺忘的老樂手，錄了一張專輯，取名《Buena Vista Social Club》（哈瓦那一間老俱樂部的名字）。",
          "專輯 1997 年發行，隔年拿下葛萊美獎；1999 年德國導演 Wim Wenders 又拍成同名紀錄片。這些老樂手突然變成世界巨星，全世界也重新開始聽傳統的 son。2025 年，「古巴 son 的實踐」被列入聯合國教科文組織的人類非物質文化遺產名錄。"
        ],
        descendants: "salsa 和恰恰（cha-cha-chá）都是從 son 發展出來的。可以說，今天很多拉丁舞曲的身上，都流著 son 的血。",
        bpm_range: [80, 120],
        vocals: true,
        lyrics: "En mi tierra sale el sol\nY la guitarra empieza a cantar\n(Coro) ¡Ay, qué rico es mi son!\nVen, mi amor, vamos a bailar",
        lyrics_zh: "（為這次示範寫的原創西班牙文歌詞）大意：太陽在我的家鄉升起，吉他開始歌唱；合唱：「啊，我的 son 多美妙！」來吧親愛的，我們去跳舞。",
        prompt: "son cubano, 1940s Havana, tres guitar, bongos, claves playing the clave rhythm, maracas, upright bass, trumpet, male lead vocal with chorus call and response in Spanish, 100 bpm",
        prompt_zh: "古巴 son／1940 年代的哈瓦那／tres 吉他／bongó 小鼓／木棒敲出 clave 節奏／沙鈴／直立式低音提琴／小號／男主唱和合唱用西班牙文一唱一和／每分鐘 100 拍",
        takes: [
          { id: "303bfa8c-daa4-4d24-aaf3-05aca52093a5", duration: 29.56, bpm: 202.9, key: "F major", meter: "4/4", heard: ["song", "male vocals", "brass", "son cubano"] },
          { id: "cb9cd768-a02b-4166-b9cc-9be7caf5d5e6", duration: 29.56, bpm: 101.3, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "bolero"] }
        ]
      },
      {
        id: "salsa",
        name: "Salsa",
        zh: "騷沙音樂",
        name_origin: "salsa 是西班牙文的「醬汁」，像是在說這種音樂又辣又夠味。中文維基寫作「騷沙音樂」，台灣也常直接說 salsa。用 salsa 當曲風名稱，是 1960 到 70 年代在紐約流行起來的；波多黎各裔的活動主辦人 Izzy Sanabria 宣稱自己是第一個這樣叫的人，但這只是他的說法。",
        one_liner: "古巴的 son 搬到紐約，加上一排很吵的長號和飛快的速度，變成讓整條街一起跳舞的派對音樂。",
        born: [
          "Salsa 在 1960 到 70 年代的紐約誕生。當時紐約住著很多從古巴和波多黎各移民來的人，他們把古巴的 son、mambo 等舞曲，跟爵士樂等美國音樂混在一起。",
          "1964 年，多明尼加出身的樂團團長 Johnny Pacheco 和律師 Jerry Masucci 在紐約成立唱片公司 Fania Records。Fania 旗下集合了一大批樂手，幾乎成了 salsa 的代名詞。歌手 Celia Cruz 曾說，salsa 其實就是「換了個名字的古巴音樂」。"
        ],
        listen_for: [
          { title: "速度很快", text: "salsa 大約每分鐘 160 到 220 拍，是很適合快速轉圈的舞曲。" },
          { title: "鋼琴在繞圈", text: "鋼琴一直重複一小段跳來跳去的和弦，叫 montuno，像一個停不下來的齒輪。" },
          { title: "很吵的銅管", text: "小號和長號一起「叭—」地吹出短促有力的句子，有些樂團特別愛用很多把長號，聲音又粗又亮。" },
          { title: "一大群打擊樂", text: "康加鼓、timbales（站著打的金屬框小鼓）、牛鈴各打各的，底下還有 clave 在帶路。" }
        ],
        story: [
          "1973 年，Fania 的明星樂團 Fania All-Stars 在紐約洋基球場開演唱會，據報導有超過四萬人到場。原本只在拉丁裔社區流行的音樂，擠進了大球場。",
          "古巴歌手 Celia Cruz 被稱為「Salsa 女王」，她在台上常大喊一聲「¡Azúcar!」（糖！），成了 salsa 最有名的口號。1978 年，巴拿馬歌手 Rubén Blades 和長號手 Willie Colón 合作的專輯《Siembra》，常被稱為史上最暢銷的 salsa 專輯。"
        ],
        descendants: "1980 年代出現了比較抒情、唱愛情的 salsa romántica（浪漫 salsa）。salsa 也變成一種全世界都有人學的雙人舞。",
        bpm_range: [160, 220],
        vocals: true,
        lyrics: "Suena la campana, llegó la rumba\nLa calle entera se pone a gozar\n(Coro) ¡Baila, baila, que la noche es larga!\nCon mi tambor te voy a enamorar",
        lyrics_zh: "（為這次示範寫的原創西班牙文歌詞）大意：牛鈴響起，派對來了，整條街都開心起來；合唱：「跳吧跳吧，夜還很長！」我要用我的鼓讓你愛上我。",
        prompt: "salsa, 1970s New York, fiery brass section with trombones, piano montuno, congas, timbales, cowbell, clave, energetic male vocal in Spanish with chorus, fast dance, 190 bpm",
        prompt_zh: "salsa／1970 年代的紐約／火熱、有長號的銅管組／鋼琴 montuno／康加鼓／timbales 金屬框鼓／牛鈴／clave 節奏／充滿活力的西班牙文男聲加合唱／快速的舞曲／每分鐘 190 拍",
        takes: [
          { id: "81fbe01d-8f7a-4af3-9b47-bfe2b794ca8a", duration: 29.6, bpm: 102.2, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "timbales", "salsa", "son cubano"] },
          { id: "c8b20ef5-1eb4-467c-aec9-e8dacc6c5273", duration: 29.44, bpm: 101.5, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "timbales", "salsa", "son cubano"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "salsa",
          note: "這兩段只給了「salsa」一個字，速度量到每分鐘 97 到 98 拍，其中一段被分析模型標出 salsa。上面寫得很詳細的兩段都被標成 salsa，但量到的速度只有約 102 拍，而提示詞要求的是 190 拍。可能是 Suno 沒照做，也可能是機器把速度數成一半。兩種寫法都做出了像騷莎的音樂；BPM 這個數字請當參考就好。",
          takes: [
          { id: "2bb97b5a-66b6-4efb-baba-b6e62a77a939", duration: 30.28, bpm: 98.3, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "piano", "salsa"] },
          { id: "623f15f5-bcae-4905-90ec-e1c887306090", duration: 30, bpm: 97.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "piano", "timbales", "salsa"] }
        ]
        }
      },
      {
        id: "samba",
        name: "Samba",
        zh: "森巴",
        name_origin: "中文維基的條目叫「森巴 (巴西音樂)」，也有人寫作「桑巴」。samba 這個字在 19 世紀的葡萄牙文裡就出現了，原本是指一種流行的舞蹈。",
        one_liner: "一整排大鼓小鼓在街上一起敲，大家邊唱邊跳，像把整個嘉年華裝進一首歌。",
        born: [
          "森巴的根源在巴西東北部的巴伊亞（Bahia），來自被帶到巴西的非洲人的音樂和舞蹈。巴伊亞的「圓圈森巴」（samba de roda）是大家圍成一圈拍手唱歌，輪流到中間跳舞。",
          "20 世紀初，很多巴伊亞的非裔居民搬到當時的首都里約熱內盧。在一位叫 Tia Ciata 的阿姨家，音樂家常常聚在一起演奏，現代的森巴就在這樣的聚會裡慢慢成形。1917 年，〈Pelo Telefone〉發行唱片，常被當作森巴正式登場的里程碑。"
        ],
        listen_for: [
          { title: "低沉的大鼓", text: "surdo 是很大的低音鼓，「咚—、咚—」撐住整首歌，通常第二拍特別重。" },
          { title: "兩拍一組", text: "森巴大多是兩拍一組（2/4 拍），聽起來是「一、二、一、二」一直往前衝。" },
          { title: "會「說話」的鼓", text: "cuíca 是一種摩擦鼓，鼓裡面有一根小棍，一搓就發出「嗚—嗚—」像人聲又像在笑的聲音。" },
          { title: "小吉他和大合唱", text: "cavaquinho 是一把很小的四弦吉他，刷出又亮又快的和弦；上面是一大群人的合唱。" }
        ],
        story: [
          "1920 年代後期，里約熱內盧的 Estácio 區出現了新的森巴風格。音樂家 Ismael Silva 被認為是「森巴學校」（escola de samba）這個名字的發明人，他也參與創立了早期的森巴學校 Deixa Falar。森巴學校其實不是上課的學校，而是社區的森巴團體。",
          "今天，里約的森巴學校每年都會為嘉年華寫一首全新的歌，帶著幾千人的鼓隊和舞者遊行比賽，由評審打分數。2005 年，巴伊亞的圓圈森巴被聯合國教科文組織宣布為人類非物質文化遺產。"
        ],
        descendants: "森巴是巴西最重要的音樂之一，常被當作巴西的國家象徵。1950 年代末，里約的年輕人把森巴放慢、放輕，再加上爵士和弦，變出了 bossa nova。歌手 Carmen Miranda 則常被認為是最早把森巴推廣到國外的歌手。",
        bpm_range: [95, 135],
        vocals: true,
        lyrics: "Hoje a rua vai cantar\nO tambor já vai tocar\nVem sambar, meu coração\nAlegria é a nossa canção",
        lyrics_zh: "（為這次示範寫的原創葡萄牙文歌詞）大意：今天整條街都要唱歌，鼓要開始敲了；來跳森巴吧，我的心，快樂就是我們的歌。",
        prompt: "samba, Rio de Janeiro carnival, batucada percussion, surdo bass drum, tamborim, pandeiro, cuica, cavaquinho, joyful group chorus singing in Portuguese, 105 bpm",
        prompt_zh: "森巴／里約熱內盧嘉年華／batucada 森巴鼓隊／surdo 低音大鼓／tamborim 小手鼓／pandeiro 鈴鼓／cuíca 摩擦鼓／cavaquinho 小四弦吉他／開心的大合唱，用葡萄牙文唱／每分鐘 105 拍",
        takes: [
          { id: "ea041ee9-d037-429a-8bd6-05b08052ee4e", duration: 29.88, bpm: 107.7, key: "G major", meter: "4/4", heard: ["song", "male vocals", "cavaquinho", "pagode"] },
          { id: "19a06636-d570-4f1a-b246-876f3b4b983f", duration: 29.88, bpm: 109.8, key: "G major", meter: "4/4", heard: ["song", "male vocals", "cavaquinho", "pagode"] }
        ]
      },
      {
        id: "bossa_nova",
        name: "Bossa Nova",
        zh: "巴薩諾瓦",
        name_origin: "葡萄牙文，bossa 是老派俗語，指做事很有味道、很有自己的風格；nova 是「新的」。合起來大概是「新潮流、新風格」。中文維基音譯為「巴薩諾瓦」，台灣也很常直接說 bossa nova。",
        one_liner: "把熱鬧的森巴關小聲，只剩一把吉他和輕聲細語的歌聲，像在海邊咖啡館的午後。",
        born: [
          "Bossa nova 在 1950 年代末的里約熱內盧誕生，地點是靠海的南區（Zona Sul），一群中產階級的年輕音樂家常聚在一起。它把森巴和美國的「酷派爵士」（cool jazz，一種比較冷靜、輕柔的爵士樂）混在一起。",
          "關鍵人物是歌手兼吉他手 João Gilberto。他把森巴整隊鼓的節奏，濃縮到一隻右手上：大拇指彈低音，模仿大鼓 surdo；其他手指刷和弦，模仿小手鼓 tamborim。1958 年他發行〈Chega de Saudade〉，作曲是 Antônio Carlos Jobim，作詞是詩人 Vinicius de Moraes，bossa nova 從此誕生。"
        ],
        listen_for: [
          { title: "一把尼龍弦吉他", text: "吉他的聲音軟軟的，和弦常常故意提早或晚一點刷，有一種輕輕搖晃的感覺。" },
          { title: "像在耳邊說話", text: "歌聲很輕、很平靜，幾乎不用力，好像在你旁邊小聲哼歌。" },
          { title: "爵士味的和弦", text: "和弦比一般流行歌複雜，聽起來有點朦朧、有點憂愁，這是從爵士樂學來的。" },
          { title: "安靜的鼓", text: "鼓手常用鼓刷（像小掃把的鼓棒）輕輕地刷，整首歌都不會大聲。" }
        ],
        story: [
          "1962 年 11 月，巴西駐紐約總領事館在卡內基音樂廳辦了一場 bossa nova 音樂會，讓美國樂壇注意到這種新聲音。",
          "1963 年，美國薩克斯風手 Stan Getz 和 João Gilberto、Jobim 在紐約錄了專輯《Getz/Gilberto》，1964 年發行。這張專輯在 1965 年拿下葛萊美「年度專輯」，裡面的〈The Girl from Ipanema〉（伊帕內瑪姑娘）也拿下「年度製作」，bossa nova 一下子紅遍全世界。"
        ],
        descendants: "很多 bossa nova 歌曲後來變成爵士樂手常演奏的「標準曲」。1964 年巴西發生軍事政變後，歌詞更關心社會的「巴西流行音樂」（MPB）慢慢取代了 bossa nova 在巴西的地位。",
        bpm_range: [100, 140],
        vocals: true,
        lyrics: "Manhã de sol, o mar azul\nUm violão canta baixinho\nO vento leva o meu olhar\nE eu sonho devagarinho",
        lyrics_zh: "（為這次示範寫的原創葡萄牙文歌詞）大意：陽光的早晨，藍色的海，一把吉他輕輕地唱；風帶走我的目光，我慢慢地做著夢。",
        prompt: "bossa nova, early 1960s Rio de Janeiro, soft nylon-string guitar with syncopated chords, whispery gentle vocal in Portuguese, light brushed drums, quiet piano, intimate, relaxed",
        prompt_zh: "bossa nova／1960 年代初的里約熱內盧／柔和的尼龍弦吉他，和弦帶切分音／像耳語一樣溫柔的葡萄牙文歌聲／用鼓刷輕輕刷的鼓／安靜的鋼琴／親密、像在身邊／放鬆",
        takes: [
          { id: "0e5a50a7-f2c6-41b4-b6b2-30616f45bf91", duration: 30.76, bpm: 130.4, key: "G major", meter: "4/4", heard: ["song", "female vocals", "bossa nova"] },
          { id: "4a59728a-25cf-43e9-85ae-fa378f3f6a8b", duration: 29.6, bpm: 132.7, key: "C major", meter: "4/4", heard: ["song", "female vocals", "bossa nova", "jazz"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "bossa nova",
          note: "這兩段只給了「bossa nova」兩個字。四段（包含上面寫得很詳細的兩段）全都被分析模型標成 bossa nova，速度在每分鐘 130 到 144 拍之間。表示 Suno 對這個名稱很熟。只給名稱的其中一段變成男聲：沒寫清楚的地方，就由它自己決定。",
          takes: [
          { id: "3bab9580-f691-41b0-902f-a7bbea04d72c", duration: 29.76, bpm: 133.9, key: "C major", meter: "4/4", heard: ["song", "male vocals", "guitar", "bossa nova"] },
          { id: "389eb0b6-daa8-42e0-9e77-3baf1f4e5710", duration: 30.16, bpm: 143.8, key: "D major", meter: "4/4", heard: ["song", "female vocals", "bossa nova"] }
        ]
        }
      },
      {
        id: "tango",
        name: "Tango",
        zh: "探戈音樂",
        name_origin: "中文維基的條目叫「探戈音樂」，「探戈」是 tango 的音譯，台灣大家都這樣叫。tango 這個字到底從哪裡來，有好幾種說法，至今沒有定論。",
        one_liner: "手風琴一拉一推，每一拍都重重踩下，又突然停住，像一場充滿張力的雙人對話。",
        born: [
          "探戈在 19 世紀末到 20 世紀初，誕生在南美洲拉布拉他河兩岸的港口城市：阿根廷的布宜諾斯艾利斯和烏拉圭的蒙特維多。當時這裡湧進大量歐洲移民，特別是義大利人和西班牙人。",
          "探戈混合了古巴傳來的 habanera 舞曲、當地的 milonga 歌舞，還有烏拉圭非裔社群的 candombe 鼓樂。後來加入的班多鈕手風琴（bandoneón）成了探戈的靈魂。這種樂器來自德國，據說原本是給買不起管風琴的鄉村小教堂用的。"
        ],
        listen_for: [
          { title: "班多鈕手風琴", text: "一種方形的手風琴，聲音帶點鼻音、很憂傷，一拉一推之間像在嘆氣。" },
          { title: "每拍重重一下", text: "鋼琴和低音常常每一拍都「蹬、蹬、蹬、蹬」用力地敲，短而有力，像踏著堅定的步伐。" },
          { title: "突然停住", text: "音樂常常在一句的最後突然煞車、安靜一下，再繼續，製造緊張感。" },
          { title: "熱情又憂傷", text: "小提琴拉出長長的、很有感情的旋律，整首歌又熱烈又帶著一點哀愁。" }
        ],
        story: [
          "1917 年，歌手 Carlos Gardel 錄下〈Mi noche triste〉，讓探戈變成可以唱出完整故事的歌。他後來成為探戈史上最有名的歌手，1935 年在哥倫比亞 Medellín 的飛機事故中過世。大約 1935 到 1950 年代初，是探戈的「黃金時代」，大型探戈樂團在舞廳裡夜夜演奏。",
          "1955 年，阿根廷作曲家 Astor Piazzolla 組了「布宜諾斯艾利斯八重奏」，把爵士樂和古典音樂加進探戈，叫做「新探戈」（nuevo tango）。當時很多老派探戈迷很不習慣，他在家鄉也因此很有爭議；但今天他的〈Libertango〉等作品已經是全世界音樂會的常客。2009 年，阿根廷和烏拉圭一起申請，讓探戈列入人類非物質文化遺產。"
        ],
        descendants: "Piazzolla 的新探戈把探戈帶進音樂廳。1999 年在巴黎成立的 Gotan Project 等樂團，又把探戈和電子節奏混在一起，叫做電子探戈（electrotango）。",
        vocals: false,
        prompt: "Argentine tango, Buenos Aires, bandoneon, violin, piano, double bass, dramatic staccato marcato rhythm, sudden pauses, passionate, melancholic, instrumental, 120 bpm",
        prompt_zh: "阿根廷探戈／布宜諾斯艾利斯／班多鈕手風琴／小提琴／鋼琴／低音提琴／戲劇化、短促有力、每拍重重落下的節奏／突然的停頓／熱情／憂傷／純樂器演奏／每分鐘 120 拍",
        takes: [
          { id: "84488b34-3735-4b93-9a10-0158660145d3", duration: 30.76, bpm: 123, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "bandoneon", "violin", "tango"] },
          { id: "113365e4-4461-45e4-ab01-6ef5c05b281d", duration: 30.6, bpm: 119.7, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "bandoneon", "violin", "tango"] }
        ]
      },
      {
        id: "mariachi",
        name: "Mariachi",
        zh: "墨西哥街頭樂隊",
        name_origin: "中文維基的條目叫「墨西哥街頭樂隊」，也有人音譯成「馬里亞契」。mariachi 指的是這種樂團，也指他們演奏的音樂。名字的來源有好幾種說法；過去有人說它來自法文的 mariage（婚禮），但一封 1852 年的信裡就已經出現 mariachi 這個字，比法國人來到墨西哥還早，所以這個說法站不住腳。",
        one_liner: "穿著鑲邊牛仔服、戴著大草帽的樂手，小號響亮、小提琴齊鳴，歌手放聲大喊「啊—依—依！」",
        born: [
          "Mariachi 誕生在墨西哥西部，一般認為最主要的發源地是哈利斯科州（Jalisco），特別是 Cocula 一帶，時間大約在 19 世紀。它從當地叫 son jalisciense 的鄉村歌舞發展出來。",
          "早期的 mariachi 只用弦樂器，樂手穿著農民的衣服。到了 20 世紀上半葉，樂手換上墨西哥牛仔（charro）的華麗服裝，樂團也加入了小號，慢慢變成今天大家熟悉的樣子。最老的樂團 Mariachi Vargas de Tecalitlán 在 1890 年代後期成立，到現在還在演出。"
        ],
        listen_for: [
          { title: "響亮的小號", text: "兩把小號常常一起吹，聲音明亮、驕傲，像在宣布什麼大事。" },
          { title: "一排小提琴", text: "好幾把小提琴一起拉同一段旋律，聽起來又甜又飽滿。" },
          { title: "一大一小兩把吉他", text: "vihuela 是背後圓圓的小吉他，聲音高，負責刷節奏；guitarrón 是超大的低音吉他，負責低音。" },
          { title: "大喊和三拍子", text: "歌手會突然大喊「啊—依—依！」（grito），表達開心或激動。很多 ranchera 歌是三拍子，聽起來是「咚、恰、恰」。" }
        ],
        story: [
          "1930 到 50 年代，墨西哥電影和廣播非常興盛，Jorge Negrete、Pedro Infante 這些會唱歌的電影明星，常在電影裡和 mariachi 一起演唱，讓 mariachi 紅遍墨西哥和整個拉丁美洲。",
          "今天在墨西哥城的 Garibaldi 廣場，常可以看到穿著整齊制服的 mariachi 樂手等著被請去婚禮、生日或派對演奏。2011 年，mariachi 被列入聯合國教科文組織的人類非物質文化遺產名錄。"
        ],
        descendants: "Mariachi 讓 ranchera（意思是「牧場的歌」，一種唱鄉愁和愛情的墨西哥歌曲）流傳到全世界。美國歌手 Linda Ronstadt 在 1980 年代後期也和 Mariachi Vargas 合作，錄了一整張西班牙文專輯。",
        vocals: true,
        lyrics: "¡Ay, ay, ay! Canta mi corazón\nBajo la luna de mi pueblo querido\nCon mi guitarra y mi sombrero\nTe traigo, mi vida, esta canción",
        lyrics_zh: "（為這次示範寫的原創西班牙文歌詞）大意：啊—依—依！我的心在唱歌，在我心愛家鄉的月光下；帶著我的吉他和草帽，親愛的，我為你帶來這首歌。",
        prompt: "mariachi, Mexico, trumpets, violins, vihuela, guitarron bass, proud powerful male vocal in Spanish with grito shouts, festive ranchera, 3/4 waltz time",
        prompt_zh: "mariachi／墨西哥／小號／小提琴／vihuela 小吉他／guitarrón 低音吉他／驕傲有力的西班牙文男聲，加上 grito 吶喊／歡樂的 ranchera 歌曲／三拍子的華爾滋節奏",
        takes: [
          { id: "2f513ac5-0bb8-488d-93e2-0641addc97f2", duration: 29.12, bpm: 193.2, key: "G major", meter: "3/4", heard: ["song", "male vocals", "trumpet", "mariachi"] },
          { id: "42927eeb-6408-49dc-aaf9-8c3c4f89ec6a", duration: 29.6, bpm: 186, key: "G major", meter: "3/4", heard: ["song", "male vocals", "brass", "mariachi", "ranchera"] }
        ]
      },
      {
        id: "cumbia",
        name: "Cumbia",
        zh: "昆比亞",
        name_origin: "中文維基百科沒有 cumbia 這種音樂的條目，只有一篇介紹哥倫比亞雙人舞的「昆比亞舞」，所以音樂本身沒有固定的中文名。這裡借用舞蹈的譯名，暫稱「昆比亞」，平常多直接說 cumbia。這個字在哥倫比亞也叫 cumbiamba，它的來源有不同說法。",
        one_liner: "刮器「唰—唰唰」刮個不停，兩拍一組慢慢搖，是從哥倫比亞海邊一路紅遍整個拉丁美洲的舞曲。",
        born: [
          "Cumbia 來自哥倫比亞北部的加勒比海岸，特別是馬格達萊納河（Magdalena）一帶。它被形容是原住民、非洲和西班牙三種文化混合的結果：原住民的笛子、非洲的鼓、西班牙的歌詞形式。",
          "傳統的 cumbia 是男女求愛的舞蹈。在大西洋沿岸的跳法裡，女生手上會拿著點燃的蠟燭，一邊跳一邊繞圈。傳統樂團有三種鼓和幾支笛子，後來也有用手風琴當主角的版本。"
        ],
        listen_for: [
          { title: "刮器的聲音", text: "guacharaca 是一種表面有刻痕的木製刮器，用棒子刮出「唰—唰唰—唰」，從頭刮到尾。" },
          { title: "兩拍一組", text: "節奏是「一、二、一、二」的兩拍子，不快不慢，很適合左右搖擺。" },
          { title: "手風琴旋律", text: "手風琴版本的 cumbia 由手風琴拉出開朗、會一直重複的旋律。" },
          { title: "低沉的鼓", text: "tambora 是一種低音鼓，打出穩穩的低音；傳統版本還會聽到 gaita 笛子。" }
        ],
        story: [
          "1940 年代，哥倫比亞的樂團指揮 Lucho Bermúdez 把海邊鄉村的 cumbia 和 porro 改編給大樂團演奏，有人形容這是「幫 porro 穿上燕尾服」。他 1943 年在首都波哥大的夜總會演出，1947 年正式推出自己的大樂團，讓城市裡的人也愛上這些音樂。",
          "從 1940 年代起，cumbia 的唱片傳遍拉丁美洲，1950 到 70 年代最紅。據說 1970 年代 salsa 傳進哥倫比亞後，cumbia 在家鄉一度變得冷門，反而在其他國家越來越紅。"
        ],
        descendants: "Cumbia 到了每個國家都會變個樣：墨西哥有自己的 cumbia，美國德州有 cumbia tejana，秘魯加上電吉他變成 chicha（也叫迷幻 cumbia），阿根廷的貧民區則出現了 cumbia villera。",
        bpm_range: [80, 110],
        vocals: true,
        lyrics: "Suena el acordeón en la plaza\nLa cumbia nos llama a bailar\nCon velas y faldas de colores\nToda mi gente a gozar",
        lyrics_zh: "（為這次示範寫的原創西班牙文歌詞）大意：手風琴在廣場上響起，cumbia 叫我們來跳舞；拿著蠟燭、穿著彩色裙子，大家一起來開心。",
        prompt: "cumbia, Colombia, accordion melody, guacharaca scraper, tambora drum, shuffling two-beat groove, cheerful male vocal in Spanish, 95 bpm",
        prompt_zh: "cumbia／哥倫比亞／手風琴旋律／guacharaca 刮器／tambora 鼓／拖著腳步、兩拍一組的律動／開朗的西班牙文男聲／每分鐘 95 拍",
        takes: [
          { id: "d3478f29-ef9e-4cca-9e50-a46839353814", duration: 30.52, bpm: 95, key: "C major", meter: "4/4", heard: ["song", "male vocals", "accordion", "cumbia"] },
          { id: "d8f57674-7cc4-4263-82f2-a3560762d347", duration: 30.76, bpm: 94.6, key: "C major", meter: "4/4", heard: ["song", "male vocals", "concertina", "accordion", "cumbia"] }
        ]
      },
      {
        id: "bachata",
        name: "Bachata",
        zh: "巴恰塔",
        name_origin: "中文維基百科沒有這種音樂或舞蹈的條目，也沒有固定的中文名，這裡依發音暫譯為「巴恰塔」（中文維基的其他條目也這樣寫），平常多直接說 bachata。bachata 原本是多明尼加鄉下的話，指非正式的家庭派對。這種音樂早期被叫做 amargue（苦澀），因為歌詞常在唱失戀的痛苦；後來才改用比較中性的 bachata 這個名字。",
        one_liner: "高音吉他像在哭一樣一顆一顆彈著，歌手唱著失戀的心碎，卻還是讓人想貼近跳舞。",
        born: [
          "Bachata 在 1960 年代誕生於多明尼加共和國的鄉村和城市邊緣的窮困地區。聯合國教科文組織形容它是浪漫的 bolero 情歌，加上 son、merengue 等加勒比舞曲混合而成。1962 年，歌手 José Manuel Calderón 錄下〈Borracho de amor〉，常被認為是最早的 bachata 唱片之一。",
          "很長一段時間，多明尼加的中上階層看不起 bachata，把它和貧窮、混亂的地方聯想在一起。但它一直在一般老百姓之間流傳。"
        ],
        listen_for: [
          { title: "哭泣的高音吉他", text: "requinto 是負責主旋律的高音吉他，把和弦的音一顆一顆快速彈出來，聽起來又亮又哀傷。" },
          { title: "金屬刮器", text: "güira 是一個打了很多小洞的金屬筒，用刷子刮出「擦、擦、擦」的聲音。" },
          { title: "bongó 小鼓", text: "bongó 是兩個綁在一起的小鼓，用手打出細碎、輕快的節奏。" },
          { title: "心碎的歌詞", text: "歌詞大多在唱愛情、思念和失戀，歌手唱得很深情，有時像在哀求。" }
        ],
        story: [
          "1990 年，多明尼加歌手 Juan Luis Guerra 發行專輯《Bachata Rosa》，把 bachata 唱得更精緻、更詩意。這張專輯在 1992 年拿下葛萊美獎，讓 bachata 第一次受到國際重視。",
          "2000 年代，在紐約長大的多明尼加裔年輕人組成的樂團 Aventura，把 bachata 和 R&B 等美國流行音樂混在一起，主唱 Romeo Santos 後來成為超級巨星。2019 年，「多明尼加 bachata 音樂與舞蹈」被列入聯合國教科文組織的人類非物質文化遺產名錄。"
        ],
        descendants: "現代 bachata 改用電吉他，加入更多流行和 R&B 的元素。bachata 雙人舞也傳遍全世界，基本步是「走三步、第四拍輕輕點一下」。",
        bpm_range: [110, 150],
        vocals: true,
        lyrics: "Sin tu amor no puedo dormir\nLa guitarra llora por ti\nVuelve, mi vida, vuelve a mí\nQue esta noche es para ti",
        lyrics_zh: "（為這次示範寫的原創西班牙文歌詞）大意：沒有你的愛，我睡不著，吉他為你哭泣；回來吧親愛的，回到我身邊，今晚是為你而唱。",
        prompt: "bachata, Dominican Republic, bright arpeggiated requinto guitar, bongos, guira scraper, syncopated bass, romantic longing male vocal in Spanish, 125 bpm",
        prompt_zh: "bachata／多明尼加共和國／明亮、一顆一顆分開彈的 requinto 高音吉他／bongó 小鼓／güira 金屬刮器／帶切分音的低音／浪漫又充滿思念的西班牙文男聲／每分鐘 125 拍",
        takes: [
          { id: "f2db6012-09b2-4d2f-a121-da999e488b67", duration: 30.76, bpm: 125.9, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "bachata"] },
          { id: "220430da-cc2e-4e53-90b6-a8bc8855502c", duration: 30.76, bpm: 127.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "bachata"] }
        ]
      },
      {
        id: "ska",
        name: "Ska",
        zh: "斯卡音樂",
        name_origin: "中文維基的條目叫「斯卡音樂」，台灣多半直接叫 Ska。名字的由來有好幾種說法，其中一個是牙買加吉他手 Ernest Ranglin 的說法：樂手們用吉他在反拍刷出「skat、skat」的聲音，就這樣叫出了名字。",
        one_liner: "吉他在反拍「恰、恰、恰」地刷，銅管樂器吹得很歡樂，是一種讓人忍不住原地彈跳的牙買加舞曲。",
        born: [
          "Ska 在 1950 年代後期誕生於牙買加首都京斯敦。當時牙買加的 sound system 派對很愛放美國的 R&B 唱片；後來 Coxsone Dodd、Duke Reid、Prince Buster 這些 sound system 老闆，開始自己找樂手錄製本地的歌。",
          "他們把牙買加的民謠 mento，和美國的爵士、R&B 混在一起，做出了 ska。ska 正好在 1962 年牙買加脫離英國獨立的前後走紅，成了那個年代的聲音。"
        ],
        listen_for: [
          { title: "反拍的吉他", text: "吉他和鋼琴只在反拍上短短地刷一下，「（一）恰（二）恰」，這叫 skank。" },
          { title: "一步一步的低音", text: "低音像在散步一樣，一個音一個音往上或往下走（walking bass）。" },
          { title: "歡樂的銅管", text: "長號、薩克斯風、小號一起吹出主旋律，很像一支熱鬧的小樂隊。" },
          { title: "輕快有彈性", text: "整體速度輕快，節奏一蹦一蹦，聽了就想跟著原地跳。" }
        ],
        story: [
          "1964 年初，一群京斯敦最頂尖的錄音室樂手組成了 The Skatalites，包括長號手 Don Drummond、薩克斯風手 Tommy McCook。他們參與錄製了大量 ska 名曲，常被視為最具代表性的 ska 樂團。",
          "同一年，牙買加少女歌手 Millie Small 的〈My Boy Lollipop〉在英國和美國都衝到排行榜第 2 名，製作人是 Island Records 的創辦人 Chris Blackwell。這是牙買加音樂第一首大賣的國際暢銷曲。"
        ],
        descendants: "1960 年代中期，ska 放慢速度變成 rocksteady，再變成 reggae。1970 年代末，英國 Coventry 出現了 2 Tone 運動，The Specials 等黑人白人混合組成的樂團把 ska 和龐克搖滾混在一起；1990 年代美國又有 No Doubt 等「第三波」ska 樂團。",
        bpm_range: [110, 140],
        vocals: false,
        prompt: "Jamaican ska, early 1960s Kingston, upbeat guitar and piano chords chopping on the offbeat, walking bass, lively horn section with trombone and saxophone, instrumental, 125 bpm",
        prompt_zh: "牙買加 ska／1960 年代初的京斯敦／輕快的吉他和鋼琴和弦，短短地切在反拍上／一步一步走的低音／有長號和薩克斯風、很熱鬧的銅管組／純樂器演奏／每分鐘 125 拍",
        takes: [
          { id: "877dc10b-42e8-4952-be11-2b2c218afa17", duration: 30.76, bpm: 125.9, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "reggae"] },
          { id: "3d144671-64c5-42c0-b6ad-2ca37a8ba5f9", duration: 30.68, bpm: 123.3, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice"] }
        ]
      },
      {
        id: "reggae",
        name: "Reggae",
        zh: "雷鬼音樂",
        name_origin: "中文維基的條目叫「雷鬼音樂」，「雷鬼」是音譯，台灣大家都這樣叫。1968 年 Toots and the Maytals 的歌〈Do the Reggay〉是第一首用到這個字的流行歌。這個字可能來自牙買加方言，但確切來源有不同說法。",
        one_liner: "慢慢的、懶懶的，低音又厚又會唱歌，第一拍故意空掉，整首歌像在陽光下悠哉地晃。",
        born: [
          "Reggae 在 1960 年代後期誕生於牙買加。ska 在 1960 年代中期先放慢成比較浪漫的 rocksteady，rocksteady 再演變成更慢、低音更重的 reggae。",
          "1970 年前後，很多 reggae 歌手受到 Rastafari（拉斯塔法里，1930 年代在牙買加興起的一種信仰運動，強調非洲是黑人的根）的影響，歌詞開始唱非洲、信仰和社會不公，這種風格叫 roots reggae（根源雷鬼）。"
        ],
        listen_for: [
          { title: "空掉的第一拍", text: "鼓手常用 one drop：第 1 拍不打大鼓，第 3 拍才讓大鼓和小鼓一起落下。" },
          { title: "主角是低音", text: "低音又厚又圓，而且會唱出自己的旋律，常常是整首歌最好認的部分。" },
          { title: "反拍的吉他", text: "跟 ska 一樣，吉他在反拍刷「恰」，但速度慢很多，聽起來很放鬆。" },
          { title: "冒泡的風琴", text: "風琴在反拍上快速點出和弦，「啵啵、啵啵」像在冒泡泡，樂手叫它 organ bubble。" }
        ],
        story: [
          "1972 年，牙買加歌手 Jimmy Cliff 主演的電影《The Harder They Come》，讓牙買加以外的觀眾認識了這裡的音樂。",
          "1973 年，Bob Marley and the Wailers 在英國唱片公司 Island 發行專輯《Catch a Fire》，接著到國外巡迴。Bob Marley 後來成為全世界最有名的 reggae 音樂家。2018 年，「牙買加 reggae 音樂」被列入聯合國教科文組織的人類非物質文化遺產名錄。"
        ],
        descendants: "Reggae 長出了把歌曲大量加回音、重新混音的 dub，也長出了 dancehall。它傳到巴拿馬，變成西班牙語的 reggae，最後成為 reggaeton 的源頭之一。",
        bpm_range: [60, 90],
        pattern: { bpm: 75, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "........x.......", kick: "........x......." }, caption: "這就是 one drop。大鼓和小鼓一起落在第 3 拍，第 1 拍空空的。跟電子舞曲每拍都踩大鼓比起來，這裡一小節只有一下，所以聽起來特別慢、特別鬆。實際演奏時，小鼓常用鼓棒敲鼓邊，發出「喀」的一聲。" },
        vocals: true,
        lyrics: "Sun is rising over the hill\nPeople wake up, time to heal\nEvery heart beating, brand new day\nLift your voice and sing the trouble away",
        lyrics_zh: "（為這次示範寫的原創英文歌詞）大意：太陽從山丘上升起，人們醒來，是療傷的時候了；每顆心都在跳動，嶄新的一天，放聲歌唱，把煩惱唱走。",
        prompt: "roots reggae, 1970s Jamaica, one drop drum rhythm, heavy melodic bass, choppy offbeat guitar chords, organ bubble, relaxed male vocal with harmony singers, 75 bpm",
        prompt_zh: "根源雷鬼／1970 年代牙買加／one drop 鼓節奏／厚重、有旋律的低音／短促、打在反拍上的吉他和弦／冒泡般的風琴／放鬆的男聲，加上和聲歌手／每分鐘 75 拍",
        takes: [
          { id: "635e4b12-3241-46ac-bcee-8bf4f398cdf7", duration: 30, bpm: 148.5, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "reggae"] },
          { id: "4d81bb82-6458-4ac5-9d21-e3a9f695c1a6", duration: 30, bpm: 147.3, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "reggae"] }
        ]
      },
      {
        id: "dancehall",
        name: "Dancehall",
        zh: "舞廳音樂",
        name_origin: "中文維基的條目叫「舞廳音樂」，但台灣多半直接叫英文 Dancehall。名字來自牙買加的舞廳（dance hall）：sound system 在那裡放唱片，大家在那裡跳舞，這種音樂就跟著場地取了名字。",
        one_liner: "電子鼓機打出又重又跳的 riddim，deejay 用濃濃的牙買加腔又說又唱，整個派對熱到天亮。",
        born: [
          "Dancehall 在 1970 年代後期誕生於牙買加京斯敦市中心的勞工階級社區。它一開始是比 roots reggae 更簡單的 reggae，是在 sound system 派對上放給大家跳舞的音樂。",
          "在 dancehall 派對裡，有三種角色：selector 負責挑唱片，engineer 負責顧好喇叭和低音，deejay 則拿著麥克風跟著 riddim 說唱。歌詞多用牙買加方言 Patois（混合英語和非洲語言的牙買加日常口語）。"
        ],
        listen_for: [
          { title: "deejay 的說唱", text: "deejay 用很快、很有節奏的方式又說又唱（toasting），帶著濃濃的牙買加腔。" },
          { title: "電子鼓機", text: "1980 年代中期以後，節奏大多是電子鼓機和電子琴做的，聽起來很「數位」。" },
          { title: "重低音", text: "低音非常重，是為了在 sound system 的巨大喇叭上震動整個舞池。" },
          { title: "同一個 riddim", text: "你可能會聽到不同歌手的歌，卻用同一段伴奏，這就是 riddim 文化。" }
        ],
        story: [
          "1985 年，製作人 King Jammy 為歌手 Wayne Smith 製作〈Under Mi Sleng Teng〉。據說伴奏是直接用一台 Casio 電子琴內建、標著「rock」的預設節奏改出來的。它是牙買加最早的數位音樂作品之一，這段 riddim 後來被拿去做了好幾百首歌，dancehall 從此進入電子時代，這種數位 dancehall 又叫 ragga。",
          "1992 年，Shabba Ranks 成為第一位拿到葛萊美獎的 dancehall 歌手，隔年又再拿一座。2003 年，Sean Paul 的〈Get Busy〉登上美國告示牌單曲榜冠軍，常被稱為第一首拿到這個冠軍的 dancehall 歌曲。"
        ],
        descendants: "Dancehall 的鼓點傳到巴拿馬和波多黎各，長出了 reggaeton。2016 年，Rihanna 的〈Work〉和 Drake 的〈One Dance〉把 dancehall 風格帶上了全世界的流行排行榜。",
        bpm_range: [85, 110],
        vocals: true,
        lyrics: "Everybody come, the sound system loud\nHands in the air, me love the crowd\nRiddim a-bounce from wall to wall\nDance till the morning, one and all\nSelector, play it one more time\nFeel the bassline, feel the rhyme",
        lyrics_zh: "（為這次示範寫的原創英文歌詞，帶牙買加口語）大意：大家快來，sound system 開得超大聲，手舉起來，我愛這群人；riddim 在牆壁之間彈來彈去，大家一起跳到天亮；selector，再放一次，感受低音、感受押韻。",
        prompt: "dancehall, 1990s Jamaica, digital riddim, punchy syncopated drum machine, heavy bass, energetic deejay toasting with Jamaican accent, party vibes, 100 bpm",
        prompt_zh: "dancehall／1990 年代牙買加／數位 riddim／有力、帶切分音的電子鼓機／重低音／充滿活力、帶牙買加腔的 deejay 說唱／派對氣氛／每分鐘 100 拍",
        takes: [
          { id: "485b421e-c7b4-485e-8878-400c7df187c5", duration: 30.76, bpm: 100.1, key: "F major", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "riddim"] },
          { id: "be994465-5e08-4570-ab19-4aeb0726e63a", duration: 30.4, bpm: 99.7, key: "G major", meter: "4/4", heard: ["song", "male vocals", "bass instrument"] }
        ]
      },
      {
        id: "reggaeton",
        name: "Reggaeton",
        zh: "雷鬼動",
        name_origin: "中文維基的條目叫「雷鬼動」，台灣也常直接說 reggaeton。名字開頭就是 reggae，看得出它和牙買加音樂的關係。是誰最先這樣叫，有不同說法：有人說是 Daddy Yankee 在 1994 年的混音帶裡唱到這個字，也有人說是 DJ Erick 1995 年的專輯名稱。",
        one_liner: "大鼓每拍都踩，小鼓「恰咚恰」地跳，西班牙文的饒舌加上好記的旋律，是今天全世界派對最常放的拉丁音樂。",
        born: [
          "Reggaeton 的源頭在 1980 年代後期的巴拿馬，那裡的歌手開始用西班牙文唱 reggae 和 dancehall。1990 年代初，這股風潮傳到波多黎各，和美國的 hip hop 混在一起。",
          "早期的 reggaeton 是地下音樂，主要靠 DJ Playero、DJ Negro（他的系列叫《The Noise》）等人做的混音卡帶，在店裡或從車上販賣。1995 年，波多黎各警方曾以歌詞太露骨為由，到唱片行查扣這些卡帶，但 reggaeton 反而越來越紅。"
        ],
        listen_for: [
          { title: "dembow 鼓點", text: "大鼓每一拍都踩，小鼓落在錯開的位置，形成「咚—恰咚恰」的招牌節奏。" },
          { title: "又唱又饒舌", text: "歌手用西班牙文一下饒舌、一下唱旋律，副歌通常很好記。" },
          { title: "厚重低音", text: "低音很重、很飽滿，跟著大鼓一起推動身體。" },
          { title: "電子合成器", text: "常有用合成器做的簡單旋律，一直重複，讓人聽一次就記住。" }
        ],
        story: [
          "2004 年，波多黎各歌手 Daddy Yankee 的〈Gasolina〉紅遍全球，一般被認為是第一首國際大熱門的 reggaeton。2017 年，Luis Fonsi 和 Daddy Yankee 合唱的〈Despacito〉（慢慢來）MV 大約三個月（97 天）就破十億次觀看，之後三年多都是 YouTube 上觀看次數最多的影片。",
          "2026 年 2 月，波多黎各歌手 Bad Bunny 的《Debí Tirar Más Fotos》拿下葛萊美「年度專輯」，是史上第一張得到這個獎的西班牙語專輯。一週後，他在美國收視率最高的節目之一：美式足球超級盃的中場秀上演出。"
        ],
        descendants: "Reggaeton 的 dembow 鼓點今天出現在大量流行歌裡，也讓西班牙語歌曲比以前更常登上全世界的排行榜。",
        bpm_range: [85, 100],
        pattern: { bpm: 95, rows: { snare: "...x..x....x..x.", kick: "x...x...x...x..." }, caption: "這就是 dembow。大鼓每拍都有，像穩定的心跳；小鼓每半小節打兩下，故意不落在正拍上，所以整體聽起來是「咚—恰咚恰、咚—恰咚恰」。" },
        vocals: true,
        lyrics: "Sube el volumen, que llegó la fiesta\nToda la noche, nadie se acuesta\nMueve, mueve, siente el tambor\nBailando juntos con mucho calor",
        lyrics_zh: "（為這次示範寫的原創西班牙文歌詞）大意：把音量開大，派對開始了，整晚沒有人要睡；動起來、動起來，感受鼓聲，大家一起熱情地跳舞。",
        prompt: "reggaeton, 2000s Puerto Rico, dembow rhythm, heavy bass, synth melody, rapped and sung male vocal in Spanish, club energy, 95 bpm",
        prompt_zh: "reggaeton／2000 年代波多黎各／dembow 節奏／重低音／合成器旋律／西班牙文男聲，又饒舌又唱／夜店般的能量／每分鐘 95 拍",
        takes: [
          { id: "d26d8468-550e-4186-b15e-e04b75cb3869", duration: 30.36, bpm: 95, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "reggaeton"] },
          { id: "f5ccc70c-ecc8-4a2f-83e1-d708a2f7be01", duration: 29.6, bpm: 94, key: "D minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "reggaeton"] }
        ]
      }
    ],
    pairs: [
      { a: "son_cubano", b: "salsa", difference: "salsa 本來就是從 son 長出來的，所以底下都有 clave。請注意速度和音量：son 比較慢、比較樸素，常聽到 tres 吉他和小小的 bongó；salsa 快很多，有一排很吵的小號和長號、鋼琴不停地繞圈，打擊樂也多了 timbales 和牛鈴，像把 son 開到最大聲。" },
      { a: "samba", b: "bossa_nova", difference: "bossa nova 是森巴的「安靜版」。森巴有一大群鼓和大合唱，熱鬧得像街頭遊行；bossa nova 幾乎只剩一把吉他和輕聲的歌，鼓用鼓刷輕輕刷，和弦帶著爵士味，像在耳邊說悄悄話。" },
      { a: "ska", b: "reggae", difference: "兩個的吉他都打在反拍「恰、恰」，所以很像。請注意速度和低音：ska 比較快、一蹦一蹦，銅管很熱鬧，低音像在散步；reggae 慢很多、很放鬆，低音又厚又會唱旋律，鼓常常把第 1 拍空掉（one drop）。" },
      { a: "dancehall", b: "reggaeton", difference: "reggaeton 的鼓點就是從 dancehall 來的，所以兩個都很適合派對。最容易的分法是聽語言：dancehall 用帶著牙買加腔的英語和方言說唱；reggaeton 用西班牙文。另外，reggaeton 幾乎首首都是同一種 dembow 鼓點，dancehall 的 riddim 則變化比較多。" },
      { a: "cumbia", b: "bachata", difference: "兩個都是用西班牙文唱的拉丁舞曲。請注意主角樂器：cumbia 常由手風琴拉旋律，加上刮器「唰唰」刮出兩拍一組的搖擺，氣氛開朗；bachata 的主角是高音吉他一顆一顆地彈，加上金屬刮器「擦擦」，歌詞多半在唱心碎和思念。" }
    ]
  }
;
