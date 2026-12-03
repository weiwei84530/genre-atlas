// Data for the genre listening guide: the African music family (index.html renders whatever is in this object).
// Drafted on 2026-12-02 by a research agent; facts were web-checked (Wikipedia plus independent sources such as
// grammy.com, UNESCO ich.unesco.org, NPR, Britannica, CBS News). Claims resting on a single source or on oral
// history are worded with hedges such as "reportedly" or "the usual story is that".
// `prompt` is the exact style string sent to Suno. `takes`, `clips` and `compare.note` are placeholders that a
// script fills in later from the generation results; do not edit them by hand.
// No `pattern` grids in this family: several styles are in 12/8 or 6/8, and for the 4/4 ones no single
// well-documented one-bar drum-kit pattern was found, so `meaning` / `listen_for` describe the groove in words.
(window.FAMILIES = window.FAMILIES || {}).africa =
  {
    id: "africa",
    name: "非洲",
    en: "African Music",
    tagline: "從西非的吉他舞廳到南非的鋼琴派對，一塊大陸上長出的十種聲音",
    intro: [
      "非洲是一塊很大的大陸，有五十多個國家、上千種語言，所以「非洲音樂」不是一種音樂，而是一大群彼此很不一樣的音樂。這一頁挑了十種，從北邊的摩洛哥、撒哈拉沙漠，到西非的迦納、奈及利亞、塞內加爾，中部的剛果，東邊的衣索比亞，一路到最南邊的南非。",
      "很多非洲音樂有一個共同的習慣：好幾種節奏同時進行、互相咬合，像好幾個齒輪一起轉，這叫做 polyrhythm（複節奏）。另一個常見的習慣是 call and response（一呼一應）：一個人唱一句，大家回一句，就像上課時老師問、全班一起答。",
      "20 世紀，非洲音樂和外面的世界互相影響。古巴的唱片透過電台傳到剛果，美國的爵士、靈魂樂和 funk 傳到西非和衣索比亞，電吉他、薩克斯風、電子琴也被非洲樂手拿來用。他們不是照抄，而是把這些新樂器和自己原本的節奏、語言、旋律混在一起，做出新的音樂。",
      "這些音樂後來又反過來影響全世界。1980 到 1990 年代，西方唱片公司把它們放在「world music」（世界音樂）的貨架上；到了 2020 年代，奈及利亞的 Afrobeats 和南非的 Amapiano 直接衝進美國排行榜，還拿下葛萊美獎。",
      "這一頁的示範片段，大多是我們請 Suno 做成純音樂（沒有人唱），方便你專心聽樂器和節奏。不過 Suno 不一定照做：highlife 的第一段和 mbaqanga 的兩段，Suno 都自己加了人聲。另外要注意：這裡很多曲風在真實世界裡其實通常是有人唱歌的，每一種曲風的介紹裡都會提醒你。"
    ],
    terms: [
      { term: "polyrhythm", zh: "複節奏", explain: "好幾種不同的節奏同時進行、互相交錯。像一個人拍手數 3 下、另一個人跺腳數 2 下，兩個一起做，就會變成一個更複雜、更有彈性的節奏。" },
      { term: "call and response", zh: "一呼一應", explain: "一個人先唱（或先奏）一句，其他人接著回一句，一來一往。就像老師喊「起立」、全班回答「敬禮」。這在非洲音樂裡非常常見。" },
      { term: "bell pattern / timeline", zh: "鈴的節奏型（時間線）", explain: "由鐵鈴反覆敲出一串長短不一的固定節奏，整個樂團都靠它對準時間。它就像遊戲裡的背景計時器，大家各自打不同的花樣，但都不會迷路。" },
      { term: "12/8", zh: "八分之十二拍", explain: "一小節裡有 12 個小格子，通常分成 4 組、每組 3 格。聽起來會有一種「一二三、一二三」搖來搖去的感覺，跟流行歌常見的「一二三四」不一樣。" },
      { term: "talking drum", zh: "說話鼓", explain: "一種像沙漏形狀的鼓，兩面鼓皮用很多條繩子綁在一起。夾在腋下用手臂擠壓繩子，鼓聲的高低就會改變，可以模仿說話時的聲調。" },
      { term: "shekere", zh: "葫蘆搖鈴", explain: "把乾掉的葫蘆外面套上一張串著珠子或貝殼的網，搖或拍的時候會發出「沙沙、刷刷」的聲音。" },
      { term: "horn section", zh: "管樂組", explain: "樂團裡一起吹奏的小號、薩克斯風、長號等銅管和木管樂器。它們常常一起吹出短短有力的句子，像在大聲喊口號。" },
      { term: "groove", zh: "律動", explain: "讓人聽了身體會自己跟著動的那種節奏感。不只是速度快慢，而是鼓、低音、吉他之間「咬得很緊」的感覺。" },
      { term: "pentatonic", zh: "五聲音階", explain: "只用五個音組成的音階。台灣小朋友熟悉的「Do Re Mi Sol La」就是一種五聲音階。很多非洲、亞洲的傳統音樂都常用五聲音階，但不同地方挑的五個音不一樣。" },
      { term: "riff", zh: "反覆樂句", explain: "一小段很好記、會一再重複的旋律或節奏，通常由吉他或低音彈奏，像整首歌的招牌口頭禪。" },
      { term: "trance", zh: "出神狀態", explain: "人在長時間聽著重複的音樂、跳舞或祈禱時，進入一種好像忘了周圍、整個人投入其中的狀態。有些非洲的儀式音樂就是為了帶人進入這種狀態。" },
      { term: "log drum", zh: "木鼓低音", explain: "南非 Amapiano 裡一種「咚、嗡」很有彈性的低音。它其實是電腦做出來的聲音，名字借用了非洲傳統的木頭鼓。" }
    ],
    lanes: [
      { id: "gnawa", label: "Gnawa", start: 1600, parent: null },
      { id: "highlife", label: "Highlife", start: 1920, parent: null },
      { id: "congolese_rumba", label: "Congolese Rumba 剛果倫巴", start: 1940, parent: null },
      { id: "ethio_jazz", label: "Ethio-jazz", start: 1960, parent: null },
      { id: "mbaqanga", label: "Mbaqanga", start: 1960, parent: null },
      { id: "soukous", label: "Soukous", start: 1966, parent: "congolese_rumba" },
      { id: "afrobeat", label: "Afrobeat", start: 1969, parent: "highlife" },
      { id: "mbalax", label: "Mbalax", start: 1970, parent: null },
      { id: "desert_blues", label: "Desert Blues", start: 1979, parent: null },
      { id: "kwaito", label: "Kwaito", start: 1990, parent: "mbaqanga" },
      { id: "afrobeats", label: "Afrobeats", start: 2005, parent: null },
      { id: "amapiano", label: "Amapiano", start: 2015, parent: "kwaito" }
    ],
    timeline: [
      { year: 1928, lane: "highlife", title: "早期吉他樂團 highlife", text: "迦納的 Jacob Asare 和他的 Kumasi Trio 在倫敦錄下〈Yaa Amponsah〉，常被視為最早的吉他樂團 highlife 錄音之一。" },
      { year: 1948, lane: "congolese_rumba", title: "〈Marie-Louise〉紅遍非洲", text: "剛果歌手 Wendo Kolosoy 和 Henri Bowane 合寫的〈Marie-Louise〉推出，在撒哈拉以南的非洲大受歡迎，是剛果倫巴早期的代表作。" },
      { year: 1956, lane: "highlife", title: "Louis Armstrong 來到迦納", text: "美國爵士小號手 Louis Armstrong 到迦納首都 Accra 訪問，和「highlife 之王」E.T. Mensah 同台演奏。（也有資料寫成 1957 年，多數來源寫 1956 年。）" },
      { year: 1960, lane: "congolese_rumba", title: "〈Indépendance Cha Cha〉", text: "剛果即將脫離比利時獨立。比利時和剛果代表在布魯塞爾開會談獨立時，Le Grand Kallé 和他的樂團 African Jazz 也在當地，首次演出他寫的慶祝歌曲〈Indépendance Cha Cha〉。這首歌透過電台傳唱到非洲很多國家。" },
      { year: 1964, lane: "mbaqanga", title: "Mahlathini 與 Mahotella Queens", text: "南非唱片製作人 Rupert Bopape 把低沉嗓音的歌手 Mahlathini、女子合唱團 Mahotella Queens 和伴奏樂團 Makgona Tsohle Band 組合在一起。多數資料把合作的開始放在 1964 年前後，他們成了 mbaqanga 最有名的代表。" },
      { year: 1969, lane: "afrobeat", title: "Fela Kuti 的美國之旅", text: "奈及利亞音樂家 Fela Kuti 帶著樂團到美國巡演。據他後來的說法，這趟旅程讓他接觸到美國黑人民權運動的思想，回國後把樂團改名為 Africa 70，正式走出 Afrobeat 的路線。" },
      { year: 1979, lane: "desert_blues", title: "Tinariwen 成立", text: "一群流亡的圖阿雷格（Tuareg）年輕人在阿爾及利亞南部的 Tamanrasset 組成 Tinariwen，後來被視為第一個使用電吉他的圖阿雷格樂團、沙漠藍調的開創者。（也有資料說樂團正式成形是在 1980 年代。）" },
      { year: 1982, lane: "soukous", title: "soukous 這個名字傳開", text: "合輯《Sound d'Afrique II: Soukous》在國際上發行，幫助 soukous 這個名字被非洲以外的聽眾認識。1980 年代很多剛果樂手移居巴黎，讓巴黎成了 soukous 的另一個大本營。" },
      { year: 1994, lane: "mbalax", title: "〈7 Seconds〉", text: "塞內加爾歌手 Youssou N'Dour 和瑞典歌手 Neneh Cherry 合唱的〈7 Seconds〉推出，在歐洲大紅。這首歌本身是流行歌，但讓很多人開始注意這位 mbalax 巨星。" },
      { year: 1995, lane: "desert_blues", title: "Ali Farka Touré 得到葛萊美", text: "馬利吉他手 Ali Farka Touré 和美國吉他手 Ry Cooder 合作的專輯《Talking Timbuktu》（1994 年發行）在 1995 年的葛萊美獎得獎，讓西方聽眾聽見西非沙漠地區的吉他聲。" },
      { year: 1997, lane: "ethio_jazz", title: "《Éthiopiques》系列開始", text: "法國唱片公司 Buda Musique 開始發行《Éthiopiques》系列，由 Francis Falceto 策劃，把 1960、70 年代衣索比亞的老錄音重新出版。2005 年，美國導演 Jim Jarmusch 的電影《Broken Flowers》用了好幾首 Mulatu Astatke 的 Ethio-jazz，讓更多人聽到這種聲音。" },
      { year: 1998, lane: "gnawa", title: "Essaouira 音樂節開辦", text: "摩洛哥海邊小城 Essaouira 開始舉辦 Gnawa 音樂節，讓 Gnawa 樂師和世界各地的爵士、藍調、嘻哈音樂人同台，吸引大批觀眾。" },
      { year: 2012, lane: "afrobeats", title: "Afrobeats 打進英國前十", text: "這個名字大約在 2011 年由倫敦 DJ Abrantee 的電台節目帶紅。2012 年，奈及利亞歌手 D'banj 的〈Oliver Twist〉拿到英國單曲榜第 9 名，D'banj 因此被稱為第一位打進英國前十名的 Afrobeats 歌手。" },
      { year: 2019, lane: "gnawa", title: "Gnawa 列入 UNESCO", text: "2019 年 12 月，聯合國教科文組織（UNESCO）把摩洛哥的 Gnawa 列入「人類非物質文化遺產代表作名錄」（專門保護音樂、節慶、手藝這類看不見摸不著的文化）。" },
      { year: 2021, lane: "congolese_rumba", title: "剛果倫巴列入 UNESCO", text: "2021 年 12 月，由剛果民主共和國和剛果共和國兩國共同申請的剛果倫巴，被 UNESCO 列入人類非物質文化遺產代表作名錄。同一年 3 月，奈及利亞歌手 Burna Boy 以專輯《Twice as Tall》拿下葛萊美「最佳全球音樂專輯」。" },
      { year: 2024, lane: "amapiano", title: "Tyla 拿下第一座非洲音樂葛萊美", text: "南非歌手 Tyla 帶有 amapiano 味道的歌〈Water〉在美國 Billboard Hot 100 最高衝到第 7 名，並在 2024 年拿下葛萊美新設的「最佳非洲音樂表演」獎，是這個獎的第一位得主。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "非洲音樂的節奏常常不是靠一套鼓組，而是靠鐵鈴、手鼓、搖鈴等好幾樣樂器一起拼出來的。先聽這四段，耳朵會比較知道後面要注意什麼。",
    rhythms: [
      {
        id: "bell_pattern",
        term: "bell pattern",
        zh: "鐵鈴節奏型",
        meaning: "在西非的迦納、多哥一帶，鼓樂隊裡常有一個人只負責敲鐵鈴。他從頭到尾重複同一串長短不一的節奏，其他鼓手就以它為準，各自打出不同的花樣。最常見的一種，是在 12 個小格子裡敲 7 下，所以聽起來是「一二三、一二三」搖晃的感覺（12/8 拍），不是整齊的「一二三四」。試著跟著鈴聲拍手，你會發現它有點像在繞圈圈。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["0a837064-6171-45b3-a3ea-63f98f1e4fb8", "3da4d331-5731-4121-ac73-cadf630e0b8c"]
      },
      {
        id: "afrobeat_drums",
        term: "Afrobeat drums",
        zh: "Afrobeat 鼓組律動",
        meaning: "Afrobeat 的鼓聲主要來自奈及利亞鼓手 Tony Allen。Fela Kuti 曾說過，沒有 Tony Allen 就沒有 Afrobeat。他的特色是 hi-hat（腳踏鈸）一直在細細地打，大鼓和小鼓則在不同的位置東冒一下、西冒一下，再加上 shekere 的沙沙聲。每樣樂器都不搶，但疊起來就變成一張很密、很會晃的節奏網。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["fd8b9792-7d9b-46bc-b462-3edb61d56b5f", "23e499b5-a88c-4206-ac9d-90c5dab84270"]
      },
      {
        id: "talking_drum",
        term: "talking drum",
        zh: "說話鼓",
        meaning: "說話鼓夾在腋下，手臂一擠，鼓皮變緊，聲音就變高；一放鬆，聲音就變低，甚至可以在同一下裡「咚嗚」地滑上滑下。西非很多語言像國語一樣有聲調（同一個音，聲調不同意思就不同），所以鼓手可以用鼓聲模仿說話的高低起伏。它在奈及利亞約魯巴語叫 dùndún，在塞內加爾的沃洛夫語叫 tama。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["adae4e80-ce6a-427c-ab2d-bc4a3a2b24eb", "25582bda-26d0-42f1-8614-add709c5a41d"]
      },
      {
        id: "log_drum",
        term: "log drum",
        zh: "木鼓低音",
        meaning: "這是南非 Amapiano 的招牌聲音：一種「咚—嗡」、有點像敲木頭又有點像低音的聲音，在節奏中間跳來跳去。它其實是電腦音樂軟體做出來的，常見的說法是來自一款軟體裡名叫「Log Drum」的預設音色。很多 amapiano 製作人，包括 Kabza De Small，都把發現這個聲音的功勞歸給製作人 MDU aka TRP。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["01e7b648-255e-49da-9196-d6618a99c1db", "da97187d-ffaa-455a-8e35-0c031b40452d"]
      }
    ],
    genres: [
      {
        id: "highlife",
        name: "Highlife",
        zh: "高生活音樂",
        name_origin: "中文維基百科沒有這個條目，也沒有固定的中文譯名，台灣多半直接叫英文 Highlife；「高生活」只是字面翻譯，意思是「上流生活」。據迦納樂手 Yebuah Mensah（E.T. Mensah 的哥哥）的說法，這個名字出現在 1920 年代：當時樂團在海邊城市的高級俱樂部演奏，門票貴、還要穿正式禮服，站在外面進不去的人就把裡面的音樂叫做 highlife。",
        one_liner: "明亮、會叮叮噹噹互相交錯的吉他，加上開心的管樂，像一場陽光下的海邊舞會。",
        born: [
          "Highlife 誕生在迦納（當時是英國殖民地「黃金海岸」）的海邊城市。它的根可以追到 19 世紀：當地樂手在殖民地的軍樂隊裡學到銅管進行曲，又從往來的水手那裡學到吉他彈法，再和自己的節奏、旋律混在一起。",
          "1940 年代起，highlife 分成兩條路。一條是城市裡的「舞廳樂團」highlife，有小號、薩克斯風，很像爵士大樂團，代表人物是被稱為「highlife 之王」的 E.T. Mensah 和他的樂團 the Tempos；另一條是比較小型、從鄉間流行起來的「吉他樂團」highlife。"
        ],
        listen_for: [
          { title: "叮叮噹噹的吉他", text: "兩把吉他各彈一小段旋律，互相穿插，像兩個人在輪流說話，聲音清亮又輕快。" },
          { title: "開心的管樂", text: "小號、薩克斯風一起吹出明亮的旋律，有一點爵士樂的味道。" },
          { title: "鈴和小打擊樂", text: "背景常有鈴或木棒（clave）反覆敲出固定的節奏，讓大家跳舞時對得上拍子。" },
          { title: "真實版通常有人唱", text: "我們請 Suno 做純音樂，但第一段 Suno 還是自己加了男聲，第二段才是純音樂。真正的 highlife 錄音大多有人唱歌，常用迦納的語言或英語，內容很多是愛情和日常生活。" }
        ],
        story: [
          "1956 年，美國爵士小號手 Louis Armstrong 到迦納訪問，和 E.T. Mensah 在 Accra 一起演奏，這件事常被當作 highlife 和美國爵士互相欣賞的象徵。",
          "從 1930 年代起，迦納的工人把 highlife 帶到奈及利亞、獅子山等鄰國。在奈及利亞，它變成 1960 年代最受歡迎的音樂之一，年輕的 Fela Kuti 一開始玩的也是 highlife 混爵士。"
        ],
        descendants: "Highlife 在奈及利亞發展出伊博族（Igbo）的 highlife，也是 Afrobeat 的重要源頭之一。1980 年代，住在德國的迦納移民把它和 disco、合成器流行樂混在一起，叫做 burger highlife（據說 burger 來自德國城市漢堡 Hamburg）。",
        bpm_range: [100, 130],
        vocals: false,
        prompt: "highlife, 1960s Ghana, bright jangling interlocking guitar lines, cheerful horn section, bell pattern, light dance band rhythm, sunny, instrumental, 115 bpm",
        prompt_zh: "Highlife／1960 年代的迦納／明亮、叮噹作響、互相交錯的吉他旋律／開心的管樂組／鈴的節奏型／輕快的舞廳樂團節奏／陽光的感覺／純音樂／每分鐘 115 拍",
        takes: [
          { id: "f27ffb81-8f8b-481d-b411-0638acf94d50", duration: 30.76, bpm: 114.3, key: "F major", meter: "4/4", heard: ["song", "male vocals", "percussion", "highlife"] },
          { id: "261c1762-f1fb-47d3-8a75-8cdaf0d5db20", duration: 30.16, bpm: 113.3, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "highlife", "zouglou"] }
        ]
      },
      {
        id: "afrobeat",
        name: "Afrobeat",
        zh: "非洲節奏",
        name_origin: "中文維基百科譯作「非洲節奏」，不過台灣多半直接叫英文 Afrobeat。這個名字是 Fela Kuti 自己取的，一部分原因是想和美國的靈魂樂（例如 James Brown）區分開來。注意：它和後面那個多了一個 s 的 Afrobeats 是不同的音樂。",
        one_liner: "一首歌可以長達十幾分鐘，鼓、吉他、管樂像一台大機器不停運轉，歌詞則在大聲批評社會。",
        born: [
          "Afrobeat 在 1960 年代末的奈及利亞誕生，創造者是歌手、薩克斯風手 Fela Kuti 和鼓手 Tony Allen。",
          "Fela 年輕時在倫敦念音樂，回國後先玩 highlife 混爵士，但不太紅。1969 年他到美國巡演，接觸到美國黑人民權運動的思想和 funk 音樂。回國後，他把樂團改名為 Africa 70，把 highlife、約魯巴（Yoruba）族的傳統音樂，和美國的 funk、爵士、靈魂樂混在一起，做出 Afrobeat。"
        ],
        listen_for: [
          { title: "又長又催眠", text: "一首歌常常超過十分鐘，前面好幾分鐘只有樂器在堆疊同一個律動，主唱很晚才出現。" },
          { title: "咬在一起的吉他", text: "一把吉他刷短短的和弦，另一把彈一小段重複的旋律，像 funk 一樣一直「切、切、切」。" },
          { title: "很有力的管樂", text: "小號、薩克斯風一起吹出短促有力的句子，像在喊口號；還常有電風琴的聲音。" },
          { title: "真實版有人唱", text: "我們請 Suno 把這頁的示範片段做成純音樂，兩段都沒有人聲，但 Fela 的作品通常有很長的演唱，用奈及利亞的洋涇濱英語（Pidgin）唱，常和合唱團一呼一應，批評政府和社會不公。" }
        ],
        story: [
          "Fela 在拉哥斯（Lagos）開了一間叫 Afrika Shrine 的表演場地，Africa 70 在那裡長期駐場演出。他的歌詞常常直接批評當時的奈及利亞軍政府，所以他很受年輕人歡迎，也和政府衝突不斷。",
          "Afrobeat 也影響了西方音樂。美國樂團 Talking Heads 1980 年的專輯《Remain in Light》就借用了 Afrobeat 的節奏。2009 年，以 Fela 一生為主題的音樂劇《Fela!》登上紐約百老匯，得到 11 項東尼獎提名。"
        ],
        descendants: "1990 年代末起，美國紐約布魯克林出現一批新的 Afrobeat 樂團，例如 Antibalas。Fela 的兒子 Femi Kuti 和 Seun Kuti 也延續這種音樂。後來的 Afrobeats 雖然名字很像，但其實是另一種音樂。",
        bpm_range: [100, 130],
        vocals: false,
        prompt: "Afrobeat, 1970s Lagos Nigeria, long hypnotic groove, interlocking funky guitars, driving polyrhythmic drums, shekere, punchy horn section riffs, electric organ, instrumental, 110 bpm",
        prompt_zh: "Afrobeat／1970 年代奈及利亞拉哥斯／又長又催眠的律動／互相咬合、很 funk 的吉他／一路往前推、多種節奏交錯的鼓／葫蘆搖鈴（shekere）／管樂組吹出短促有力的反覆樂句／電風琴／純音樂／每分鐘 110 拍",
        takes: [
          { id: "29b91726-2c07-4fd6-82bb-d80310549adb", duration: 30.76, bpm: 107.5, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "balafon", "highlife"] },
          { id: "20694309-e74b-411b-9148-6cc8170d4024", duration: 30.76, bpm: 112.6, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "afrobeat",
          note: "這兩段只給了「afrobeat」一個字。四段（包含上面寫得很詳細的兩段）分析模型都沒有標出任何曲風，速度都在每分鐘 105 到 113 拍之間。也就是說，機器幫不上忙，沒辦法告訴我們哪一段比較像。請自己聽：有沒有銅管樂器一起吹的短句、有沒有一直重複、層層疊上去的鼓和吉他。",
          takes: [
          { id: "03f6eb67-1083-4e54-9cc6-ce1126dfe8a3", duration: 29.76, bpm: 110, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "afrobeat"] },
          { id: "f2b56c0c-4cd6-491c-acbc-1e78571430bf", duration: 30, bpm: 104.6, key: "Gb minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "afrobeat"] }
        ]
        }
      },
      {
        id: "afrobeats",
        name: "Afrobeats",
        zh: "非洲流行樂",
        name_origin: "中文維基百科沒有這個條目，也沒有固定的中文譯名，台灣多半直接叫英文 Afrobeats；這裡的「非洲流行樂」只是描述性的翻譯。據英國《衛報》報導，這個名字是倫敦 DJ Abrantee 在 Afrobeat 後面加上一個 s 造出來的，大約在 2011 年他的電台節目開播時傳開。它是一個「大傘」名稱，泛指現代西非的流行音樂。",
        one_liner: "輕鬆彈跳的打擊樂，加上用英語和奈及利亞洋涇濱英語唱的甜甜旋律，是現在最紅的非洲流行歌。",
        born: [
          "Afrobeats 在 2000 到 2010 年代，從奈及利亞、迦納，以及住在英國的西非移民之間發展出來。",
          "它把西非原本的 highlife、jùjú（奈及利亞約魯巴族的吉他舞曲）等音樂，和美國的嘻哈、R&B，牙買加的 dancehall，以及 house 等電子音樂混在一起，用電腦做出來，是一種非常現代的流行樂。"
        ],
        listen_for: [
          { title: "彈跳的打擊樂", text: "節奏由電子鼓和各種打擊樂組成，重拍常常故意錯開，聽起來一彈一彈，很適合輕鬆地晃。" },
          { title: "混著說的歌詞", text: "常用帶西非口音的英語，混著奈及利亞或迦納的洋涇濱英語（Pidgin），以及約魯巴語等當地語言。" },
          { title: "好記的副歌", text: "旋律簡單、甜美，常有很多重複的短句，主唱的聲音也常加上 auto-tune（自動修音效果，讓聲音聽起來滑滑亮亮）。" },
          { title: "很少談政治", text: "跟 Fela 的 Afrobeat 不同，Afrobeats 的歌詞多半在講戀愛、跳舞、享受生活，比較少直接批評社會。" }
        ],
        story: [
          "2012 年，D'banj 的〈Oliver Twist〉打進英國單曲榜第 9 名。2016 年，奈及利亞歌手 Wizkid 參與加拿大饒舌歌手 Drake 的〈One Dance〉，讓全世界聽到這種節奏。2021 年，Burna Boy 以專輯《Twice as Tall》拿下葛萊美「最佳全球音樂專輯」。",
          "2022 年 3 月，美國 Billboard 宣布推出專門的「U.S. Afrobeats Songs」排行榜。之後，Rema 和美國歌手 Selena Gomez 合唱的〈Calm Down〉衝到 Billboard Hot 100 第 3 名，被 Billboard 稱為 Afrobeats 最成功的跨界歌曲。"
        ],
        descendants: "Afrobeats 和南非的 amapiano 互相影響，出現混合兩者的風格。它也影響了英國、美國的流行歌，很多西方歌手會找奈及利亞歌手合作。",
        bpm_range: [100, 120],
        vocals: true,
        lyrics: "Baby, come closer, make we dance tonight\nYour smile dey shine like Lagos light\nNo wahala, everything alright\nOya, move your body, feel the vibe",
        lyrics_zh: "寶貝靠近一點，今晚一起跳舞；你的笑容像拉哥斯的燈光一樣閃亮；沒煩惱，一切都很好；來吧，動起來感受氣氛。（這是為這段示範特別寫的原創歌詞，混用英語和奈及利亞洋涇濱英語。）",
        prompt: "Afrobeats, 2010s Nigeria, modern pop production, bouncy syncopated percussion, smooth auto-tuned male vocal in English and Nigerian Pidgin, catchy, sunny, 105 bpm",
        prompt_zh: "Afrobeats／2010 年代的奈及利亞／現代流行樂的製作方式／彈跳、重拍錯開的打擊樂／滑順、加了自動修音的男聲，用英語和奈及利亞洋涇濱英語唱／好記／陽光的感覺／每分鐘 105 拍",
        takes: [
          { id: "0d128db4-f791-47b6-ad32-e7486cd66814", duration: 28.8, bpm: 104.5, key: "G major", meter: "4/4", heard: ["song", "male vocals", "afrobeat"] },
          { id: "29c9624c-efb4-4195-bffa-6133449b056f", duration: 29.28, bpm: 103.2, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "afrobeat"] }
        ]
      },
      {
        id: "soukous",
        name: "Soukous",
        zh: "蘇固斯",
        name_origin: "中文維基百科沒有 soukous 的條目，也沒有固定的中文譯名，「蘇固斯」只是本頁自己的音譯，台灣多半直接叫英文。它的前身「剛果倫巴」在中文維基百科有條目。常見的說法是，soukous 來自法文 secouer（搖晃）和 secousse（震動），意思就是「讓人搖起來的音樂」。",
        one_liner: "高高亮亮的電吉他像鳥叫一樣飛快地繞，跳舞的人越扭越快，停都停不下來。",
        born: [
          "Soukous 的前身是剛果倫巴（Congolese rumba）。1940 年代初，古巴的音樂透過電台和唱片傳到剛果，這些唱片常被標成「rumba」，剛果樂手把它和自己的音樂混在一起，就有了「剛果倫巴」這個名字。",
          "1960 年代，金夏沙（Kinshasa）和布拉薩市（Brazzaville）的年輕樂手把剛果倫巴越彈越快，主奏吉他越彈越高、越即興，慢慢長成 soukous。有人認為吉他手 Franco 和他的樂團 TPOK Jazz 是開路先鋒，也有人把功勞歸給布拉薩市的樂團。"
        ],
        listen_for: [
          { title: "甜甜的高音吉他", text: "好幾把電吉他在很高的音域彈出細碎、交錯的旋律，聲音清亮甜美，像在唱歌。" },
          { title: "sebene 段落", text: "歌唱到一半，節奏突然加快，進入一段以吉他即興為主的段落，叫 sebene，這是大家衝進舞池的時候。" },
          { title: "快速的小鼓", text: "鼓手用小鼓打出很快、很密的節奏，叫 cavacha，讓整首歌像在奔跑。" },
          { title: "真實版通常有人唱", text: "我們請 Suno 把這頁的示範片段做成純音樂，兩段都沒有人聲，但真正的 soukous 和剛果倫巴通常有人唱歌，主要用林加拉語（Lingala），前半段常是抒情的合唱，後半段才進入 sebene。" }
        ],
        story: [
          "1960 年剛果獨立前夕，Le Grand Kallé 寫的〈Indépendance Cha Cha〉傳唱整個非洲。1970 年 12 月，歌手 Tabu Ley Rochereau 成為第一位受邀在巴黎著名的 Olympia 劇院演出的非洲歌手。",
          "1980 年代，很多剛果樂手因為國內情勢不穩搬到巴黎和布魯塞爾。在巴黎，Kanda Bongo Man 做出更短、更快的歌，適合跳一種叫 kwassa kwassa 的舞；歌手 Papa Wemba 也在那裡大受歡迎。"
        ],
        descendants: "1990 年代末，soukous 再變成扭腰擺臀的 ndombolo。它也影響了東非的肯亞、坦尚尼亞等地的流行樂。2021 年，剛果倫巴被列入 UNESCO 人類非物質文化遺產代表作名錄。",
        bpm_range: [120, 150],
        vocals: false,
        prompt: "Congolese rumba and soukous, Kinshasa, sweet high-pitched interlocking electric guitars, fast sebene guitar section, bouncing bass, snare-driven cavacha rhythm, joyful, instrumental, 130 bpm",
        prompt_zh: "剛果倫巴與 soukous／金夏沙／甜美、高音、互相交錯的電吉他／快速的 sebene 吉他段落／彈跳的低音／以小鼓帶動的 cavacha 節奏／歡樂／純音樂／每分鐘 130 拍",
        takes: [
          { id: "8745ccce-bf8b-4aa8-b19f-8329cdac7eeb", duration: 29.68, bpm: 126.1, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "plucked string", "keyboard", "medley", "gospel"] },
          { id: "c1da98d3-a075-46a4-a97f-e98a74bf11eb", duration: 30.76, bpm: 125.6, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "guitar"] }
        ]
      },
      {
        id: "mbalax",
        name: "Mbalax",
        zh: "姆巴拉克斯",
        name_origin: "中文維基百科沒有這個條目，也沒有固定的中文譯名，「姆巴拉克斯」只是音譯，台灣多半直接叫英文。據研究塞內加爾音樂的學者 Patricia Tang 的說法，mbalax 在沃洛夫語（Wolof）的鼓手用語裡是「伴奏」的意思，指的是鼓隊裡負責伴奏的那幾個鼓。",
        one_liner: "一群手鼓像連珠炮一樣爆炸般地打，又快又密，配上吉他和電子琴，熱到讓人站不住。",
        born: [
          "Mbalax 在 1970 年代初的塞內加爾城市裡誕生。它的根是沃洛夫族的 sabar 鼓樂：一群人用手和棍子敲打不同大小的 sabar 鼓，在婚禮、慶典上帶大家跳舞。",
          "當時塞內加爾的樂團常演奏古巴音樂、美國靈魂樂和剛果倫巴，也常用法語唱歌。後來樂手開始改用沃洛夫語，再把 sabar 鼓和說話鼓 tama 放進樂團，做出屬於自己的流行樂。最重要的早期樂團之一是 Étoile de Dakar，主唱就是後來的巨星 Youssou N'Dour。"
        ],
        listen_for: [
          { title: "爆炸般的手鼓", text: "sabar 鼓又快又響，一陣一陣像連珠炮，好幾個鼓同時打出不同的節奏。" },
          { title: "會說話的鼓", text: "仔細聽有沒有「咚嗚、咚嗚」音高會滑動的鼓聲，那是說話鼓 tama。" },
          { title: "樂團和鼓一起跑", text: "吉他、電子琴、低音也跟著鼓衝，常常突然一起停住，再一起爆發，跳舞的人就跟著做出誇張的動作。" },
          { title: "真實版通常有人唱", text: "我們請 Suno 把這頁的示範片段做成純音樂，兩段都沒有人聲，但真正的 mbalax 幾乎都有主唱，用沃洛夫語高亢地唱，鼓和人聲一來一往。" }
        ],
        story: [
          "Youssou N'Dour 是 mbalax 最有名的歌手。1994 年，他和瑞典歌手 Neneh Cherry 合唱的流行歌〈7 Seconds〉在歐洲大紅，讓更多人回頭去聽他的 mbalax。",
          "透過電台、錄音帶和音樂錄影帶，mbalax 從塞內加爾傳到茅利塔尼亞、馬利、象牙海岸，也傳到有很多塞內加爾移民的法國。"
        ],
        descendants: "Mbalax 至今仍是塞內加爾最主要的流行樂。後來的樂手把更多電子琴、合成器加進來，也有人把它和嘻哈混在一起。",
        bpm_range: [120, 150],
        vocals: false,
        prompt: "mbalax, Senegal, explosive sabar drums and tama talking drum, rapid complex polyrhythms, guitar, keyboards, energetic dance, instrumental, 130 bpm",
        prompt_zh: "Mbalax／塞內加爾／爆炸般的 sabar 鼓和 tama 說話鼓／快速又複雜的複節奏／吉他／電子琴／充滿活力的舞曲／純音樂／每分鐘 130 拍",
        takes: [
          { id: "91d268ac-1801-45d2-b26d-b5d7ea5b8723", duration: 29.56, bpm: 130.7, key: "E minor", meter: "3/4", heard: ["instrumental", "no voice", "mandolin", "bouzouki", "techno"] },
          { id: "ec199222-f190-4951-981c-844fc6041ff6", duration: 30.76, bpm: 150.6, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "mandolin", "bouzouki", "folk"] }
        ]
      },
      {
        id: "desert_blues",
        name: "Desert Blues",
        zh: "沙漠藍調",
        name_origin: "中文維基百科沒有這個條目，也沒有固定的中文譯名，「沙漠藍調」是英文 desert blues 的直譯。一般認為這是西方樂評取的名字，因為他們覺得它聽起來像美國藍調。圖阿雷格人自己常叫它 tishoumaren 或 assouf。tishoumaren 來自法文 chômeur（失業的人），指 1970 年代因為大旱離開家鄉、四處找工作的圖阿雷格年輕人。",
        one_liner: "電吉他一遍又一遍地彈著同一段旋律，像沙漠裡一望無際的沙丘，聽久了好像跟著駱駝慢慢走。",
        born: [
          "沙漠藍調來自撒哈拉沙漠一帶，主要由圖阿雷格（Tuareg）人發展出來。圖阿雷格人傳統上是在沙漠裡遊牧的民族，分布在馬利、尼日、阿爾及利亞、利比亞等國。",
          "1973 年前後的大旱災，讓很多圖阿雷格人沒辦法再放牧，年輕人流落到城市或鄰國。常見的說法是，1979 年一群流亡的年輕人在阿爾及利亞南部組成 Tinariwen，他們把傳統歌曲和在收音機裡聽到的搖滾、藍調混在一起，彈起電吉他，唱流亡、思鄉和自己民族的處境。"
        ],
        listen_for: [
          { title: "繞圈圈的吉他", text: "電吉他反覆彈一小段旋律（riff），一彈就是好幾分鐘，像催眠一樣。" },
          { title: "五聲音階", text: "旋律多用五個音組成，聽起來有點像美國藍調，又有一種遼闊、乾燥的感覺。" },
          { title: "拍手和葫蘆鼓", text: "節奏常由拍手、葫蘆做的打擊樂和小鼓撐起來，不一定有完整的鼓組。" },
          { title: "真實版通常有人唱", text: "我們請 Suno 把這頁的示範片段做成純音樂，兩段都沒有人聲，但真正的沙漠藍調通常有主唱，用圖阿雷格語（Tamasheq）唱，常有一群人一呼一應地合唱。" }
        ],
        story: [
          "在 Tinariwen 之前，馬利吉他手 Ali Farka Touré 已經把西非沙漠地區的吉他聲帶到國外。他和美國吉他手 Ry Cooder 合作的專輯《Talking Timbuktu》，在 1995 年的葛萊美獎得獎。",
          "Tinariwen 在 1990 年代透過法國樂團 Lo'Jo 被歐洲聽眾認識，2012 年以專輯《Tassili》拿下葛萊美「最佳世界音樂專輯」。"
        ],
        descendants: "之後出現了更多年輕的沙漠吉他手，例如來自尼日的 Bombino，以及被稱為「撒哈拉的 Hendrix」的 Mdou Moctar。2000 年代起，手機裡互傳的 mp3 也讓這種音樂在撒哈拉地區越傳越廣。",
        bpm_range: [80, 120],
        vocals: false,
        prompt: "desert blues, Tuareg guitar music, Sahara, hypnotic droning electric guitar riff, pentatonic, loping camel-gait rhythm, handclaps, calabash percussion, instrumental, 100 bpm",
        prompt_zh: "沙漠藍調／圖阿雷格吉他音樂／撒哈拉沙漠／像催眠、嗡嗡持續的電吉他反覆樂句／五聲音階／像駱駝大步慢走的搖晃節奏／拍手／葫蘆打擊樂／純音樂／每分鐘 100 拍",
        takes: [
          { id: "d163adab-289a-401c-8ae9-733c2b6ddb1d", duration: 30.76, bpm: 99.1, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "oud", "gnawa"] },
          { id: "f98b7716-d438-4a6b-93c6-cc52f5a1e71e", duration: 30.76, bpm: 100, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "plucked string", "gnawa"] }
        ]
      },
      {
        id: "ethio_jazz",
        name: "Ethio-jazz",
        zh: "衣索比亞爵士樂",
        name_origin: "中文維基百科沒有這個條目，也沒有固定的中文譯名，「衣索比亞爵士樂」是本頁的直譯，台灣多半直接叫英文 Ethio-jazz。Ethio 就是衣索比亞（Ethiopia）。被稱為「Ethio-jazz 之父」的 Mulatu Astatke 把自己混合衣索比亞音樂和爵士的新聲音叫做 Ethio-jazz。",
        one_liner: "薩克斯風和鐵琴吹出神秘又有點憂傷的旋律，像走進一間煙霧瀰漫、燈光昏黃的老爵士酒吧。",
        born: [
          "衣索比亞在東非的高原上，有自己一套很特別的音樂系統，叫 qenet（音階調式），常見的有 tezeta、bati、ambassel、anchihoye 四種。它們多半是五聲音階，但挑的五個音和台灣熟悉的不一樣，所以聽起來很有異國感。",
          "Mulatu Astatke 1943 年出生，年輕時先到英國倫敦念音樂，1960 年代再到美國波士頓的 Berklee 音樂學院學爵士，常被說是這所學校第一位非洲學生。他把衣索比亞的音階、旋律和美國爵士、拉丁音樂的節奏混在一起，做出 Ethio-jazz。"
        ],
        listen_for: [
          { title: "神秘的音階", text: "旋律用衣索比亞的五聲音階，聽起來有點憂傷、有點神秘，跟一般爵士或流行歌的味道很不一樣。" },
          { title: "鐵琴和薩克斯風", text: "常聽到 vibraphone（電顫琴，一種敲金屬片、聲音會微微抖動的鍵盤打擊樂器）和低沉的次中音薩克斯風。" },
          { title: "搖晃的 6/8 拍", text: "很多 Ethio-jazz 的節奏是「一二三、四五六」的 6/8 拍，慢慢地搖，像船在晃。" },
          { title: "有純音樂也有人唱", text: "Mulatu 的很多作品本來就是純音樂；不過同一個年代的衣索比亞流行樂也有很多人唱的歌，例如歌手 Mahmoud Ahmed、Tilahun Gessesse。" }
        ],
        story: [
          "1960 到 70 年代初，首都阿迪斯阿貝巴（Addis Ababa）的夜生活非常熱鬧，後來被樂迷稱為「Swinging Addis」（搖擺的阿迪斯）。這段時間的錄音，後來被收進法國唱片公司 Buda Musique 從 1997 年開始發行的《Éthiopiques》系列，其中第 4 集專門收錄 Mulatu 1969 到 1974 年的作品。",
          "2005 年，美國導演 Jim Jarmusch 的電影《愛情，不用尋找》（Broken Flowers）用了好幾首 Mulatu 的音樂，讓很多從沒聽過衣索比亞音樂的人愛上它。"
        ],
        descendants: "《Éthiopiques》系列和電影讓 Ethio-jazz 在 2000 年代重新流行，歐美出現很多翻奏 Ethio-jazz 的樂團，嘻哈製作人也常取樣這些老唱片。Mulatu 本人也一直在世界各地巡演。",
        vocals: false,
        prompt: "Ethio-jazz, 1970s Addis Ababa, Ethiopian pentatonic scale, smoky tenor saxophone, vibraphone, wah guitar, organ, slow mysterious groove in 6/8, instrumental",
        prompt_zh: "Ethio-jazz／1970 年代的阿迪斯阿貝巴／衣索比亞五聲音階／煙霧感的次中音薩克斯風／電顫琴／哇哇效果的吉他（wah guitar）／風琴／6/8 拍的緩慢神秘律動／純音樂",
        takes: [
          { id: "9af58df1-5ba7-454d-8e3c-ad030dec878d", duration: 30.76, bpm: 70.3, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "jazz", "tizita"] },
          { id: "ee0169c7-89bd-460e-b819-6eae05385bff", duration: 30.76, bpm: 134.1, key: "C minor", meter: "3/4", heard: ["instrumental", "no voice", "saxophone", "jazz"] }
        ]
      },
      {
        id: "mbaqanga",
        name: "Mbaqanga",
        zh: "姆巴甘加",
        name_origin: "中文維基百科沒有這個條目，也沒有固定的中文譯名，「姆巴甘加」只是音譯，台灣多半直接叫英文。Mbaqanga 在祖魯語（Zulu）裡指一種家常的玉米粥（也有資料說是蒸玉米麵包），常見的解釋是「像每天吃的家常飯一樣的音樂」。它也常被叫做 township jive（黑人城鎮的搖擺舞曲）。",
        one_liner: "低音像皮球一樣彈來彈去，吉他又亮又脆，整首歌踩著開心的步伐往前衝。",
        born: [
          "Mbaqanga 在 1960 年代初誕生於南非約翰尼斯堡附近的黑人城鎮（township）。當時南非實施種族隔離，黑人被迫住在城市外圍的城鎮裡，音樂常在這些地方的小酒館裡流傳。",
          "它把南非更早的 marabi（城鎮裡的鋼琴舞曲）、kwela（以錫笛為主的街頭音樂），和美國的爵士、搖擺大樂團，以及祖魯族的合唱和舞蹈混在一起，用電吉他、電貝斯、鼓和薩克斯風演奏。"
        ],
        listen_for: [
          { title: "彈跳的電貝斯", text: "電貝斯很大聲、很活潑，一直上上下下地跳，常常是整首歌最搶耳的樂器。" },
          { title: "又亮又脆的吉他", text: "主奏吉他在高音區彈出明亮、短促的旋律，跟貝斯一高一低地對話。" },
          { title: "薩克斯風旋律", text: "薩克斯風常負責吹主旋律，有一點爵士樂的味道。" },
          { title: "真實版通常有人唱", text: "我們請 Suno 做純音樂，但兩段 Suno 都自己加了人聲（第一段有男聲也有女聲，第二段是男聲）。最有名的 mbaqanga 本來就是有人唱的：低沉粗啞的男聲，配上女子合唱團緊密的和聲，一呼一應。Suno 的人聲只是電腦做的，不代表真正的 mbaqanga 歌手。" }
        ],
        story: [
          "南非 Gallo 唱片公司的製作人 Rupert Bopape，把五位樂手組成伴奏樂團 Makgona Tsohle Band，再配上嗓音低沉粗啞、被稱為「Soweto 之獅」的歌手 Mahlathini，以及女子合唱團 Mahotella Queens。多數資料說他們從 1964 年前後開始合作，成為 mbaqanga 最有名的組合。",
          "1970 年代，西方的流行樂、靈魂樂和 disco 讓 mbaqanga 退燒。1980 年代它又迎來一波復興：1986 年美國歌手 Paul Simon 的專輯《Graceland》找了很多南非樂手合作，常被認為讓世界重新注意南非城鎮音樂（不過也有樂評指出，那張專輯受祖魯族無伴奏合唱的影響比 mbaqanga 更多）。1988 年，Mahlathini 和 Mahotella Queens 在倫敦溫布利球場的曼德拉 70 歲生日演唱會上表演。"
        ],
        descendants: "1980 年代，受 mbaqanga 很大影響的 bubblegum（南非的電子流行樂）取代了它，bubblegum 又幫助孕育出 1990 年代的 kwaito，kwaito 後來成了 amapiano 的源頭之一。",
        bpm_range: [115, 135],
        vocals: false,
        prompt: "mbaqanga, 1960s South African township jive, bouncing heavy electric bass, bright lead guitar, saxophone melody, stomping upbeat rhythm, joyful, instrumental, 125 bpm",
        prompt_zh: "Mbaqanga／1960 年代南非黑人城鎮的搖擺舞曲／彈跳、厚重的電貝斯／明亮的主奏吉他／薩克斯風旋律／踏步般輕快的節奏／歡樂／純音樂／每分鐘 125 拍",
        takes: [
          { id: "e4301e8e-0c9c-4468-b60e-6f6bda013a83", duration: 30.76, bpm: 126, key: "G major", meter: "3/4", heard: ["song", "male and female vocals", "saxophone"] },
          { id: "35e1b701-5462-4985-b25d-a564467af1e7", duration: 30.76, bpm: 125.1, key: "G major", meter: "4/4", heard: ["song", "male vocals"] }
        ]
      },
      {
        id: "gnawa",
        name: "Gnawa",
        zh: "格納瓦音樂",
        name_origin: "中文維基百科沒有這個條目，也沒有固定的中文譯名，「格納瓦」只是音譯，也有人寫成 Gnaoua。Gnawa 既是這種音樂的名字，也是演奏它的族群的名字。常見的說法是，這個字來自北非柏柏爾語，意思是「黑人」。",
        one_liner: "低沉的三弦琴一直重複同一段旋律，鐵製響板「喀啦喀啦」響個不停，像一場要徹夜進行的神秘儀式。",
        born: [
          "Gnawa 是摩洛哥的一種宗教儀式音樂。它的源頭是 16、17 世紀時，從撒哈拉以南的西非被帶到摩洛哥的人，其中很多人是經由穿越撒哈拉沙漠的奴隸貿易被帶來的。他們把西非的音樂和北非的伊斯蘭蘇菲派（重視用音樂和舞蹈接近神的一個教派）信仰混在一起，形成了 Gnawa。",
          "傳統的 Gnawa 音樂在一種叫 lila（夜晚）的儀式裡演奏，由一位叫 maâlem（大師）的樂師帶領，整夜祈禱和療癒。參加的人可能在音樂中進入出神狀態，儀式裡不同的段落有各自的顏色、香和旋律。"
        ],
        listen_for: [
          { title: "低沉的三弦琴", text: "主角是 guembri（也叫 sintir），一種三條弦、聲音很低的撥弦樂器，聽起來像低音吉他，反覆彈著同一段旋律。" },
          { title: "鐵響板的喀啦聲", text: "好幾位樂手手上拿著 qraqeb，一種很大的鐵製響板，一直「喀啦喀啦」地敲，像金屬下雨一樣。" },
          { title: "越來越快", text: "同一段音樂會重複很久，速度常常越來越快、越來越熱烈，讓人越聽越投入。" },
          { title: "真實版有人唱", text: "我們請 Suno 把這頁的示範片段做成純音樂，兩段都沒有人聲，但真正的 Gnawa 有歌唱：maâlem 唱一句，其他樂手一起回唱，一呼一應，還會拍手。" }
        ],
        story: [
          "1998 年，摩洛哥海邊小城 Essaouira 開始舉辦 Gnawa 音樂節。Gnawa 樂師在這裡和世界各地的爵士、藍調、雷鬼、嘻哈音樂人同台，Gnawa 也從儀式走上了大舞台。",
          "2019 年 12 月，UNESCO 把 Gnawa 列入人類非物質文化遺產代表作名錄。在這之前，就有不少外國音樂人慕名而來，例如美國爵士薩克斯風手 Pharoah Sanders 曾和 maâlem Mahmoud Guinia 合作。"
        ],
        descendants: "現在有很多樂團把 Gnawa 和爵士、搖滾、電子音樂混在一起。Gnawa 的 guembri 和鐵響板，也成了很多人一聽就認得出的「摩洛哥聲音」。",
        vocals: false,
        prompt: "Gnawa music, Morocco, deep guembri bass lute riff, clattering metal qraqeb castanets, hypnotic trance ritual, repetitive, pentatonic, handclaps, instrumental",
        prompt_zh: "Gnawa 音樂／摩洛哥／低沉的 guembri 低音撥弦琴反覆樂句／喀啦作響的金屬 qraqeb 響板／像催眠一樣的出神儀式／一再重複／五聲音階／拍手／純音樂",
        takes: [
          { id: "4336d780-754d-41dc-9a2c-ad46d9555272", duration: 30.76, bpm: 194.1, key: "G minor", meter: "3/4", heard: ["instrumental", "no voice", "oud", "gnawa"] },
          { id: "488040a5-44a0-4649-863e-5423da0930af", duration: 30.76, bpm: 197.6, key: "G minor", meter: "3/4", heard: ["instrumental", "no voice", "oud", "gnawa"] }
        ]
      },
      {
        id: "amapiano",
        name: "Amapiano",
        zh: "阿瑪皮亞諾",
        name_origin: "中文維基百科沒有這個條目，也沒有固定的中文譯名，「阿瑪皮亞諾」只是音譯，台灣多半直接叫英文 Amapiano。這個字來自祖魯語，大致的意思是「鋼琴們」，因為柔和的爵士鋼琴是這種音樂的招牌。",
        one_liner: "放鬆的爵士鋼琴配上「咚—嗡」彈跳的木鼓低音，慢慢地、很有耐心地帶著整個舞池一起晃。",
        born: [
          "Amapiano 在 2010 年代中期，誕生於南非豪登省（Gauteng）的黑人城鎮。它到底是從約翰尼斯堡一帶還是普勒托利亞（Pretoria）開始，至今仍有爭論，也沒有公認的發明人。",
          "它混合了南非 1990 年代的 kwaito（南非版的 house 和嘻哈）、deep house（比較柔和的 house）、爵士和靈魂樂。年輕製作人常在家裡用電腦軟體做歌，再透過網路和派對流傳出去。"
        ],
        listen_for: [
          { title: "木鼓低音", text: "最好認的是 log drum：一種「咚—嗡」、很有彈性的低音，在節奏中間跳來跳去。" },
          { title: "柔和的爵士鋼琴", text: "鋼琴彈出溫暖、帶點爵士味道的和弦，讓整首歌聽起來很放鬆。" },
          { title: "沙沙的搖鈴", text: "背景有搖鈴和輕輕的打擊樂一直在動，速度通常不算快。" },
          { title: "慢慢堆疊", text: "一首歌常常很長，聲音一層一層慢慢加上去，不急著衝到高潮。我們請 Suno 把這頁的示範片段做成純音樂，兩段都沒有人聲，但很多 amapiano 歌曲也有人唱歌或說唱。" }
        ],
        story: [
          "2019 年前後，amapiano 從南非紅到整個非洲。製作人 Kabza De Small 和 DJ Maphorisa 組成的雙人組 Scorpion Kings，是讓它走紅的重要推手。",
          "2023 年，南非歌手 Tyla 帶有 amapiano 味道的歌〈Water〉因為網路上的舞蹈挑戰爆紅，衝進美國 Billboard Hot 100，最高到第 7 名，2024 年還拿下葛萊美新設的「最佳非洲音樂表演」獎。"
        ],
        descendants: "Amapiano 已經分出好幾種小分支，也和奈及利亞的 Afrobeats 互相混合。韓國女團 LE SSERAFIM 的〈Smart〉等歌曲也借用了它的聲音。",
        bpm_range: [108, 115],
        vocals: false,
        prompt: "amapiano, 2020s South Africa, deep log drum bass hits, shakers, jazzy mellow piano chords, airy pads, slow-building house groove, instrumental, 112 bpm",
        prompt_zh: "Amapiano／2020 年代的南非／低沉的木鼓低音／搖鈴／帶爵士味、柔和的鋼琴和弦／空氣感、長長鋪著的背景和弦（pad）／慢慢堆疊的 house 律動／純音樂／每分鐘 112 拍",
        takes: [
          { id: "10fc1717-dfe6-4b78-8857-d064e166926c", duration: 30.76, bpm: 112.7, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "house"] },
          { id: "646a2cfe-aef1-4490-8f9f-3f1598a97770", duration: 30.76, bpm: 110.8, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "house"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "amapiano",
          note: "這兩段只給了「amapiano」一個字，兩段都被分析模型標出 amapiano。上面寫得很詳細的兩段反而只被標成 house。四段速度都在每分鐘 111 到 114 拍。這次是「只給名稱」的版本比較被機器認得：有時候名稱本身就是最有效的提示，寫太多別的字反而可能把結果帶偏。",
          takes: [
          { id: "9b7e9618-a306-4d65-a983-fee419378826", duration: 30.76, bpm: 112, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "amapiano"] },
          { id: "93da4543-399d-49d9-8bbe-a69f813bc132", duration: 29.88, bpm: 114, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "amapiano"] }
        ]
        }
      }
    ],
    pairs: [
      { a: "afrobeat", b: "afrobeats", difference: "名字只差一個 s，但差了幾十年。Afrobeat 是 1970 年代 Fela Kuti 的大樂團音樂：真正的樂手、大段管樂、一首歌十幾分鐘，歌詞批評政府。Afrobeats 是 2010 年代用電腦做的流行歌：歌短、副歌好記，主唱常加自動修音，歌詞多半講戀愛和跳舞。" },
      { a: "amapiano", b: "afrobeats", difference: "兩種都是現在很紅的非洲流行音樂，速度也差不多。請注意低音和鋼琴：amapiano 有「咚—嗡」彈跳的木鼓低音和柔和的爵士鋼琴，比較像在俱樂部慢慢堆疊的 house；Afrobeats 的重點是彈跳的打擊樂和主唱的旋律，比較像一首完整的流行歌。" },
      { a: "highlife", b: "soukous", difference: "兩種都有明亮、互相交錯的吉他，很容易搞混。highlife 比較從容，常有小號、薩克斯風一起吹，有點像爵士舞會；soukous 的吉他更高、更快、更甜，後半段會進入飛快的 sebene 吉他段落，鼓也打得又急又密。" },
      { a: "desert_blues", b: "gnawa", difference: "兩種都會一直重複同一段旋律，讓人聽得出神。請注意主角樂器：沙漠藍調是電吉他，聲音比較乾、比較像搖滾；Gnawa 是低沉的三弦琴 guembri，加上鐵響板「喀啦喀啦」不停地響，而且原本是宗教儀式音樂。" },
      { a: "mbaqanga", b: "highlife", difference: "兩種都是 1960 年代左右、開心明亮的吉他舞曲。請注意低音：mbaqanga 的電貝斯非常大聲、一直彈跳，是整首歌的主角；highlife 的貝斯比較低調，重點在交錯的吉他和管樂。" }
    ]
  }
;
