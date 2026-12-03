// Data for the genre listening guide (index.html renders whatever is in this array).
// One object per family. `prompt` is the exact style string sent to Suno (instrumental, 30 s, model v6).
// Each request returns two takes. bpm/key/meter/heard come from Suno's audio-analysis tool, i.e. what a
// tagging model measured in the audio, not what was asked for.
// Story text was drafted and web-checked by a research agent on 2026-12-02. Rewritten for junior-high readers
// (no music background) on 2026-12-02; facts added in the rewrite were checked against at least two sources.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
(window.FAMILIES = window.FAMILIES || {}).edm =
  {
    id: "edm",
    name: "電子舞曲",
    en: "Electronic Dance Music",
    tagline: "用機器做出來、讓人想跳舞的音樂",
    intro: [
      "電子舞曲是一大家子的音樂。它們的共同點是：聲音大多用機器和電腦做出來，而且是為了讓人在舞池裡跳一整晚而設計的。",
      "故事要從 disco（迪斯可，1970 年代流行的跳舞音樂）說起。1979 年 disco 在美國主流退燒，但它沒有消失，而是躲回地下俱樂部繼續變化。",
      "在芝加哥的 Warehouse 俱樂部，DJ Frankie Knuckles 把 disco 唱片重新剪接，再配上鼓機打出的節奏，到 1980 年代初慢慢長成 House。差不多同一時間，Detroit 的三個年輕人 Juan Atkins、Derrick May、Kevin Saunderson，用合成器做出更冰冷、更像機器的 Techno。",
      "1980 年代後半，這些美國唱片漂洋過海到了英國。1988 到 1989 年，英國掀起一波大型戶外跳舞派對（rave）的熱潮，被稱為「Second Summer of Love」（第二個愛之夏，借用 1967 年美國嬉皮青年聚集狂歡的「愛之夏」來比喻）。德國也接手：柏林圍牆倒下前後，techno 在柏林生根；德國 Frankfurt 的 techno 圈則長出了 Trance。",
      "英國這邊又分出好幾條路。rave 派對裡的鼓越打越快，變成 jungle，再變成 Drum and Bass；另一條路把紐約的 garage house（一種帶有靈魂樂和教會味道人聲的 house）改造成 UK Garage，再從它比較陰暗的一支長出 Dubstep。另外，house 在 rave 派對的休息室裡放慢腳步，變成 Ambient House；trance 往更迷幻的方向走成 Psytrance，往更硬的方向則在荷蘭一帶長成 Hardstyle。這一頁的九種曲風，就是這棵家族樹上的九根枝幹。"
    ],
    terms: [
      { term: "BPM", zh: "每分鐘幾拍", explain: "BPM 是 beats per minute，表示一分鐘裡有幾拍，數字越大越快。你走路大約是 100 多 BPM，快跑時心跳可以到 170 左右。" },
      { term: "DJ", zh: "唱片騎師／放歌的人", explain: "在派對或俱樂部負責放音樂的人。好的 DJ 不只是按播放，還會把兩首歌無縫接在一起，看現場氣氛決定下一首放什麼。" },
      { term: "drum machine", zh: "鼓機", explain: "一台可以自己打鼓的機器。你先設定好哪一格要打大鼓、哪一格要打小鼓，它就會一直準確地重複下去，永遠不會累，也不會打錯拍。" },
      { term: "synthesizer", zh: "合成器", explain: "用電路或電腦「憑空做出」聲音的樂器，通常長得像鍵盤。它可以模仿鋼琴、弦樂，也可以做出現實世界不存在的怪聲音，例如科幻電影裡的雷射聲。" },
      { term: "sample", zh: "取樣", explain: "把別人唱片裡的一小段聲音剪下來，放進自己的作品裡重新使用。就像做剪貼簿，把雜誌上的圖剪下來拼成新的畫面。" },
      { term: "loop", zh: "循環段落", explain: "一小段反覆播放的聲音，播完立刻從頭再來，像跑操場一圈又一圈。很多電子舞曲就是把好幾個 loop 疊在一起做成的。" },
      { term: "remix", zh: "重新混音", explain: "拿一首已經存在的歌，重新安排它的鼓、低音和人聲，做出一個新版本。就像把一道菜換個配料和煮法，變成另一種口味。" },
      { term: "rave", zh: "銳舞派對", explain: "1980 年代末開始在英國流行的大型跳舞派對，常辦在倉庫或郊外空地，一跳就是一整夜，放的主要是電子舞曲。" },
      { term: "sub-bass", zh: "超低音", explain: "非常低、耳朵不太聽得出音高，但胸口會感覺到震動的低音。在俱樂部的大喇叭前面，你與其說是用耳朵聽到它，不如說是用身體「感覺」到它。" },
      { term: "hi-hat", zh: "腳踏鈸", explain: "鼓組裡兩片疊在一起的小銅鈸，聲音是「嚓、嚓」或「次、次」。兩片夾緊時聲音短（closed hi-hat），放開時會拖出一聲長長的「嘶—」（open hi-hat）。" },
      { term: "kick", zh: "大鼓", explain: "鼓組裡最大、聲音最低的鼓，「咚、咚」的那個。在電子舞曲裡它通常像心跳一樣，是大家跟著踩步的依據。" },
      { term: "snare", zh: "小鼓", explain: "聲音清脆、帶點沙沙聲的鼓，「啪」或「答」的那一下。它通常落在第 2 拍和第 4 拍，跟大鼓一起組成「咚、啪、咚、啪」。電子音樂裡也常用拍手聲（clap）代替它。" }
    ],
    lanes: [
      { id: "disco", label: "Disco", start: 1972, parent: null },
      { id: "house", label: "House", start: 1981, parent: "disco" },
      { id: "techno", label: "Techno", start: 1984, parent: "disco" },
      { id: "hardcore", label: "Rave／Breakbeat Hardcore", start: 1989, parent: "house" },
      { id: "trance", label: "Trance", start: 1990, parent: "techno" },
      { id: "jungle", label: "Jungle", start: 1992, parent: "hardcore" },
      { id: "drum_and_bass", label: "Drum and Bass", start: 1993, parent: "jungle" },
      { id: "uk_garage", label: "UK Garage", start: 1994, parent: "house" },
      { id: "dubstep", label: "Dubstep", start: 2001, parent: "uk_garage" },
      { id: "ambient_house", label: "Ambient House", start: 1989, parent: "house" },
      { id: "psytrance", label: "Goa trance／Psytrance", start: 1993, parent: "trance" },
      { id: "hardstyle", label: "Hardstyle", start: 1999, parent: "trance" }
    ],
    timeline: [
      { year: 1977, lane: "disco", title: "Warehouse 開張", text: "芝加哥的 Warehouse 俱樂部開張，由 DJ Frankie Knuckles 負責放歌。後來的 house 就是在這裡長大的。" },
      { year: 1979, lane: "disco", title: "炸毀 disco 之夜", text: "芝加哥 Comiskey Park 棒球場舉辦 Disco Demolition Night（炸毀 disco 之夜），這件事常被當作 disco 在美國主流退燒的象徵。" },
      { year: 1984, lane: "house", title: "早期 house 唱片", text: "Jesse Saunders 發行〈On and On〉，常被稱為最早的 house 唱片之一。" },
      { year: 1985, lane: "techno", title: "常被稱為第一首 techno", text: "Juan Atkins 用 Model 500 這個名字發行〈No UFO's〉，一般被視為第一首 techno 作品（不過「哪一首才是第一首」至今仍有爭論）。" },
      { year: 1988, lane: "techno", title: "techno 在英國打響名號", text: "英國合輯《Techno! The New Dance Sound of Detroit》讓英國人認識了 techno 這個名字，並把它當成和芝加哥 house 不一樣的曲風。（這個字在 Detroit 本地其實更早就有人用了。）同一年，英國的 acid house（用 Roland TB-303 低音機做出「嘰嘰嘎嘎」怪聲的 house）熱潮爆發。" },
      { year: 1989, lane: "techno", title: "Love Parade 誕生", text: "第一屆 Love Parade（愛的大遊行）在西柏林舉行，是一場邊走邊跳舞的街頭派對。幾個月後，柏林圍牆倒下。" },
      { year: 1989, lane: "ambient_house", title: "休息室裡的新聲音", text: "倫敦 Heaven 俱樂部的 acid house 之夜旁邊，有一間叫 White Room 的休息室，Alex Paterson 和 Jimmy Cauty 在這裡放慢慢的音樂。同年 10 月，Paterson 和 Cauty 組成的 The Orb 發行〈A Huge Ever Growing Pulsating Brain That Rules from the Centre of the Ultraworld〉，是早期 ambient house 的代表作。" },
      { year: 1990, lane: "trance", title: "早期 trance 名作", text: "Age of Love 在比利時發行〈The Age of Love〉，是早期 trance 的代表作。" },
      { year: 1994, lane: "drum_and_bass", title: "Goldie〈Inner City Life〉", text: "Goldie 在 1994 年 11 月發行〈Inner City Life〉。單曲當時只打到英國榜第 49 名，但隔年收錄它的專輯《Timeless》衝進英國專輯榜第 7 名，常被認為是 jungle 和 Drum and Bass 開始受到主流注意的轉折點。" },
      { year: 1994, lane: "psytrance", title: "Goa trance 上了英國電台", text: "英國 DJ Paul Oakenfold 透過自己的唱片公司 Perfecto 大力推廣 Goa trance。1994 年 12 月，他在 BBC Radio 1 的 Essential Mix 節目放了兩小時的 Goa trance，這集後來被叫做「Goa Mix」，常被認為讓更多人認識了這種原本在印度果亞海灘派對流行的音樂。" },
      { year: 2001, lane: "dubstep", title: "FWD>> 開辦", text: "倫敦的 FWD>> 派對開辦，後來成為 dubstep 最重要的聚集地。" },
      { year: 2003, lane: "hardstyle", title: "第一屆 Defqon.1", text: "荷蘭的 Q-dance 在 Almere 的海灘辦了第一屆 Defqon.1 音樂節。它以 hardstyle 為主，後來常被稱為全世界最大的硬派舞曲音樂節之一。" },
      { year: 2010, lane: "techno", title: "Love Parade 落幕", text: "Love Parade 在德國 Duisburg 舉辦時發生人群推擠事故，造成 21 人死亡、數百人受傷。主辦單位隨後宣布，這個活動以後不再舉辦。" },
      { year: 2011, lane: "house", title: "EDM 在美國爆紅", text: "EDM 是電子舞曲的英文縮寫。瑞典 DJ 團體 Swedish House Mafia 在紐約 Madison Square Garden（可容納約兩萬人的大型體育館）開演出，門票據報導幾分鐘內就賣光。這常被當作電子舞曲在美國變成主流大生意的象徵。" },
      { year: 2012, lane: "dubstep", title: "dubstep 拿葛萊美", text: "美國製作人 Skrillex 以〈Scary Monsters and Nice Sprites〉拿下葛萊美獎「最佳舞曲錄音」，同一晚一共拿了三座。他的風格是更吵、更凶的美式 dubstep。" },
      { year: 2016, lane: "psytrance", title: "trance 巨星玩 psytrance", text: "荷蘭 trance DJ Armin van Buuren 和以色列雙人組 Vini Vici 合作〈Great Spirit〉，據說這是 Armin 的第一首 psytrance 作品，後來在德國、法國、荷蘭等地拿到金唱片認證。" },
      { year: 2021, lane: "drum_and_bass", title: "TikTok 帶回 DnB", text: "英國歌手 PinkPantheress 在 TikTok 上爆紅，她的〈Break It Off〉取樣了 1990 年代的 drum and bass 名曲〈Circles〉。常見的說法是，她讓很多年輕人重新聽見 drum and bass。" },
      { year: 2022, lane: "uk_garage", title: "UK garage 回榜首", text: "Eliza Rose 與 Interplanetary Criminal 合作的〈B.O.T.A. (Baddest Of Them All)〉衝上英國單曲榜第一名。Interplanetary Criminal 常被視為這波 UK garage 復興的代表人物之一。" },
      { year: 2023, lane: "house", title: "Beyoncé 致敬 house", text: "Beyoncé 帶有濃厚 house 味道的專輯《Renaissance》拿下葛萊美「最佳舞曲／電子音樂專輯」。她在得獎感言中感謝酷兒社群（同志、跨性別等 LGBTQ+ 族群）發明了這種音樂。" },
      { year: 2024, lane: "techno", title: "柏林 techno 列遺產", text: "柏林的 techno 文化被列入德國的國家級「非物質文化遺產」名錄（專門保護節慶、手藝、表演這類看不見摸不著的文化；這是德國依照聯合國教科文組織 UNESCO 的公約設立的國內名錄，不是 UNESCO 的世界名錄），推動者之一是 Love Parade 的創辦人 Dr. Motte。" }
    ],
    rhythms: [
      {
        id: "four_on_the_floor",
        term: "four-on-the-floor",
        zh: "四拍踩到底",
        meaning: "每一拍都踩一下大鼓，「咚、咚、咚、咚」從頭到尾不停。它像一個穩定的心跳，讓整個舞池的人都能輕鬆跟上。house、techno、trance 都是用這個當骨架。",
        pattern: { bpm: 124, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "先看最下面的大鼓：每一拍都有一下，排得整整齊齊。再看最上面的 hi-hat：它剛好落在兩下大鼓「中間」，所以聽起來是「咚—次—咚—次」。" },
        clips: ["73f5ff51-47e9-408b-8934-70371b7ba8cc", "96bbeaf8-b594-42ca-9091-adb9ed0d44c1"]
      },
      {
        id: "breakbeat",
        term: "breakbeat",
        zh: "切碎的鼓段",
        meaning: "從老的 funk、soul 唱片裡，把鼓手獨奏的那幾秒剪下來，再切碎、重新排列，當成節奏使用。最有名的是 The Winstons 在 1969 年歌曲〈Amen, Brother〉裡的一段鼓，叫做 Amen break。它不像四拍踩到底那麼規矩，聽起來比較亂、比較有彈性，是 drum and bass 的核心。",
        pattern: { bpm: 136, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x..x.x..x..x", kick: "x.x.......xx...." }, caption: "跟 four-on-the-floor 比一比：大鼓不再每拍都有，而是擠在一起、又空一大段。小鼓也不只落在第 2、4 拍，中間還會多冒出幾下，所以聽起來像在跳來跳去。" },
        clips: ["c33ee84b-6998-49f2-8332-1f3e3771c5ca", "b9337dda-3e11-4b60-96b2-bb251e445bf7"]
      },
      {
        id: "half_time",
        term: "half-time",
        zh: "半速感",
        meaning: "把小鼓的間隔拉長一倍，例如一小節只在第 3 拍打一下。歌的速度其實沒變，但耳朵會覺得慢了一半。所以一首 140 BPM 的曲子，聽起來會像 70 BPM 那樣又慢又重。",
        pattern: { bpm: 140, rows: { hat: "..x...x...x...x.", snare: "........x.......", kick: "x.....x........." }, caption: "看中間那排小鼓：整小節只有一下，落在正中央（第 3 拍）。平常小鼓一小節會打兩下，這裡只打一下，所以聽起來像速度砍半。" },
        clips: ["4e97e3cd-6549-4c25-85ad-944017a0a5bb", "8a9b445a-3a70-4fa1-bee9-3d7490705c80"]
      },
      {
        id: "two_step",
        term: "2-step",
        zh: "跳步節奏",
        meaning: "從 four-on-the-floor 拿掉一些大鼓，再把剩下的重拍挪個位置，節奏就變得一跳一跳的，像走路時故意踩著小碎步。這是 UK Garage 的招牌節奏。",
        pattern: { bpm: 132, swing: true, rows: { hat: "x.xx.xx.x.xx.xx.", snare: "....x.......x...", kick: "x.........x....." }, caption: "大鼓一小節只剩兩下，而且第二下故意晚一點才出現，中間留出空位。hi-hat 有很多「兩下黏在一起」的地方，再加上搖擺感（swing），聽起來就會一蹦一蹦。" },
        clips: ["435a1c69-a5df-4b51-8f1e-2d8b41a70f1d", "ac53b8e7-9f5d-4802-8196-2f2a4033f5ce"]
      }
    ],
    genres: [
      {
        id: "house",
        name: "House",
        zh: "浩室音樂",
        name_origin: "最常見的說法是，名字來自芝加哥 Warehouse（倉庫）俱樂部的簡稱，意思是「在 Warehouse 聽得到的那種音樂」。不過說法不只一種，例如芝加哥音樂人 Larry Heard 認為，名字來自 DJ 在家裡（house）做音樂。所以只能說「據說」。",
        one_liner: "像一個穩定又溫暖的心跳，配上鋼琴和教會味道的歌聲，讓人忍不住一直點頭。",
        born: [
          "House 在 1980 年代初誕生於芝加哥的地下俱樂部，最重要的地方叫 Warehouse。這裡的客人主要是黑人和拉丁裔的男同志，是一群在主流社會裡常被排擠的人。",
          "在這裡放歌的 DJ Frankie Knuckles，會把 disco 和歐洲的電子音樂剪接混在一起，再用鼓機加上拍手聲和 hi-hat。原本的歌被他「改裝」成更長、更適合一直跳下去的版本，house 就這樣慢慢成形。"
        ],
        listen_for: [
          { title: "每拍一下大鼓", text: "「咚、咚、咚、咚」從頭到尾穩穩地踩，這就是 four-on-the-floor。" },
          { title: "拍間的嘶聲", text: "兩下大鼓中間，會有一聲「次—」的 hi-hat，第 2、4 拍還常有拍手聲。" },
          { title: "鋼琴和弦", text: "常聽到鋼琴短短地「噹、噹」敲和弦，加上溫暖、帶有教會詩歌或 disco 味道的人聲。" },
          { title: "黏黏的怪低音", text: "如果低音聽起來扭來扭去、黏黏的、像在「嗚哇嗚哇」說話，那就是 house 的一個分支 acid house。" }
        ],
        story: [
          "早期 house 製作人手上的工具很簡單，常常就是鼓機加上合成器。其中一台常被提起的鼓機叫 Roland TR-808，1980 年推出，它的大鼓和拍手聲後來出現在無數首歌裡。",
          "因為這樣，house 的聲音聽起來有點「土法煉鋼」：鼓聲是機器的，旋律常常只有幾個重複的音，卻非常有勁。這種用簡單工具做出來的音樂，後來從芝加哥一路紅到了英國。"
        ],
        descendants: "House 後來長出很多分支，像是低音怪怪黏黏的 acid house、比較柔和放鬆的 deep house。它傳到英國後點燃了 rave 派對文化；紐約的 garage house 則成了 UK Garage 的源頭。",
        bpm_range: [115, 130],
        pattern: { bpm: 124, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "最下面一排大鼓每一拍都有，像穩定的心跳；hi-hat 夾在大鼓之間，形成「咚—次—咚—次」。這是簡化的典型範例，實際的歌會再加上各種變化。" },
        prompt: "Chicago house, 1980s, four-on-the-floor drum machine, offbeat open hi-hat, piano stabs, warm bassline, soulful, 122 bpm",
        prompt_zh: "芝加哥 house／1980 年代／鼓機打出每拍一下的大鼓／open hi-hat 落在兩拍中間／鋼琴短促地敲和弦／溫暖的低音旋律／有靈魂樂的感情／每分鐘 122 拍",
        takes: [
          { id: "2b2956b1-5dcf-4d5d-893c-8579c78c1031", duration: 30.76, bpm: 123.4, key: "D minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "house"] },
          { id: "fdd46f2e-b648-43cc-807b-78321164a0c5", duration: 30.76, bpm: 124.2, key: "D minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "house"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "house",
          note: "這兩段只給了「house」一個字。分析模型聽完，除了 house，還聽出 techno 和 deep house 的味道，代表結果比較模糊。上面寫得很詳細的版本，則只被判定成 house。提示詞寫得越清楚，結果越接近你要的。",
          takes: [
            { id: "b2501a50-fc35-48e8-bbdd-833ec694ff8a", duration: 30.76, bpm: 125.4, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "techno", "deep house"] },
            { id: "2f9cd22a-9c87-4b85-80f6-13a7b463e841", duration: 30, bpm: 123.2, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "house", "techno", "minimal / sparse"] }
          ]
        }
      },
      {
        id: "techno",
        name: "Techno",
        zh: "科技舞曲",
        name_origin: "中文常譯作「科技舞曲」，也有人音譯成「鐵克諾」，不過台灣大多直接叫英文 Techno。Techno 和 technology（科技）是同一個字根。據說 Juan Atkins 是從美國作家 Alvin Toffler 1980 年的書《The Third Wave》（第三波）裡「techno rebels」（科技叛逆者）這個詞得到靈感。",
        one_liner: "像走進一座半夜還在運轉的工廠，機器一直重複同樣的動作，你卻越聽越入迷。",
        born: [
          "Techno 在 1980 年代前半誕生於美國的 Detroit。這座城市以汽車工廠聞名，到處是機器和生產線。",
          "開創 techno 的是三個年輕人：Juan Atkins、Derrick May、Kevin Saunderson。他們都念過 Detroit 附近小鎮 Belleville 的高中，所以大家叫他們 Belleville Three（Belleville 三人組）。他們用合成器和鼓機，做出一種聽起來像未來、像機器的跳舞音樂。"
        ],
        listen_for: [
          { title: "大鼓一樣穩", text: "跟 house 一樣每拍一下大鼓，但通常更快、更硬、更有衝勁。" },
          { title: "冰冷的機器聲", text: "聲音冷冷的、像機器在運轉，很少有人唱歌，也很少有溫暖的鋼琴。" },
          { title: "一小段一直轉", text: "一小段合成器旋律反覆播放好幾分鐘，像在被催眠。" },
          { title: "音色慢慢變", text: "曲子不是靠副歌推高潮，而是讓聲音慢慢變亮、變暗，像有人緩緩轉動收音機的旋鈕。" }
        ],
        story: [
          "1988 年，英國發行了一張合輯，叫《Techno! The New Dance Sound of Detroit》（Techno！來自 Detroit 的新舞曲之聲）。這張唱片讓英國人開始把 techno 當成一種和芝加哥 house 不一樣的音樂。",
          "有趣的是，techno 在自己的家鄉美國一直算是小眾，反而在英國和德國變成大批年輕人瘋狂的音樂。後來柏林甚至變成了 techno 的第二個家。"
        ],
        descendants: "柏林圍牆倒下後，Tresor 等俱樂部在柏林開張（Tresor 開在一間舊百貨公司地下的金庫裡，Tresor 就是德文的「保險箱」），讓柏林成為 techno 的第二個重鎮。德國 Frankfurt 的 techno 圈則孕育出了 trance。",
        bpm_range: [125, 135],
        pattern: { bpm: 132, rows: { hat: "xxoxxxoxxxoxxxox", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "大鼓和 house 一樣每拍都有，但最上面的 hi-hat 幾乎每一格都在打，像機器不停地「次次嘶次」。這種密密麻麻的感覺，讓 techno 聽起來更緊、更像在趕路。" },
        prompt: "Detroit techno, late 1980s, driving four-on-the-floor kick, hypnotic synth sequence, futuristic, mechanical, minimal, 130 bpm",
        prompt_zh: "Detroit techno／1980 年代後期／一路往前推、每拍一下的大鼓／像催眠一樣反覆的合成器旋律／有未來感／像機器／簡約、東西不多／每分鐘 130 拍",
        takes: [
          { id: "cd6d34c7-0004-48ec-93ff-535ccf85ee17", duration: 30, bpm: 132.9, key: "F minor", meter: "4/4", heard: ["instrumental", "no voice", "techno", "minimal / sparse"] },
          { id: "4d142dac-b649-4d86-975f-274c770b14d6", duration: 30.76, bpm: 130.8, key: "F minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "techno", "minimal / sparse"] }
        ]
      },
      {
        id: "trance",
        name: "Trance",
        zh: "出神音樂",
        name_origin: "中文常譯作「出神音樂」，也有人叫它「迷幻舞曲」，但口語上大多直接說 Trance。Trance 這個英文字的意思是「恍惚、出神」，就是那種整個人飄飄然、好像進入另一個世界的狀態。這個名字點出了這種音樂想帶給人的感覺。",
        one_liner: "像坐雲霄飛車：先慢慢爬到最高點，安靜一下，然後整首歌帶著你衝下去。",
        born: [
          "Trance 在 1980 年代末到 1990 年代初，從德國 Frankfurt 的 techno 圈，以及一種叫 EBM（Electronic Body Music，很重拍、很硬的電子音樂）的圈子發展出來。",
          "德國 DJ Sven Väth 參與創立的唱片公司 Eye Q（1991 年）和 Harthouse（1992 年），發行了很多早期的 trance 名作。"
        ],
        listen_for: [
          { title: "鼓聲突然消失", text: "曲子中段，鼓會全部停掉，只剩和弦和旋律飄著（breakdown）。" },
          { title: "慢慢堆回高潮", text: "接著聲音一層層疊上去、越來越緊張（build-up），最後大鼓回來，整首歌爆開。" },
          { title: "快速轉圈的音", text: "一串音快速地上上下下跑，像水珠在轉，這叫 arpeggio（琶音，把和弦的音一個一個快速彈出來）。" },
          { title: "厚亮的和弦", text: "合成器和弦像很多把小提琴一起拉，又厚又亮，情緒很滿，常帶一點感傷。" }
        ],
        story: [
          "〈The Age of Love〉在 1990 年從比利時發行時，其實並不暢銷。",
          "轉機出現在 1992 年。德國雙人組 Jam & Spoon 為它做了一個 remix，叫「Watch Out for Stella」，推出後才大紅。這個版本裡的很多做法，後來成了 trance 的招牌，常被當作 trance 的原型。"
        ],
        descendants: "Trance 後來分出 Goa trance（源自印度果亞海灘派對，再延伸出更迷幻的 psytrance）、情緒更激昂的 uplifting trance，以及更硬更快的 hard trance。hard trance 又影響了 hardstyle。",
        bpm_range: [128, 140],
        pattern: { bpm: 138, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x...", bass: ".xxx.xxx.xxx.xxx" }, caption: "上面三排鼓跟 house 幾乎一模一樣。差別在最下面的低音：它填滿大鼓之間的空隙，「咚嗒嗒嗒、咚嗒嗒嗒」一路滾動，加上旋律和情緒起伏，才是 trance 的味道。" },
        prompt: "1990s trance, euphoric supersaw lead, rolling arpeggio, build and breakdown, four-on-the-floor kick, 138 bpm",
        prompt_zh: "1990 年代 trance／讓人興奮、又厚又亮的合成器主旋律（supersaw，一種像很多台合成器同時發聲的音色）／一直滾動的琶音／有慢慢堆高和鼓聲抽掉的段落／每拍一下的大鼓／每分鐘 138 拍",
        takes: [
          { id: "f9558bf7-9500-4d00-9fff-6c0bb9e9d4e8", duration: 30.76, bpm: 138, key: "F minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "techno", "trance"] },
          { id: "42a7d941-259a-407d-9976-9edb611e8153", duration: 30.76, bpm: 138, key: "Ab minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "techno", "trance"] }
        ]
      },
      {
        id: "drum_and_bass",
        name: "Drum and Bass",
        zh: "鼓打貝斯",
        name_origin: "名字就是字面意思：drum（鼓）和 bass（低音）。這種音樂的主角就是又快又碎的鼓，加上又低又沉的低音，其他東西都是配角。常簡寫成 DnB 或 D&B。",
        one_liner: "鼓聲快得像在狂奔，底下的低音卻慢慢地、沉沉地晃，一快一慢同時進行。",
        born: [
          "Drum and Bass 在 1990 年代初的英國誕生。",
          "1990 年前後，英國的 rave 派對裡流行一種叫 breakbeat hardcore 的音樂，把切碎的鼓段越加越快。再往下演變，就成了 jungle，jungle 又長成了 Drum and Bass。"
        ],
        listen_for: [
          { title: "速度非常快", text: "大約每分鐘 160–180 拍，比 house 快了一大截。" },
          { title: "鼓是碎的", text: "鼓不是平均的「咚咚咚咚」，而是切碎重組的 breakbeat，最常見的是 Amen break。" },
          { title: "上快下慢", text: "很深的 sub-bass 在底下慢慢移動，跟上面飛快的鼓形成對比。" },
          { title: "兩種脾氣", text: "liquid 類型溫柔，有溫暖的和弦和人聲；neurofunk 類型很兇，低音聽起來像金屬在摩擦。" }
        ],
        story: [
          "1997 年，Roni Size & Reprazent 的專輯《New Forms》拿下英國的 Mercury Prize（水星獎，英國很重要的年度最佳專輯獎）。",
          "在這之前，drum and bass 被看成只在俱樂部和地下電台聽得到的音樂。這座獎讓主流樂評開始認真看待它。"
        ],
        descendants: "Drum and Bass 之後分出旋律柔和的 liquid funk，以及從 techstep 演變出來、聲音冷硬的 neurofunk。2020 年代，它又透過 TikTok 等平台重新被年輕人聽見。",
        bpm_range: [160, 180],
        pattern: { bpm: 174, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.........x....." }, caption: "看起來格子不密，但別忘了速度是 174 BPM，比 house 快很多。大鼓一小節只有兩下，而且第二下故意錯開位置；小鼓落在第 2、4 拍，整體聽起來是又快又跳的「咚—啪—咚啪」。" },
        prompt: "drum and bass, 1990s UK jungle roots, fast chopped breakbeat, deep sub bass, atmospheric pads, 174 bpm",
        prompt_zh: "Drum and Bass／帶有 1990 年代英國 jungle 的根源／快速、切碎的 breakbeat 鼓段／很深的超低音／營造空間氣氛、長長鋪著的背景和弦（pad）／每分鐘 174 拍",
        takes: [
          { id: "cfa30829-d316-4894-ae05-135ad5259a1e", duration: 30.76, bpm: 173.9, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "drum kit", "neurofunk", "liquid drum and bass"] },
          { id: "71324774-981d-433e-871a-73e0c5fbdfd2", duration: 30.76, bpm: 173.9, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "drum kit", "drum and bass", "neurofunk"] }
        ]
      },
      {
        id: "dubstep",
        name: "Dubstep",
        zh: "迴響貝斯",
        name_origin: "中文有人譯作「迴響貝斯」，但台灣多半直接叫英文 Dubstep。Dubstep 是兩個字拼起來的：dub 指牙買加的 dub reggae（一種加了很多回音、低音很重的雷鬼音樂），step 來自 UK Garage 的 2-step 節奏。名字本身就說明了它的兩個祖先。",
        one_liner: "又慢又重，低音像巨大的怪獸在喘氣，中間還留了很多讓人屏住呼吸的空白。",
        born: [
          "Dubstep 在 2000 年代初的南倫敦誕生。",
          "早期有幾個重要據點：Croydon 區的唱片行 Big Apple Records、2001 年開辦的 FWD>> 派對，以及雙人組 Digital Mystikz 在 Brixton 區辦的 DMZ 派對。一小群人在這些地方交換唱片、試放新歌，慢慢磨出這種聲音。"
        ],
        listen_for: [
          { title: "聽起來慢一半", text: "標示速度大約 140 BPM，聽起來卻像 70 BPM，這就是 half-time。下面兩段的實測 BPM 就是 70。" },
          { title: "大量空白", text: "大鼓在第 1 拍，小鼓在第 3 拍，中間空空的，像在等待什麼。" },
          { title: "會晃的低音", text: "很重的 sub-bass 會「哇—哇—哇」地一開一合，大家叫它 wobble bass（搖晃低音）。" },
          { title: "陰暗的回音", text: "早期英國 dubstep 氣氛陰暗、東西很少，帶著 dub reggae 那種長長的回音。" }
        ],
        story: [
          "2006 年 1 月，英國國家電台 BBC Radio 1 的 DJ Mary Anne Hobbs 推出一集特別節目「Dubstep Warz」，邀請 dubstep 圈的製作人輪流上場。",
          "原本只在南倫敦小圈子流傳的聲音，一下子被全國、甚至國外的聽眾聽到。很多人說，這是 dubstep 走出地下的轉捩點。"
        ],
        descendants: "2000 年代末到 2010 年代初，美國出現更吵、更凶的 brostep，低音像機器人在咆哮。代表人物 Skrillex 在 2012 年拿下葛萊美獎，讓 dubstep 在美國大紅。",
        bpm_range: [138, 142],
        pattern: { bpm: 140, rows: { hat: "..x...x...x...x.", snare: "........x.......", kick: "x.....x........." }, caption: "看中間的小鼓：整小節只出現一次，落在正中央，所以聽起來慢一半。大鼓也只有兩下，其他地方大多是空的，這些空白就是留給沉重低音的位置。" },
        prompt: "early UK dubstep, South London 2000s, half-time drums, heavy wobble sub bass, dark, sparse, 140 bpm",
        prompt_zh: "早期英國 dubstep／2000 年代南倫敦／半速感的鼓／很重、會搖晃的超低音／陰暗／東西少、留很多空白／每分鐘 140 拍",
        takes: [
          { id: "995de028-5239-4fab-8bf1-2b3bc8780c17", duration: 30.76, bpm: 70, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "bass instrument", "dubstep", "riddim"] },
          { id: "14290fbf-fa57-4ce4-b679-b9f7b63d521b", duration: 30.76, bpm: 70, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "bass instrument", "dubstep", "trap edm", "trap"] }
        ]
      },
      {
        id: "uk_garage",
        name: "UK Garage",
        zh: "英式車庫舞曲",
        name_origin: "Garage 字面是「車庫」，但這裡跟車庫無關。這個字來自紐約的 Paradise Garage 俱樂部，DJ Larry Levan 在那裡駐場放歌，那種音樂就被叫做 garage。英國人把它改造後，加上 UK 兩個字區分。中文維基稱它「英國車庫」，台灣多半直接叫英文 UK Garage 或 UKG。",
        one_liner: "節奏一蹦一蹦、像在踩小碎步，配上被切碎又加速的人聲，又帥又輕快。",
        born: [
          "UK Garage 在 1990 年代初到中期的倫敦誕生。",
          "倫敦的 DJ 把紐約的 garage house，和 jungle、ragga（牙買加的一種快嘴說唱雷鬼）、R&B 混在一起，做出一種更有彈性、更跳的節奏。"
        ],
        listen_for: [
          { title: "速度中等偏快", text: "大約每分鐘 130–138 拍，比 house 稍快一點。" },
          { title: "大鼓有空拍", text: "大鼓不再每拍都踩，聽起來一跳一跳、中間有空隙，這就是 2-step。" },
          { title: "搖擺的 hi-hat", text: "hi-hat 不是平均地打，而是一長一短、帶著搖擺感，讓人想跟著晃肩膀。" },
          { title: "切碎的人聲", text: "人聲常被切成一小塊一小塊、加速或變調，當成樂器在用；也常有 R&B 式的主唱。" }
        ],
        story: [
          "早期的 garage 派對多半辦在星期天晚上。常見的說法是，主辦人一開始只租得到星期天的場地，因為星期五、星期六的夜晚，大多留給當時更紅、速度更快的 jungle 和 drum and bass 派對。",
          "結果這反而變成一種特色，這個圈子因此被叫做「Sunday Scene」（星期天的派對圈）。很多人跳完週末的通宵派對，星期天還想繼續跳，就會來這裡。"
        ],
        descendants: "UK Garage 粗獷的一支在 2000 年代初變成 grime（一種很快、很兇的英國饒舌），陰暗的一支孕育出 dubstep，另外還長出 bassline、UK funky、future garage 等比較小的分支。2020 年代，一批年輕製作人又讓它重新流行起來。",
        bpm_range: [130, 138],
        pattern: { bpm: 132, swing: true, rows: { hat: "x.xx.xx.x.xx.xx.", snare: "....x.......x...", kick: "x.........x....." }, caption: "跟 house 的圖比比看：大鼓從四下少到只剩兩下，第二下還故意往後挪。hi-hat 有很多「兩下黏在一起」的地方，加上搖擺感，就變成一蹦一蹦的 2-step。" },
        prompt: "UK garage, 2-step, late 1990s London, shuffled syncopated drums, skippy hi-hats, organ stabs, warm sub bass, 132 bpm",
        prompt_zh: "UK Garage／2-step 跳步節奏／1990 年代後期的倫敦／帶搖擺感、重拍故意錯開的鼓／一蹦一蹦的 hi-hat／風琴短促地敲和弦／溫暖的超低音／每分鐘 132 拍",
        takes: [
          { id: "d55e1a95-e03d-44b4-87d2-912c072889c8", duration: 30.76, bpm: 133.4, key: "B minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "organ", "uk garage"] },
          { id: "8e40f549-fe3c-4646-87a4-ea3307c0c3e8", duration: 30.76, bpm: 133.6, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "organ", "uk garage"] }
        ]
      },
      {
        id: "hardstyle",
        name: "Hardstyle",
        zh: "硬派音樂",
        name_origin: "中文維基的條目名稱是「硬派音樂」（簡稱「硬派」），不過台灣口語多半直接說英文 Hardstyle。字面意思就是「硬的風格」，指它又硬又破音的大鼓。",
        one_liner: "大鼓硬得像鐵鎚敲在胸口，上面卻飄著激昂、讓人想舉手大喊的旋律。",
        born: [
          "Hardstyle 在 1990 年代末出現，發源地通常被說成荷蘭、比利時和義大利，其中以荷蘭最重要。一般認為它混合了 hard trance（更硬、更快的 trance）和 hardcore techno、gabber（荷蘭一帶又快又兇的電子舞曲）等元素，一路演變出來。",
          "荷蘭的活動公司 Q-dance 大力推動這種音樂。2003 年，它在荷蘭 Almere 的海灘辦了第一屆 Defqon.1 音樂節，主要就是放 hardstyle。這個音樂節後來常被稱為全世界最大的「硬派舞曲」音樂節之一。據報導，近年它一天大約有 7 萬多人入場，連續好幾天加起來超過 20 萬人次。"
        ],
        listen_for: [
          { title: "破音的大鼓", text: "大鼓被故意加上破音（distortion，把聲音推到爆、帶點沙沙撕裂感），聽起來像「碰！」地砸下來，是整首歌真正的主角。" },
          { title: "反拍的低音", text: "每下大鼓後面，緊跟著一聲「嗚—」的低音，落在兩拍中間，叫做 reverse bass（反向低音）。大鼓和低音一前一後，聽起來像「碰嗚、碰嗚」。" },
          { title: "尖叫的合成器", text: "合成器常發出刺耳、像尖叫一樣的聲音（screech）；另一種常見做法是又大又激昂的旋律，讓整個舞台的人一起舉手。" },
          { title: "速度約 150 拍", text: "早期大約每分鐘 140 多拍，後來大多穩定在 150 拍左右，比 trance 快一點，但比 drum and bass 慢。" }
        ],
        story: [
          "Hardstyle 的大型音樂節，常會為每一年的活動做一首專屬「主題曲」（anthem）。例如 2006 年 Defqon.1 的主題曲是荷蘭雙人組 Showtek 的〈The Colour of the Harder Styles〉（更硬風格的色彩）。",
          "這些主題曲在音樂節的最後一晚播放時，全場幾萬人一起跟著大鼓跳、一起舉手，成了很多樂迷心中的「年度大事」。所以 hardstyle 的經典名曲，很多都跟音樂節綁在一起。"
        ],
        descendants: "常見的說法是：大約 2010 年前後，hardstyle 分出旋律更激昂的 euphoric hardstyle，以及氣氛更陰暗、旋律更少、大量使用尖叫合成器的 rawstyle；同一時期也有人把它和 dubstep 混在一起，叫做 dubstyle。",
        bpm_range: [140, 160],
        pattern: { bpm: 150, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x...", bass: "..x...x...x...x." }, caption: "這是簡化過的示意圖。上面三排看起來跟 house 很像，大鼓一樣每拍都有。關鍵在最下面的低音：它剛好落在每兩下大鼓的正中間，形成「碰嗚、碰嗚」，這就是 reverse bass。再加上大鼓本身又硬又破音，味道就完全不同了。" },
        vocals: false,
        prompt: "hardstyle, 2000s Netherlands, hard distorted kick drum with reverse bass, euphoric screeching synth lead, four-on-the-floor, festival energy, instrumental, 150 bpm",
        prompt_zh: "hardstyle／2000 年代的荷蘭／又硬又破音的大鼓，加上反向低音（reverse bass）／讓人興奮、像尖叫一樣刺耳的合成器主旋律／每拍一下的大鼓／音樂節大舞台的能量／純器樂（不要人聲）／每分鐘 150 拍。（注意：我們要求不要人聲，但分析模型在兩段裡都聽到男聲，表示 Suno 還是自己加了人聲。）",
        takes: [
          { id: "2bd18549-662e-44a5-9cb0-e702741396a0", duration: 30.64, bpm: 150.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "synthesizer", "hardstyle", "techno"] },
          { id: "bb34d50b-12a4-403b-bd21-1bebfee772ed", duration: 30.76, bpm: 150.1, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "techno", "hardstyle"] }
        ]
      },
      {
        id: "psytrance",
        name: "Psytrance",
        zh: "迷幻出神",
        name_origin: "中文維基的條目名稱是「迷幻出神」，全名是 psychedelic trance，常簡稱 Psytrance 或 Psy，口語上大多直接說英文。psychedelic 的意思是「迷幻的」，trance 就是前面介紹過的「出神音樂」。",
        one_liner: "低音像停不下來的火車輪子一路滾動，上面各種怪聲音轉來轉去，讓人像被催眠。",
        born: [
          "故事要從印度西岸的果亞（Goa）說起。1960 年代中期起，很多西方嬉皮來到果亞的海灘，在那裡辦派對。1970 年代大家放的多半是迷幻搖滾；到了 1980 年代，DJ 們開始改放從歐洲帶來的電子音樂。",
          "1990 年代初，這些海灘派對發展出一種叫 Goa trance（果亞出神）的音樂；1993 年起，這種果亞風格的派對傳到世界各地。一般認為，後來隨著數位製作工具普及，Goa trance 又演變成聲音更緊、更像機器的 psytrance。"
        ],
        listen_for: [
          { title: "滾動的低音", text: "每拍一下大鼓，大鼓之間塞滿短短的低音，「咚嗒嗒嗒、咚嗒嗒嗒」一路滾，像火車輪子壓過鐵軌，從頭到尾幾乎不停。" },
          { title: "吱吱嘎嘎的怪聲", text: "常有像 acid house 那樣扭來扭去、「嘰嘎嘰嘎」的合成器聲，還有像從太空傳來的各種怪音效，在左右耳之間飛來飛去。" },
          { title: "每八小節換花樣", text: "聲音大約每隔八小節（也就是 32 拍）就換一點花樣，多加一層或拿掉一層，讓你一直有新東西可以聽。" },
          { title: "又長又快", text: "速度大約每分鐘 140 多拍，一首常常有 6 到 10 分鐘長，適合在戶外跳一整晚。" }
        ],
        story: [
          "以色列在 psytrance 圈很重要。英國樂評人 Simon Reynolds 就提到，以色列、澳洲、瑞典等地都有 psytrance 的領頭人物。像 1996 年在以色列 Haifa 組成的 Infected Mushroom、來自 Tel Aviv 的 Astral Projection，都是很有名的團體。",
          "今天 psytrance 最有名的舞台之一，是葡萄牙每兩年舉辦一次的 Boom Festival。它一開始是 psytrance 音樂節，後來也加進了世界音樂等其他類型。"
        ],
        descendants: "Psytrance 又分出很多支：能量很滿的 full-on（大約每分鐘 140–148 拍）、progressive psytrance，以及更陰暗、更快（150 拍以上）的 dark psytrance；另外還有慢下來、不太適合跳舞的 psybient（psy 加上 ambient）。",
        bpm_range: [130, 150],
        pattern: { bpm: 145, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x...", bass: ".xxx.xxx.xxx.xxx" }, caption: "這是簡化過的示意圖。看最下面兩排：大鼓每拍一下，低音把大鼓之間的三格全部填滿，變成「咚嗒嗒嗒」。trance 也常用這種低音，但在 psytrance 裡它更緊、更突出，是整首歌的引擎；上面再疊上扭來扭去的怪聲音。" },
        vocals: false,
        prompt: "psytrance, Goa trance roots, rolling sixteenth-note bassline, hypnotic squelchy acid synths, psychedelic layered effects, four-on-the-floor kick, instrumental, 145 bpm",
        prompt_zh: "psytrance／帶有 Goa trance 的根源／以十六分音符（一拍切成四小格）一路滾動的低音旋律／像被催眠、吱吱嘎嘎的 acid 合成器聲／層層疊疊的迷幻音效／每拍一下的大鼓／純器樂（不要人聲）／每分鐘 145 拍。（注意：我們要求不要人聲，但分析模型在第 1 段聽到人聲；第 2 段才是沒有人聲的純器樂。）",
        takes: [
          { id: "d4b322a6-5cc8-4807-899e-694662fa019c", duration: 29.96, bpm: 144.9, key: "G minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "techno", "trance"] },
          { id: "3f924353-a7c3-4e9c-9bcf-f4e31536e026", duration: 29.92, bpm: 96.7, key: "A minor", meter: "3/4", heard: ["instrumental", "no voice", "synthesizer", "techno", "trance", "psytrance"] }
        ]
      },
      {
        id: "ambient_house",
        name: "Ambient House",
        zh: "氛圍浩室",
        name_origin: "名字就是 ambient（氛圍音樂，一種不強調節奏、像空氣一樣包圍你的音樂）加上 house。中文維基沒有獨立條目，只在「電子音樂類型列表」裡寫作「氛圍浩室」，所以沒有固定的中文名，台灣多半直接說英文。",
        one_liner: "像跳完舞後躺在雲上休息：鼓聲輕輕的，周圍飄著夢一樣的長音和鳥叫聲。",
        born: [
          "Ambient house 在 1980 年代末的英國出現。當時 acid house 派對很熱鬧，有些俱樂部會另外設一間 chill-out room（休息室），讓跳累的人坐下來，聽比較慢、比較安靜的音樂。",
          "1989 年，DJ Paul Oakenfold 在倫敦 Heaven 俱樂部辦 acid house 之夜，旁邊的休息室叫 White Room，由 Alex Paterson 和 Jimmy Cauty 等人負責放音樂。Paterson 和 Cauty 一起組成了 The Orb。音樂資料庫 AllMusic 的樂評就說，ambient house「幾乎是」The Orb 發明的。"
        ],
        listen_for: [
          { title: "輕輕的四拍", text: "很多時候還是每拍一下大鼓，但聲音放得很軟、很遠，速度也比一般 house 慢一些；有些段落乾脆把鼓整個拿掉。" },
          { title: "飄浮的長音", text: "合成器鋪出又長又軟的背景和弦（pad），像霧一樣把你包起來。" },
          { title: "大自然和說話聲", text: "常混進鳥叫、水聲，或從電影、廣播、放鬆錄音帶剪下來的說話片段，忽遠忽近地飄進飄出。" },
          { title: "慢慢變的琶音", text: "一串合成器音符反覆播放，音色一點一點地改變，不急著把你推向高潮。" }
        ],
        story: [
          "The Orb 的〈Little Fluffy Clouds〉（小小的蓬鬆雲朵）在 1990 年發行。開頭那段夢幻的說話聲，取樣自美國歌手 Rickie Lee Jones 的一段訪談；這首歌第一次發行時只打到英國單曲榜第 87 名，1993 年重新發行時打進了第 10 名。",
          "同一時期，Jimmy Cauty 和 Bill Drummond 的團體 The KLF 在 1990 年發行專輯《Chill Out》（放鬆一下），音樂網站 Pitchfork 稱它是 ambient house 最有影響力的唱片之一。"
        ],
        descendants: "Ambient house 這個名稱後來很少有人用了，因為它被拆成更細的類型。它的影子留在 chill-out（放鬆音樂）、ambient techno，還有 psytrance 圈裡的 psybient 裡。",
        pattern: { bpm: 110, rows: { hat: "..x...x...x...x.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "這是簡化過的示意圖。格子跟 house 幾乎一樣，大鼓每拍一下。差別在聽不到的地方：速度比較慢，每一下都打得很輕，hi-hat 也只是輕輕的「次」。很多 ambient house 的段落甚至完全沒有鼓，只剩飄浮的長音。" },
        vocals: false,
        prompt: "ambient house, early 1990s UK chill-out room, soft four-on-the-floor kick, dreamy floating pads, nature samples, gentle, spacey, instrumental, 110 bpm",
        prompt_zh: "ambient house／1990 年代初英國俱樂部的休息室（chill-out room）／輕柔的每拍一下大鼓／像在飄浮、夢幻的長音背景（pad）／大自然的取樣聲音／溫柔／有太空感／純器樂（不要人聲）／每分鐘 110 拍",
        takes: [
          { id: "d7f7b19e-b157-40be-8550-664159ca1b28", duration: 30.76, bpm: 108.8, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "ambient", "techno", "calm peaceful", "dreamy ethereal", "minimal / sparse"] },
          { id: "6ea8fd65-b5ac-4517-a37e-09855dbf8c46", duration: 30.76, bpm: 110.5, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "ambient", "techno", "house", "calm peaceful", "dreamy ethereal", "minimal / sparse"] }
        ]
      }
    ],
    pairs: [
      { a: "house", b: "techno", difference: "兩個都是每拍一下大鼓，所以第一耳很像。請注意上面的聲音：house 比較溫暖，常有鋼琴、拍手聲和帶有教會味道的人聲；techno 比較冰冷，幾乎沒人唱歌，只有機器聲一直重複、慢慢變化，速度通常也比較快。" },
      { a: "drum_and_bass", b: "dubstep", difference: "兩個都有很重的低音，但請注意鼓。Drum and Bass 的鼓真的很快（約 160–180 BPM），切碎的鼓一路往前衝。Dubstep 雖然標示約 140 BPM，但小鼓一小節只打一下，聽起來又慢又重，重點在搖晃的低音和中間的空白。" },
      { a: "uk_garage", b: "house", difference: "請注意大鼓。House 的大鼓每拍都在，平平穩穩，很好跟著踩。UK Garage 會拿掉一些大鼓，再加上搖擺的 hi-hat，聽起來一跳一跳；人聲也常被切碎、加速或變調。" },
      { a: "trance", b: "techno", difference: "請注意有沒有旋律可以哼。Trance 有清楚的旋律和和弦，情緒起伏很大，中段會把鼓整個抽掉，再慢慢堆回高潮。Techno 重視節奏和音色，很少有能哼出來的旋律，也很少有這種戲劇性的停頓。" },
      { a: "psytrance", b: "trance", difference: "兩個是親戚，都是每拍一下大鼓，速度也接近。請注意旋律和低音：trance 重視能哼出來的大旋律和情緒起伏，中段常把鼓抽掉再堆回高潮。Psytrance 的低音更緊、一路滾動，是整首歌的引擎，上面多是扭來扭去的怪音效，很少有讓人想跟著唱的旋律，感覺比較像被催眠，而不是被感動。" },
      { a: "ambient_house", b: "house", difference: "Ambient house 本來就是 house 的放鬆版，所以骨架一樣是每拍一下大鼓。請注意力道和空間：house 的鼓和拍手聲清楚有力，讓人想跳；ambient house 的鼓又輕又遠、速度比較慢，有時乾脆消失，大部分空間留給飄浮的長音、鳥叫和說話片段，比較適合躺著聽。" }
    ]
  }
;
