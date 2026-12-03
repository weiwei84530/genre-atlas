// Data for the genre listening guide: the Pop family (index.html renders whatever is in window.FAMILIES).
// Same shape as edm.family.js. `prompt` is the exact style string sent to Suno.
// Story text drafted and web-checked by a research agent on 2026-12-02 for junior-high readers
// (no music background). Single-source or oral-history claims are worded with hedges such as "reportedly" or "the usual story is that".
// `takes`, `clips` and `note` hold __...__ placeholders that a script fills in later with clip ids,
// measured bpm/key and analysis notes. Do not edit the placeholders by hand.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
// `bpm_range` is omitted for traditional_pop, j_pop, k_pop and mandopop: their tempo varies too widely
// (ballads to dance songs) for one usual range. The remaining ranges are reasonable estimates, not sourced figures.
(window.FAMILIES = window.FAMILIES || {}).pop =
  {
    id: "pop",
    name: "流行",
    en: "Pop",
    tagline: "寫給最多人聽、一聽就會跟著哼的歌",
    intro: [
      "流行音樂（pop，popular 的簡稱）不是靠某一種鼓點或樂器來認，而是靠一個目標：讓最多人喜歡、記得住、跟著唱。所以它的共同點是好記的旋律、清楚的歌詞，以及一段一聽就忘不掉的副歌。",
      "故事要從 19 世紀末的紐約說起。當時一條叫 Tin Pan Alley 的街上擠滿了賣「樂譜」的出版社，專業作曲家像工廠一樣寫歌，讓大家買回家自己彈唱。後來收音機、唱片和排行榜出現，歌手站到了舞台中央，這就是最早的流行歌。",
      "1950 年代後半，搖滾樂和節奏藍調把年輕人搶走了。流行音樂也跟著換新衣：1960 年代有女子團體的甜美和聲，1980 年代有合成器和鼓機做出的電子聲音，再加上 MTV 讓「看歌」變得跟「聽歌」一樣重要。",
      "流行音樂也不只屬於美國和英國。上海在 1920 年代就有中文流行歌；日本在 1970 到 80 年代長出 city pop，後來發展成 J-pop；韓國在 1990 年代打造出 K-pop 偶像產業；台灣則是華語流行音樂最重要的基地之一。",
      "這一頁的十種曲風，有的是不同年代的流行樣貌，有的是不同地區的流行音樂。它們彼此借來借去，所以聽的時候，請注意年代感、樂器和語言，這些是最好的線索。"
    ],
    terms: [
      { term: "verse", zh: "主歌", explain: "歌曲裡負責「說故事」的段落。每一段主歌的旋律差不多，但歌詞會換，像故事的第一章、第二章。" },
      { term: "chorus", zh: "副歌", explain: "歌曲裡最重要、最常重複的段落，通常也是最高音、最熱鬧的地方。大家會跟著唱的，幾乎都是副歌。" },
      { term: "hook", zh: "記憶點（勾子）", explain: "一小段讓人一聽就忘不掉的旋律、歌詞或聲音，像釣魚的鉤子一樣把耳朵「勾住」。它常常就在副歌裡。" },
      { term: "chord", zh: "和弦", explain: "好幾個音同時彈出來的聲音，例如在鋼琴上一次按下三個鍵。和弦決定歌曲聽起來是開心、感傷還是緊張。" },
      { term: "key change", zh: "轉調", explain: "歌曲唱到後段時，整首歌突然往上「升一階」，所有音都變高一點。效果像爬樓梯到了新的一層，讓最後一次副歌聽起來更激動。" },
      { term: "harmony", zh: "和聲", explain: "主唱唱旋律的同時，其他人唱不同但搭配得好聽的音，聲音疊在一起變得更厚、更漂亮。合唱團就是靠和聲。" },
      { term: "crooner", zh: "低吟歌手", explain: "1920 年代出現、1940 到 1950 年代最紅的一種男歌手，靠近麥克風用輕柔、溫暖的聲音唱歌，好像在你耳邊說話，而不是用力大聲唱。" },
      { term: "producer", zh: "製作人", explain: "負責把一首歌「做出來」的人：決定用什麼樂器、聲音要怎麼處理、歌手要怎麼唱。很像電影導演，自己不一定上台，卻決定整首歌的樣子。" },
      { term: "synthesizer", zh: "合成器", explain: "用電路或電腦「憑空做出」聲音的樂器，通常長得像鍵盤。它可以模仿各種樂器，也可以做出現實世界沒有的科幻聲音。" },
      { term: "drum machine", zh: "鼓機", explain: "一台可以自己打鼓的機器。設定好哪一格打大鼓、哪一格打小鼓，它就會準確地一直重複，永遠不會累。" },
      { term: "music video", zh: "音樂錄影帶（MV）", explain: "為一首歌拍的短片，讓歌曲有畫面、有故事。1981 年美國 MTV 頻道開播後，MV 變成流行歌手一定要有的武器。" },
      { term: "idol", zh: "偶像", explain: "在日本和韓國，指經過公司長時間訓練、唱歌跳舞都要會的歌手，粉絲支持的不只是歌，還有他們這個人。正式出道前的受訓階段叫做「練習生」。" }
    ],
    lanes: [
      { id: "tin_pan_alley", label: "Tin Pan Alley", start: 1885, parent: null },
      { id: "traditional_pop", label: "Traditional Pop", start: 1940, parent: "tin_pan_alley" },
      { id: "rhythm_and_blues", label: "Rhythm and Blues／Doo-wop", start: 1949, parent: null },
      { id: "girl_group", label: "Girl Group", start: 1958, parent: "rhythm_and_blues" },
      { id: "disco", label: "Disco", start: 1972, parent: "rhythm_and_blues" },
      { id: "synth_pop", label: "Synth-pop", start: 1977, parent: null },
      { id: "dance_pop", label: "Dance-pop", start: 1980, parent: "disco" },
      { id: "teen_pop", label: "Teen Pop", start: 1986, parent: "dance_pop" },
      { id: "city_pop", label: "City Pop", start: 1975, parent: null },
      { id: "j_pop", label: "J-pop", start: 1988, parent: "city_pop" },
      { id: "k_pop", label: "K-pop", start: 1992, parent: "dance_pop" },
      { id: "shidaiqu", label: "時代曲（上海）", start: 1927, parent: null },
      { id: "mandopop", label: "Mandopop", start: 1975, parent: "shidaiqu" },
      { id: "indie_pop", label: "Indie Pop", start: 1979, parent: null }
    ],
    timeline: [
      { year: 1885, lane: "tin_pan_alley", title: "Tin Pan Alley 成形", text: "大約從 1885 年起，紐約曼哈頓西 28 街聚集了許多樂譜出版社。常見的說法是，記者覺得一堆便宜鋼琴同時在彈，吵得像在巷子裡敲錫鍋（tin pan），這條街就被叫做 Tin Pan Alley。" },
      { year: 1927, lane: "shidaiqu", title: "〈毛毛雨〉", text: "上海的黎錦暉在 1927 年寫出〈毛毛雨〉，由女兒黎明暉演唱錄成唱片。這首歌常被視為第一首中文流行歌，黎錦暉也被稱為「中國流行音樂之父」。" },
      { year: 1940, lane: "traditional_pop", title: "第一份全國排行榜", text: "1940 年 7 月 27 日，美國 Billboard 雜誌第一次公布全國唱片銷售排行榜。第一名是 Tommy Dorsey 樂團的〈I'll Never Smile Again〉，主唱是當時還年輕的 Frank Sinatra。" },
      { year: 1961, lane: "girl_group", title: "女子團體登上榜首", text: "The Shirelles 的〈Will You Love Me Tomorrow〉在 1961 年初登上 Billboard Hot 100（美國最重要的單曲排行榜）第一名，常被稱為第一首拿下這個榜首的女子團體歌曲。歌是 Gerry Goffin 和 Carole King 這對紐約詞曲搭檔寫的。" },
      { year: 1975, lane: "mandopop", title: "民歌運動開始", text: "1975 年 6 月 6 日，楊弦在台北中山堂舉辦「現代民謠創作演唱會」，把詩人余光中的詩譜成歌來唱。這場演唱會被視為台灣校園民歌運動的起點，年輕人開始「唱自己的歌」。" },
      { year: 1979, lane: "synth_pop", title: "合成器衝上英國榜首", text: "Gary Numan 的樂團 Tubeway Army 以〈Are 'Friends' Electric?〉在 1979 年夏天拿下英國單曲榜第一名，讓英國年輕人發現：用合成器做的歌也能大紅。" },
      { year: 1981, lane: "synth_pop", title: "MTV 開播", text: "1981 年 8 月 1 日，美國 MTV 頻道開播，24 小時播放音樂錄影帶，第一支播出的是 The Buggles 的〈Video Killed the Radio Star〉（影像殺死了廣播明星）。很多英國合成器樂團靠 MV 在美國走紅。" },
      { year: 1983, lane: "dance_pop", title: "Madonna 出道", text: "1983 年 7 月，Madonna 發行第一張專輯，單曲〈Holiday〉打進美國榜前 20 名。樂評常說，就是她讓 dance-pop 真正流行起來。" },
      { year: 1986, lane: "indie_pop", title: "C86 錄音帶", text: "英國音樂週刊 NME 在 1986 年推出一捲叫《C86》的合輯錄音帶，收錄一群小唱片公司的吉他樂團。它常被認為塑造了大家對「indie（獨立）音樂」的印象。" },
      { year: 1988, lane: "j_pop", title: "J-POP 這個詞誕生", text: "1988 年東京的廣播電台 J-WAVE 開播。常見的說法是，「J-POP」這個詞就是 J-WAVE 的工作人員想出來的，一開始只用來指聽起來很西洋的日本音樂（也有人說是別人先用的，說法不一）。" },
      { year: 1992, lane: "k_pop", title: "徐太志和孩子們", text: "1992 年 4 月，徐太志和孩子們在電視選秀節目上表演〈我知道〉（Nan Arayo），評審給了當晚最低分。結果這首歌大賣，把饒舌和舞曲帶進韓國流行樂，常被當作現代 K-pop 的起點。" },
      { year: 1999, lane: "teen_pop", title: "Britney 拿下冠軍", text: "16 歲的 Britney Spears 在瑞典斯德哥爾摩錄製出道單曲〈...Baby One More Time〉，1999 年 1 月登上美國 Hot 100 第一名。寫歌和製作的是瑞典製作人 Max Martin。" },
      { year: 2012, lane: "k_pop", title: "〈江南 Style〉破十億", text: "2012 年 12 月 21 日，PSY 的〈江南 Style〉成為 YouTube 史上第一支觀看次數超過十億的影片。" },
      { year: 2017, lane: "city_pop", title: "〈Plastic Love〉在網路重生", text: "2017 年，有網友把竹內瑪莉亞 1984 年的歌〈Plastic Love〉上傳到 YouTube，影片被推薦系統一直推給全世界的使用者，觀看次數衝到上千萬。很多外國年輕人就是從這首歌認識 city pop。" },
      { year: 2020, lane: "indie_pop", title: "臥室裡做出的冠軍專輯", text: "Billie Eilish 和哥哥 Finneas 在家裡的小臥室錄音室做出專輯《When We All Fall Asleep, Where Do We Go?》，2020 年 1 月拿下葛萊美獎「年度專輯」。這常被拿來說明：不用大錄音室，在家也能做出全世界都在聽的歌。" },
      { year: 2023, lane: "j_pop", title: "YOASOBI〈アイドル〉", text: "YOASOBI 為動畫《我推的孩子》寫的片頭曲〈アイドル〉（Idol，偶像），在 2023 年 6 月登上 Billboard「美國以外全球榜」第一名，是第一首拿下這個榜首的日語歌。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "流行歌很少靠特殊鼓點取勝，它靠的是好記的和弦、亮眼的音色和讓人想拍手的律動。下面四段聲音，是很多流行歌共用的「零件」。",
    rhythms: [
      {
        id: "four_chords",
        term: "four-chord progression",
        zh: "四和弦套路",
        meaning: "只用四個和弦一直輪流，例如 C、G、Am、F，就能撐起一整首歌。音樂上叫它 I–V–vi–IV 和弦進行。它太常見了，澳洲搞笑樂團 The Axis of Awesome 在 2008 年表演過一段〈Four Chords〉，用同樣四個和弦接唱一大串不同的名曲，證明很多暢銷歌的「骨架」其實一模一樣。這段聲音只有鋼琴，每一小節換一個和弦，請試著數數看：換了四次之後，是不是又回到開頭？",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["8f202ec9-94a4-46be-a594-4127df1881b9", "458fa453-9884-45f5-b158-50cad14c8421"]
      },
      {
        id: "gated_snare",
        term: "gated reverb snare",
        zh: "閘門殘響小鼓",
        meaning: "reverb（殘響）是聲音在大房間裡反彈出來的回音。gated（閘門）是一個開關：回音才剛變大，就被「喀」一聲關掉。合起來，小鼓聽起來像在體育館裡「砰！」一聲巨響，卻又乾淨俐落、沒有拖尾巴。據錄音師 Hugh Padgham 的說法，這個聲音是 1980 年前後幫歌手 Peter Gabriel 錄音時，和鼓手 Phil Collins 意外找到的，後來成了 1980 年代流行歌最有代表性的鼓聲。",
        pattern: { bpm: 110, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "這是最基本的流行鼓點：大鼓在第 1、3 拍附近，小鼓落在第 2、4 拍，hi-hat 平均地打。特別的不是位置，而是第 2、4 拍那一下小鼓的聲音：又大又「炸」，卻馬上收掉。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["5b522345-2765-4791-a257-b0436d6def8d", "79e99b1d-78c1-4fc9-aeba-bc860a747113"]
      },
      {
        id: "synth_arp",
        term: "synth arpeggio",
        zh: "合成器琶音",
        meaning: "arpeggio（琶音）是把和弦裡的幾個音，一個一個快速輪流彈出來，像「嘟嘀嘟嘀嘟嘀」一路滾動，而不是同時按下去。合成器可以自動、超準確地一直跑這種音型，所以 1980 年代的合成器流行歌很愛用它，聽起來亮晶晶、很有科技感。這段聲音沒有鼓，請注意那串不停轉圈的音。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["8b3bd0d3-8cef-40bb-86b9-b7b1e2ddd0f5", "cff3b49e-e9d1-45b6-9cb6-f538ed17141c"]
      },
      {
        id: "claps",
        term: "handclaps on 2 and 4",
        zh: "第 2、4 拍拍手",
        meaning: "一小節有四拍，流行歌最常把「重音」放在第 2 和第 4 拍，這叫 backbeat（反拍重音）。演唱會上觀眾跟著拍手，通常就是拍在這兩拍：「一、啪、三、啪」。這段聲音沒有任何樂器，只有拍手和彈手指，請跟著它一起拍，感受流行歌最基本的律動。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["a16b43ff-b0c6-4c8b-b982-04fe345ad49a", "498ca4c6-84ce-49fd-b6c7-bf7a22cfd7a0"]
      }
    ],
    genres: [
      {
        id: "traditional_pop",
        name: "Traditional Pop",
        zh: "傳統流行",
        name_origin: "中文維基百科沒有這個曲風的條目，所以沒有固定的中文名稱，這裡照字面譯成「傳統流行」。英文也叫 classic pop（經典流行）或 pre-rock and roll pop（搖滾樂出現以前的流行歌）。這種音樂裡最經典、被一再翻唱的歌，叫做 standards（標準曲）。",
        one_liner: "像穿上西裝、在大樂團伴奏下輕聲唱情歌的老電影場景，優雅又浪漫。",
        born: [
          "Traditional pop 的根在 1920 到 1930 年代的美國。當時的歌大多由紐約 Tin Pan Alley、百老匯音樂劇和好萊塢電影的專業作曲家寫出來，Irving Berlin、George Gershwin 都是代表人物。",
          "1925 年前後，唱片開始用電子麥克風錄音。歌手不必再扯開喉嚨大喊，可以靠近麥克風輕輕地唱，於是出現了 crooner（低吟歌手），Bing Crosby 是最早把這種唱法發揚光大的人之一。這種音樂最紅的時候，大約是 1940 年代中期到 1950 年代中期。"
        ],
        listen_for: [
          { title: "輕柔的男聲", text: "歌手不大吼，而是用溫暖、圓潤的聲音慢慢唱，每個字都很清楚，像在耳邊說話。" },
          { title: "華麗的管弦樂", text: "背後常有一整個大樂團：弦樂像絲綢一樣鋪底，偶爾有銅管和木管點綴。" },
          { title: "刷子打鼓", text: "鼓手常用金屬刷子在小鼓上「刷—刷—」，聲音很輕，帶一點搖擺（swing）的感覺。" },
          { title: "歌比人重要", text: "旋律和歌詞寫得很工整，同一首歌常被很多歌手翻唱，越唱越經典。" }
        ],
        story: [
          "1940 年 7 月，Billboard 雜誌第一次公布全國唱片排行榜，冠軍是 Tommy Dorsey 樂團的〈I'll Never Smile Again〉，主唱是 Frank Sinatra。這首歌的成功，據說是 Sinatra 後來決定離開樂團、自己單飛的重要原因。",
          "Sinatra 後來成為這種音樂最有名的歌手。不過到了 1950 年代後期，搖滾樂越來越紅，traditional pop 慢慢被擠出排行榜，多半只在電視節目和拉斯維加斯的秀場聽得到。"
        ],
        descendants: "Traditional pop 留下了一大批「標準曲」，到今天還有歌手一再翻唱；葛萊美獎甚至設有「最佳傳統流行演唱專輯」獎。它的作曲方式（專業作曲家寫、歌手來唱）也被後來的流行音樂一路沿用。",
        vocals: true,
        lyrics: "Moonlight on the avenue tonight\nEvery little star is shining bright\nTake my arm, we'll stroll a while\nAll I need is your sweet smile",
        lyrics_zh: "今晚月光灑在大街上、星星閃閃發亮，挽著我的手散散步，我只要你甜甜的微笑。（為這個示範特別寫的原創歌詞）",
        prompt: "traditional pop, 1950s, crooner male vocal, lush orchestra with strings, gentle swing rhythm, brushed drums, romantic, elegant, 90 bpm",
        prompt_zh: "傳統流行／1950 年代／輕聲低吟的男歌手／有弦樂的華麗管弦樂團／輕柔的搖擺節奏／用鼓刷打的鼓／浪漫／優雅／每分鐘 90 拍",
        takes: [
          { id: "8c66ecd5-74a5-4344-9290-638cd8374375", duration: 30.76, bpm: 130.8, key: "E major", meter: "4/4", heard: ["song", "male vocals", "timpani", "jazz"] },
          { id: "76c9e601-b149-4f71-abd9-2e43b007c193", duration: 30.76, bpm: 127.8, key: "Eb major", meter: "4/4", heard: ["song", "male vocals", "jazz", "1960s"] }
        ]
      },
      {
        id: "girl_group",
        name: "Girl Group",
        zh: "女子音樂團體",
        name_origin: "中文維基百科的「女子音樂團體」條目講的是所有年代的女子團體，沒有專門介紹 1960 年代這種曲風的條目，台灣一般直接叫 girl group。這裡的 girl group 指 1950 年代末到 1960 年代中期，美國由三四個年輕女生組成、唱甜美和聲的流行團體。",
        one_liner: "像放學路上的少女心事，主唱唱出心情，姊妹們在後面「sha-la-la」地和聲，背景是轟隆隆的大樂團。",
        born: [
          "Girl group 在 1950 年代末的美國出現，根源是黑人的節奏藍調和 doo-wop（一種很多人一起用「嘟哇」等聲音唱和聲的歌唱風格）。The Chantels 1958 年的〈Maybe〉常被認為是最早的 girl group 聲音。",
          "這些歌大多由紐約的專業詞曲作家寫成，他們集中在百老匯大道上的 Brill Building 大樓和附近的辦公室，所以這種寫歌方式被稱為「Brill Building sound」。Carole King 和 Gerry Goffin 這對搭檔就是其中的代表。"
        ],
        listen_for: [
          { title: "主唱加和聲", text: "一個女生唱主旋律，其他人在後面用「ooh」「sha-la-la」或重複歌詞來回應。" },
          { title: "轟隆隆的大聲響", text: "很多樂器同時演奏同一段，再加上大量回音，整首歌聽起來又厚又大，這就是 Wall of Sound（聲音之牆）。" },
          { title: "響板和鈴鼓", text: "常聽到響板「喀啦喀啦」、鈴鼓「唰唰」和拍手聲，讓節奏更熱鬧。" },
          { title: "青春戀愛的歌詞", text: "歌詞多半在唱暗戀、約會、等待心上人，是寫給青少年聽的故事。" }
        ],
        story: [
          "製作人 Phil Spector 發明了有名的「Wall of Sound」：他在洛杉磯的 Gold Star 錄音室找來一大群樂手，讓好幾把吉他、好幾台鋼琴同時彈同一段，再送進水泥做的回音室，做出像牆一樣厚的聲音。他替 The Ronettes 製作的〈Be My Baby〉（1963 年，美國榜第 2 名），開頭那段鼓聲（小鼓重重地落在每小節第四拍）至今仍非常有名。",
          "同一時期，底特律的 Motown 唱片公司也推出許多女子團體，其中 The Supremes 拿下 12 首 Hot 100 冠軍，是排行榜上最成功的女子團體。1964 年起，披頭四等英國樂團席捲美國，girl group 的熱潮才慢慢退去。"
        ],
        descendants: "Girl group 的和聲和製作方式影響了後來的 Motown 靈魂樂和許多搖滾樂團。1990 年代的 Spice Girls、Destiny's Child，到今天的 K-pop 女團，也都延續了「一群女生一起唱、一起被看見」的形式。",
        bpm_range: [100, 140],
        vocals: true,
        lyrics: "He walked me home from school today (sha-la-la)\nI didn't know just what to say (sha-la-la)\nMy heart goes boom when he is near\nOh, I hope he'll stay right here",
        lyrics_zh: "他今天陪我走路回家，我緊張得不知道說什麼，他一靠近我的心就碰碰跳，好希望他留下來。（為這個示範特別寫的原創歌詞）",
        prompt: "early 1960s girl group pop, Brill Building songwriting, wall of sound production, female lead with doo-wop backing harmonies, castanets, big echoing drums, strings, sweet, 125 bpm",
        prompt_zh: "1960 年代初的女子團體流行歌／Brill Building 式的專業寫歌／聲音之牆式的製作／女主唱加上 doo-wop 風格的背景和聲／響板／回音很大的鼓／弦樂／甜美／每分鐘 125 拍",
        takes: [
          { id: "5870ea60-5160-4f6f-afd7-17a05ff585c4", duration: 30.76, bpm: 130.2, key: "F major", meter: "4/4", heard: ["song", "female vocals", "R&B", "1960s"] },
          { id: "7751ddf6-2716-41e3-9636-424c5accdade", duration: 30.76, bpm: 128.3, key: "D minor", meter: "4/4", heard: ["song", "female vocals", "R&B", "1960s"] }
        ]
      },
      {
        id: "synth_pop",
        name: "Synth-pop",
        zh: "合成器流行",
        name_origin: "Synth 是 synthesizer（合成器）的簡稱，synth-pop 就是「用合成器做的流行歌」。中文維基也列出「科技流行」這個別名，不過台灣多半直接說 synth-pop。",
        one_liner: "像走進霓虹燈閃爍的 1980 年代電玩店，旋律亮晶晶，歌聲卻有點冷、有點寂寞。",
        born: [
          "Synth-pop 在 1970 年代末出現，主要在英國、西德和日本。德國樂團 Kraftwerk 被認為是影響最大的先驅；日本的 Yellow Magic Orchestra（YMO）在 1978 年發表第一張專輯，也是早期的重要樂團。",
          "1980 年代初，合成器變得比較便宜、好用，年輕人不用學會整個樂團的樂器，只要一台合成器加一台鼓機，就能做出完整的歌。英國因此冒出一大批合成器樂團。"
        ],
        listen_for: [
          { title: "合成器當主角", text: "主旋律、和弦、低音幾乎都是合成器做的，聲音亮亮的、有點像電子玩具。" },
          { title: "好記的合成器旋律", text: "常有一段合成器彈的短旋律一再出現，比歌詞還容易記住。" },
          { title: "鼓機打節奏", text: "鼓聲是機器打的，非常整齊，1980 年代還常有那種巨大又短促的小鼓聲。" },
          { title: "冷冷的歌聲", text: "早期的唱法常常冷靜、有距離感，像機器人在說心事；後來也有很多情感豐沛的歌手。" }
        ],
        story: [
          "據說 Gary Numan 是在 1978 年底，在錄音室裡發現了一台合成器，才決定改走電子路線。隔年夏天，他的樂團 Tubeway Army 以〈Are 'Friends' Electric?〉拿下英國冠軍。",
          "1981 年 MTV 開播後，英國樂團精心拍攝的 MV 打進美國。The Human League 的〈Don't You Want Me〉先在 1981 年成為英國的聖誕節冠軍，1982 年 7 月又登上美國 Hot 100 第一名。這一波英國樂團攻占美國排行榜的現象，被稱為「第二次英倫入侵」。"
        ],
        descendants: "1980 年代末，synth-pop 漸漸被 house、techno 等舞曲取代。但它的聲音從沒真正消失：2000 年代的 Lady Gaga，以及 2020 年 The Weeknd 登上美國冠軍的〈Blinding Lights〉，都帶著濃濃的 1980 年代合成器味道。",
        bpm_range: [100, 135],
        pattern: { bpm: 120, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "鼓機打出最基本的流行鼓點：大鼓在第 1、3 拍附近，小鼓在第 2、4 拍，hi-hat 平均地「次、次、次、次」。鼓點很單純，因為主角是上面的合成器旋律。這是簡化的典型範例。" },
        vocals: true,
        lyrics: "Neon city on a video screen\nYou and I in a pixel dream\nDial my number, don't be late\nSignals crossing, we can't wait",
        lyrics_zh: "螢幕上的霓虹城市，你和我在像素做成的夢裡，快撥我的電話別遲到，訊號交錯，我們等不及了。（為這個示範特別寫的原創歌詞）",
        prompt: "1980s synth-pop, analog synthesizers, catchy synth lead hook, drum machine, synth bass, cool detached male vocal, bright yet melancholy, 120 bpm",
        prompt_zh: "1980 年代合成器流行／類比合成器／好記的合成器主旋律／鼓機／合成器低音／冷靜、有距離感的男聲／明亮卻帶點憂鬱／每分鐘 120 拍",
        takes: [
          { id: "7076b375-1d90-4855-9146-d98356b05452", duration: 30.76, bpm: 121.8, key: "D minor", meter: "4/4", heard: ["song", "male and female vocals", "synthesizer", "hi nrg", "disco", "1980s"] },
          { id: "542dc80d-b7ad-48d7-a553-e9f6256eae32", duration: 30.76, bpm: 127.1, key: "D minor", meter: "4/4", heard: ["song", "male vocals", "synthesizer"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "synth-pop",
          note: "這兩段只給了「synth-pop」一個字，結果是女聲，速度大約每分鐘 136 到 139 拍，其中一段被聽出 synthwave（一種模仿 1980 年代的現代電子音樂）的味道。上面寫得很詳細的版本有男聲，速度是 122 到 127 拍，其中一段被聽出 hi-NRG（1980 年代的快節奏舞曲）。兩種寫法都做出合成器流行，但年代感不太一樣：只給名稱時，Suno 會自己決定很多細節。",
          takes: [
          { id: "439d36c6-976d-4c8b-8ce8-c25f3a0e80b4", duration: 29.96, bpm: 136.1, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "synthwave"] },
          { id: "39cdfa71-0d5c-466a-8cb4-d0333917dbb1", duration: 30.76, bpm: 139.1, key: "E minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "electronic", "dreamy ethereal"] }
        ]
        }
      },
      {
        id: "dance_pop",
        name: "Dance-pop",
        zh: "流行舞曲",
        name_origin: "名字就是 dance（跳舞）加 pop（流行）：適合在舞池跳、又好記好唱的流行歌。中文維基的條目叫「流行舞曲」，台灣口語也常直接說「舞曲」。",
        one_liner: "像在演唱會上全場一起跳：節奏一直踩、副歌一出來大家就跟著大聲唱。",
        born: [
          "Dance-pop 在 1970 年代末到 1980 年代初的美國和英國出現，是從 disco（迪斯可）、合成器流行和其他舞曲演變來的。",
          "它最大的特色是由製作人主導：製作人先把節奏、音色和副歌打造好，再交給歌手唱。1983 年出道的 Madonna 常被樂評稱為讓 dance-pop 真正流行起來的人。"
        ],
        listen_for: [
          { title: "穩穩的舞曲節奏", text: "鼓聲很有力，大鼓常常每拍都踩，讓人一聽就想動。" },
          { title: "超大的副歌", text: "歌曲結構簡單，一切都是為了把副歌推到最高點，讓人一次就記住。" },
          { title: "亮亮的合成器", text: "常有合成器短促地「當、當」敲和弦，加上彈跳的合成器低音。" },
          { title: "有力的歌聲", text: "主唱聲音明亮有力，常常是能撐起整首歌的女歌手。" }
        ],
        story: [
          "1980 年代的英國有一個很會「量產」暢銷舞曲的製作團隊，叫 Stock Aitken Waterman。他們寫歌、製作的〈Never Gonna Give You Up〉讓 Rick Astley 在 1987 年拿下英國冠軍五週，1988 年又拿下美國冠軍；他們也替澳洲歌手 Kylie Minogue 打造了許多舞曲。",
          "Kylie Minogue 到今天還在唱 dance-pop。2024 年，葛萊美獎第一次頒發「最佳流行舞曲錄音」，得主就是她的〈Padam Padam〉。"
        ],
        descendants: "Dance-pop 是後來很多流行歌的基本款：1990 年代末的青少年流行、2000 年代的 Lady Gaga、Katy Perry，到 2020 年 Dua Lipa 的專輯和 BTS 的〈Dynamite〉，都屬於這個大家族。K-pop 也大量借用它的做法。",
        bpm_range: [110, 130],
        pattern: { bpm: 122, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "跟 disco 和 house 一樣，大鼓每一拍都有（四拍踩到底），hi-hat 夾在大鼓中間，第 2、4 拍有小鼓或拍手。這是簡化的典型範例，實際的歌常會在主歌和副歌之間改變鼓的密度。" },
        vocals: true,
        lyrics: "Turn the music up, I wanna feel the beat\nNothing's gonna stop me, I'm moving my feet\nHey, hey, come and dance with me\nTonight we're gonna be so free",
        lyrics_zh: "把音樂開大聲，我想感受節奏，什麼都擋不住我的腳步，來跟我一起跳舞，今晚我們好自由。（為這個示範特別寫的原創歌詞）",
        prompt: "late 1980s dance-pop, punchy drum machine, bright synth stabs, funky synth bass, powerful female vocal, huge catchy chorus, club energy, 122 bpm",
        prompt_zh: "1980 年代後期流行舞曲／打擊感很強的鼓機／明亮、短促的合成器和弦／放克味道的合成器低音／有力的女聲／超大又好記的副歌／夜店般的活力／每分鐘 122 拍",
        takes: [
          { id: "073cb0cf-2b98-434e-b68d-eccf02f62e33", duration: 30.76, bpm: 126.6, key: "D minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "hi nrg", "disco", "techno"] },
          { id: "4988b673-283f-4616-9075-c0508e5bdedc", duration: 29.16, bpm: 125.8, key: "D minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "bass instrument", "eurodance"] }
        ]
      },
      {
        id: "teen_pop",
        name: "Teen Pop",
        zh: "青少年流行音樂",
        name_origin: "Teen 是 teenager（青少年），teen pop 就是「寫給青少年聽的流行歌」，主要聽眾大約 10 到 18 歲。中文維基的條目叫「青少年流行音樂」。",
        one_liner: "像青春偶像劇的主題曲：甜甜的和聲、閃亮的製作，最後一次副歌還會突然升高，讓你心跳加速。",
        born: [
          "寫給青少年的流行歌很早就有：1940 年代末的 Frank Sinatra、1960 年代初的一批青春偶像歌手都是。1980 年代中後期，New Kids on the Block 等團體又掀起一波熱潮。",
          "最有名的一波是 1990 年代末到 2000 年代初：英國的 Spice Girls、美國的 Backstreet Boys、*NSYNC、Britney Spears 等人同時大紅。很多暢銷歌都出自瑞典斯德哥爾摩的 Cheiron 錄音室，由製作人 Denniz Pop 和 Max Martin 打造。"
        ],
        listen_for: [
          { title: "層層疊疊的和聲", text: "男孩團體常好幾個人一起唱和聲，聲音又甜又厚。" },
          { title: "最後的轉調", text: "唱到最後一次副歌，整首歌常突然升高一階（key change），情緒一下子被推上去。" },
          { title: "一聽就會的勾子", text: "副歌的一句歌詞或一段旋律不斷重複，聽兩次就會跟著唱。" },
          { title: "閃亮的製作", text: "聲音處理得非常乾淨、精緻，混合了流行、R&B 和舞曲的鼓聲。" }
        ],
        story: [
          "Max Martin 寫〈...Baby One More Time〉的時候，據報導原本想把它給 R&B 女子團體 TLC，但被拒絕了。後來它交給剛簽約、16 歲的 Britney Spears，在斯德哥爾摩的 Cheiron 錄音室錄製。",
          "這首歌在 1999 年 1 月登上美國 Hot 100 第一名，是 Britney 和 Max Martin 的第一首美國冠軍。Max Martin 之後又寫出許多冠軍歌，成為美國排行榜史上最成功的詞曲作者之一。"
        ],
        descendants: "2000 年代初，青少年流行因為曝光過度、歌迷長大等原因退燒，很多團體解散或轉型。但它的做法（精心打造的偶像、合唱與舞蹈、專業製作團隊）被日本和韓國的偶像產業繼續發揚，K-pop 就是最明顯的例子。",
        bpm_range: [90, 130],
        vocals: true,
        lyrics: "Saw you by the lockers after class today\nMy heart did a backflip, words ran away\nMaybe it's a crush, maybe it's a sign\nText me back tonight and say you're mine",
        lyrics_zh: "今天下課在置物櫃旁看到你，我的心翻了個跟斗、話都說不出來，也許是暗戀、也許是命運的暗示，今晚回我訊息，說你願意跟我在一起。（為這個示範特別寫的原創歌詞）",
        prompt: "late 1990s teen pop, boy band and bubblegum style, glossy production, layered vocal harmonies, key change, catchy hook, punchy synth beats, sweet young vocals, 100 bpm",
        prompt_zh: "1990 年代後期青少年流行／男孩團體加泡泡糖流行風格／閃亮精緻的製作／層層疊疊的和聲／轉調／好記的勾子／有力的合成器節奏／甜美年輕的歌聲／每分鐘 100 拍",
        takes: [
          { id: "098a367c-1b64-4374-9c87-df5757053607", duration: 29.96, bpm: 101.8, key: "Eb major", meter: "4/4", heard: ["song", "vocals", "pop"] },
          { id: "5795ab6b-30c5-420d-b878-2f05340b1dee", duration: 30, bpm: 101, key: "Eb major", meter: "4/4", heard: ["song", "vocals", "bass instrument", "R&B"] }
        ]
      },
      {
        id: "city_pop",
        name: "City Pop",
        zh: "城市流行",
        name_origin: "City pop 是日本人自己造的英文詞（和製英語），1970 年代末唱片公司和雜誌開始用它，來推銷聽起來很都會、很時髦的音樂。中文維基叫「城市流行」，但台灣聽眾多半直接說 city pop。",
        one_liner: "像半夜開車經過東京的霓虹街道，車窗外燈光流過，音響放著又帥又輕鬆的歌。",
        born: [
          "City pop 在 1970 年代中後期的日本出現。樂團 Happy End、Sugar Babe（1975 年發表專輯《Songs》）被視為先驅，Sugar Babe 的成員山下達郎後來被稱為 city pop 之王。",
          "它吸收了美國的 AOR（給成年人聽的柔和搖滾）、soft rock、funk 和爵士的味道。1980 年代日本經濟非常好（後來被稱為「泡沫經濟」時期），隨身聽、汽車音響和合成器普及，這種適合開車、逛街時聽的音樂也達到高峰。"
        ],
        listen_for: [
          { title: "彈跳的貝斯", text: "電貝斯常用拇指「啪、啪」地打弦（slap bass），聽起來很有彈性、很 funky。" },
          { title: "明亮的銅管", text: "小號、薩克斯風等銅管樂器常一起「叭、叭」地吹出亮麗的短句。" },
          { title: "溫潤的電鋼琴", text: "常聽到電鋼琴柔柔的、像在發光的和弦，配上乾淨清脆的電吉他。" },
          { title: "都會夜晚的氣氛", text: "歌詞常寫城市、夜晚、開車、海邊和戀愛，曲子華麗卻帶點淡淡的寂寞。" }
        ],
        story: [
          "1980 年，山下達郎為 Maxell 錄音帶的電視廣告寫了〈Ride on Time〉，自己還出現在廣告裡。這首歌成了他最有名的代表作之一。",
          "1990 年代後 city pop 在日本退流行，沒想到 2010 年代又在網路上翻紅。除了竹內瑪莉亞的〈Plastic Love〉，松原みき（松原美紀）1979 年的〈真夜中のドア〜stay with me〉也在 2020 年 12 月登上 Spotify 全球爆紅榜（Viral 榜）第一名，讓全世界的年輕人重新認識這種四十年前的音樂。"
        ],
        descendants: "City pop 和同時期的日本流行音樂，後來匯流成 J-pop。2010 年代它在網路上復活，還啟發了 vaporwave、future funk 這類把老歌放慢、加速、重新剪接的網路音樂風格。",
        bpm_range: [95, 130],
        vocals: true,
        lyrics: "真夜中のハイウェイ　街の灯りが流れる\nラジオから聞こえる　あの夏のメロディー\n風に髪をなびかせ　どこまでも走ろう\nきらめく都会の夜　あなたと二人で",
        lyrics_zh: "半夜的高速公路上街燈流過，收音機傳來那年夏天的旋律，讓風吹著頭髮一路開下去，和你兩個人在閃亮的城市夜晚。（為這個示範特別寫的原創日文歌詞）",
        prompt: "Japanese city pop, 1980s Tokyo, funky slap bass, bright horn section, glossy electric piano, clean chorus guitar, breezy female vocal in Japanese, urban night drive, 112 bpm",
        prompt_zh: "日本城市流行／1980 年代的東京／放克味道的拍弦貝斯／明亮的銅管組／光滑溫潤的電鋼琴／加了合唱效果、乾淨的電吉他／輕快的日語女聲／城市夜晚兜風的感覺／每分鐘 112 拍",
        takes: [
          { id: "32123f66-0663-4191-8aa7-251f4e033c3a", duration: 30.36, bpm: 111.4, key: "E minor", meter: "4/4", heard: ["song", "female vocals", "saxophone", "city pop", "smooth jazz", "j pop"] },
          { id: "d3462968-4fae-4d19-b065-68e9cea1918a", duration: 29.6, bpm: 110.7, key: "D minor", meter: "4/4", heard: ["song", "female vocals", "keyboard", "city pop", "jazz", "j pop"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "city pop",
          note: "這兩段只給了「city pop」兩個字。四段（包含上面寫得很詳細的兩段）全都被分析模型標成 city pop，速度都在每分鐘 105 到 113 拍之間，也都是女聲。表示 Suno 對這個名稱很熟，光給名稱就夠像。這時候詳細的提示詞主要是用來指定你想要的樂器和氣氛，而不是用來「解釋這是什麼曲風」。",
          takes: [
          { id: "cf1e9471-a87f-4730-99b5-9aff02b21b62", duration: 29.88, bpm: 105.7, key: "D major", meter: "4/4", heard: ["song", "female vocals", "saxophone", "city pop", "smooth jazz"] },
          { id: "302644f3-33c8-443c-b5d0-4c8e1b14db27", duration: 30.76, bpm: 113, key: "F major", meter: "4/4", heard: ["song", "female vocals", "saxophone", "guitar", "city pop", "smooth jazz"] }
        ]
        }
      },
      {
        id: "j_pop",
        name: "J-pop",
        zh: "日本流行音樂",
        name_origin: "J 是 Japan（日本），J-pop 就是日本的流行音樂。這個詞也是日本人自己造的英文詞，常見的說法是 1988 年由東京廣播電台 J-WAVE 想出來。中文維基叫「日本流行音樂」，台灣口語常說「日文歌」或直接說 J-pop。常見的說法是，後來韓國的 K-pop 這個名字也是仿照它來的。",
        one_liner: "像動畫的片頭曲：和弦換得飛快、旋律起起伏伏，副歌一來就讓人想往前衝。",
        born: [
          "日本在 1980 年代以前，主流流行歌叫「歌謠曲」。J-POP 這個詞在 1988 年前後出現，一開始只用來指聽起來很西洋的日本音樂，到 1990 年代中期才普遍用來指大部分的日本流行歌，1980 年代末起慢慢取代歌謠曲成為主流。",
          "1990 年代是日本唱片市場最旺的時候。1999 年，宇多田光的專輯《First Love》在日本賣出超過 700 萬張，成為 Oricon（日本最主要的唱片排行榜）統計史上最暢銷的專輯。"
        ],
        listen_for: [
          { title: "三段式結構", text: "常分成 A 段、B 段，再接上最重要的副歌（日文叫「サビ」），一層一層把情緒往上推。" },
          { title: "和弦換得很快", text: "和弦變化多、轉得快，旋律起伏很大，聽起來很戲劇化。" },
          { title: "樂團加鋼琴", text: "常用鋼琴、電吉他、貝斯、鼓組成的樂團聲音，速度也常常很快。" },
          { title: "和動畫綁在一起", text: "很多 J-pop 歌曲是為動畫、日劇或廣告寫的主題曲，這種合作在日本非常普遍。" }
        ],
        story: [
          "2010 年代後，日本音樂也走進串流和網路時代。雙人組 YOASOBI 從網路小說取材寫歌，在串流平台上大紅。",
          "2023 年，YOASOBI 為動畫《我推的孩子》寫的片頭曲〈アイドル〉（Idol），登上 Billboard「美國以外全球榜」第一名，是第一首拿下這個榜首的日語歌。動畫主題曲因此成為很多外國人認識 J-pop 的入口。"
        ],
        descendants: "J-pop 底下有很多分支，例如偶像團體、視覺系搖滾、動畫歌曲（anisong）。它的偶像文化和動畫歌曲，也吸引了大批海外樂迷。",
        vocals: true,
        lyrics: "走り出そう　新しい朝へ\n胸のドキドキ　止まらないよ\n君と見た空　忘れないから\n明日へジャンプ　夢をつかもう",
        lyrics_zh: "向新的早晨跑出去吧，心跳停不下來，忘不了和你一起看過的天空，跳向明天、抓住夢想。（為這個示範特別寫的原創日文歌詞）",
        prompt: "J-pop, 2010s, bright and energetic, fast chord changes, piano and electric guitar band sound, cute clear female vocal in Japanese, big uplifting chorus, anime opening feel, 165 bpm",
        prompt_zh: "日本流行音樂／2010 年代／明亮又有活力／和弦換得很快／鋼琴加電吉他的樂團聲音／可愛清亮的日語女聲／振奮人心的大副歌／動畫片頭曲的感覺／每分鐘 165 拍",
        takes: [
          { id: "bc8e1bd9-616e-42b9-97bb-f6b2238e9d4c", duration: 29.6, bpm: 168.2, key: "F major", meter: "4/4", heard: ["song", "female vocals", "piano", "pop"] },
          { id: "faf14890-755c-4a82-a708-e1bf723d176a", duration: 29.8, bpm: 168.5, key: "B major", meter: "4/4", heard: ["song", "female vocals", "piano", "pop"] }
        ]
      },
      {
        id: "k_pop",
        name: "K-pop",
        zh: "韓國流行音樂",
        name_origin: "K 是 Korea（韓國），K-pop 就是韓國的流行音樂，常見的說法是名字仿照 J-pop 而來。中文維基叫「韓國流行音樂」，台灣口語幾乎都直接說 K-pop 或「韓團」。",
        one_liner: "像一場精心彩排的大型表演：饒舌、合唱、重拍舞曲一段接一段，每個成員都有自己的亮點。",
        born: [
          "現代 K-pop 常被認為從 1992 年開始。那年，徐太志和孩子們把美國的饒舌和舞曲帶進韓國流行歌，雖然第一次上電視被評審打了最低分，唱片卻大賣，讓韓國流行樂轉向年輕人。",
          "1996 年，SM 娛樂推出男子團體 H.O.T.，用好記的旋律和充滿活力的舞蹈吸引大批青少年。1990 年代末起，娛樂公司開始用「練習生制度」培養偶像：先花好幾年訓練唱歌和跳舞，再讓他們組團出道。"
        ],
        listen_for: [
          { title: "饒舌接副歌", text: "一首歌裡常有饒舌段落，接著是旋律優美的合唱副歌，像好幾種曲風拼在一起。" },
          { title: "韓文夾英文", text: "歌詞以韓文為主，但副歌和關鍵句常用英文，讓全世界的人都能跟著唱。" },
          { title: "重拍和低音爆點", text: "鼓聲又重又響，常有音樂突然安靜一下、再用很重的低音炸開的「drop」。" },
          { title: "成員輪流唱", text: "團體裡每個人負責不同段落，有人主唱、有人饒舌，還有讓粉絲尖叫的舞蹈段落。" }
        ],
        story: [
          "2012 年，PSY 的〈江南 Style〉在 YouTube 上爆紅，12 月成為史上第一支觀看次數超過十億的影片，全世界都在模仿那個「騎馬舞」。",
          "2013 年出道的 BTS（防彈少年團）則把 K-pop 帶進美國主流。2020 年，他們的英文單曲〈Dynamite〉空降美國 Hot 100 第一名，是第一組拿下這個榜首的韓國團體。"
        ],
        descendants: "K-pop 把青少年流行、舞曲、饒舌和精緻的 MV 結合成一套產業模式，影響了全亞洲的偶像團體，也讓韓國成為世界流行音樂的重要產地。",
        vocals: true,
        lyrics: "오늘 밤 우리 빛나, shine like a star\n멈추지 마, 더 높이 날아\nYeah, turn it up, 심장이 뛰어\n우린 하나, we go all night",
        lyrics_zh: "今晚我們閃閃發光像星星，別停下來、飛得更高，把音樂開大、心臟在跳，我們是一體的，整晚不停。（為這個示範特別寫的原創韓英雙語歌詞）",
        prompt: "K-pop, 2020s, slick high-budget production, hard-hitting dance beat, bass drop, rap verse then melodic chorus, group vocals in Korean and English, catchy hook, 125 bpm",
        prompt_zh: "韓國流行音樂／2020 年代／高成本、非常精緻的製作／重擊感很強的舞曲節奏／低音爆點／先饒舌主歌、再接旋律優美的副歌／韓文加英文的團體合唱／好記的勾子／每分鐘 125 拍",
        takes: [
          { id: "44e2e966-6205-4aeb-b218-69c5c85f3873", duration: 30, bpm: 126.3, key: "F minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "electronic"] },
          { id: "80931fa2-7cab-4d7d-845d-fe0de4009939", duration: 29.84, bpm: 125.2, key: "Ab minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "electronic"] }
        ]
      },
      {
        id: "mandopop",
        name: "Mandopop",
        zh: "華語流行音樂",
        name_origin: "Mandopop 是 Mandarin（國語、華語）加 pop 拼成的英文詞，指用華語唱的流行歌。中文維基叫「華語流行音樂」，台灣口語常說「華語流行歌」或「國語歌」。早年在上海，這種歌被叫做「時代曲」。",
        one_liner: "像在 KTV 點的那首抒情歌：鋼琴前奏一下，大家就知道副歌要飆高音了。",
        born: [
          "華語流行歌的起點在 1920 年代的上海，當時叫「時代曲」。黎錦暉 1927 年寫的〈毛毛雨〉常被視為第一首中文流行歌。1949 年以後，香港和台北接手成為華語流行歌的中心。",
          "1975 年，台灣掀起校園民歌運動，大學生開始自己寫歌、唱自己的歌。1980 年代羅大佑的專輯《之乎者也》（1982 年）證明流行歌詞也能談社會；同時期鄧麗君的歌紅遍華人世界，在中國大陸還流傳著「白天聽老鄧（鄧小平），晚上聽小鄧（鄧麗君）」的玩笑話。"
        ],
        listen_for: [
          { title: "鋼琴或吉他前奏", text: "抒情歌常用一段安靜的鋼琴或木吉他開場，馬上把氣氛帶進來。" },
          { title: "主歌慢慢說", text: "主歌唱得比較低、比較輕，像在說故事；歌詞很重要，常寫思念、分手和回憶。" },
          { title: "副歌飆上去", text: "到了副歌，旋律突然拉高、弦樂一起湧進來，是整首歌情緒最滿的地方。" },
          { title: "速度常常很慢", text: "抒情歌大約每分鐘 60 到 80 拍，比走路還慢；華語流行也有很多快歌，這裡只是抒情歌的範圍。" }
        ],
        story: [
          "1990 年，台灣舉辦第一屆金曲獎（當時由行政院新聞局主辦），成為華語音樂最重要的獎項之一。",
          "2000 年 11 月，周杰倫發行第一張專輯《Jay》，把 R&B 和嘻哈的節奏帶進華語流行歌，隔年拿下金曲獎「最佳流行音樂演唱專輯」。2000 年代被認為是華語唱片市場最後的全盛期，很多台灣歌手的抒情歌在整個華人世界傳唱。"
        ],
        descendants: "華語流行音樂吸收了 R&B、嘻哈、搖滾、電子等各種曲風，也分出中國風、華語饒舌、獨立樂團等支流。進入串流時代後，短影音平台成為新歌走紅的重要管道。",
        vocals: true,
        lyrics: "窗外的雨還在下\n想起你說過的話\n那年夏天的晚風\n吹不散我的牽掛",
        lyrics_zh: "窗外的雨還在下，想起你說過的話，那年夏天的晚風吹不散我的思念。（為這個示範特別寫的原創中文歌詞）",
        prompt: "Mandopop ballad, 2000s Taiwan, piano intro, strings, acoustic guitar, emotional male vocal in Mandarin Chinese, soaring chorus, heartfelt, 72 bpm",
        prompt_zh: "華語抒情歌／2000 年代的台灣／鋼琴前奏／弦樂／木吉他／充滿感情的國語男聲／高高飆上去的副歌／真情流露／每分鐘 72 拍",
        takes: [
          { id: "e4363b7a-ce98-459a-b346-0c251a298fdd", duration: 30.76, bpm: 70, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "piano", "guitar", "pop"] },
          { id: "0ee3603d-a1fe-4621-a4b2-5a0c618b6647", duration: 30.76, bpm: 71.5, key: "E major", meter: "4/4", heard: ["song", "male vocals", "duet", "piano", "pop"] }
        ]
      },
      {
        id: "indie_pop",
        name: "Indie Pop",
        zh: "獨立流行",
        name_origin: "Indie 是 independent（獨立）的簡稱，指不靠大唱片公司、自己錄音自己發行的音樂。中文維基叫「獨立流行」，台灣口語常說「獨立音樂」或直接說 indie。它近年的一個分支叫 bedroom pop（臥室流行），意思是在自己房間裡就做得出來的流行歌。",
        one_liner: "像一個人窩在房間裡寫日記：吉他叮叮噹噹、歌聲輕輕的，有點夢幻、有點想念。",
        born: [
          "Indie pop 在 1970 年代末的英國出現，是從後龐克（post-punk，龐克之後更講究實驗的搖滾）分出來的。蘇格蘭的 Postcard Records（1979 年）和 Orange Juice 等樂團常被提起，後來的 The Smiths 是最成功的代表之一。",
          "它最重要的精神是 DIY（Do It Yourself，自己動手做）：樂團自己錄音、自己發行，不去追求大唱片公司的合約。1986 年英國 NME 週刊的《C86》合輯錄音帶，讓這種音樂有了名字和形象。"
        ],
        listen_for: [
          { title: "叮叮噹噹的吉他", text: "乾淨、不加破音的電吉他，彈出明亮又清脆的和弦，英文叫 jangle（叮噹聲）。" },
          { title: "輕聲細語的歌聲", text: "歌手常常不飆高音，而是輕輕地、像在說悄悄話一樣唱。" },
          { title: "不完美的聲音", text: "錄音常故意保留一點粗糙、沙沙的感覺（lo-fi，低傳真），聽起來更真實、更親密。" },
          { title: "夢幻的合成器", text: "2010 年代的 bedroom pop 常加上柔柔的合成器和便宜鼓機，像一場白日夢。" }
        ],
        story: [
          "網路讓「在房間裡做音樂」變得更容易。美國歌手 Clairo 用簡單的器材錄下〈Pretty Girl〉，2017 年在 YouTube 上爆紅，她的音樂也被歸類為 bedroom pop。",
          "同一時期，Billie Eilish 和哥哥 Finneas 在洛杉磯家裡的小臥室錄音室做出整張專輯，2020 年 1 月拿下葛萊美「年度專輯」等大獎。這兩個例子常被用來說明：一台電腦加上想法，就有機會被全世界聽見。"
        ],
        descendants: "Indie pop 分出 twee pop（簡單、甜美、男女對唱）、chamber pop（加入弦樂等古典樂器）等支流。2010 年代的 bedroom pop 透過 YouTube、SoundCloud、Spotify 等平台，直接把在家做的歌送到聽眾耳邊。",
        bpm_range: [90, 140],
        vocals: true,
        lyrics: "Polaroids taped to my bedroom wall\nWaiting all day for your call\nWe ride our bikes when the sun goes down\nQuiet little kings of a sleepy town",
        lyrics_zh: "拍立得照片貼滿房間牆壁，整天等你的電話，太陽下山時我們騎著腳踏車，是這個安靜小鎮裡的小國王。（為這個示範特別寫的原創歌詞）",
        prompt: "indie pop, bedroom pop, 2010s, jangly clean guitar, soft dreamy synths, lo-fi drum machine, gentle whispery female vocal, intimate, wistful, 105 bpm",
        prompt_zh: "獨立流行／臥室流行／2010 年代／叮噹作響的乾淨電吉他／柔和夢幻的合成器／低傳真的鼓機／輕柔像耳語的女聲／親密／帶點惆悵／每分鐘 105 拍",
        takes: [
          { id: "22f5a941-4838-46bd-ac35-f95084bbedd7", duration: 30, bpm: 105.2, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "guitar", "bedroom pop", "rock", "alternative rock"] },
          { id: "3f2b0102-91db-46b2-bf2d-d4320984bf35", duration: 29.92, bpm: 105.9, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "guitar", "bedroom pop", "indie", "lo-fi"] }
        ]
      }
    ],
    pairs: [
      { a: "synth_pop", b: "dance_pop", difference: "兩個都有合成器和鼓機，又都流行在 1980 年代。請注意歌的目的：synth-pop 的主角是合成器的音色和旋律，氣氛常常冷冷的、帶點憂鬱；dance-pop 一切為了跳舞，大鼓常每拍都踩，副歌又大又熱鬧，歌聲也更有力。" },
      { a: "teen_pop", b: "k_pop", difference: "兩個都是偶像團體唱的、精心製作的流行歌。請注意歌曲的組成：1990 年代的 teen pop 重點在甜美的和聲和最後的轉調，比較少饒舌；K-pop 常把饒舌、合唱和很重的低音爆點拼在一起，歌詞韓文夾英文，段落變化更多。" },
      { a: "city_pop", b: "j_pop", difference: "兩個都是日本的流行歌，語言一樣。請注意速度和樂器：city pop 比較悠閒，有彈跳的貝斯、銅管和電鋼琴，像夜晚開車；J-pop（尤其是動畫歌）常常快很多、和弦換得飛快，副歌衝勁十足。" },
      { a: "traditional_pop", b: "girl_group", difference: "兩個都有弦樂，也都是老歌。請注意歌聲和鼓：traditional pop 通常是一位歌手輕聲低吟，鼓用刷子輕輕刷；girl group 是一群女生唱主旋律加和聲，鼓聲又大又有回音，還有響板和鈴鼓，聽起來更年輕、更熱鬧。" },
      { a: "indie_pop", b: "mandopop", difference: "兩個都可能很輕柔、很抒情。請注意歌聲和製作：華語抒情歌的副歌會飆高音，弦樂一湧而上，錄音非常乾淨；indie pop 的歌聲輕輕的、很少飆高，聲音常故意保留一點粗糙感，像在房間裡錄的。" }
    ]
  }
;
