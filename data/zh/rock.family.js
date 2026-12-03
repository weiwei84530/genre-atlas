// Rock family data for the genre listening guide (index.html renders whatever is in window.FAMILIES).
// Drafted 2026-12-02 by a research agent for junior-high readers (no music background); facts were
// web-checked, and claims resting on one source or on oral history are worded with hedges such as "reportedly" or "the usual story is that".
// `takes`, `compare.note`, `compare.takes` and `rhythms[].clips` hold placeholders (__TAKES__ / __NOTE__ /
// __LOOP__) that a script fills in later with the generated Suno clips and their analysis.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
(window.FAMILIES = window.FAMILIES || {}).rock =
  {
    id: "rock",
    name: "搖滾樂",
    en: "Rock",
    tagline: "電吉他、鼓和大聲唱出來的年輕人音樂",
    intro: [
      "搖滾是一大家子的音樂。它們的共同點是：通常由一個小樂團演奏，主角是插電的電吉他，加上電貝斯和一套鼓，聲音直接、大聲，常常帶著年輕人的熱情和不服氣。",
      "故事要從 1950 年代的美國說起。當時黑人音樂裡的 rhythm and blues（節奏藍調，簡稱 R&B，一種節奏強烈、適合跳舞的黑人流行音樂）和白人的鄉村音樂混在一起，長出了 rock and roll。Elvis Presley（貓王）、Chuck Berry 這些歌手讓全美國的青少年為它瘋狂。",
      "1960 年代，搖滾往兩個方向擴散。在美國加州，有人把電吉他泡在回音裡，做出衝浪音樂；在英國，The Beatles（披頭四）等樂團把美國搖滾學起來、再改造，1964 年反過來紅回美國，這叫「英倫入侵」。接著樂團們開始在錄音室裡做實驗，長出了迷幻搖滾。",
      "1970 年代，搖滾越長越大：有人把吉他開得更大聲，變成硬式搖滾；有人寫出又長又複雜、像交響曲一樣的前衛搖滾。也有年輕人覺得這些都太浮誇了，於是用三個和弦、又快又吵的龐克搖滾反擊，之後又有人把龐克變得更冷、更有實驗性，成了後龐克。",
      "1990 年代初，美國西雅圖的油漬搖滾讓地下樂團衝上排行榜第一名；2000 年代，紐約和英國的年輕樂團又帶起一波獨立搖滾熱潮。這一頁的十種曲風，就是這棵家族樹上的十根枝幹。"
    ],
    terms: [
      { term: "electric guitar & amplifier", zh: "電吉他與音箱", explain: "電吉他本身聲音很小，要插線接到音箱（amplifier，簡稱 amp）才會變大聲。音箱就像吉他的擴音喇叭，搖滾樂的大部分聲音都是從這裡出來的。" },
      { term: "distortion", zh: "破音／失真", explain: "把音箱或效果器的音量推到「爆掉」，吉他聲就會變得粗粗的、沙沙的、像在咆哮。本來是一種「壞掉」的聲音，後來卻成了搖滾最招牌的聲音。" },
      { term: "riff", zh: "反覆樂句", explain: "一小段很好記、一再重複的吉他旋律，通常一聽就知道是哪首歌。就像一首歌的「口頭禪」。" },
      { term: "power chord", zh: "強力和弦", explain: "只用兩、三個音組成的簡單和弦，手指很好按。它配上破音聽起來又厚又有力，不會糊成一團，所以硬式搖滾和龐克都超愛用。" },
      { term: "drum kit", zh: "爵士鼓／鼓組", explain: "一個鼓手同時打的一整組鼓。最重要的三樣是：腳踩的大鼓（kick，「咚」）、清脆的小鼓（snare，「啪」），和兩片疊在一起的小銅鈸 hi-hat（「次、次」）。台灣習慣叫它「爵士鼓」，但搖滾也是用它。" },
      { term: "backbeat", zh: "反拍重音", explain: "把小鼓的「啪」用力打在第 2 拍和第 4 拍。你跟著搖滾歌拍手時，自然會拍在這兩拍上，這就是 backbeat，它是搖滾節奏的骨架。" },
      { term: "12-bar blues", zh: "十二小節藍調", explain: "一種從藍調來的歌曲架構：一段剛好 12 小節，和弦照固定的順序換，唱完一段又從頭再來。很多早期搖滾歌都是照這個「公式」寫的。" },
      { term: "reverb", zh: "殘響／回音效果", explain: "讓聲音聽起來像在大浴室或山洞裡，餘音會「嗡——」地拖一下才消失。衝浪音樂就是把吉他泡在大量的 reverb 裡。" },
      { term: "solo", zh: "獨奏", explain: "歌曲中間，某一個樂手（通常是吉他手）站出來單獨表演一段、炫一下技巧，其他人退到後面伴奏。" },
      { term: "verse & chorus", zh: "主歌與副歌", explain: "主歌（verse）負責講故事，每一段歌詞不同；副歌（chorus）是最好記、最常重複、大家會一起唱的那一段。" },
      { term: "time signature", zh: "拍號", explain: "告訴你一小節裡有幾拍。大部分搖滾是 4/4 拍，可以「一、二、三、四」一直數下去；如果是 7/8 拍，數起來會有點卡卡的，像少了半拍。" },
      { term: "DIY", zh: "自己動手做", explain: "Do It Yourself 的縮寫。意思是不等大唱片公司，自己組團、自己錄音、自己印唱片和刊物。這是龐克和獨立搖滾很重要的精神。" }
    ],
    lanes: [
      { id: "blues_rnb", label: "Blues／R&B", start: 1940, parent: null },
      { id: "rock_and_roll", label: "Rock and Roll", start: 1951, parent: "blues_rnb" },
      { id: "surf_rock", label: "Surf Rock", start: 1961, parent: "rock_and_roll" },
      { id: "garage_rock", label: "Garage Rock", start: 1963, parent: "rock_and_roll" },
      { id: "british_invasion", label: "British Invasion", start: 1964, parent: "rock_and_roll" },
      { id: "hard_rock", label: "Hard Rock", start: 1964, parent: "british_invasion" },
      { id: "psychedelic_rock", label: "Psychedelic Rock", start: 1965, parent: "british_invasion" },
      { id: "progressive_rock", label: "Progressive Rock", start: 1967, parent: "psychedelic_rock" },
      { id: "punk_rock", label: "Punk Rock", start: 1974, parent: "garage_rock" },
      { id: "post_punk", label: "Post-Punk", start: 1977, parent: "punk_rock" },
      { id: "indie_rock", label: "Indie Rock", start: 1980, parent: "post_punk" },
      { id: "grunge", label: "Grunge", start: 1985, parent: "punk_rock" }
    ],
    timeline: [
      { year: 1951, lane: "rock_and_roll", title: "〈Rocket 88〉", text: "Jackie Brenston 與 Ike Turner 的樂團在 Memphis 錄下〈Rocket 88〉，製作人是 Sam Phillips。它常被稱為「最早的搖滾唱片之一」，不過「哪一首才是第一首」至今仍有爭論。" },
      { year: 1954, lane: "rock_and_roll", title: "貓王的第一張唱片", text: "19 歲的 Elvis Presley 在 Memphis 的 Sun Records（太陽唱片）錄下〈That's All Right〉，後來成為第一位搖滾超級巨星。" },
      { year: 1955, lane: "rock_and_roll", title: "搖滾第一次登上榜首", text: "Bill Haley & His Comets 的〈Rock Around the Clock〉因為被電影《Blackboard Jungle》（黑板叢林）當主題曲，在 7 月 9 日登上 Billboard 銷售榜第一名，連霸 8 週，是第一首拿下美國流行榜冠軍的搖滾歌。" },
      { year: 1962, lane: "surf_rock", title: "〈Misirlou〉", text: "被稱為「衝浪吉他之王」的 Dick Dale 發行〈Misirlou〉。這首改編自東地中海民謠的曲子，後來因為 1994 年電影《黑色追緝令》（Pulp Fiction）又紅了一次。" },
      { year: 1964, lane: "british_invasion", title: "披頭四上美國電視", text: "2 月 9 日，The Beatles 第一次上美國電視節目《The Ed Sullivan Show》，據統計約 7,300 萬人收看。同年 4 月初，他們一口氣包辦 Billboard Hot 100 單曲榜前五名。" },
      { year: 1964, lane: "hard_rock", title: "被割破的音箱", text: "英國樂團 The Kinks 發行〈You Really Got Me〉。吉他手 Dave Davies 用刀片把音箱喇叭割破，做出粗糙的破音吉他。這首歌常被認為是硬式搖滾、甚至重金屬的老祖先之一。" },
      { year: 1967, lane: "psychedelic_rock", title: "愛之夏與《Sgt. Pepper》", text: "披頭四發行充滿錄音室實驗的專輯《Sgt. Pepper's Lonely Hearts Club Band》。同一個夏天，大批年輕人湧進美國舊金山，這個夏天被稱為「Summer of Love」（愛之夏）。" },
      { year: 1969, lane: "progressive_rock", title: "前衛搖滾的起點", text: "英國樂團 King Crimson 發行第一張專輯《In the Court of the Crimson King》，大量使用 Mellotron（美樂特朗，一種會播放預錄弦樂聲的鍵盤），常被當作前衛搖滾的起點。" },
      { year: 1971, lane: "hard_rock", title: "湖上的煙", text: "12 月 4 日，瑞士 Montreux 的賭場在一場演唱會中失火。英國樂團 Deep Purple 剛好在附近，看著濃煙飄過日內瓦湖，寫出了〈Smoke on the Water〉，它的吉他 riff 成為史上最有名的 riff 之一。" },
      { year: 1973, lane: "progressive_rock", title: "賴在榜上的專輯", text: "Pink Floyd 發行《The Dark Side of the Moon》。它在美國 Billboard 200 專輯榜上曾經連續待了大約 11 年（1976 到 1988 年），進進出出至今累積將近 1,000 週，是這個榜單的最長紀錄。" },
      { year: 1976, lane: "punk_rock", title: "雷蒙斯首張專輯", text: "紐約樂團 Ramones 在 4 月發行第一張專輯。歌又短又快，大多只有兩分鐘左右，替龐克定下了基本樣子。" },
      { year: 1977, lane: "punk_rock", title: "龐克在英國爆發", text: "英國女王登基 25 週年這年，Sex Pistols（性手槍）發行嘲諷王室的〈God Save the Queen〉，被 BBC 禁播，卻衝到英國官方單曲榜第 2 名。這一年龐克在英國變成全國話題。" },
      { year: 1979, lane: "post_punk", title: "《Unknown Pleasures》", text: "英國曼徹斯特樂團 Joy Division 發行第一張專輯《Unknown Pleasures》，冰冷的聲音和走在前面的貝斯旋律，成為後龐克的代表作。" },
      { year: 1992, lane: "grunge", title: "把麥可傑克森擠下榜首", text: "1 月，Nirvana 的專輯《Nevermind》擠下 Michael Jackson 的《Dangerous》，登上 Billboard 200 第一名。一個西雅圖地下樂團登頂，象徵油漬搖滾正式衝進主流。" },
      { year: 2001, lane: "indie_rock", title: "《Is This It》", text: "紐約樂團 The Strokes 發行第一張專輯《Is This It》，英國音樂雜誌 NME 給它滿分。它帶起 2000 年代的「車庫搖滾復興」，影響了後來的 Arctic Monkeys 等樂團。" },
      { year: 2021, lane: "hard_rock", title: "搖滾拿下歐洲歌唱大賽", text: "義大利搖滾樂團 Måneskin 以〈Zitti e buoni〉贏得 Eurovision（歐洲歌唱大賽），是 2006 年以來第一首奪冠的搖滾歌，讓很多年輕人重新注意到搖滾樂團。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "搖滾的聲音主要靠兩樣東西撐起來：鼓組打出的節奏，和電吉他的聲音。下面有兩種鼓的節奏、兩種吉他的聲音，先把它們聽熟，後面的曲風就比較容易分辨。",
    rhythms: [
      {
        id: "rock_beat",
        term: "rock beat",
        zh: "基本搖滾節奏",
        meaning: "大鼓打在第 1、3 拍，小鼓打在第 2、4 拍，hi-hat 每半拍「次」一下。聽起來就是「咚、啪、咚、啪」，幾乎所有搖滾歌都是從這個節奏變化出來的。",
        pattern: { bpm: 120, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x......." }, caption: "最下面的大鼓落在第 1、3 拍，中間的小鼓落在第 2、4 拍（這就是 backbeat），最上面的 hi-hat 平均地一路打下去。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["b297625b-0fd0-40bf-8c8c-09b597ec7e86", "8de42b0b-ff15-49dd-aa0e-48449a78f953"]
      },
      {
        id: "power_chords",
        term: "power chords",
        zh: "強力和弦",
        meaning: "這段只有破音電吉他，沒有鼓。請注意吉他聲：它不是一顆一顆的清脆音符，而是又厚又粗、像引擎在吼的「轟——」。這就是強力和弦加上破音，硬式搖滾、龐克、油漬搖滾都靠它撐起整首歌。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["790a2e86-3377-48f9-9e69-849d67b2a236", "2784ee23-376d-4fc0-985e-fbebfc426ef9"]
      },
      {
        id: "punk_beat",
        term: "punk beat",
        zh: "龐克快拍",
        meaning: "骨架和基本搖滾節奏差不多，但速度快很多，大約每分鐘 180 拍，而且從頭到尾幾乎不停、不變花樣，一路往前衝。簡單、快、有力，就是龐克要的感覺。",
        pattern: { bpm: 180, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.........x....." }, caption: "這是常見的一種龐克打法：小鼓一樣在第 2、4 拍，大鼓打在第 1 拍和第 3 拍的後半拍。格子看起來不密，但速度是 180 BPM，比上面的基本搖滾節奏快了一半。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["dd8f08f6-030c-4b3d-85ba-3d00004d2de0", "42d01162-d354-41a3-962a-1ac9ec3665fa"]
      },
      {
        id: "jangle_guitar",
        term: "jangle guitar",
        zh: "叮噹吉他",
        meaning: "這段只有乾淨（不破音）的十二弦電吉他。十二弦吉他每個音都有兩條弦一起響，所以聲音特別亮，像一串鈴鐺「叮叮噹噹」。1964 年披頭四的 George Harrison 在電影《A Hard Day's Night》裡彈這種吉他，美國樂團 The Byrds 看了也跟著用，後來成了 1960 年代和獨立搖滾的招牌聲音。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["a6ff2d83-197e-4159-a197-892307440f07", "599dd068-2b58-4e27-9e4b-3276012769a1"]
      }
    ],
    genres: [
      {
        id: "rock_and_roll",
        name: "Rock and Roll",
        zh: "早期搖滾樂",
        name_origin: "要小心兩個很像的名字：中文維基把 rock and roll 這個條目叫「搖滾」，把整個大家族 rock music 叫「搖滾樂」，只差一個字。為了不搞混，中文維基也說 rock and roll 可以叫「早期搖滾樂」，這一頁就用這個名字：「早期搖滾樂」專指 1950 年代那種鋼琴、吉他加強烈反拍的跳舞音樂；「搖滾樂」則是它長大後的整個家族。rock（搖）和 roll（滾）這兩個字在更早的黑人福音、藍調唱片裡就有人用，1951 年起，美國克里夫蘭的電台 DJ Alan Freed 大力用這個詞稱呼這種音樂，讓它流行起來。",
        one_liner: "鋼琴猛敲、吉他叮噹響、小鼓用力打在反拍上，讓 1950 年代的青少年第一次有了「自己的音樂」。",
        born: [
          "Rock and Roll 在 1940 年代末到 1950 年代初的美國誕生，一般認為源頭在美國南方。它把黑人的 rhythm and blues 和白人的鄉村音樂混在一起，節奏更強、更適合跳舞。",
          "1954 年，Elvis Presley 在 Memphis 的 Sun Records 錄下第一張唱片，後來成為第一位搖滾超級巨星。黑人歌手兼吉他手 Chuck Berry 則寫出〈Johnny B. Goode〉（1958）這類歌，他的吉他開場影響了後來無數的吉他手。"
        ],
        listen_for: [
          { title: "用力的反拍", text: "小鼓重重地打在第 2、4 拍，讓人忍不住想拍手、扭腰。" },
          { title: "叮噹的電吉他", text: "電吉他聲音明亮、帶點彈跳，還沒有後來那麼粗的破音。" },
          { title: "猛敲的鋼琴", text: "鋼琴常常快速地連敲和弦，或是從高音一路刷下來，非常熱鬧。" },
          { title: "拍打的低音大提琴", text: "貝斯手常用一把直立的低音大提琴，邊彈邊把弦拍在琴身上，發出「啪噠啪噠」的聲音（slap bass）。" }
        ],
        story: [
          "〈Rock Around the Clock〉在 1954 年剛發行時賣得不太好，被當成一張失敗的唱片。",
          "1955 年，電影《Blackboard Jungle》（黑板叢林）拿它當開場曲。電影一上映，這首歌突然爆紅，在 7 月登上 Billboard 銷售榜第一名，成為第一首拿下美國流行榜冠軍的搖滾歌。一部電影，讓全美國的青少年一起聽見了搖滾。"
        ],
        descendants: "Rock and Roll 是整個搖滾家族的源頭。它傳到英國，養大了披頭四那一代樂團；在美國加州，它長出了衝浪音樂；後來的硬式搖滾、龐克，也都在學它那種簡單、直接、充滿能量的感覺。",
        bpm_range: [140, 190],
        vocals: true,
        lyrics: "Well, the drummer's got a hammer and the piano's got a grin\nSaturday is coming, let the party begin\nMy old shoes are tapping on the hardwood floor\nCome on, pretty mama, let's go one time more",
        lyrics_zh: "鼓手敲得起勁、鋼琴彈得開心，星期六到了，派對開始；我的舊鞋在木地板上打拍子，再跳一次吧。（為這個示範另外寫的原創歌詞）",
        prompt: "1950s rock and roll, twangy electric guitar, pounding piano, slap upright bass, strong backbeat, energetic young male vocal, 12-bar form, 165 bpm",
        prompt_zh: "1950 年代 rock and roll／聲音帶點彈跳鼻音的電吉他／猛力敲打的鋼琴／用拍打方式彈的低音大提琴／很強的反拍重音／充滿活力的年輕男聲／十二小節藍調的架構／每分鐘 165 拍",
        takes: [
          { id: "5f808a80-3995-4464-ad7e-2c61058ce614", duration: 30.76, bpm: 170, key: "C major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "blues", "1950s"] },
          { id: "f7ec715d-e845-4653-9394-1ffa5fdcab0d", duration: 29.88, bpm: 171.2, key: "E major", meter: "4/4", heard: ["song", "male vocals", "guitar", "harmonica", "blues", "rock", "surf rock"] }
        ]
      },
      {
        id: "surf_rock",
        name: "Surf Rock",
        zh: "衝浪音樂",
        name_origin: "中文維基的條目叫「衝浪音樂」，也有人叫「衝浪搖滾」，台灣多半直接說英文 surf rock。名字來自衝浪（surf）：這種音樂誕生在美國南加州的海灘文化裡，聽眾很多就是衝浪的年輕人，有人說它的吉他聲是在模仿浪花打過來的感覺。",
        one_liner: "電吉他像被泡在海水裡，嗡嗡地發出回音，還用飛快的速度不停撥弦，像浪一波接一波打過來。",
        born: [
          "衝浪音樂在 1950 年代末到 1960 年代初的美國南加州誕生，最紅的時候大約是 1962 到 1964 年。",
          "開路先鋒是吉他手 Dick Dale 和他的樂團 The Del-Tones。他們在加州 Balboa 海邊的 Rendezvous Ballroom 舞廳演出，每次都吸引幾千名年輕人。Dick Dale 彈得很大聲，常把音箱彈壞，據說他因此和音箱製造商 Leo Fender 合作改良設備。"
        ],
        listen_for: [
          { title: "濕濕的回音", text: "吉他泡在大量的 reverb 裡，每個音後面都拖著「嗡——」的回音，像在水裡。" },
          { title: "飛快的撥弦", text: "吉他手用撥片在同一個音上飛快地來回撥，發出「嗒嗒嗒嗒嗒」連成一片的聲音，這叫 tremolo picking（快速撥弦）。" },
          { title: "常常沒人唱", text: "最典型的衝浪音樂是純演奏，吉他就是主唱。另一派像 The Beach Boys，則加上很多人一起唱的和聲。" },
          { title: "一路往前衝的鼓", text: "鼓打得又快又有勁，像衝浪板一路滑下浪頭。" }
        ],
        story: [
          "Dick Dale 最有名的作品〈Misirlou〉（1962）其實是一首老民謠，在希臘、土耳其和阿拉伯世界都流傳很久。Dick Dale 的家族是黎巴嫩裔，他說小時候聽過叔叔用中東的樂器烏德琴（oud）彈這首曲子。",
          "他把這首民謠改成又快又猛的電吉他版本，成了衝浪音樂的代表作。三十多年後，導演 Quentin Tarantino 在 1994 年的電影《黑色追緝令》（Pulp Fiction）開場用了它，讓新一代觀眾又認識了這首歌。"
        ],
        descendants: "1964 年英倫入侵之後，衝浪音樂的熱潮很快退燒。不過它那種泡在回音裡的吉他聲沒有消失，後來常被用在電影配樂裡，也影響了一些龐克和獨立搖滾樂團。",
        bpm_range: [150, 180],
        vocals: false,
        prompt: "surf rock, early 1960s California, instrumental, twangy electric guitar drenched in spring reverb, fast tremolo picking, driving drums, 170 bpm",
        prompt_zh: "衝浪音樂／1960 年代初的加州／純演奏／帶彈跳鼻音、泡在彈簧殘響（spring reverb，一種用金屬彈簧做出回音的裝置）裡的電吉他／飛快的快速撥弦／一路往前推的鼓／每分鐘 170 拍。（注意：我們要求純演奏，但分析模型在第 1 段聽到了男聲，表示 Suno 還是自己加了人聲；第 2 段才是沒有人聲的純演奏。）",
        takes: [
          { id: "f6a28480-8f02-4769-8707-c51bfadd56bb", duration: 30.76, bpm: 174.9, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "surf rock"] },
          { id: "83f6c92b-3676-4c6d-86dc-118f9abed0ff", duration: 29.56, bpm: 171.4, key: "E major", meter: "4/4", heard: ["instrumental", "no voice", "plucked string", "surf rock"] }
        ]
      },
      {
        id: "british_invasion",
        name: "British Invasion",
        zh: "英倫入侵",
        name_origin: "「英倫入侵」其實不是一種曲風的名字，而是一個歷史事件：1960 年代中期，一大批英國樂團突然在美國爆紅，好像英國「入侵」了美國的排行榜。這些樂團玩的音樂，英國人當時叫它 beat music，中文沒有固定的譯名。",
        one_liner: "吉他叮叮噹噹、好幾個人一起唱和聲、旋律好記又開心，像一群英國男生在對你唱情歌。",
        born: [
          "1950 年代末，英國的年輕人聽著美國的 rock and roll 和 R&B 唱片長大，在利物浦、倫敦等城市組了一大堆樂團，學著彈唱這些美國歌，再慢慢寫出自己的歌。",
          "其中最紅的是來自利物浦的 The Beatles（披頭四）。1964 年他們紅到美國之後，The Rolling Stones（滾石樂團）、The Kinks（奇想樂團）、The Who、The Animals（動物樂團）等英國樂團也一個接一個登上美國排行榜。"
        ],
        listen_for: [
          { title: "叮噹的吉他", text: "電吉他聲音乾淨明亮，兩把吉他常常交錯彈奏，聽起來叮叮噹噹。" },
          { title: "好幾個人一起唱", text: "團員們一起唱出緊密的和聲，或是一個人唱、其他人在後面「yeah, yeah」地回應。" },
          { title: "會唱歌的貝斯", text: "貝斯不只是在底下「咚咚」打拍子，還會彈出自己的小旋律。" },
          { title: "短短的情歌", text: "歌通常只有兩、三分鐘，講的多半是喜歡一個人的心情，副歌一聽就會唱。" }
        ],
        story: [
          "1964 年 2 月 9 日，披頭四第一次上美國電視節目《The Ed Sullivan Show》。據統計，那天晚上大約有 7,300 萬人守在電視機前，是當時美國電視史上收看人數最多的節目之一。",
          "接下來幾個月，美國陷入「披頭四狂熱」（Beatlemania）。到了 4 月初，他們一口氣佔住 Billboard Hot 100 單曲榜的前五名，這是史上第一次有歌手做到。"
        ],
        descendants: "英倫入侵讓美國年輕人也紛紛組團，長出了粗糙的 garage rock（車庫搖滾），後來成了龐克的祖先。英國樂團自己則繼續變化：披頭四走向迷幻搖滾，The Kinks、The Who 的大聲吉他則通往硬式搖滾。",
        bpm_range: [120, 160],
        vocals: true,
        lyrics: "Hey girl, I saw you on the bus today\nYeah, yeah, you smiled and looked away\nWon't you come along and walk with me\nI'll be as happy as a boy can be",
        lyrics_zh: "今天在公車上看到妳，妳笑了一下又轉開頭；願意跟我一起走走嗎？（為這個示範另外寫的原創歌詞）",
        prompt: "1960s British Invasion, beat music, jangly electric guitars, close vocal harmonies, tambourine, melodic bass, catchy, upbeat, young male vocals with British accent, 135 bpm",
        prompt_zh: "1960 年代英倫入侵／beat music／叮噹作響的電吉他／緊密的人聲和聲／鈴鼓／有旋律的貝斯／好記／輕快／帶英國口音的年輕男聲／每分鐘 135 拍",
        takes: [
          { id: "218dd487-24c8-4661-bf1f-e22c7111989b", duration: 30.76, bpm: 135.1, key: "A major", meter: "4/4", heard: ["song", "male vocals", "plucked string", "pop"] },
          { id: "86b7eb6e-7cd2-4bb8-a2ae-b53a90f6eb61", duration: 29.92, bpm: 135.8, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "pop"] }
        ]
      },
      {
        id: "psychedelic_rock",
        name: "Psychedelic Rock",
        zh: "迷幻搖滾",
        name_origin: "psychedelic 這個英文字是 1950 年代一位精神科醫師 Humphry Osmond 造的，原意是「讓心裡的東西顯現出來」，本來用來描述某些會讓人產生幻覺的藥物（在台灣屬於違法、傷害身體的毒品）。後來，人們用它來形容模仿那種如夢似幻感覺的音樂、海報和服裝。中文譯作「迷幻搖滾」。",
        one_liner: "像走進一場顏色會融化的夢：風琴打轉、吉他嗡嗡響、聲音還會倒著播放。",
        born: [
          "迷幻搖滾在 1960 年代中期的美國和英國誕生。美國舊金山有一群樂團，英國則有披頭四、Pink Floyd 等樂團，都開始嘗試讓音樂聽起來像一場奇幻的夢。",
          "他們從各種地方找新聲音：印度的音樂和樂器西塔琴（sitar）、錄音室裡的各種剪接把戲，還有被效果器扭曲的吉他聲。1967 年，大批年輕人湧進舊金山，這個夏天被稱為「愛之夏」，迷幻搖滾就是那時的背景音樂。"
        ],
        listen_for: [
          { title: "打轉的風琴", text: "電風琴的聲音像在旋轉、一陣一陣地晃，把整首歌包起來。" },
          { title: "毛毛的吉他", text: "吉他經過 fuzz（一種效果器）處理，聲音變得毛茸茸、嗡嗡的，像一群蜜蜂。" },
          { title: "印度的味道", text: "常有西塔琴，或是一個一直持續不斷的低音（drone，持續音），帶來異國的感覺。" },
          { title: "倒著播的聲音", text: "有些聲音是把錄音帶倒過來播放的，聽起來怪怪的、像在吸氣，耳朵很難猜到下一個音。" }
        ],
        story: [
          "1965 年，披頭四的 George Harrison 在〈Norwegian Wood〉裡彈了西塔琴，常被認為是最早把這種印度樂器放進搖滾錄音的例子之一。",
          "1966 年，他們錄〈Tomorrow Never Knows〉時玩得更大：把好幾段錄音帶剪成一圈一圈的循環（tape loop），一邊播一邊混進歌裡；還把主唱 John Lennon 的聲音送進一個會旋轉的喇叭，讓歌聲聽起來飄來飄去。錄音室從此變成一件「樂器」。"
        ],
        descendants: "迷幻搖滾那些又長又自由的即興演奏，加上越來越複雜的編曲，直接通往了前衛搖滾；它的大聲吉他和效果器，也影響了硬式搖滾。2010 年代起，又有不少獨立樂團重新玩起迷幻的聲音。",
        bpm_range: [80, 130],
        vocals: true,
        lyrics: "Colors melting in the afternoon sky\nClocks are swimming as the clouds roll by\nFollow the river through a door in the wall\nEverything is nothing, nothing is all",
        lyrics_zh: "午後天空的顏色在融化，時鐘在雲間游泳；跟著河流穿過牆上的門，一切都是空，空就是一切。（為這個示範另外寫的原創歌詞）",
        prompt: "psychedelic rock, 1967, swirling organ, fuzz guitar, sitar drone, backwards tape effects, dreamy echoing male vocal, trippy, 100 bpm",
        prompt_zh: "迷幻搖滾／1967 年／打轉的風琴／fuzz 毛毛的吉他／西塔琴的持續音／把錄音帶倒著播的效果／像在做夢、帶回音的男聲／如夢似幻、怪怪的感覺／每分鐘 100 拍",
        takes: [
          { id: "7c1dfe28-ee73-42a1-983d-0c97fb465121", duration: 28.76, bpm: 99.9, key: "C major", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock"] },
          { id: "952f9d88-f7cf-489c-943b-5f400a0024ec", duration: 30.76, bpm: 100.7, key: "C major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] }
        ]
      },
      {
        id: "hard_rock",
        name: "Hard Rock",
        zh: "硬式搖滾",
        name_origin: "中文維基的條目叫「硬式搖滾」，也有人叫「硬搖滾」或「重搖滾」。hard 是「硬、猛」的意思，指的是比一般搖滾更大聲、更粗、更有衝擊力的聲音。",
        one_liner: "吉他破音轟轟作響、鼓打得像打雷、主唱扯開嗓子高聲吶喊，整首歌像一台全速前進的重型機車。",
        born: [
          "硬式搖滾在 1960 年代中期的英國和美國，從藍調搖滾（blues rock，把藍調用大聲的電吉他來彈）、車庫搖滾和迷幻搖滾裡長出來。",
          "1970 年代它成為主流，代表樂團有英國的 Led Zeppelin（齊柏林飛船）、Deep Purple（深紫色樂團），以及澳洲的 AC/DC 等。它的特色是大音量的音箱和破音的電吉他。"
        ],
        listen_for: [
          { title: "粗粗的吉他 riff", text: "一段破音的吉他 riff 一再重複，像整首歌的招牌，很多人一聽前奏就認得。" },
          { title: "強力和弦", text: "吉他大量用 power chord，聲音又厚又有力。" },
          { title: "高亢的主唱", text: "主唱常常把聲音拉到很高，像在吶喊或哭叫。" },
          { title: "炫技的吉他獨奏", text: "歌曲中段，吉他手會來一段又快又華麗的 solo。" }
        ],
        story: [
          "1971 年 12 月 4 日，瑞士 Montreux 的一間賭場正在舉辦演唱會，台下有人發射信號彈，整棟建築燒了起來。英國樂團 Deep Purple 那時剛好在當地準備錄音，從附近看著濃煙飄過日內瓦湖面。",
          "團員把這一幕寫成了歌，就是〈Smoke on the Water〉（湖上的煙）。歌裡那段只有幾個音的吉他 riff，簡單到初學者也彈得出來，後來成了史上最有名的吉他 riff 之一。"
        ],
        descendants: "硬式搖滾越來越重、越來越快，在 1970 年代長出了重金屬（heavy metal）。1980 年代，它和流行音樂結合，出現了很多愛留長髮、穿緊身褲的華麗樂團。1990 年代的油漬搖滾也受到它的影響。",
        bpm_range: [90, 140],
        pattern: { bpm: 125, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x......." }, caption: "這就是最基本的搖滾鼓：大鼓在第 1、3 拍，小鼓在第 2、4 拍，hi-hat 平均地打。硬式搖滾的鼓不一定花俏，重點是每一下都打得很重、很大聲。這是簡化的典型範例，實際的歌會再加上各種變化。" },
        vocals: true,
        lyrics: "Engine screaming down the open road\nThunder rolling, got a heavy load\nTurn it up, let the speakers blow\nWe came to rock, so here we go!",
        lyrics_zh: "引擎在大路上尖叫、雷聲滾滾，把音量開到最大，我們來搖滾了！（為這個示範另外寫的原創歌詞）",
        prompt: "1970s hard rock, loud distorted guitar riff, power chords, pounding drums, heavy bass, high wailing male vocal, guitar solo, 125 bpm",
        prompt_zh: "1970 年代硬式搖滾／很大聲的破音吉他 riff／強力和弦／重重敲打的鼓／厚重的貝斯／高亢吶喊的男聲／吉他獨奏／每分鐘 125 拍",
        takes: [
          { id: "55736b23-df54-4bcc-b5d0-15888b3c7d7c", duration: 30.76, bpm: 125.6, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] },
          { id: "8fc8f458-41ab-482e-b617-63d00341916f", duration: 30.76, bpm: 125.6, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "hard rock", "glam metal"] }
        ]
      },
      {
        id: "progressive_rock",
        name: "Progressive Rock",
        zh: "前衛搖滾",
        name_origin: "英文 progressive 是「進步的、往前走的」意思，中文維基譯作「前衛搖滾」，常簡稱 prog。意思是想讓搖滾「進步」，不再只是三分鐘的情歌，而是像古典音樂那樣又長、又複雜、又有野心。",
        one_liner: "一首歌可以長達十幾分鐘，拍子數起來卡卡的，鍵盤和吉他輪流炫技，像一部搖滾版的交響曲。",
        born: [
          "前衛搖滾在 1960 年代中後期的英國誕生，最紅的時候是 1970 年代初。大部分樂團來自歐洲，特別是英國。",
          "代表樂團有 King Crimson、Yes、Genesis、Pink Floyd、Emerson, Lake & Palmer 等。他們從古典音樂、爵士樂裡借來很多點子，把搖滾變得像在演奏一部大型作品。"
        ],
        listen_for: [
          { title: "卡卡的拍子", text: "常用 7/8 這類少見的拍號，跟著數「一、二、三、四」會數不下去。" },
          { title: "像弦樂團的鍵盤", text: "常聽到 Mellotron（美樂特朗）：一種按下去就會播放預先錄好的弦樂、合唱聲的鍵盤，聲音有點舊舊的、很夢幻。" },
          { title: "合成器獨奏", text: "鍵盤手會用合成器（用電路做出聲音的樂器）來一段又快又長的 solo，跟吉他手互相較勁。" },
          { title: "一首歌好幾段", text: "曲子常常分成好幾個段落，速度、拍子和氣氛一變再變，像在聽一個長篇故事。" }
        ],
        story: [
          "1969 年，King Crimson 發行第一張專輯《In the Court of the Crimson King》。專輯裡大量使用 Mellotron，營造出像交響樂團一樣壯闊的聲音，常被當作前衛搖滾正式開始的作品。",
          "1973 年，Pink Floyd 的《The Dark Side of the Moon》更是賣到嚇人：它在美國 Billboard 200 專輯榜上曾經連續待了大約 11 年（1976 到 1988 年），加上其他時候進進出出，累積將近 1,000 週，是這個榜的最長紀錄。"
        ],
        descendants: "1970 年代後期，龐克興起，前衛搖滾被很多年輕人嫌太浮誇，熱潮退去。不過它沒有消失，後來的 progressive metal（前衛金屬）和一些實驗性的搖滾樂團，都繼承了它複雜的拍子和長篇的結構。",
        vocals: false,
        prompt: "progressive rock, 1970s, instrumental, odd time signature 7/8, Mellotron, analog synthesizer solo, complex shifting sections, virtuosic guitar and organ, symphonic, epic",
        prompt_zh: "前衛搖滾／1970 年代／純演奏／少見的 7/8 拍／Mellotron 鍵盤／類比合成器獨奏／複雜、不斷轉換的段落／技巧高超的吉他和風琴／像交響樂／壯闊。（注意：這兩段不太像典型的前衛搖滾。第 1 段被分析模型標成爵士（jazz），量到的拍子是 3/4 而不是我們要的 7/8，另一個聽音模型也覺得它比較像爵士融合（jazz fusion，把爵士和搖滾混在一起的音樂）；第 2 段被同一個分析模型標成有男聲的流行樂，但另一個聽音模型說它沒有人聲、比較像前衛搖滾：兩台機器意見不一樣，請自己聽聽看。想聽真正的前衛搖滾，請聽下面的代表作。）",
        takes: [
          { id: "b219a6a4-2583-41ec-9f5d-6f805b41ea45", duration: 29.64, bpm: 134.5, key: "E minor", meter: "3/4", heard: ["instrumental", "no voice", "keyboard", "jazz", "smooth jazz"] },
          { id: "1b7bb472-9ac9-4a9f-a1da-fb9c5e7f7c11", duration: 30.76, bpm: 134.2, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "pop"] }
        ]
      },
      {
        id: "punk_rock",
        name: "Punk Rock",
        zh: "龐克搖滾",
        name_origin: "中文維基譯作「龐克搖滾」，常簡稱「龐克」。punk 在英文俚語裡原本有「小混混、沒出息的傢伙」的意思。1970 年代初，美國的樂評開始用 punk rock 來形容 1960 年代那些粗糙的車庫樂團，後來這個名字就被這種音樂接收了。",
        one_liner: "三個和弦、超快速度、扯開喉嚨大吼，兩分鐘就唱完，好像在說：「誰都可以組團！」",
        born: [
          "龐克在 1970 年代中期的美國、英國和澳洲誕生。當時很多搖滾樂團的歌越來越長、技巧越來越炫，有些年輕人覺得這樣太浮誇、離自己太遠了。",
          "在紐約，Ramones（雷蒙斯）等樂團寫出又短又快的歌；在倫敦，Sex Pistols（性手槍）、The Clash（衝擊樂隊）也跟著組成。他們的精神是 DIY：不用等大唱片公司，自己錄、自己發行。"
        ],
        listen_for: [
          { title: "又快又短", text: "速度很快，常常一首歌只有兩分鐘左右，沒有長長的前奏和獨奏。" },
          { title: "電鋸般的吉他", text: "吉他用簡單的 power chord 一路猛刷，聲音粗得像電鋸在鋸木頭。" },
          { title: "用吼的", text: "主唱不太在乎唱得準不準，而是帶著不屑和憤怒大聲吼出來。" },
          { title: "粗糙的錄音", text: "錄音常常很陽春、很粗糙（lo-fi，低傳真），反而顯得真實、有勁。" }
        ],
        story: [
          "1977 年 1 月，英國一本手工影印的龐克刊物（fanzine，樂迷自己做的小雜誌）《Sideburns》畫了三個吉他和弦的按法，旁邊寫著大意是：「這是一個和弦，這是另一個，這是第三個，現在去組個樂團吧。」",
          "這句話後來常被誤以為出自另一本更有名的刊物《Sniffin' Glue》，但不管出處，它都說中了龐克的精神：音樂不是只有高手才能玩，只要會三個和弦，你也可以站上舞台。"
        ],
        descendants: "龐克之後分出更快、更兇的 hardcore punk（硬蕊龐克），也讓一批想做實驗的樂手長出了後龐克。1990 年代，Green Day、The Offspring、Blink-182 等樂團帶著旋律更好記的 pop punk（流行龐克）重回主流。",
        bpm_range: [130, 200],
        pattern: { bpm: 180, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.........x....." }, caption: "這是常見的一種龐克打法：小鼓在第 2、4 拍，大鼓在第 1 拍和第 3 拍的後半拍。看起來跟基本搖滾鼓很像，但速度是 180 BPM，快得多，而且從頭到尾幾乎不換花樣。" },
        vocals: true,
        lyrics: "One, two, three, four!\nBored of the telly, bored of this town\nNothing to do, gonna shout it loud\nNo more rules, no more school\nWe don't care if we look like fools",
        lyrics_zh: "一、二、三、四！看電視好無聊、這個小鎮好無聊，沒事做就大聲吼出來；不要規矩、不要上學，看起來像傻瓜也無所謂。（為這個示範另外寫的原創歌詞）",
        prompt: "1977 punk rock, fast and raw, three power chords, buzzsaw guitar, shouted sneering male vocal, simple driving drums, lo-fi, 180 bpm",
        prompt_zh: "1977 年的龐克搖滾／又快又粗糙／三個強力和弦／像電鋸一樣的吉他／帶著不屑大吼的男聲／簡單、一路往前推的鼓／低傳真、陽春的錄音／每分鐘 180 拍",
        takes: [
          { id: "1b9ea64a-2e09-4190-b03f-6976429a39ac", duration: 30.44, bpm: 188.5, key: "E major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "surf rock"] },
          { id: "38fb6c42-ef05-43c2-bd7d-806a4440a790", duration: 28.8, bpm: 199.8, key: "E major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "punk rock",
          note: "這兩段只給了「punk rock」兩個字，量到的速度大約每分鐘 177 到 182 拍，其中一段被分析模型標出 punk。上面寫得很詳細的版本更快（大約 189 到 200 拍），但只被標成 rock。兩種寫法都做出了又快又吵的搖滾樂；分析模型分不太出龐克和一般搖滾，要靠你自己聽歌有多短、多直接。",
          takes: [
          { id: "cfae399b-c426-4fc5-af50-6c2e8c502c6a", duration: 29.96, bpm: 177, key: "E major", meter: "4/4", heard: ["song", "male vocals", "guitar", "punk"] },
          { id: "ec7494f6-1d6b-482c-81ad-0a60033645f0", duration: 28.92, bpm: 182, key: "A major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] }
        ]
        }
      },
      {
        id: "post_punk",
        name: "Post-Punk",
        zh: "後龐克",
        name_origin: "post 是「在……之後」的意思，post-punk 就是「龐克之後」的音樂，中文維基譯作「後龐克」。它和同時期比較流行、比較好入口的 new wave（新浪潮）常被放在一起講，兩者界線很模糊。",
        one_liner: "貝斯旋律走在最前面，吉他冷冷地刮著，鼓像機器一樣精準，主唱用低沉又事不關己的聲音唱著城市的寂寞。",
        born: [
          "後龐克在 1977 年左右的英國出現，跟龐克幾乎同時興起。這些樂手喜歡龐克的能量和 DIY 精神，但不想一直重複三個和弦。",
          "他們從 funk、電子音樂、爵士、舞曲，甚至電影和文學裡找靈感，做出更冷、更有實驗性的聲音。代表樂團有英國曼徹斯特的 Joy Division、Siouxsie and the Banshees、The Cure，以及美國的 Talking Heads 等。"
        ],
        listen_for: [
          { title: "貝斯當主角", text: "貝斯常常彈出清楚的旋律，聲音放在最前面，反而是吉他退到旁邊。" },
          { title: "有稜有角的吉他", text: "吉他不太用厚重的破音，而是乾淨、尖銳、一下一下刮出來的短句。" },
          { title: "機器般的鼓", text: "鼓打得很緊、很規律，有時候乾脆用鼓機，聽起來冷冷的。" },
          { title: "冷淡的低音人聲", text: "主唱常用低沉的嗓音，好像在旁觀、不帶太多情緒地唱。" }
        ],
        story: [
          "1979 年，Joy Division 發行第一張專輯《Unknown Pleasures》。貝斯手 Peter Hook 常在比較高的音域彈出旋律，讓貝斯像主唱一樣被聽見，他也因此被認為是最有影響力的貝斯手之一。",
          "Joy Division 解散後，其餘團員組成了 New Order，把後龐克和電子舞曲結合。他們 1983 年的〈Blue Monday〉，常被稱為英國史上賣得最好的 12 吋單曲唱片。"
        ],
        descendants: "後龐克長出了哥德搖滾（gothic rock）、工業音樂，也是 1980 年代另類搖滾和獨立搖滾的重要源頭。2000 年代，Interpol、Franz Ferdinand 等樂團又帶起一波「後龐克復興」。",
        bpm_range: [110, 170],
        vocals: true,
        lyrics: "Neon signs in the pouring rain\nEmpty platform, the last night train\nStatic voices on the radio\nTell me, where did everybody go",
        lyrics_zh: "大雨中的霓虹燈、空蕩蕩的月台和最後一班夜車，收音機裡只有雜訊，大家都去哪裡了？（為這個示範另外寫的原創歌詞）",
        prompt: "post-punk and new wave, 1980, driving melodic bassline up front, angular clean guitar, tight mechanical drums, cold synthesizer, detached baritone male vocal, 150 bpm",
        prompt_zh: "後龐克和新浪潮／1980 年／放在最前面、一路往前推的旋律貝斯／有稜有角的乾淨吉他／緊湊、像機器的鼓／冰冷的合成器／冷淡的低沉男中音／每分鐘 150 拍",
        takes: [
          { id: "1f6cdbad-91e9-4017-ac29-6f7940d212b7", duration: 30, bpm: 150, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "post punk"] },
          { id: "268833e2-998c-4217-bb54-c1b99bd05474", duration: 30.76, bpm: 150, key: "B minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "post punk"] }
        ]
      },
      {
        id: "grunge",
        name: "Grunge",
        zh: "油漬搖滾",
        name_origin: "台灣的中文維基譯作「油漬搖滾」，也有人叫「垃圾搖滾」或「頹廢搖滾」，很多人直接說英文 grunge。grunge 在英文裡是「污垢、髒東西」的意思。常見的說法是，西雅圖音樂人 Mark Arm 在 1981 年寫給當地刊物的信裡，用「pure grunge」形容自己樂團的吵雜聲音，後來這個字就被拿來稱呼西雅圖的這種音樂。",
        one_liner: "主歌安靜得像在喃喃自語，副歌突然整個爆開，吉他又髒又厚，主唱用沙啞的聲音喊出心裡的煩悶。",
        born: [
          "油漬搖滾在 1980 年代中期的美國華盛頓州西雅圖一帶誕生，是當地地下樂團圈子的聲音。它把龐克的粗糙和態度，跟硬式搖滾、重金屬的厚重吉他混在一起。",
          "西雅圖的獨立唱片公司 Sub Pop 發行了很多早期作品，也幫忙把「grunge」這個名字推廣出去。代表樂團有 Nirvana、Pearl Jam、Soundgarden、Alice in Chains 等。"
        ],
        listen_for: [
          { title: "安靜再爆開", text: "主歌很安靜、很收斂，到了副歌突然變超大聲，像壓抑很久的情緒一口氣爆發。" },
          { title: "又髒又厚的吉他", text: "吉他破音很重，聲音像泥巴一樣又糊又厚，不追求乾淨漂亮。" },
          { title: "沙啞的嗓音", text: "主唱常用沙啞、痛苦、像在嘶喊的聲音唱歌。" },
          { title: "煩悶的心情", text: "歌詞多半在講焦慮、迷惘、對自己和世界的不滿，很少是開心的情歌。" }
        ],
        story: [
          "1991 年 9 月，Nirvana 發行專輯《Nevermind》，一開始只在 Billboard 專輯榜第 144 名出場。但主打歌〈Smells Like Teen Spirit〉的音樂錄影帶在電視上不停播放，專輯越賣越好。1992 年 1 月，它擠下 Michael Jackson 的《Dangerous》，登上第一名。",
          "主唱 Kurt Cobain 後來在訪問中坦白，寫〈Smells Like Teen Spirit〉時，他其實是想模仿美國樂團 Pixies 那種「先輕柔安靜、再大聲猛烈」的寫法。這種安靜和爆發的強烈對比，成了油漬搖滾最有名的特徵。"
        ],
        descendants: "油漬搖滾讓「另類搖滾」（alternative rock）在 1990 年代變成主流，之後的 post-grunge（後油漬搖滾）樂團繼承了它厚重的吉他，但旋律更好入口。油漬搖滾樂手那種不修邊幅的打扮，也一度被時尚圈拿去模仿。",
        bpm_range: [90, 130],
        vocals: true,
        lyrics: "Rain on the window, grey in my head\nWords I swallowed, things unsaid\nI don't mind, I don't know\nLet it burn, let it go",
        lyrics_zh: "雨打在窗上、腦袋一片灰，吞下去沒說出口的話；我不在乎、我不知道，就讓它燒掉、讓它過去。（為這個示範另外寫的原創歌詞）",
        prompt: "grunge, early 1990s Seattle, sludgy distorted guitars, quiet verse then loud chorus, raspy anguished male vocal, heavy drums, angst, 115 bpm",
        prompt_zh: "油漬搖滾／1990 年代初的西雅圖／像泥漿一樣糊糊的破音吉他／主歌安靜、副歌大聲／沙啞又痛苦的男聲／厚重的鼓／煩悶焦慮的情緒／每分鐘 115 拍",
        takes: [
          { id: "91b895e1-5ad5-404f-8641-b49eb7b5b1bb", duration: 30.76, bpm: 117.9, key: "Gb major", meter: "4/4", heard: ["song", "male vocals", "guitar", "drum kit", "grunge"] },
          { id: "09c71a6a-140d-4118-9ad7-a43c47b91fce", duration: 29.52, bpm: 113.7, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "grunge"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "grunge",
          note: "這兩段只給了「grunge」一個字。四段（包含上面寫得很詳細的兩段）全都被分析模型標成 grunge，表示 Suno 對這個名稱很熟。差別在速度：詳細版量到每分鐘 114 到 118 拍，很穩定；只給名稱的兩段，一段量到約 68、一段量到約 200。這兩個數字很可能是同一種速度被機器「數成一半」或「數成兩倍」，所以 BPM 的量測也只能當參考。",
          takes: [
          { id: "e8726caa-9e6d-475a-bd23-5ee016426b7d", duration: 30, bpm: 67.5, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "grunge"] },
          { id: "c25f3434-040a-4197-91bb-fc01fdd403c5", duration: 29.56, bpm: 199.9, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "grunge"] }
        ]
        }
      },
      {
        id: "indie_rock",
        name: "Indie Rock",
        zh: "獨立搖滾",
        name_origin: "indie 是 independent（獨立）的簡稱。獨立搖滾最早是指由「獨立唱片公司」（不屬於大型唱片集團的小公司）發行的搖滾樂，後來慢慢變成一種聲音和態度的名字。中文維基譯作「獨立搖滾」，也列出「硬地搖滾」這個譯名。",
        one_liner: "吉他乾淨又互相交錯、鼓打得俐落、主唱一副酷酷懶懶的樣子，聽起來像一群朋友在車庫裡隨性又帥氣地玩音樂。",
        born: [
          "獨立搖滾在 1980 年代初的英國和美國出現。這些樂團多半跟獨立唱片公司簽約，甚至不簽約，自己發行作品，延續了龐克的 DIY 精神。",
          "1986 年，英國音樂雜誌 NME 發行了一卷收錄獨立樂團的錄音帶合輯《C86》，常被當作英國 indie pop（獨立流行）的起點。2000 年代初，紐約的 The Strokes 等樂團帶起「車庫搖滾復興」，讓獨立搖滾再次衝進主流。"
        ],
        listen_for: [
          { title: "交錯的吉他", text: "兩把吉他常常各彈各的短句，像齒輪一樣互相卡在一起，聲音乾淨又叮噹。" },
          { title: "俐落的鼓", text: "鼓打得緊湊、乾脆，沒有太多花俏的過門。" },
          { title: "酷酷的主唱", text: "主唱常常不刻意飆高音，而是用一種懶懶的、漫不經心的語氣唱。" },
          { title: "故意不修飾", text: "錄音常保留一點粗糙感（lo-fi），聽起來像在小房間或車庫裡錄的，反而很有味道。" }
        ],
        story: [
          "2001 年，The Strokes 發行第一張專輯《Is This It》，英國雜誌 NME 給它 10 分滿分。他們簡單、帥氣、帶點 1960 年代車庫搖滾味道的聲音，影響了後來英國的 Arctic Monkeys、美國的 The Killers 等樂團。",
          "2006 年，英國雪菲爾的年輕樂團 Arctic Monkeys 發行第一張專輯，第一週就賣出約 36 萬張，成為當時英國史上賣得最快的首張專輯。"
        ],
        descendants: "獨立搖滾後來分出很多小支，例如更夢幻的 dream pop、更吵的 noise rock，也和電子音樂混出 indietronica。今天，「indie」常被用來形容不走主流大公司路線、比較有個人風格的音樂。",
        bpm_range: [100, 160],
        vocals: true,
        lyrics: "Saturday night at the corner store\nSame old faces, same old floor\nYou said something, I forgot\nMaybe we're cool, maybe we're not",
        lyrics_zh: "星期六晚上在街角小店，同樣的面孔、同樣的地板；妳說了什麼我忘了，也許我們很好，也許不是。（為這個示範另外寫的原創歌詞）",
        prompt: "2000s indie rock, garage rock revival, jangly interlocking guitars, tight punchy drums, melodic bass, cool laid-back male vocal, lo-fi charm, 150 bpm",
        prompt_zh: "2000 年代獨立搖滾／車庫搖滾復興／叮噹作響、互相交錯的吉他／緊湊有力的鼓／有旋律的貝斯／酷酷、輕鬆的男聲／粗糙低傳真的魅力／每分鐘 150 拍",
        takes: [
          { id: "b0f619f2-6b76-4925-8313-05a1eec9e912", duration: 30.76, bpm: 150, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] },
          { id: "7cd74770-d6ee-49b5-911a-fb3c7a20c3a8", duration: 25.96, bpm: 150.1, key: "B minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "pop"] }
        ]
      }
    ],
    pairs: [
      { a: "hard_rock", b: "punk_rock", difference: "兩個都有大聲的破音吉他。請注意歌的長度和技巧：硬式搖滾常有高亢的主唱和華麗的吉他獨奏，歌比較長、比較炫；龐克又快又短，幾乎沒有獨奏，主唱用吼的，越簡單越好。" },
      { a: "punk_rock", b: "post_punk", difference: "請注意貝斯和氣氛。龐克是三個和弦一路猛刷、熱血地大吼；後龐克比較冷，貝斯常彈旋律、放在最前面，吉他乾淨尖銳，主唱冷淡低沉，有時還有冰冷的合成器。" },
      { a: "grunge", b: "hard_rock", difference: "兩個都有厚重的吉他。請注意音量的變化：油漬搖滾常常主歌很安靜、副歌突然爆開，吉他又髒又糊，心情是煩悶的；硬式搖滾從頭到尾都很有衝勁，主唱高亢，常有炫技的吉他獨奏。" },
      { a: "psychedelic_rock", b: "progressive_rock", difference: "兩個都很有想像力。請注意拍子和結構：迷幻搖滾重點是如夢似幻的聲音效果，像風琴打轉、西塔琴、倒著播的聲音；前衛搖滾重點是複雜的結構，拍子卡卡的（像 7/8），段落一變再變，樂手輪流炫技。" },
      { a: "british_invasion", b: "indie_rock", difference: "兩個都有叮叮噹噹的乾淨吉他。請注意人聲：英倫入侵常有好幾個人一起唱的和聲，旋律開心又甜；獨立搖滾的主唱多半一個人、語氣酷酷懶懶的，錄音也故意保留一點粗糙感。" }
    ]
  }
;
