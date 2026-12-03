// Data for the genre listening guide: the "Ambient & New Age" family (index.html renders whatever is in FAMILIES).
// `prompt` is the exact style string sent to Suno (instrumental). Story text drafted and web-checked by a
// research agent on 2026-12-02, written for Taiwanese junior-high readers with no music background.
// `takes`, rhythm `clips` and compare `note` are placeholders ("__...__") that a script fills in later
// from the generated Suno clips and their audio analysis.
// Most styles in this family have no drum-kit beat, so `pattern` and `bpm_range` are left out wherever
// they would not honestly apply.
(window.FAMILIES = window.FAMILIES || {}).ambient =
  {
    id: "ambient",
    name: "氛圍與新世紀",
    en: "Ambient & New Age",
    tagline: "不催你跳舞、也不一定要專心聽，像空氣一樣圍繞著你的音樂",
    intro: [
      "這一家子的音樂有個共同點：它們不太在乎「節奏夠不夠勁」或「副歌好不好唱」，而是在乎整個空間的「氣氛」。很多曲子沒有鼓，也沒有可以哼的旋律，聽起來像一片慢慢飄動的雲。",
      "故事可以從 1917 年說起。法國作曲家 Erik Satie 提出「家具音樂」的想法：音樂可以像房間裡的家具一樣，待在那裡就好，不用大家坐好專心聽。大約 40 年後，美國作曲家 La Monte Young 從 1950 年代末開始寫一個音拉得超長的作品，讓 drone（持續音）變成一種音樂。",
      "1970 年代是這一家的大爆發。西柏林的 Tangerine Dream 用合成器做出像在外太空飄浮的「太空音樂」；英國音樂人 Brian Eno 在 1970 年代中期提出 ambient（氛圍音樂）這個名字；美國則出現了用鋼琴、吉他、長笛讓人放鬆的 new age（新世紀音樂）。",
      "1980 年代末到 1990 年代，電子舞曲的派對文化又把這家人帶向新方向。舞池旁邊開出讓人休息的「chill-out 房間」，放慢的節奏長成了 downtempo；英國 Bristol 把嘻哈的鼓放慢、加上陰暗的氣氛，變成 trip hop；另一群人則把電子音樂做得更複雜、更適合坐著聽，被叫做 IDM。",
      "到了網路時代，2010 年代初有人把 1980 年代商場裡的背景音樂放慢、加上回音，做出 vaporwave（蒸汽波）。這一頁的九種曲風，有的完全沒有拍子，有的有慢慢的鼓，但都很重視「聲音營造出來的空間」。"
    ],
    terms: [
      { term: "ambient", zh: "氛圍／環境", explain: "原本是「周圍環境的」意思。氛圍音樂就是像空氣、像燈光一樣，圍繞在你身邊、營造氣氛的音樂。" },
      { term: "pad", zh: "鋪底長音", explain: "合成器或弦樂拉出來、很長很柔的和弦，像一張鋪在地上的地毯，墊在其他聲音底下。氛圍音樂常常整首都靠它撐著。" },
      { term: "drone", zh: "持續音", explain: "一個一直拉著不停的音，像嗡嗡作響的冰箱，或蘇格蘭風笛背後那個「嗚——」不斷的低音。drone 這個字本來就有「嗡嗡聲」的意思。" },
      { term: "overtone", zh: "泛音", explain: "每個樂器發出一個音時，其實還藏著很多更高、更小聲的音，就像一道白光裡藏著彩虹的顏色。泛音的組合不同，鋼琴和小提琴彈同一個音才會聽起來不一樣。" },
      { term: "synthesizer", zh: "合成器", explain: "用電路或電腦「憑空做出」聲音的樂器，通常長得像鍵盤。它可以模仿鋼琴、弦樂，也可以做出現實世界不存在的聲音。" },
      { term: "sequencer", zh: "音序器", explain: "一台可以自動彈奏的機器。你先輸入一串音，它就會照順序一直重複下去，像音樂盒一樣精準，永遠不會累。" },
      { term: "tape loop", zh: "磁帶循環", explain: "把一段錄音磁帶剪下來、頭尾黏成一個圈，放進錄音機，它就會無限重複播放。在電腦還不普及的年代，這是做「重複聲音」的好方法。" },
      { term: "reverb", zh: "殘響／混響", explain: "聲音在空間裡反彈造成的「尾巴」。在浴室或大教堂裡拍手，聲音會拖很久才消失，那就是殘響很長。殘響越長，聽起來空間越大。" },
      { term: "field recording", zh: "田野錄音", explain: "帶著錄音機到真實世界去錄聲音，例如海浪、雨聲、鳥叫、洞穴裡的回音，再拿來放進音樂裡。" },
      { term: "sample", zh: "取樣", explain: "把別人唱片裡的一小段聲音剪下來，放進自己的作品裡重新使用。就像做剪貼簿，把雜誌上的圖剪下來拼成新的畫面。" },
      { term: "breakbeat", zh: "切碎的鼓段", explain: "從老唱片裡把鼓手獨奏的那幾秒剪下來，再切開、重新排列，當成節奏使用。嘻哈和 trip hop 都很常用。" },
      { term: "BPM", zh: "每分鐘幾拍", explain: "BPM 是 beats per minute，表示一分鐘裡有幾拍，數字越大越快。這一家很多曲子根本沒有穩定的拍子，所以也就沒有 BPM 可說。" }
    ],
    lanes: [
      { id: "furniture", label: "家具音樂（Satie 的想法）", start: 1917, parent: null },
      { id: "drone", label: "Drone", start: 1962, parent: null },
      { id: "hip_hop", label: "Hip-hop（嘻哈）", start: 1973, parent: null },
      { id: "space_music", label: "Space Music／柏林學派", start: 1970, parent: null },
      { id: "ambient", label: "Ambient", start: 1975, parent: "furniture" },
      { id: "new_age", label: "New Age", start: 1976, parent: null },
      { id: "industrial", label: "Industrial（工業音樂）", start: 1976, parent: null },
      { id: "techno", label: "Techno", start: 1985, parent: null },
      { id: "dark_ambient", label: "Dark Ambient", start: 1985, parent: "industrial" },
      { id: "downtempo", label: "Downtempo／Chill-out", start: 1989, parent: "ambient" },
      { id: "trip_hop", label: "Trip Hop", start: 1991, parent: "hip_hop" },
      { id: "idm", label: "IDM", start: 1992, parent: "techno" },
      { id: "vaporwave", label: "Vaporwave", start: 2010, parent: null }
    ],
    timeline: [
      { year: 1917, lane: "furniture", title: "Satie 提出「家具音樂」", text: "法國作曲家 Erik Satie 提出「家具音樂」（musique d'ameublement）這個詞：音樂可以像家具一樣當背景，不用專心聽。1920 年他在巴黎一間畫廊試演，據說他要觀眾繼續聊天，結果大家反而安靜下來認真聽。" },
      { year: 1962, lane: "drone", title: "永恆音樂劇場", text: "美國作曲家 La Monte Young 在紐約組成 Theatre of Eternal Music（永恆音樂劇場），演奏一個音拉得極長的作品，是現代 drone 音樂的重要起點。" },
      { year: 1974, lane: "space_music", title: "Tangerine Dream《Phaedra》", text: "西柏林樂團 Tangerine Dream 發行《Phaedra》，這是樂團第一張以音序器聲音為核心的專輯，打進英國專輯榜第 15 名。這種「機器自動彈奏、一直轉圈」的聲音，成了柏林學派太空音樂的招牌。" },
      { year: 1975, lane: "ambient", title: "Eno《Discreet Music》", text: "Brian Eno 發行《Discreet Music》，刻意做成小聲播放時最好聽的音樂。他自己說靈感來自一次車禍後躺在床上，不小心把唱片放得太小聲（不過送他唱片的朋友記得的版本不太一樣）。" },
      { year: 1976, lane: "new_age", title: "Windham Hill 唱片創立", text: "美國吉他手 William Ackerman 和 Anne Robinson 創立 Windham Hill 唱片公司，一開始發行的是 Ackerman 自己的吉他專輯。後來鋼琴家 George Winston 的專輯大賣，讓這間公司幾乎成了新世紀音樂的代名詞。" },
      { year: 1978, lane: "ambient", title: "《Music for Airports》", text: "Eno 的《Ambient 1: Music for Airports》（機場音樂）問世（唱片上標 1978 年，有些地區 1979 年初才發行）。這張專輯讓 ambient 這個名字正式被大家認識。" },
      { year: 1983, lane: "space_music", title: "Hearts of Space 全國播出", text: "1973 年在美國加州 Berkeley 一家電台開播的深夜節目「Music from the Hearts of Space」，1983 年起在全美公共電台聯播，讓「太空音樂」這個說法傳開。" },
      { year: 1987, lane: "new_age", title: "葛萊美新增新世紀獎", text: "葛萊美獎第一次頒發新世紀音樂類獎項，得主是瑞士豎琴家 Andreas Vollenweider 的專輯《Down to the Moon》。" },
      { year: 1990, lane: "downtempo", title: "KLF《Chill Out》", text: "1989 年，倫敦 Heaven 夜店裡有個叫 The White Room 的小房間，DJ 在那裡放慢慢的氛圍音樂，讓跳累的人「chill out」（冷靜休息）。1990 年 2 月，其中一位 DJ Jimmy Cauty 所在的團體 The KLF 發行專輯《Chill Out》。" },
      { year: 1990, lane: "dark_ambient", title: "Lustmord《Heresy》", text: "來自英國威爾斯的 Lustmord（本名 Brian Williams）發行《Heresy》（也有資料寫 1989 年），被認為是他的突破之作，也常被當作 dark ambient 的經典。" },
      { year: 1991, lane: "trip_hop", title: "Massive Attack《Blue Lines》", text: "Bristol 團體 Massive Attack 發行首張專輯《Blue Lines》，打進英國專輯榜第 13 名，一般被認為是第一張 trip hop 專輯（雖然當時還沒有這個名字）。" },
      { year: 1992, lane: "idm", title: "Warp《Artificial Intelligence》", text: "英國唱片公司 Warp 發行合輯《Artificial Intelligence》（人工智慧），封面是一個機器人坐在扶手椅上，意思是「這是坐著聽的電子音樂」。這張合輯常被認為催生了 IDM，「intelligent（聰明的）」這個說法也常被認為和它有關。" },
      { year: 1995, lane: "trip_hop", title: "Portishead 拿下水星獎", text: "Bristol 樂團 Portishead 的首張專輯《Dummy》拿下英國 Mercury Prize（水星獎，英國很重要的年度最佳專輯獎）。" },
      { year: 2011, lane: "vaporwave", title: "《Floral Shoppe》", text: "美國音樂人用 Macintosh Plus 這個名字，在網路上發行《Floral Shoppe》，封面是一座古希臘神像的頭像。它常被當作第一張真正「成型」的 vaporwave 專輯。" },
      { year: 2017, lane: "downtempo", title: "Lofi Girl 開始直播", text: "YouTube 頻道 ChilledCow（後來改名 Lofi Girl）開始 24 小時直播 lo-fi hip hop，標榜「讀書、放鬆時聽的音樂」。2018 年起，畫面換成現在大家熟悉的那個戴耳機寫功課的女孩。" },
      { year: 2023, lane: "new_age", title: "葛萊美把 ambient 寫進獎名", text: "葛萊美獎的「最佳新世紀專輯」改名為「最佳新世紀、氛圍或吟唱專輯」（Best New Age, Ambient or Chant Album），第一次把 ambient 正式寫進獎項名稱。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "這一家很多曲風根本沒有鼓，所以這裡不只介紹鼓點，也介紹兩種「沒有拍子的聲音」。先聽懂這四種聲音，後面的曲風就容易分辨了。",
    rhythms: [
      {
        id: "pad",
        term: "pad",
        zh: "鋪底長音",
        meaning: "一個柔軟、很長的和弦，一直延續、慢慢變化，沒有鼓，也沒有旋律。它像一張地毯，鋪滿整個空間。仔細聽，聲音會慢慢變亮、變暗，像天空的雲在移動。氛圍音樂、新世紀音樂、太空音樂都很常用它。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["2e32e49a-6728-4d93-a0be-e573b9ab5883", "3b9f8005-a6a8-4506-9ef8-ce6094325833"]
      },
      {
        id: "trip_hop_break",
        term: "trip hop breakbeat",
        zh: "慢速重拍鼓段",
        meaning: "跟嘻哈一樣的鼓，但放得更慢、更重，大鼓「咚」沉沉地落下，小鼓「啪」打在第 2、4 拍。上面常常疊著黑膠唱片的「沙沙」雜音，聽起來像一張舊唱片。這是 trip hop 的骨架。",
        pattern: { bpm: 80, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x......x..x....." }, caption: "小鼓穩穩落在第 2、4 拍；大鼓不是每拍都踩，而是像嘻哈一樣錯開位置。因為速度很慢（約 80 BPM），每一下都顯得很重。這是簡化的典型範例，真正的歌常是從老唱片取樣來的鼓。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["203fbb07-26e6-496e-a065-1399b9d73320", "ea9bcf47-9f13-4286-96bf-fcdbc32e7086"]
      },
      {
        id: "glitch_drums",
        term: "glitch drums",
        zh: "故障感鼓點",
        meaning: "glitch 的意思是「小故障」。這種鼓聽起來像 CD 跳針、電腦當機：鼓聲突然連打好幾下、突然停住、突然換位置，很難預測下一下在哪裡。IDM 很愛這樣玩，所以這裡不畫固定的鼓譜。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["763a2f15-1c91-4abe-854e-6eb8cd4cbee9", "15858afb-eb73-4644-a82e-48497ea6410c"]
      },
      {
        id: "drone_tone",
        term: "drone",
        zh: "持續音",
        meaning: "一個低沉的音一直拉著，完全沒有節奏。乍聽好像什麼都沒變，但仔細聽，音裡面藏著的高音（泛音）會慢慢浮上來又沉下去，像在聲音裡面看見光的顏色在變。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["0d07a1f0-1877-411a-84ae-74ab35d8d577", "789d9cbb-a09e-48e6-9847-32173a99e903"]
      }
    ],
    genres: [
      {
        id: "ambient",
        name: "Ambient",
        zh: "氛圍音樂",
        name_origin: "Ambient 是「周圍環境的」意思，這個名字是英國音樂人 Brian Eno 在 1970 年代中期提出的。中文也有人叫「氣氛音樂」或「環境音樂」，台灣口語常直接說 ambient。",
        one_liner: "像房間裡的光線和空氣：你可以完全不理它，但仔細聽又會發現很多細節。",
        born: [
          "Ambient 的想法可以追溯到 1917 年法國作曲家 Erik Satie 的「家具音樂」：音樂像家具一樣待在房間裡，不用大家坐好專心聽。",
          "真正把它變成一種曲風的是英國音樂人 Brian Eno。他在 1975 年發行《Discreet Music》，1978 年完成《Ambient 1: Music for Airports》（機場音樂）。他希望這種音樂「不理它也可以，認真聽也很有趣」。"
        ],
        listen_for: [
          { title: "幾乎沒有鼓", text: "大多數氛圍音樂沒有鼓，也沒有穩定的拍子，你很難跟著打拍子。" },
          { title: "長長的鋪底音", text: "合成器拉出又長又柔的和弦（pad），像霧一樣慢慢飄動、慢慢變化。" },
          { title: "稀稀落落的音", text: "偶爾冒出幾個鋼琴或電子音，中間留很多空白，像雨滴一滴一滴落下。" },
          { title: "沒有起承轉合", text: "沒有副歌，也沒有明顯的高潮，從哪裡開始聽、聽到哪裡停都可以。" }
        ],
        story: [
          "據說 Eno 有一次在德國 Köln/Bonn 機場等飛機，覺得機場的氣氛讓人很煩躁，於是想像：如果有一種音樂能讓等飛機的人心情平靜，那會是什麼樣子？這就是《Music for Airports》的起點。",
          "他把鋼琴的音和歌手唱的單音錄在長短不同的磁帶循環上，讓它們各自重複。因為每一圈長度不一樣，這些聲音每次碰在一起的組合都不同，音樂可以一直放下去、卻不會完全重複。"
        ],
        descendants: "1990 年代初，The Orb、Aphex Twin 等人把氛圍音樂和電子舞曲混在一起，做出 ambient house、ambient techno；舞池旁的 chill-out 房間又長出了 downtempo。2010 年代以後，YouTube 上一放好幾個小時、用來讀書或睡覺的氛圍音樂影片非常受歡迎。",
        prompt: "ambient, 1970s, slow evolving soft synthesizer pads, sparse gentle piano notes, tape loops, no drums, calm, spacious, background music for a quiet room",
        prompt_zh: "氛圍音樂／1970 年代／緩慢變化、柔和的合成器鋪底長音（pad）／稀稀落落、輕輕的鋼琴音／磁帶循環／沒有鼓／平靜／很有空間感／適合安靜房間的背景音樂",
        vocals: false,
        takes: [
          { id: "567448a1-055a-4aab-8bcb-6a04805d39a6", duration: 29.92, bpm: 72.9, key: "Eb major", meter: "4/4", heard: ["solo instrument", "no voice", "piano", "meditation", "ambient", "calm peaceful", "dreamy ethereal", "reverb heavy", "minimal / sparse"] },
          { id: "e7875264-d144-401d-9bfe-db7b0089b42b", duration: 29.96, bpm: 63.3, key: "Bb major", meter: "4/4", heard: ["solo instrument", "no voice", "piano", "meditation", "ambient", "calm peaceful", "dreamy ethereal", "minimal / sparse", "reverb heavy"] }
        ]
      },
      {
        id: "new_age",
        name: "New Age",
        zh: "新世紀音樂",
        name_origin: "名字來自 1970 年代美國的「新時代運動」（New Age movement），那是一群追求冥想、身心靈平靜的人。這種音樂一開始常被拿來幫助冥想和放鬆，所以借用了這個名字。不過很多被歸到這一類的音樂人，其實不喜歡這個標籤。",
        one_liner: "像在 SPA 或森林步道上聽到的音樂：溫柔、乾淨、讓人想深呼吸。",
        born: [
          "New Age 在 1970 年代的美國成形。1975 年 Steven Halpern 的《Spectrum Suite》常被當作開啟這股風潮的作品；更早的 1960 年代，也有爵士樂手錄過專門給人冥想的唱片。",
          "1976 年，吉他手 William Ackerman 創立 Windham Hill 唱片。鋼琴家 George Winston 在這家公司發行的《Autumn》（1980）和《December》（1982）大受歡迎，讓這種安靜、好聽的器樂音樂在 1980 年代紅了起來。"
        ],
        listen_for: [
          { title: "溫柔的原聲樂器", text: "常聽到鋼琴、豎琴、長笛、木吉他，也常加入來自亞洲、印度等地的傳統樂器。" },
          { title: "有旋律可以哼", text: "跟 ambient 不同，new age 通常有清楚、好聽、很容易記住的旋律。" },
          { title: "大自然的聲音", text: "常混進流水、鳥叫、風鈴等聲音，讓人好像置身大自然。" },
          { title: "情緒平穩", text: "速度慢、很少有衝突或刺耳的聲音，整首歌都很平和。" }
        ],
        story: [
          "1987 年，葛萊美獎新增了新世紀音樂類獎項。第一位得主是瑞士豎琴家 Andreas Vollenweider，他彈的是自己改造的電子豎琴。",
          "1988 年，愛爾蘭歌手 Enya 的〈Orinoco Flow〉在英國單曲榜拿下第一名，連續三週。在亞洲，日本音樂人喜多郎（Kitarō）為 1980 年開播的 NHK 紀錄片《絲綢之路》（The Silk Road）配樂，也讓很多人認識了這種音樂。"
        ],
        descendants: "New Age 和 ambient、太空音樂常常混在一起，很難切開。2023 年起，葛萊美獎把獎項改名為「最佳新世紀、氛圍或吟唱專輯」，正式把它們放在同一個家族裡。今天很多冥想、瑜伽、放鬆用的音樂，都帶著 new age 的影子。",
        prompt: "new age, 1980s, soothing, harp and bamboo flute, warm synthesizer pads, wind chimes, nature sounds of flowing water, peaceful, meditative, slow",
        prompt_zh: "新世紀音樂／1980 年代／撫慰人心／豎琴和竹笛／溫暖的合成器鋪底長音／風鈴／流水的大自然聲音／平和／像在冥想／緩慢",
        vocals: false,
        takes: [
          { id: "2f619fb1-8f9f-4871-a0ab-8290309d1002", duration: 29.96, bpm: 87.8, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "flute", "meditation", "ambient", "calm peaceful"] },
          { id: "f7b3a769-c818-46e2-bc69-aa85aac7d9ac", duration: 29.96, bpm: 86.8, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "flute", "harp", "meditation", "ambient"] }
        ]
      },
      {
        id: "drone",
        name: "Drone Music",
        zh: "持續音音樂",
        name_origin: "中文維基百科沒有這個曲風的條目，所以沒有固定的中文名字；「持續音音樂」是中文維基電子音樂列表裡的譯名，台灣多半直接說 drone。drone 這個英文字有「嗡嗡聲」的意思，也指雄蜂，就像一群蜜蜂一直嗡嗡響。",
        one_liner: "一個音拉得好長好長，好像時間停住了，你只能專心聽聲音裡面慢慢的變化。",
        born: [
          "「拉著一個音不放」其實是很古老的做法。蘇格蘭風笛背後一直響著的低音、印度古典音樂裡一直撥著的 tanpura（坦布拉琴，一種只負責發出持續音的弦樂器），都是 drone。",
          "把 drone 變成一種獨立的音樂，最重要的人是美國作曲家 La Monte Young。據他自己的說法，1958 年寫的《Trio for Strings》是第一首完全由長音和安靜組成的作品。1962 年，他在紐約組成 Theatre of Eternal Music（永恆音樂劇場），一個音可以演奏很久很久。"
        ],
        listen_for: [
          { title: "一個音不停", text: "整首曲子圍繞著一個（或少數幾個）很長的音，從頭到尾幾乎不斷。" },
          { title: "沒有節奏和旋律", text: "沒有拍子可以跟，也沒有曲調可以哼。" },
          { title: "泛音在變", text: "專心聽，會發現音裡面有更高的聲音（泛音）慢慢浮現又消失，好像音在「發光」。" },
          { title: "曲子很長", text: "drone 作品常常一首就十幾分鐘、甚至好幾個小時，越聽越像被催眠。" }
        ],
        story: [
          "La Monte Young 和藝術家 Marian Zazeela 做了一個叫 Dream House（夢之屋）的作品：一個房間裡有電子機器不停發出持續音，再配上彩色燈光。從 1993 年起，它設在紐約 Church Street 的一棟樓裡。",
          "在這種房間裡走動，聽到的聲音會跟著改變：同一組持續音，在房間不同位置聽起來不太一樣。"
        ],
        descendants: "Drone 影響了簡約音樂、氛圍音樂和 dark ambient。1990 年代初起，美國樂團 Earth（1989 年成立）和後來的 Sunn O))) 把它和重金屬結合，用震耳欲聾、拉得超長的電吉他做出 drone metal（持續音金屬）。",
        prompt: "drone music, a single sustained deep tone held for a long time, slowly shifting overtones, bowed strings and organ, minimal, no rhythm, no melody, hypnotic",
        prompt_zh: "持續音音樂／一個低沉的音拉得很久很久／慢慢變化的泛音／用弓拉的弦樂器和管風琴／極簡／沒有節奏／沒有旋律／像被催眠",
        vocals: false,
        takes: [
          { id: "5cb3fd38-32db-4884-9e14-fbf94a19d03b", duration: 30, bpm: 63.9, key: "C minor", meter: "4/4", heard: ["solo instrument", "no voice", "keyboard", "meditation", "ambient", "techno", "dreamy ethereal", "calm peaceful", "minimal / sparse"] },
          { id: "53890571-e1d3-492b-a070-e8bdf2056ece", duration: 29.84, bpm: 59.8, key: "A minor", meter: "4/4", heard: ["solo instrument", "no voice", "synthesizer", "meditation", "ambient", "techno", "dreamy ethereal", "calm peaceful", "minimal / sparse"] }
        ]
      },
      {
        id: "dark_ambient",
        name: "Dark Ambient",
        zh: "黑暗氛圍音樂",
        name_origin: "中文維基百科沒有這個條目，沒有固定的中文名字；中文維基電子音樂列表寫作「黑暗氛圍」，台灣多半直接說 dark ambient。名字就是字面意思：dark（黑暗的）加上 ambient（氛圍音樂）。據說這個名稱是 1990 年代初，瑞典唱片公司 Cold Meat Industry 的老闆 Roger Karmanik 用來形容旗下音樂人的。",
        one_liner: "像一個人走進又深又冷的洞穴，遠處傳來回音，你不知道黑暗裡藏著什麼。",
        born: [
          "Dark Ambient 在 1980 年代從 industrial（工業音樂）發展出來。工業音樂是 1970 年代後半在英國出現的實驗音樂，喜歡用機器噪音、金屬撞擊聲等「不好聽」的聲音。",
          "1980 年代，一些原本做工業音樂的人把噪音放慢、放大回音，做出又暗又安靜的作品。其中最常被提起的是來自英國威爾斯的 Lustmord（本名 Brian Williams），他被樂評稱為 dark ambient 的「不情願的先驅」。"
        ],
        listen_for: [
          { title: "低沉的隆隆聲", text: "底下常有很低的「轟——」聲，像遠方的雷、地底的震動。" },
          { title: "巨大的回音", text: "聲音帶著很長的殘響，聽起來像在洞穴、地下室或空曠的工廠裡。" },
          { title: "說不出來源的怪聲", text: "遠處的金屬聲、像機器又像風的聲音，常是錄下來再處理過的真實聲音。" },
          { title: "讓人不安", text: "跟一般氛圍音樂想讓人放鬆不同，它刻意營造孤單、寒冷、神祕的感覺。" }
        ],
        story: [
          "Lustmord 喜歡到地下墓室、洞穴這類地方錄音，他說是為了那些空間特別的「聲響」。1990 年的專輯《Heresy》被認為是他的突破之作。",
          "因為它很會營造恐怖、緊張的氣氛，dark ambient 常被拿來當電影和電子遊戲的配樂。Lustmord 就和其他作曲家合作，參與過 1994 年電影《The Crow》的配樂，也為好幾款電玩做過聲音。"
        ],
        descendants: "Dark Ambient 和 drone、恐怖片配樂、電玩音效互相影響。2010 年代以後，像 Cryo Chamber 這樣的獨立唱片公司專門發行這類音樂，網路上也常有人用它來配「深海」、「廢墟」這類主題的影片。",
        prompt: "dark ambient, ominous low rumble, distant metallic echoes, cold cavernous reverb, unsettling, no drums, no melody, eerie, desolate",
        prompt_zh: "黑暗氛圍音樂／不祥的低沉隆隆聲／遠處的金屬回音／冰冷、像在洞穴裡的殘響／讓人不安／沒有鼓／沒有旋律／詭異／荒涼",
        vocals: false,
        takes: [
          { id: "f518868e-cba8-4249-bc9d-8de0fcf8cd22", duration: 29.6, bpm: 81.9, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "bass instrument", "techno", "ambient", "dark ominous", "minimal / sparse"] },
          { id: "93b88544-507f-4999-8eee-3bb59fae4699", duration: 29.6, bpm: 62.4, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "ambient", "techno"] }
        ]
      },
      {
        id: "space_music",
        name: "Space Music",
        zh: "太空音樂",
        name_origin: "中文維基百科沒有這個條目，沒有固定的中文名字；「太空音樂」是中文維基電子音樂列表裡的譯名，也就是字面翻譯。這個說法因為美國電台節目「Hearts of Space」而傳開。這裡提到的 Berlin School（柏林學派）是指 1970 年代以西柏林為中心、用合成器做長篇電子音樂的一群人。",
        one_liner: "像坐在太空船的窗邊，看著星星慢慢飄過去，下面有一串電子音規律地閃爍。",
        born: [
          "1970 年代初，西德的一群音樂人開始用合成器做出長長的、像在宇宙中漂流的電子音樂，德國人叫它 kosmische Musik（宇宙音樂）。其中以西柏林為中心的這一支，後來被叫做 Berlin School（柏林學派）。",
          "代表樂團是 1967 年在西柏林成立的 Tangerine Dream。1974 年的專輯《Phaedra》用音序器自動彈出一串一直轉圈的音，成了這一派的招牌聲音。曾短暫加入這個樂團的 Klaus Schulze，後來也成了柏林學派的大將。"
        ],
        listen_for: [
          { title: "一直轉圈的電子音", text: "音序器彈出一串固定的音，一圈又一圈地重複，像太空船儀表板上閃爍的燈。" },
          { title: "閃亮的鋪底音", text: "上面飄著又寬又亮的合成器長音，帶點閃爍感，像星空。" },
          { title: "很大的空間", text: "加了很多殘響和回音，讓聲音聽起來無邊無際。" },
          { title: "曲子很長", text: "一首可以長達十幾、二十分鐘，聲音慢慢變化，像一趟長途旅行。" }
        ],
        story: [
          "1973 年，美國加州 Berkeley 的一家電台開了一個深夜節目，叫「Music from the Hearts of Space」，由 Stephen Hill 主持，專門播這種讓人感覺在太空漂浮的音樂。1983 年起，它在全美公共電台聯播，「太空音樂」這個名字也跟著傳開。",
          "柏林學派的聲音到今天還很有影響力。據報導，2016 年美國影集《Stranger Things》（怪奇物語）用了 Tangerine Dream 的曲子，影集的配樂家也說這個樂團是他們重要的靈感來源。"
        ],
        descendants: "太空音樂常被歸在 ambient 或 new age 底下。希臘音樂人 Vangelis 為電影《Blade Runner》（銀翼殺手）寫的配樂，就常被當作太空音樂的例子。Tangerine Dream 在 1980 年代也幫二十多部電影配樂。",
        prompt: "space music, 1970s Berlin School, cosmic analog synthesizer, slowly pulsing sequencer arpeggio, shimmering pads, floating through outer space, vast, 100 bpm",
        prompt_zh: "太空音樂／1970 年代柏林學派／像宇宙一樣的類比合成器／音序器彈出、緩緩脈動的琶音（把和弦的音一個一個彈出來）／閃閃發亮的鋪底長音／好像在外太空漂浮／遼闊／每分鐘 100 拍",
        vocals: false,
        takes: [
          { id: "b72e8e48-6339-4d6a-a03d-c07d7cc3689f", duration: 27.16, bpm: 199.9, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "synthesizer", "electronic", "ambient"] },
          { id: "2685c05b-c928-4b94-9adc-cd6dfbfa4c45", duration: 29.6, bpm: 100.5, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "synthesizer", "piano", "ambient", "techno"] }
        ]
      },
      {
        id: "downtempo",
        name: "Downtempo",
        zh: "緩拍音樂",
        name_origin: "Downtempo 就是「把速度放慢」的意思，也叫 downbeat。中文維基條目的標題是英文 Downtempo，內文譯為「緩拍音樂」，也有人叫「慢搖」，但台灣多半直接說 downtempo 或 chill-out。Chill-out 來自英文 chill out（冷靜下來、放鬆一下）。",
        one_liner: "像夏天傍晚坐在海邊看夕陽：有輕輕的鼓，有溫暖的低音，一切都慢慢來。",
        born: [
          "1989 年，倫敦 Heaven 夜店裡有個叫 The White Room 的房間。DJ Jimmy Cauty 和 Alex Paterson（兩人在 1988 年組成了 The Orb）在那裡放慢慢的氛圍音樂，讓跳累的人坐下來「chill out」。這種休息用的房間後來被叫做 chill-out room。",
          "差不多同時，西班牙 Ibiza 島的 Café del Mar 酒吧（1980 年開張）從 1991 年起，由 DJ José Padilla 在日落時段放慢節奏的音樂，1994 年起還推出系列合輯。英國 Bristol 的慢速嘻哈場景也是 downtempo 的重要來源。"
        ],
        listen_for: [
          { title: "有鼓但很慢", text: "跟 ambient 不同，downtempo 有清楚的鼓，但速度慢，大約每分鐘 90 拍上下。" },
          { title: "溫暖的低音", text: "低音圓圓的、軟軟的，不會震得你心臟跳。" },
          { title: "柔和的鍵盤", text: "常有電鋼琴、柔和的合成器，有時帶點爵士樂的味道。" },
          { title: "放鬆不陰暗", text: "整體很放鬆、很舒服，不像 trip hop 那麼陰暗、憂鬱。" }
        ],
        story: [
          "1990 年 2 月，Jimmy Cauty 所在的團體 The KLF 發行了一張叫《Chill Out》的專輯，Alex Paterson 也參與了製作，只是沒有掛名。chill-out 這個說法就這樣和這類音樂綁在一起。",
          "1998 年，奧地利雙人組 Kruder & Dorfmeister 推出《The K&D Sessions》，收錄他們把別人的歌改成慢慢的、帶有爵士味的版本，大受好評，讓 downtempo 更受歡迎。"
        ],
        descendants: "Downtempo 後來長出 chillwave，也和嘻哈結合成 lo-fi hip hop。2017 年起，YouTube 頻道 Lofi Girl（原名 ChilledCow）24 小時直播「讀書、放鬆時聽的」lo-fi hip hop，讓很多學生都聽過這種聲音。",
        bpm_range: [80, 100],
        prompt: "downtempo, chillout, 1990s, relaxed slow breakbeat, warm bass, mellow electric piano, soft synth pads, sunset lounge, 90 bpm",
        prompt_zh: "緩拍音樂／chill-out 放鬆音樂／1990 年代／輕鬆、緩慢的 breakbeat 鼓段／溫暖的低音／柔和的電鋼琴／柔軟的合成器鋪底長音／像在看夕陽的休息酒吧／每分鐘 90 拍。（注意：我們要求純演奏，但分析模型在第 1 段聽到了女聲，表示 Suno 還是自己加了人聲；第 2 段才是沒有人聲的純演奏。）",
        vocals: false,
        takes: [
          { id: "fa542f1a-6218-415b-a8a5-62d24ab70971", duration: 30, bpm: 90.8, key: "A minor", meter: "4/4", heard: ["song", "female vocals", "woodwind", "trip hop", "jazz", "ambient", "dreamy ethereal", "calm peaceful", "minimal / sparse"] },
          { id: "19d62469-4302-414c-8c1f-5868f26d7564", duration: 30.76, bpm: 91, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "ambient", "electronic", "dreamy ethereal", "calm peaceful", "minimal / sparse", "lo-fi"] }
        ]
      },
      {
        id: "trip_hop",
        name: "Trip Hop",
        zh: "神遊舞曲",
        name_origin: "Trip hop 是 trip（恍惚、神遊的感覺）和 hip hop（嘻哈）拼起來的。中文維基條目的標題就是英文 Trip hop，內文的主要譯名是「痴哈」，「神遊舞曲」則是內文提到的戲稱（中文維基的電子音樂類型列表也用這個名字）；台灣多半直接說 trip hop。這個名字據說是英國雜誌《Mixmag》的記者 Andy Pemberton 在 1994 年 6 月最早用在印刷品上的。",
        one_liner: "像下雨天的老電影：又慢又重的鼓、低沉的低音，再加上一點憂傷的弦樂。",
        born: [
          "Trip hop 在 1980 年代末到 1990 年代初的英國 Bristol 誕生。這座港口城市有很多牙買加移民帶來的 sound system（自己架大音響辦派對）文化，大家很習慣又慢又重的低音。",
          "當地一個叫 The Wild Bunch 的 DJ 團體，後來有成員組成了 Massive Attack。他們把嘻哈的鼓放慢，加上 dub（雷鬼的一種，回音很多、低音很重）、靈魂樂和電影配樂的味道，做出一種很陰暗、很有畫面感的音樂。"
        ],
        listen_for: [
          { title: "慢又重的鼓", text: "鼓聲跟嘻哈很像，但更慢、更沉，大約每分鐘 70 到 100 拍。" },
          { title: "很深的低音", text: "低音又低又圓，帶著 dub 雷鬼的味道。" },
          { title: "舊唱片的質感", text: "常用取樣，有時聽得到黑膠唱片的「沙沙」聲，像在聽一張老唱片。" },
          { title: "電影般的憂鬱", text: "常有弦樂和憂傷的女聲，氣氛像黑白偵探片，陰暗又迷人。" }
        ],
        story: [
          "1991 年，Massive Attack 發行首張專輯《Blue Lines》，一般被認為是第一張 trip hop 專輯，雖然當時根本還沒有這個名字。",
          "1995 年，另一個 Bristol 樂團 Portishead 的首張專輯《Dummy》拿下英國 Mercury Prize（水星獎）。有趣的是，Portishead 的成員 Geoff Barrow 很不喜歡 trip hop 這個標籤，說它是「胡說八道」，是倫敦人取的名字。Massive Attack、Portishead 和 Tricky 常被列為 trip hop 的開路先鋒。"
        ],
        descendants: "Trip hop 影響了很多後來的流行歌手。樂評常說，Lana Del Rey 2012 年的專輯《Born to Die》裡有不少 trip hop 風格的抒情歌，FKA twigs 的音樂也被形容是「新時代的 trip hop」。",
        bpm_range: [70, 100],
        pattern: { bpm: 80, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x......x..x....." }, caption: "小鼓落在第 2、4 拍，大鼓像嘻哈一樣錯開位置，不是每拍都有。速度很慢，所以每一下聽起來都又重又拖。這是簡化的典型範例，真正的 trip hop 常是從老唱片取樣來的鼓。" },
        prompt: "trip hop, 1990s Bristol, slow heavy breakbeat, deep dub bass, vinyl crackle, moody sampled strings, dark noir atmosphere, melancholic, 80 bpm",
        prompt_zh: "神遊舞曲 trip hop／1990 年代的 Bristol／緩慢沉重的 breakbeat 鼓段／很深的 dub 低音／黑膠唱片的沙沙聲／取樣來、氣氛低沉的弦樂／陰暗、像黑色偵探片的氣氛／憂鬱／每分鐘 80 拍",
        vocals: false,
        takes: [
          { id: "b9c478e9-c67b-4dfc-9594-7b503ae08489", duration: 30.76, bpm: 81.3, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "trip hop"] },
          { id: "266f64e9-27c8-4a79-abad-c5b7a902826b", duration: 30.76, bpm: 80, key: "F minor", meter: "4/4", heard: ["instrumental", "no voice", "bass instrument", "techno"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "trip hop",
          note: "這兩段只給了「trip hop」兩個字，量到的速度是每分鐘約 88 和約 73 拍，其中一段還自己加了人聲；分析模型沒有標出任何曲風。上面寫得很詳細的兩段速度很一致（80 和 81 拍），都沒有人聲，其中一段被聽成 techno。寫得詳細時，結果比較穩定、比較照你的意思；但四段都沒有被機器標成 trip hop。",
          takes: [
          { id: "f5351a1e-ee11-46b4-b876-a378c304b2cb", duration: 30, bpm: 88, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard"] },
          { id: "e8627076-c7c9-479a-b43d-316d71899b36", duration: 30.76, bpm: 72.5, key: "E minor", meter: "4/4", heard: ["song", "vocals", "keyboard", "ambient"] }
        ]
        }
      },
      {
        id: "idm",
        name: "IDM",
        zh: "智能舞曲",
        name_origin: "IDM 是 intelligent dance music（聰明的舞曲）的縮寫，中文維基稱它「智能舞曲」。這個名字很有爭議：它好像在說別的舞曲「不聰明」。Aphex Twin 就在 1997 年說這個名字對其他人的音樂很不尊重。他參與創立的唱片公司 Rephlex 則改叫它 braindance（腦舞曲）。",
        one_liner: "像一台故意出錯的精密機器：鼓點複雜到很難跟著跳，卻有溫暖好聽的旋律。",
        born: [
          "1992 年，英國唱片公司 Warp 發行合輯《Artificial Intelligence》（人工智慧），收錄 Aphex Twin、Autechre 等人的作品。封面是一個機器人坐在扶手椅上，Warp 的創辦人之一說，這是想告訴大家：這些電子音樂是「坐著聽」的，不是只拿來跳舞。",
          "1993 年 8 月，網路上出現了一個叫「IDM list」的電子郵件討論群，專門討論這類音樂，IDM 這個名字就這樣傳開了。"
        ],
        listen_for: [
          { title: "鼓點很複雜", text: "鼓聲常被切得很碎、排得很密，有時像在故障、跳針，很難預測。" },
          { title: "節奏一直變", text: "拍子可能突然變快、變慢或換花樣，不是一直「咚咚咚咚」重複。速度也沒有固定範圍。" },
          { title: "溫暖的旋律", text: "鼓很瘋狂，但上面常有很溫柔、甚至有點懷舊的合成器旋律。" },
          { title: "適合戴耳機聽", text: "聲音細節很多，比起在舞池跳舞，更適合戴上耳機坐著仔細聽。" }
        ],
        story: [
          "IDM 最有名的人物是英國的 Aphex Twin（本名 Richard D. James）。他在英格蘭西南部的 Cornwall 長大，據他說十三、四歲就開始錄音。1992 年他發行《Selected Ambient Works 85–92》，收錄了他少年時期以來做的曲子，後來被很多樂評選為經典。",
          "有趣的是，這些音樂人大多不喜歡 IDM 這個名字。同樣被歸在 IDM 的英國音樂人 Mike Paradinas（藝名 µ-Ziq）就說，這個詞主要是北美在用，英國本地反而很少人這樣叫。"
        ],
        descendants: "IDM 那種「坐立不安、一直出小故障」的鼓點，影響了後來很多實驗電子音樂人，網路世代的 glitchcore 也常被拿來和它相提並論。Autechre、Squarepusher、Boards of Canada 等人則是 IDM 常被提起的其他名字。",
        prompt: "IDM, intelligent dance music, 1990s, intricate glitchy drum programming, unpredictable shifting rhythms, warm melodic analog synths, cerebral, experimental, 130 bpm",
        prompt_zh: "IDM／智能舞曲／1990 年代／精細、帶故障感的電子鼓編排／難以預測、不斷變化的節奏／溫暖、有旋律的類比合成器／很燒腦／實驗性／每分鐘 130 拍",
        vocals: false,
        takes: [
          { id: "e117e165-7903-4c9d-8a06-cfcbaf0e319b", duration: 30.76, bpm: 131.4, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "plucked string", "ambient", "techno", "minimal / sparse"] },
          { id: "a03ace3b-a349-44c7-86dc-04f38a02a8ab", duration: 30.76, bpm: 131.3, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "plucked string", "techno", "ambient", "minimal / sparse"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "IDM",
          note: "這兩段只給了「IDM」一個字。四段（包含上面寫得很詳細的兩段）都被分析模型標成 electronic、ambient 和 techno，沒有一段被標成 IDM，速度都在每分鐘 131 到 138 拍。只給名稱的其中一段還自己加了人聲。IDM 本來就是很難定義的曲風，連機器也只能說出「電子音樂」；請自己聽鼓的節奏是不是不規則、常常變化。",
          takes: [
          { id: "b37b1e75-f546-43f9-9b8b-67959ef33245", duration: 29.6, bpm: 133.5, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "loop", "techno", "ambient", "minimal / sparse"] },
          { id: "acb9b68d-f9c1-48d3-95d8-7e2aba6bef92", duration: 30.76, bpm: 138, key: "Bb major", meter: "4/4", heard: ["song", "male and female vocals", "piano", "ambient", "techno", "calm peaceful", "dreamy ethereal", "minimal / sparse"] }
        ]
        }
      },
      {
        id: "vaporwave",
        name: "Vaporwave",
        zh: "蒸汽波",
        name_origin: "名字來自 vaporware（霧件），意思是「宣布了卻一直沒有真的推出的軟體」，像一團蒸汽一樣看得到摸不到。中文維基稱它「蒸汽波」，也有人寫作「蒸氣波」，台灣口語也常直接說 vaporwave。據報導，vaporwave 這個詞最早出現在 2011 年 10 月的一篇部落格文章。",
        one_liner: "像在空蕩蕩的 1980 年代百貨公司裡，聽著放慢、模糊、飄著回音的背景音樂，懷念一個你根本沒經歷過的年代。",
        born: [
          "Vaporwave 在 2010 年代初的網路上誕生，創作者多半用網名，在 Bandcamp 等網站發表作品。",
          "2010 年 8 月，美國音樂人 Daniel Lopatin 發表《Chuck Person's Eccojams Vol. 1》，把 1980 年代流行歌的片段放慢、重複，加上回音。2011 年 12 月，另一位美國音樂人用 Macintosh Plus 的名字發表《Floral Shoppe》，常被當作第一張真正成型的 vaporwave 專輯。"
        ],
        listen_for: [
          { title: "放慢的老音樂", text: "取樣 1980、1990 年代的輕爵士、電梯音樂、商場廣播或日本 city pop，再把它們放慢、降低音高。" },
          { title: "一直重複", text: "一小段被剪下來，反覆播放，像唱片卡住了一樣。" },
          { title: "濃濃的回音", text: "加了大量殘響，聲音霧霧的、遠遠的，像在夢裡聽到。" },
          { title: "懷舊又有點怪", text: "聽起來很舒服、很懷念，但又有點空虛、有點不真實。" }
        ],
        story: [
          "《Floral Shoppe》的第二首歌，其實就是把美國歌手 Diana Ross 的〈It's Your Move〉放慢、切碎、重複做成的。封面是一座古希臘太陽神 Helios 的頭像，配上格子地板和粉紅色的日文標題。",
          "這種視覺風格後來變成 vaporwave 的招牌：古希臘雕像、Windows 95 的舊電腦畫面、棕櫚樹、粉紫色和日文字。有評論說，vaporwave 是第一個從出生到「死亡」都完全發生在網路上的音樂類型。"
        ],
        descendants: "Vaporwave 長出好幾個分支：節奏更快、更歡樂，大量取樣日本 city pop 的 future funk（2013 年左右出現）；模仿空曠購物中心聲音的 mallsoft；還有更快更硬的 hardvapour。它也讓很多人重新注意到 1980 年代的日本流行音樂。",
        prompt: "vaporwave, slowed-down 1980s smooth jazz and elevator music sample, pitched down, chopped and looped, heavy reverb, nostalgic shopping mall, dreamy, hazy, 80 bpm",
        prompt_zh: "蒸汽波／取樣 1980 年代的輕爵士和電梯音樂並放慢／降低音高／剪碎再循環／很重的殘響／懷舊的購物中心／夢幻／朦朧／每分鐘 80 拍。（注意：我們要求純演奏，但分析模型在兩段都聽到了女聲，表示 Suno 還是自己加了人聲。）",
        vocals: false,
        takes: [
          { id: "4aeafc95-329f-48f0-a9d8-871fd8a19403", duration: 30.76, bpm: 75.1, key: "Eb major", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "saxophone", "vaporwave", "synthwave", "dreamy ethereal", "calm peaceful", "lo-fi"] },
          { id: "6497e6c5-016a-4fa9-a3af-81630c3dce60", duration: 30.76, bpm: 75.4, key: "Eb major", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "electronic", "dreamy ethereal", "lo-fi"] }
        ]
      }
    ],
    pairs: [
      { a: "ambient", b: "new_age", difference: "兩個都很放鬆，第一耳很像。請注意有沒有旋律可以哼：new age 通常有清楚好聽的旋律，常用鋼琴、豎琴、長笛等原聲樂器；ambient 往往沒有明顯旋律，只有慢慢飄動的聲音和大片空白，重點是整個空間的氣氛。" },
      { a: "drone", b: "dark_ambient", difference: "兩個都沒有拍子，都可能很低沉。drone 的重點是「一個音拉著不放」，讓你專心聽音裡面泛音的變化；dark ambient 的重點是「恐怖、不安的氣氛」，會加入遠處的金屬聲、回音和各種說不出來源的怪聲。" },
      { a: "ambient", b: "space_music", difference: "兩個都有長長的合成器聲音。請注意有沒有一串規律轉圈的電子音：柏林學派的太空音樂常有音序器彈出的重複音型，像太空船儀表板在閃；ambient 通常更靜，連這種規律的脈動都很少。" },
      { a: "downtempo", b: "trip_hop", difference: "兩個都有慢慢的鼓。請注意情緒：downtempo 比較明亮、放鬆，像夕陽下的海邊酒吧；trip hop 比較陰暗、憂鬱，鼓更重，常有黑膠雜音和電影般的弦樂，像下雨天的偵探片。" },
      { a: "vaporwave", b: "downtempo", difference: "兩個都慢、都很放鬆。請注意聲音是不是「拿老音樂放慢做成的」：vaporwave 幾乎整首都是把 1980 年代的老歌放慢、降音、反覆，聽起來霧霧的、有點不真實；downtempo 是重新編寫的音樂，聲音清楚、溫暖。" }
    ]
  }
;
