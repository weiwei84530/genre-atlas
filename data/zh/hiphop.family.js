// Data for the genre listening guide: the Hip-Hop family (index.html renders whatever is in window.FAMILIES).
// Same shape as edm.family.js. `prompt` is the exact style string sent to Suno.
// Story text drafted and web-checked by a research agent on 2026-12-02, written for junior-high readers
// (no music background). Single-source claims are worded with hedges such as "reportedly" or "the usual story is that".
// `takes`, `clips` and `note` hold __...__ placeholders; a script fills them in after the clips are generated.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
(window.FAMILIES = window.FAMILIES || {}).hiphop =
  {
    id: "hiphop",
    name: "嘻哈",
    en: "Hip-Hop",
    tagline: "從紐約社區派對長出來、用節奏說故事的音樂",
    intro: [
      "嘻哈（hip-hop）不只是一種音樂，而是一整套街頭文化：有負責放唱片的 DJ、拿麥克風帶氣氛的 MC、在地上旋轉翻滾的霹靂舞者（b-boy、b-girl），還有在牆上作畫的塗鴉。嘻哈音樂裡最有名的「饒舌」（rap），就是 MC 跟著節奏，用押韻的句子半唱半說。",
      "常被當作嘻哈生日的，是 1973 年 8 月 11 日。那天在紐約 Bronx 區（布朗克斯，當時很多黑人和拉丁裔家庭住在這裡）一棟公寓的交誼廳裡，DJ Kool Herc 幫妹妹 Cindy Campbell 辦了一場開學前的派對。他用兩台唱盤輪流播放同一張唱片裡「只有鼓聲」的那一小段，讓大家跳個不停。",
      "1979 年，嘻哈第一次登上美國流行榜；到了 1980 年代後半，紐約的製作人改用取樣機，把老唱片的片段切下來做成又重又硬的鼓點，這就是 boom bap。差不多同時，有人拿爵士唱片來取樣，做出比較輕鬆的爵士饒舌。",
      "1990 年代，嘻哈往外長出新的口音：美國西岸洛杉磯有慵懶、陽光的 G-funk；美國南方的 Memphis 和 Atlanta 先長出吵鬧的 crunk，再長出今天最流行的 trap。trap 後來又傳到芝加哥和倫敦，變成更冷硬的 drill。",
      "英國也有自己的路：倫敦年輕人從 UK garage 舞曲做出又快又兇的 grime。網路時代則出現了只聽音樂不唱的 lo-fi 讀書音樂，以及像飄在雲上的 cloud rap。這一頁的十種曲風，就是嘻哈這棵大樹上的十根枝幹。"
    ],
    terms: [
      { term: "rap", zh: "饒舌", explain: "跟著節奏，用押韻的句子半唱半說。它比唱歌更像「有節奏地講話」，重點是咬字、押韻和講故事。" },
      { term: "MC", zh: "麥克風控制者／饒舌歌手", explain: "MC 是 master of ceremonies（司儀）的縮寫。早期 MC 在派對上拿麥克風帶氣氛、叫大家跳舞，後來就變成饒舌歌手的另一個稱呼。" },
      { term: "DJ", zh: "唱片騎師／放歌的人", explain: "負責放唱片的人。嘻哈的 DJ 不只是播歌，還會用兩台唱盤把唱片接來接去、刮出聲音，本身就是表演者。" },
      { term: "break", zh: "間奏鼓段", explain: "一首歌裡其他樂器都停下來、只剩鼓在打的那幾秒。舞者最愛這一段，所以早期 DJ 會想辦法把它一直重複播下去。" },
      { term: "turntable", zh: "唱盤", explain: "播放黑膠唱片的機器，唱片放在上面轉，唱針劃過溝紋就會發出聲音。嘻哈 DJ 通常用兩台，左右輪流放。" },
      { term: "scratch", zh: "刮碟", explain: "DJ 用手把正在播的黑膠唱片前後推拉，發出「嘰咕、嘰咕」的摩擦聲。原本是「把唱片弄錯」的聲音，被嘻哈 DJ 變成了一種樂器。" },
      { term: "sample", zh: "取樣", explain: "把別人唱片裡的一小段聲音剪下來，放進自己的作品重新使用。就像做剪貼簿，把舊雜誌的圖剪下來拼成新的畫。" },
      { term: "beat", zh: "伴奏／節拍", explain: "在嘻哈裡，beat 通常指饒舌歌手底下那段音樂，包括鼓、低音和旋律。做 beat 的人叫製作人（producer）。" },
      { term: "flow", zh: "節奏感／說唱方式", explain: "饒舌歌手把字塞進節拍裡的方式：快或慢、在哪裡停頓、哪幾個字押韻。同一段 beat，不同的人會唱出完全不同的 flow。" },
      { term: "hook", zh: "副歌／記憶點", explain: "一首歌裡反覆出現、最好記、最容易跟著唱的那一段，像魚鉤一樣把聽眾「勾住」。" },
      { term: "808", zh: "808 鼓機的低音大鼓", explain: "Roland TR-808 是 1980 年推出的鼓機。它的大鼓可以拉得很長、很低，像「咚——」一聲在胸口震動，後來在嘻哈裡常被直接當成低音線來用，大家就簡稱「808」。" },
      { term: "Auto-Tune", zh: "自動修音", explain: "一種修正音準的軟體。開得很重的時候，人聲會變得像機器人一樣平滑、一格一格跳音，trap 和 cloud rap 常故意用這種效果。" }
    ],
    lanes: [
      { id: "funk_disco", label: "Funk／Disco", start: 1967, parent: null },
      { id: "old_school", label: "Old-School Hip Hop", start: 1973, parent: "funk_disco" },
      { id: "boom_bap", label: "Boom Bap", start: 1986, parent: "old_school" },
      { id: "jazz_rap", label: "Jazz Rap", start: 1988, parent: "boom_bap" },
      { id: "g_funk", label: "G-funk", start: 1992, parent: "old_school" },
      { id: "southern", label: "Southern Hip Hop（美國南方嘻哈）", start: 1990, parent: "old_school" },
      { id: "crunk", label: "Crunk", start: 1996, parent: "southern" },
      { id: "trap", label: "Trap", start: 2003, parent: "southern" },
      { id: "uk_garage", label: "UK Garage", start: 1994, parent: null },
      { id: "grime", label: "Grime", start: 2002, parent: "uk_garage" },
      { id: "lofi_hiphop", label: "Lo-fi Hip Hop", start: 2004, parent: "jazz_rap" },
      { id: "cloud_rap", label: "Cloud Rap", start: 2008, parent: "trap" },
      { id: "drill", label: "Drill", start: 2012, parent: "trap" }
    ],
    timeline: [
      { year: 1973, lane: "old_school", title: "Bronx 的開學派對", text: "8 月 11 日，DJ Kool Herc 在紐約 Bronx 區 1520 Sedgwick Avenue 公寓的交誼廳放歌。他用兩張一樣的唱片，把只有鼓聲的段落接來接去、一直延長。很多人把這一晚當作嘻哈的生日。" },
      { year: 1979, lane: "old_school", title: "第一首紅遍美國的饒舌", text: "Sugarhill Gang 發行〈Rapper's Delight〉。它在 1980 年 1 月爬到美國 Billboard 百大單曲榜第 36 名，常被認為是第一首擠進前 40 名的饒舌歌。" },
      { year: 1982, lane: "old_school", title: "〈The Message〉", text: "Grandmaster Flash and the Furious Five 發行〈The Message〉。歌詞不再只是叫大家跳舞，而是描寫貧窮社區的真實生活，代表饒舌也可以用來談社會問題。" },
      { year: 1986, lane: "old_school", title: "饒舌遇上搖滾", text: "Run-DMC 和搖滾樂團 Aerosmith 合作翻唱〈Walk This Way〉，打到 Billboard 百大單曲榜第 4 名，常被說是第一首衝進前 5 名的饒舌歌。" },
      { year: 1991, lane: "jazz_rap", title: "爵士貝斯手進錄音室", text: "A Tribe Called Quest 發行專輯《The Low End Theory》。爵士樂壇的大前輩、低音提琴手 Ron Carter 在其中一首歌裡親自演奏。" },
      { year: 1992, lane: "g_funk", title: "《The Chronic》", text: "Dr. Dre 發行專輯《The Chronic》，打響西岸 G-funk 的名號。單曲〈Nuthin' but a 'G' Thang〉在 1993 年衝到百大單曲榜第 2 名。" },
      { year: 1993, lane: "boom_bap", title: "boom bap 這個名字傳開", text: "KRS-One 發行專輯《Return of the Boom Bap》。「boom bap」這個模仿鼓聲的詞，因為這張專輯變得更廣為人知。" },
      { year: 1994, lane: "jazz_rap", title: "爵士饒舌拿葛萊美", text: "Digable Planets 以〈Rebirth of Slick (Cool Like Dat)〉拿下葛萊美獎「最佳饒舌團體表演」。" },
      { year: 2003, lane: "trap", title: "《Trap Muzik》", text: "Atlanta 饒舌歌手 T.I. 發行專輯《Trap Muzik》。他自己說，trap music 這個名字就是他取的（這是他本人的說法）。" },
      { year: 2003, lane: "grime", title: "grime 拿水星獎", text: "倫敦饒舌歌手 Dizzee Rascal 的專輯《Boy in da Corner》拿下英國 Mercury Prize（水星獎，英國很重要的年度最佳專輯獎）。" },
      { year: 2004, lane: "crunk", title: "crunk 衝上榜首", text: "Usher 的〈Yeah!〉由 crunk 代表人物 Lil Jon 製作，登上 Billboard 百大單曲榜第一名。前一年，Lil Jon 自己的〈Get Low〉也已經打到第 2 名。" },
      { year: 2011, lane: "cloud_rap", title: "雲霧般的聲音被聽見", text: "紐約饒舌歌手 A$AP Rocky 發表單曲〈Peso〉和混音帶《Live. Love. A$AP》，部分 beat 由 Clams Casino 製作，讓 cloud rap 第一次受到主流注意。" },
      { year: 2012, lane: "drill", title: "芝加哥 drill 爆紅", text: "芝加哥的青少年饒舌歌手 Chief Keef 以〈I Don't Like〉走紅，drill 這種曲風從此受到全美關注。" },
      { year: 2017, lane: "lofi_hiphop", title: "24 小時讀書音樂", text: "2 月 25 日，YouTube 頻道 ChilledCow（後來改名 Lofi Girl）開始 24 小時不停的 lo-fi hip hop 直播，標榜「適合放鬆和讀書」。" },
      { year: 2019, lane: "trap", title: "鄉村遇上 trap", text: "Lil Nas X 把鄉村音樂和 trap 混在一起的〈Old Town Road〉，加上 Billy Ray Cyrus 的 remix 版本，在 Billboard 百大單曲榜蟬聯第一名 19 週，創下當時的最長紀錄。" },
      { year: 2021, lane: "drill", title: "英國 drill 第一首冠軍", text: "Tion Wayne 和 Russ Millions 的〈Body〉靠著 TikTok 舞蹈挑戰走紅，成為第一首登上英國單曲榜冠軍的 drill 歌曲。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "嘻哈的靈魂在 beat。下面三種是不同年代最有代表性的鼓點，從 1990 年代紐約的 boom bap，到 2010 年代的 trap 和 drill；最後一種不是鼓，而是嘻哈 DJ 的招牌聲音：刮碟。",
    rhythms: [
      {
        id: "boom_bap_drums",
        term: "boom bap drums",
        zh: "砰啪鼓點",
        meaning: "名字就是鼓聲本身：boom 是低沉的大鼓「砰」，bap 是清脆的小鼓「啪」。速度不快，大約每分鐘 90 拍上下，大鼓和小鼓又重又紮實，像有人用力跺腳再拍手。鼓聲常從老唱片取樣，所以帶著一點灰灰舊舊的質感。",
        pattern: { bpm: 90, swing: true, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "中間的小鼓穩穩落在第 2、4 拍，這就是「啪」；最下面的大鼓落在第 1、3 拍附近，就是「砰」。上面的 hi-hat（腳踏鈸，「嚓、嚓」的聲音）帶一點搖擺感，讓節奏走起來一晃一晃。這是簡化的範例。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["5d940ba7-0b2a-4928-a396-55f43d019f8c", "56752502-0633-43d1-b12b-8c042b7d63b6"]
      },
      {
        id: "trap_hats",
        term: "trap hi-hats",
        zh: "trap 的連發腳踏鈸",
        meaning: "trap 最好認的聲音，是 hi-hat 像機關槍一樣「嚓嚓嚓嚓」連發，還常突然變成更密的連打（roll），或一拍塞進三下的三連音（triplet）。底下是拖得很長、會震胸口的 808 大鼓，小鼓則一小節只打一下，落在第 3 拍，所以速度雖然標約 140 BPM，聽起來卻像 70 BPM 那樣慢。",
        pattern: { bpm: 140, rows: { hat: "xxxxxxxxxxxxxxxx", snare: "........x.......", kick: "x......x..x....." }, caption: "最上面的 hi-hat 每一格都在打，非常密；中間的小鼓整小節只有一下，落在正中央（第 3 拍），所以整體感覺慢一半。真實的 trap 還會加上更快的連打和三連音，這張十六格的圖畫不出來，要用耳朵聽。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["6857317c-b806-48a9-8a9d-ee6451474562", "5439ec3b-e85b-42d3-aba0-99f52f45c27c"]
      },
      {
        id: "drill_drums",
        term: "UK drill drums",
        zh: "英國 drill 鼓點",
        meaning: "英國 drill 的速度大約每分鐘 140 拍上下，跟 trap 差不多，但聽起來更跳、更不安。注意三件事：hi-hat 不是平均地打，而是「三、三、二」這樣分組，聽起來一蹦一蹦；小鼓常比你預期的晚一點才出現；808 低音會「嗚——」地滑上滑下，像在溜滑梯，這叫 slide（滑音）。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["ece2cfd5-965d-4fee-886f-efc6b7f42e6a", "5bef6bdc-4de9-4daa-bca6-eae36d1b9111"]
      },
      {
        id: "scratch",
        term: "scratch",
        zh: "刮碟",
        meaning: "這段沒有鼓，只有 DJ 刮唱片的聲音。DJ 一手把黑膠唱片前後推拉，發出「嘰咕、嘰咕」的摩擦聲，另一手在混音器上快速開關聲音，把它切成一小段一小段。據說刮碟是 Grand Wizard Theodore 在 1970 年代中期發明的。它在 old school 和 boom bap 裡最常聽到。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["170334a5-8ae8-4a60-a1dd-38a772b1dd39", "f723f5e5-96a1-48b4-8594-650104fe4056"]
      }
    ],
    genres: [
      {
        id: "old_school",
        name: "Old-School Hip Hop",
        zh: "舊學派嘻哈",
        name_origin: "Old school 的意思是「老派、舊學派」，指嘻哈最早的那個年代，大約從 1970 年代到 1980 年代初。中文維基稱它「舊學派嘻哈」，口語上大家常直接說 old school。",
        one_liner: "像一場熱鬧的社區派對：DJ 放著放克唱片，MC 拿著麥克風喊「大家把手舉起來！」",
        born: [
          "嘻哈在 1970 年代誕生於紐約的 Bronx 區。1973 年 8 月 11 日，從牙買加移民來的 DJ Kool Herc 在一場公寓派對上，用兩台唱盤和兩張一樣的唱片，輪流播放歌裡「只有鼓聲」的那一段，讓它一直延長下去。舞者最愛這段，後來他們就被叫做 b-boy、b-girl（break boy／break girl）。",
          "之後 Grandmaster Flash、Afrika Bambaataa 等 DJ 繼續發展這些技巧。MC 原本只是在旁邊拿麥克風炒熱氣氛，用簡單的押韻句子叫大家跳舞，慢慢地，這些句子越來越長、越來越有花樣，就變成了饒舌。"
        ],
        listen_for: [
          { title: "放克和 disco 的低音", text: "低音彈著輕快、一跳一跳的旋律，很多直接從 1970 年代的放克（funk）和 disco 唱片借來。" },
          { title: "簡單的鼓", text: "鼓點很單純，常是現場樂團或早期鼓機，有時加上拍手聲，速度中等、適合跳舞。" },
          { title: "派對口號", text: "MC 常喊口號帶動現場，像「Yes yes y'all」「把手舉起來」，觀眾跟著回應。" },
          { title: "押韻很直接", text: "跟後來的饒舌比，句子比較短、押韻比較簡單，內容大多是開心、跳舞、炫耀自己很會唱。" }
        ],
        story: [
          "1979 年，Sugarhill Gang 發行〈Rapper's Delight〉。這首歌請樂團重新演奏 disco 樂團 Chic 的名曲〈Good Times〉當伴奏，三個人輪流饒舌，完整版長達十幾分鐘。它在 1980 年 1 月爬到美國 Billboard 百大單曲榜第 36 名，常被認為是第一首進入前 40 名的饒舌歌，讓全美國第一次聽到「饒舌」是什麼。",
          "1982 年，Grandmaster Flash and the Furious Five 發行〈The Message〉，描寫貧窮社區裡的壓力和無奈。從這首歌開始，饒舌不只能開派對，也能拿來說社會的真實故事。"
        ],
        descendants: "1983 年前後，Run-DMC 帶來更硬、更簡潔的「新學派」（new school）嘻哈；接著 1980 年代後半到 1990 年代初的「黃金年代」長出了 boom bap 和爵士饒舌。可以說，後面所有嘻哈曲風都是從這裡出發的。",
        bpm_range: [100, 120],
        pattern: { bpm: 110, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.....x...x....." }, caption: "這是最基本的派對鼓點：小鼓落在第 2、4 拍，hi-hat 平均地「嚓、嚓」打，大鼓在中間稍微變化一下。簡單、穩定，讓大家好跳舞，也讓 MC 好跟著唸。這是簡化的範例。" },
        vocals: true,
        lyrics: "Yes yes y'all, and you don't stop\nWe keep the party rocking till the needle drops\nI got the mic in my hand and the beat in my feet\nEverybody in the place, get up out your seat\nWave your hands up high, move 'em side to side\nWe got the funky sound and it's a real good ride",
        lyrics_zh: "大家一起來，派對不停，麥克風在手、節奏在腳，全場站起來揮手搖擺。（這是為這個示範另外寫的原創歌詞）",
        prompt: "old-school hip hop, 1980 New York block party, funky disco bassline, simple drum machine beat, handclaps, party rhymes with call and response, cheerful male rapper, 110 bpm",
        prompt_zh: "舊學派嘻哈／1980 年紐約的街區派對／放克又帶 disco 味的低音旋律／簡單的鼓機節奏／拍手聲／一呼一應的派對押韻句／開朗的男饒舌歌手／每分鐘 110 拍",
        takes: [
          { id: "7292ca0f-7a29-4bea-bf40-cafcfd65e8f4", duration: 29.6, bpm: 108.1, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "funk"] },
          { id: "6ab8cc57-3954-4a1e-bc08-036e9226e682", duration: 29.48, bpm: 105.5, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "funk"] }
        ]
      },
      {
        id: "boom_bap",
        name: "Boom Bap",
        zh: "砰啪嘻哈",
        name_origin: "Boom bap 是模仿鼓聲的狀聲詞：boom 是大鼓「砰」，bap 是小鼓「啪」。據說這個詞最早出現在 T La Rock 1984 年的歌〈It's Yours〉裡，1993 年 KRS-One 的專輯《Return of the Boom Bap》讓它傳開。中文沒有固定的譯名（中文維基也沒有條目），「砰啪嘻哈」只是照字面的描述，台灣大多直接說 boom bap。",
        one_liner: "又重又紮實的「砰、啪、砰砰、啪」，配上從老唱片剪下來、灰灰舊舊的鋼琴或爵士樂。",
        born: [
          "Boom bap 在 1980 年代後半到 1990 年代初，也就是嘻哈的「黃金年代」，在紐約發展起來。",
          "當時製作人開始用取樣機（sampler，例如 E-mu SP-1200 和 Akai MPC），把老唱片裡的鼓聲和樂句剪下來，再用機器上的按鈕一下一下敲出節奏。因為是用手指敲的，節奏會有一點點人味的不完美，聽起來比鼓機更有勁。代表製作人有 DJ Premier、Pete Rock 等人。"
        ],
        listen_for: [
          { title: "大鼓小鼓特別重", text: "「砰」和「啪」兩個聲音被放得很大、很硬，是整首歌的骨架。" },
          { title: "老唱片的循環", text: "一小段從老唱片取樣的鋼琴、爵士或靈魂樂，反覆播放當成伴奏。" },
          { title: "黑膠的沙沙聲", text: "背景常有黑膠唱片「沙沙、啪滋」的雜音，聽起來有年代感。" },
          { title: "刮碟和認真的歌詞", text: "副歌常有 DJ 刮碟；饒舌歌手很重視歌詞和押韻技巧，像在說一個完整的故事。" }
        ],
        story: [
          "Boom bap 的製作人很像「挖寶的人」。他們會跑遍唱片行，翻找沒人注意的老爵士、老靈魂樂唱片，只為了找到一兩秒好用的聲音。",
          "取樣機上一排可以用手指敲的按鈕，讓他們能控制每一下鼓的輕重和快慢，所以 boom bap 的鼓聽起來不像機器那麼死板，而是有一點搖擺、一點粗糙。這種聲音後來成了 1990 年代紐約嘻哈的代名詞。"
        ],
        descendants: "Boom bap 和爵士饒舌常常重疊在一起，後來也影響了 lo-fi hip hop 那種舊舊的鼓聲。2010 年代以後，仍有不少饒舌歌手刻意回頭做 boom bap 風格的作品，向黃金年代致敬。",
        bpm_range: [80, 100],
        pattern: { bpm: 90, swing: true, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "小鼓落在第 2、4 拍（啪），大鼓在第 1、3 拍附近（砰），中間偶爾多踩一下。hi-hat 帶著一點搖擺感。格子看起來很簡單，但 boom bap 的味道在於每一下都又重又紮實。這是簡化的範例。" },
        vocals: true,
        lyrics: "Subway rumbling under cracked concrete\nNotebook full of rhymes, I'm nodding to the beat\nCorner store lights, hoodie on tight\nSharpen up my pen every single night\nKick, snare, the rhythm never lies\nWords paint pictures right before your eyes",
        lyrics_zh: "地鐵在腳下轟隆作響，筆記本寫滿押韻，每晚磨練文筆，用文字在你眼前畫出畫面。（這是為這個示範另外寫的原創歌詞）",
        prompt: "boom bap hip hop, 1990s New York, dusty sampled jazz piano loop, hard punchy kick and snare, vinyl crackle, DJ scratches, confident male rapper, 90 bpm",
        prompt_zh: "boom bap 嘻哈／1990 年代紐約／舊舊灰灰的取樣爵士鋼琴循環／又硬又有力的大鼓和小鼓／黑膠唱片的沙沙聲／DJ 刮碟／自信的男饒舌歌手／每分鐘 90 拍",
        takes: [
          { id: "e1a3fae2-c83e-4ea8-92de-066008da4947", duration: 30.76, bpm: 91.7, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop"] },
          { id: "541766af-b9ed-4a8f-9b85-e77e746eda32", duration: 29.16, bpm: 90.8, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop", "1990s"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "boom bap",
          note: "這兩段只給了「boom bap」兩個字，其中一段被分析模型標出 boom bap。上面寫得很詳細的兩段反而只被標成 hip hop。四段的速度都在每分鐘 88 到 95 拍之間。這次寫得詳細並沒有讓機器「更認得出來」；標籤只是參考，請自己聽鼓是不是「咚、啪」分明、聲音有點粗粗的。",
          takes: [
          { id: "186ebcb9-f60f-4dae-9a78-4bdfb92aa120", duration: 30.56, bpm: 94.9, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "boom bap", "1990s"] },
          { id: "5f99fc09-db93-4d88-929b-190eee61eabe", duration: 30.76, bpm: 87.5, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop", "boom bap", "1990s"] }
        ]
        }
      },
      {
        id: "g_funk",
        name: "G-funk",
        zh: "幫派放克",
        name_origin: "G-funk 是「gangsta funk」的縮寫。gangsta rap（中文維基譯作「幫派饒舌」）是一種歌詞常描寫街頭幫派生活的饒舌；funk（放克）則是 1970 年代很有彈性、很好跳的黑人音樂。中文沒有固定譯名，「幫派放克」是照字面翻的，台灣大多直接說 G-funk。",
        one_liner: "像開著老車在加州的夕陽大道上慢慢晃，車窗搖下來，高高的合成器聲音在空中飄。",
        born: [
          "G-funk 在 1990 年代初，從美國西岸洛杉磯一帶發展出來。",
          "它大量借用 1970 年代放克樂團 Parliament-Funkadelic（常簡稱 P-Funk）的聲音，有時直接取樣，有時請樂手重新彈一次。最重要的推手是製作人 Dr. Dre，他在 1992 年發行的專輯《The Chronic》讓這種聲音一炮而紅。"
        ],
        listen_for: [
          { title: "尖尖高高的合成器", text: "一條很高、像在哀鳴的合成器旋律，音和音之間會「滑」過去（portamento，滑音），是 G-funk 最好認的聲音。" },
          { title: "深沉的放克低音", text: "低音又厚又有彈性，帶著 1970 年代放克的味道。" },
          { title: "慵懶的速度", text: "速度大約每分鐘 90–100 拍，不趕時間，讓人想跟著慢慢點頭。" },
          { title: "會說話的樂器", text: "有時會聽到 talkbox（說話盒）：樂手把一根管子含在嘴裡，用嘴形去改變樂器的聲音，聽起來像樂器在「說話」。" }
        ],
        story: [
          "《The Chronic》的第一首主打〈Nuthin' but a 'G' Thang〉由 Dr. Dre 和當時還是新人的 Snoop Doggy Dogg（後來改叫 Snoop Dogg）合唱。1993 年它衝到 Billboard 百大單曲榜第 2 名，只輸給 Snow 的〈Informer〉。",
          "接著 Snoop 1993 年的首張專輯《Doggystyle》一推出就登上美國專輯榜第一名；1994 年 Warren G 的〈Regulate〉也打到單曲榜第 2 名。短短幾年，西岸的陽光、老爺車和慵懶節奏，成了全世界對加州嘻哈的印象。"
        ],
        descendants: "G-funk 在 1990 年代末開始退燒，但它高亢的合成器和慵懶的放克低音，到今天仍常被西岸饒舌歌手拿來致敬。",
        bpm_range: [90, 100],
        pattern: { bpm: 92, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.....x...x....." }, caption: "鼓點本身很簡單：小鼓落在第 2、4 拍，hi-hat 平穩地打。G-funk 的特色不在鼓，而在慢慢的速度、放克低音和上面那條高高的合成器。這是簡化的範例。" },
        vocals: true,
        lyrics: "Sun going down on the boulevard\nRolling real slow in my old-school car\nPalm trees swaying, got the windows low\nBass in the trunk, let the whole block know\nBarbecue smoke and the kids at play\nJust another laid-back sunny day",
        lyrics_zh: "夕陽下開著老車在大道上慢慢晃，棕櫚樹搖擺、烤肉香飄，又是一個悠閒的晴天。（這是為這個示範另外寫的原創歌詞）",
        prompt: "G-funk, early 1990s West Coast hip hop, whining high-pitched synthesizer lead, deep funk bassline, slow laid-back groove, talkbox, relaxed male rapper, sunny, 92 bpm",
        prompt_zh: "G-funk／1990 年代初的美國西岸嘻哈／尖尖高高、像在哀鳴的合成器主旋律／深沉的放克低音／慢而慵懶的律動／talkbox 說話盒／放鬆的男饒舌歌手／陽光感／每分鐘 92 拍",
        takes: [
          { id: "6f8c433a-eaa2-4cc0-943a-fe016f4b8709", duration: 30.76, bpm: 91.8, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "808 bass", "g funk", "funk"] },
          { id: "5dd6d289-3133-4a6a-a09d-364fb3176b88", duration: 29.8, bpm: 92.3, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "808 bass", "g funk", "funk"] }
        ]
      },
      {
        id: "crunk",
        name: "Crunk",
        zh: "狂克",
        name_origin: "Crunk 是美國黑人英語裡的字，意思是「非常興奮、嗨到不行」。常見的說法是，它是 crank（像「把音量轉大」的 crank up）在美國南方口語裡的過去式。中文維基音譯成「狂克」，也有人寫成「曠克」，台灣多半直接說 crunk。",
        one_liner: "像體育館裡的加油團：低音轟轟作響，全場一起大喊「嘿！」「往左！往右！」",
        born: [
          "Crunk 在 1990 年代從美國南方的 Memphis 和 Atlanta 發展出來。它受到 Miami bass（邁阿密低音，一種低音很重的南方舞曲饒舌）影響，Memphis 的團體 Three 6 Mafia 是早期的重要推手。",
          "把 crunk 推向全國的是 Atlanta 的 Lil Jon。他和團體 East Side Boyz 從 1997 年開始發片，後來被稱為「Crunk 之王」（King of Crunk）。"
        ],
        listen_for: [
          { title: "轟轟的 808 低音", text: "又大又低的 808 低音和鼓機拍手聲，讓喇叭整個震起來。" },
          { title: "簡單又大聲的合成器", text: "一小段很簡單的合成器旋律反覆出現，好記又吵。" },
          { title: "大喊的口號", text: "人聲大多是用喊的，而且常是一人喊、全場回應（call and response），像在帶隊呼口號。" },
          { title: "重點是氣氛", text: "比起歌詞內容，crunk 更在乎讓全場一起跳、一起喊；歌的速度則有快有慢，差很多。" }
        ],
        story: [
          "2003 年，Lil Jon & the East Side Boyz 和 Ying Yang Twins 合作的〈Get Low〉打到 Billboard 百大單曲榜第 2 名。",
          "隔年，Lil Jon 幫 R&B 歌手 Usher 製作〈Yeah!〉，把 crunk 的吵鬧節奏和 R&B 的歌唱混在一起，大家叫它 crunk&B。〈Yeah!〉和 Ciara 的〈Goodies〉都在 2004 年登上百大單曲榜第一名，crunk 正式變成全美國派對的聲音。"
        ],
        descendants: "到了 2009 年左右，crunk 在主流退燒，原因之一是 trap 等新曲風興起。不過它那種「全場一起大喊」的能量，後來也被很多派對歌曲和 EDM 借去用。",
        bpm_range: [75, 105],
        vocals: true,
        lyrics: "Hey! (Hey!) Get loud! (Get loud!)\nEverybody in the club, jump around!\nTo the left! (Left!) To the right! (Right!)\nWe gon' shake this place all night!\nHands up! (Up!) Stomp your feet! (Feet!)\nWhole crowd bouncing to the beat!",
        lyrics_zh: "嘿！大聲點！全場跳起來，往左、往右，舉手跺腳，整晚一起跟著節奏彈跳。（這是為這個示範另外寫的原創歌詞）",
        prompt: "crunk, early 2000s Southern hip hop, Atlanta club, booming 808 bass, simple loud synth riff, shouted call-and-response chant hooks, high energy, 78 bpm",
        prompt_zh: "crunk／2000 年代初的美國南方嘻哈／Atlanta 的夜店／轟轟作響的 808 低音／簡單又大聲的合成器樂句／大喊、一呼一應的口號式副歌／能量很高／每分鐘 78 拍",
        takes: [
          { id: "c4d00f5c-d827-4ba7-9b95-cf5f2b108f31", duration: 28.6, bpm: 76, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop"] },
          { id: "26914b9e-274e-4e02-b849-cf46bfe7cf60", duration: 30.76, bpm: 75, key: "Eb minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop"] }
        ]
      },
      {
        id: "trap",
        name: "Trap",
        zh: "陷阱音樂",
        name_origin: "中文維基譯作「陷阱音樂」，但台灣幾乎都直接說 trap。這個字來自 Atlanta 的俚語 trap house，指非法交易毒品的地方，因為早期 trap 的歌詞常描寫這種艱難的街頭生活。現在的 trap 早已不一定談這些，多半只是指它的聲音。",
        one_liner: "hi-hat 像機關槍一樣「嚓嚓嚓」連發，底下的 808 低音像地震，整體卻慢慢地、沉沉地前進。",
        born: [
          "Trap 在 1990 年代到 2000 年代初的美國南方 Atlanta 成形。饒舌歌手 T.I. 在 2003 年發行專輯《Trap Muzik》，他自己說這個曲風名稱是他取的。同一時期的 Jeezy、Gucci Mane 也是重要人物。",
          "幕後的製作人同樣關鍵，例如 Shawty Redd、Zaytoven、DJ Toomp。2010 年，製作人 Lex Luger 為 Waka Flocka Flame 的專輯《Flockaveli》做的 beat，常被認為定型了今天大家熟悉的 trap 聲音。"
        ],
        listen_for: [
          { title: "會震的 808", text: "808 大鼓拖得很長，「咚——」地在胸口震動，同時也當成低音旋律。" },
          { title: "連發的 hi-hat", text: "hi-hat 打得非常密，還會突然加速連打，或變成一拍三下的三連音。" },
          { title: "聽起來慢一半", text: "標示速度約 140 BPM，但小鼓一小節只在第 3 拍打一下，所以聽起來像 70 BPM。" },
          { title: "陰暗旋律和 ad-lib", text: "旋律常是陰暗的小調合成器或弦樂；饒舌歌手會在句子之間插入「yeah」「skrrt」這類短短的喊聲，叫做 ad-lib（即興插話）。" }
        ],
        story: [
          "2010 年代，trap 從南方的地下圈子變成全世界最流行的聲音。2014 年，Katy Perry 找 trap 饒舌歌手 Juicy J 合作的〈Dark Horse〉登上 Billboard 百大單曲榜第一名；2017 年，Atlanta 團體 Migos 的〈Bad and Boujee〉也靠網路迷因衝上冠軍。",
          "2019 年，Lil Nas X 把鄉村音樂的牛仔味道和 trap 的鼓混在一起，做出〈Old Town Road〉。加上 Billy Ray Cyrus 的 remix 版，它在百大單曲榜蟬聯第一名 19 週，創下當時的最長紀錄。這說明 trap 的鼓點已經可以和任何曲風搭在一起。"
        ],
        descendants: "Trap 後來長出了芝加哥和倫敦的 drill、像在雲端飄的 cloud rap，也被電子舞曲圈借去，變成「EDM trap」。今天很多流行歌，就算不是嘻哈，也會用 trap 式的 hi-hat 和 808。",
        bpm_range: [130, 150],
        pattern: { bpm: 140, rows: { hat: "xxxxxxxxxxxxxxxx", snare: "........x.......", kick: "x......x..x....." }, caption: "最上面的 hi-hat 每格都在打，又密又快；中間的小鼓整小節只有一下，落在第 3 拍，所以聽起來慢一半；最下面是 808 大鼓，位置不規則、拖得很長。真正的 trap 還會加上更快的連打和三連音，這張圖畫不出來。" },
        vocals: true,
        lyrics: "Started in the basement, now we on the stage (yeah)\nCounting up my blessings, turning every page (page)\nLate nights working, never took a break\nMama, I'ma make it, whatever it takes (takes)\nLights so bright, I can barely see\nWhole team winning, it ain't just me",
        lyrics_zh: "從地下室一路走上舞台，熬夜努力不休息，媽媽我一定會成功，整個團隊一起贏。（這是為這個示範另外寫的原創歌詞）",
        prompt: "trap, 2010s Atlanta, booming 808 sub bass, rapid hi-hat rolls and triplets, sharp snare on the third beat, dark minor-key synth melody, auto-tuned melodic male rapper with ad-libs, 140 bpm",
        prompt_zh: "trap／2010 年代 Atlanta／轟轟作響的 808 超低音／快速連打的 hi-hat 和三連音／第 3 拍上清脆的小鼓／陰暗的小調合成器旋律／開了自動修音、帶旋律感並穿插 ad-lib 的男饒舌歌手／每分鐘 140 拍",
        takes: [
          { id: "2230d65c-12cd-403f-8322-bb851d7846fb", duration: 30.76, bpm: 69, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "trap"] },
          { id: "102e0e9a-842c-4f99-90b8-af1a40877a9e", duration: 30.76, bpm: 68.9, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "trap"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "trap",
          note: "這兩段只給了「trap」一個字。四段（包含上面寫得很詳細的兩段）全都被分析模型標成 trap，速度量到每分鐘 69 到 73 拍（陷阱音樂常被數成一半的速度，也可以說是 140 左右）。表示 Suno 對這個名稱非常熟。只給名稱的其中一段變成女聲：沒寫清楚的地方，就由它自己決定。",
          takes: [
          { id: "4972454a-3c01-47a9-9f24-026501ca1dc6", duration: 30.76, bpm: 72.6, key: "Gb minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "trap"] },
          { id: "8ffec185-9cfe-40ff-b8bd-53429636a745", duration: 30.76, bpm: 71, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "trap"] }
        ]
        }
      },
      {
        id: "drill",
        name: "UK Drill",
        zh: "英國 Drill",
        name_origin: "Drill 是美國芝加哥的街頭俚語，帶有「打鬥、反擊」的意思，後來被拿來稱呼當地的這種饒舌。中文沒有固定的譯名，中文維基也沒有條目，台灣大多直接說 drill；這一首是英國倫敦發展出來的版本，所以叫 UK drill。",
        one_liner: "冷冷的鋼琴、一蹦一蹦的 hi-hat，加上會「滑」上滑下的低音，像在灰色城市裡繃緊神經走夜路。",
        born: [
          "Drill 在 2010 年代初誕生於美國芝加哥，是從 trap 分出來的一支。2012 年，青少年饒舌歌手 Chief Keef 以〈I Don't Like〉走紅，製作人 Young Chop 的 beat 則被認為最有代表性。",
          "2013 年起，倫敦南區 Brixton 的年輕人把芝加哥 drill，和英國本地的 grime、UK garage 混在一起，做出更快、更跳的 UK drill。團體 150（後來改名 GBG）、67 等常被視為先驅。"
        ],
        listen_for: [
          { title: "滑來滑去的 808", text: "808 低音會「嗚——」地往上或往下滑，像在溜滑梯，這叫 slide（滑音）。" },
          { title: "三三二的 hi-hat", text: "hi-hat 照「三、三、二」分組，聽起來一蹦一蹦，不像 trap 那樣平均連發。" },
          { title: "陰暗的旋律", text: "常有冷冷的鋼琴或弦樂旋律，氣氛緊繃、不安。" },
          { title: "冷靜的英國腔", text: "饒舌歌手常用平平、冷冷的語氣，夾著倫敦俚語，速度大約每分鐘 140 拍上下。" }
        ],
        story: [
          "2021 年，Tion Wayne 和 Russ Millions 的〈Body〉靠 TikTok 舞蹈挑戰走紅，成為第一首拿下英國單曲榜冠軍的 drill 歌曲。2023 年，Dave 和 Central Cee 合作、帶有 drill 節奏的〈Sprinter〉在英國單曲榜蟬聯冠軍 10 週，成為在英國冠軍位置待最久的饒舌歌。",
          "drill 也一直有爭議。它的歌詞常描寫街頭衝突，英國警方和部分政治人物認為它和青少年暴力有關，2018 年 YouTube 還因警方要求下架了一批 drill 影片。但也有很多學者反駁，認為這些歌是在「反映」社會問題，而不是「造成」問題。"
        ],
        descendants: "UK drill 回頭影響了美國：2010 年代末，紐約 Brooklyn 的 Pop Smoke 等人找英國製作人合作，做出 Brooklyn drill。後來愛爾蘭、荷蘭、澳洲、西班牙、迦納、法國等地也都有了自己的 drill。",
        bpm_range: [138, 150],
        vocals: true,
        lyrics: "Cold wind blowing on the estate tonight\nHood up, head down, bus stop light\nMum says, son, keep your focus tight\nPen and the pad, that's how I fight\nCame from the bottom, now I'm aiming high\nGrey old city, but I own the sky",
        lyrics_zh: "冷風吹過社區，媽媽叮嚀要專心，我用紙筆奮鬥，從谷底出發，在灰色城市裡瞄準天空。（這是為這個示範另外寫的原創歌詞）",
        prompt: "UK drill, 2010s London, sliding 808 bass glides, syncopated skippy hi-hats, dark ominous piano melody, cold deadpan male rapper with British accent, 142 bpm",
        prompt_zh: "英國 drill／2010 年代倫敦／滑上滑下的 808 低音／重拍錯開、一蹦一蹦的 hi-hat／陰暗不祥的鋼琴旋律／帶英國腔、語氣冷淡平板的男饒舌歌手／每分鐘 142 拍",
        takes: [
          { id: "846a8741-4a70-49af-bf50-603d4ddd687c", duration: 29, bpm: 70.5, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "drill"] },
          { id: "7a1781b9-e7b6-492b-bcc7-cd1b3f9187fa", duration: 30.76, bpm: 141.8, key: "Gb minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "piano", "drill"] }
        ]
      },
      {
        id: "grime",
        name: "Grime",
        zh: "污垢音樂",
        name_origin: "Grime 的意思是「污垢、煤灰」。據說是記者用 grimy（髒髒、粗糙的）來形容它又重又粗的低音，名字就這樣傳開。中文維基的條目直接叫「Grime (音樂類型)」，內文譯作「污垢音樂」或「煤塵音樂」，台灣大多直接說 grime。",
        one_liner: "又快又冷、聲音粗粗刺刺，MC 一口氣連珠炮似地饒舌，像在地下電台裡搶麥克風。",
        born: [
          "Grime 在 2000 年代初誕生於倫敦東區。它從 UK garage（一種英國舞曲）長出來，又混進了 jungle、牙買加的 dancehall 和嘻哈的味道。",
          "一開始，grime 主要靠 pirate radio（海盜電台，沒有執照、偷偷架設的地下電台）傳播，例如 Rinse FM。年輕 MC 擠在小小的播音室裡輪流上場。Wiley 2002 年發行的〈Eskimo〉常被當作最早的 grime 作品之一，他當時把這種聲音叫做 eskibeat。"
        ],
        listen_for: [
          { title: "每分鐘約 140 拍", text: "速度很快，跟 dubstep 和 UK drill 差不多，但 grime 的鼓不走慢一半的路線，聽起來一路往前衝。" },
          { title: "粗糙的電子聲", text: "低音和合成器聲音粗粗、刺刺的，像老電玩的電子音效。" },
          { title: "冷冷空空的鼓", text: "鼓點稀疏又錯開，中間留很多空隙，氣氛冰冷。" },
          { title: "連珠炮的 MC", text: "MC 用很快的速度、濃濃的倫敦腔一口氣饒舌，能量非常高。" }
        ],
        story: [
          "2003 年，倫敦東區的 Dizzee Rascal 用專輯《Boy in da Corner》拿下英國 Mercury Prize（水星獎），讓主流第一次認真看待 grime。",
          "2010 年代，grime 又迎來高峰：Skepta 的《Konnichiwa》拿下 2016 年水星獎；2017 年 Stormzy 的《Gang Signs & Prayer》成為第一張登上英國專輯榜冠軍的 grime 專輯；2019 年，Stormzy 更成為第一位在英國 Glastonbury 音樂節擔任壓軸的 grime 歌手。"
        ],
        descendants: "Grime 影響了後來的 UK drill，也傳到日本等地，長出在地的版本。",
        bpm_range: [138, 142],
        vocals: true,
        lyrics: "Oi, listen, I'm quick on the riddim\nStep in the place with the bars, I deliver 'em\nEast side raised, yeah, the ends that I'm living in\nMic in my hand and the crowd, I'm a-spinning 'em\nFast with the flow, never slow, never stumbling\nRadio's on and the bassline's rumbling",
        lyrics_zh: "聽好，我在節奏上動作飛快，東區長大，麥克風在手讓全場轉起來，電台開著、低音轟隆作響。（這是為這個示範另外寫的原創歌詞）",
        prompt: "grime, early 2000s East London, harsh square-wave synth bass, icy sparse syncopated beat, rapid-fire energetic British MC, pirate radio energy, 140 bpm",
        prompt_zh: "grime／2000 年代初的倫敦東區／粗糙刺耳的方波合成器低音（方波：一種聽起來像老電玩的電子音色）／冰冷、稀疏、重拍錯開的節奏／連珠炮般充滿能量的英國 MC／海盜電台的現場感／每分鐘 140 拍",
        takes: [
          { id: "602de686-af86-4a3a-b244-bf67c9ee5aa3", duration: 30.76, bpm: 139.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "techno"] },
          { id: "e9e75430-4802-4315-813c-c17f593b2089", duration: 29.84, bpm: 140, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "techno"] }
        ]
      },
      {
        id: "jazz_rap",
        name: "Jazz Rap",
        zh: "爵士饒舌",
        name_origin: "名字就是字面意思：把爵士樂（jazz）和饒舌（rap）結合在一起。中文維基稱「爵士饒舌」，也有人叫「爵士嘻哈」（jazz hip hop）。",
        one_liner: "像星期天下午坐在門口聊天：低音提琴慢慢走，小號輕輕吹，饒舌歌手用講話的口氣說著正面的事。",
        born: [
          "爵士饒舌在 1980 年代末到 1990 年代初的紐約一帶出現。當時有一群想法相近的團體，組成叫 Native Tongues 的圈子，包括 A Tribe Called Quest、De La Soul、Jungle Brothers，他們特別喜歡取樣爵士唱片。",
          "1989 年，Gang Starr 的單曲〈Words I Manifest〉取樣了爵士小號手 Dizzy Gillespie 的名曲〈A Night in Tunisia〉，是早期很有代表性的例子。"
        ],
        listen_for: [
          { title: "低音提琴循環", text: "常有一段低音提琴（upright bass，比人還高的大提琴型樂器）「噔、噔」地反覆走著。" },
          { title: "爵士樂器取樣", text: "小號、薩克斯風、鋼琴的片段，從老爵士唱片剪下來，加上 boom bap 式帶搖擺感的鼓。" },
          { title: "像聊天的饒舌", text: "饒舌歌手的語氣放鬆、像在跟你講話，不是用吼的。" },
          { title: "正面的歌詞", text: "歌詞常談社區、黑人文化、社會議題和正面的想法。" }
        ],
        story: [
          "1991 年，A Tribe Called Quest 發行專輯《The Low End Theory》。他們請來爵士界的傳奇低音提琴手 Ron Carter，在〈Verses from the Abstract〉這首歌裡親自演奏，被看作嘻哈和爵士前輩真正合作的里程碑。據說 Ron Carter 答應錄音的條件，是歌詞裡不能有髒話。",
          "1994 年，Digable Planets 以〈Rebirth of Slick (Cool Like Dat)〉拿下葛萊美獎「最佳饒舌團體表演」，證明這種溫和、帶爵士味的饒舌也能得到主流肯定。"
        ],
        descendants: "1993 年起，Guru 的《Jazzmatazz》系列直接找爵士樂手現場演奏。之後美國的 Madlib、日本的 Nujabes 等製作人延續這條路，Nujabes 的音樂更直接影響了 lo-fi hip hop。",
        bpm_range: [85, 100],
        pattern: { bpm: 95, swing: true, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "鼓的骨架和 boom bap 一樣：小鼓在第 2、4 拍，大鼓在第 1、3 拍附近，hi-hat 帶搖擺感。差別在上面：爵士饒舌會配上低音提琴和管樂，整體更輕鬆。這是簡化的範例。" },
        vocals: true,
        lyrics: "Sunday afternoon, got my feet up high\nUpright bass walking, trumpet in the sky\nTalk about peace, talk about the block\nGood vibes only, let the rhythm rock\nNeighbors on the stoop, kids jumping rope\nLittle bit of jazz and a whole lot of hope",
        lyrics_zh: "星期天下午翹著腳，低音提琴慢慢走、小號吹上天，鄰居聊天、孩子跳繩，一點爵士加上滿滿希望。（這是為這個示範另外寫的原創歌詞）",
        prompt: "jazz rap, early 1990s, mellow upright bass loop, muted trumpet sample, jazz drum break with boom bap swing, laid-back conversational male rapper, positive vibes, 95 bpm",
        prompt_zh: "爵士饒舌／1990 年代初／柔和的低音提琴循環／加了弱音器的小號取樣（聲音變得悶悶、柔柔的）／帶 boom bap 搖擺感的爵士鼓段／放鬆、像在聊天的男饒舌歌手／正面的氣氛／每分鐘 95 拍",
        takes: [
          { id: "4a01d736-f909-49ed-93d4-2a884053ba54", duration: 30, bpm: 96.1, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop", "lo-fi"] },
          { id: "06c23cb6-3331-48fa-aac7-cb196c3c368f", duration: 30.24, bpm: 93.7, key: "Eb major", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "keyboard", "hip hop", "jazz", "lo-fi"] }
        ]
      },
      {
        id: "lofi_hiphop",
        name: "Lo-fi Hip Hop",
        zh: "低傳真嘻哈",
        name_origin: "Lo-fi 是 low fidelity 的縮寫，意思是「低傳真」，也就是故意讓聲音聽起來不那麼乾淨、像舊錄音帶。中文維基的條目標題是「低保真嘻哈」（中國大陸用語），台灣習慣說「低傳真」，但大多直接說 lo-fi 或 lofi。也有人叫它 chillhop。",
        one_liner: "下雨天在書桌前寫功課的背景音樂：舊舊的鋼琴和弦、慢慢的鼓，還有黑膠唱片的沙沙聲。",
        born: [
          "Lo-fi hip hop 的根在 2000 年代的地下 beat 製作圈。當時有些取樣機（例如 Roland SP-303、SP-404）內建一個讓聲音變「舊」的效果鈕，很多人愛用。",
          "常被提到的前輩有日本製作人 Nujabes（他為 2004 年的動畫《混沌武士》（Samurai Champloo）做了配樂，常被稱為 lo-fi hip hop 的教父）和美國製作人 J Dilla。他們的鼓聲鬆鬆的、帶點爵士味，成了這種音樂的原型。"
        ],
        listen_for: [
          { title: "故意的雜音", text: "黑膠的「沙沙、啪滋」聲和錄音帶的「嘶——」聲是故意加的，讓聲音有溫暖的舊感。" },
          { title: "爵士味的和弦", text: "電鋼琴或吉他慢慢彈著帶爵士味的和弦，柔柔的、有點懶。" },
          { title: "又慢又鬆的鼓", text: "鼓聲很輕、速度很慢，像 boom bap 被放慢、調小聲。" },
          { title: "通常沒有人唱", text: "大多是純音樂，有時加上雨聲、翻書聲這類環境音，適合當背景。" }
        ],
        story: [
          "2017 年 2 月 25 日，YouTube 頻道 ChilledCow 開始 24 小時不停的 lo-fi 直播，標榜「適合放鬆和讀書」。一開始畫面用的是吉卜力動畫《心之谷》裡女主角讀書的片段，2017 年因為版權問題被下架。",
          "後來頻道改用自己的動畫。2018 年起出現的那位戴耳機、在窗邊寫功課的女孩，是哥倫比亞畫家 Juan Pablo Machado 畫的，她讓頻道後來改名為 Lofi Girl，也成了 lo-fi hip hop 最有名的形象。新冠疫情期間，很多在家上課、工作的人都靠這類直播陪伴。"
        ],
        descendants: "Lo-fi hip hop 本身就是網路時代的產物，後來發展出許多相近的「讀書音樂」「放鬆音樂」播放清單和直播頻道。",
        bpm_range: [70, 90],
        pattern: { bpm: 75, swing: true, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "跟 boom bap 幾乎一樣的骨架，但速度慢很多，鼓聲也更輕、更模糊。hi-hat 帶著搖擺感，聽起來懶懶的、很放鬆。這是簡化的範例。" },
        vocals: false,
        prompt: "lo-fi hip hop, chill study beats, mellow jazzy electric piano chords, dusty slow boom bap drums, vinyl crackle, tape hiss, rain sounds, relaxed, instrumental, 75 bpm",
        prompt_zh: "低傳真嘻哈／放鬆、適合讀書的 beat／柔和帶爵士味的電鋼琴和弦／舊舊灰灰、慢慢的 boom bap 鼓／黑膠唱片的沙沙聲／錄音帶的嘶嘶聲／雨聲／放鬆／純音樂／每分鐘 75 拍。（注意：我們要求純音樂，但分析模型在第 2 段聽到了男聲，表示 Suno 還是自己加了人聲；第 1 段才是沒有人聲的純音樂。）",
        takes: [
          { id: "93f7f1b6-6b30-40d4-b422-355631054243", duration: 30.76, bpm: 75, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "lo-fi"] },
          { id: "3d9dbad5-282b-4283-9755-15d8d0e88278", duration: 30.76, bpm: 75, key: "C major", meter: "4/4", heard: ["song", "male vocals", "piano", "lo-fi"] }
        ]
      },
      {
        id: "cloud_rap",
        name: "Cloud Rap",
        zh: "雲霧饒舌",
        name_origin: "Cloud 是「雲」。中文維基稱「雲霧饒舌」，台灣多半直接說 cloud rap。常見的說法是，這個名字是 2010 年一位音樂部落客 Walker Chambliss 寫文章時用的；他說靈感來自饒舌歌手 Lil B 給他看過的一張「雲上城堡」電腦圖。",
        one_liner: "像躺在雲上做夢：聲音霧霧的、有很多回音，饒舌歌手的聲音也飄飄的、含含糊糊。",
        born: [
          "Cloud rap 在 2000 年代末的美國網路圈出現。饒舌歌手 Lil B 和製作人 Clams Casino 大約從 2008 年開始合作，被認為是這種聲音的先驅。",
          "這種音樂常放在部落格、SoundCloud 這類網路平台上流傳，很多是年輕人在家自己做的，聲音不追求乾淨，而是追求一種朦朧、像在做夢的感覺。"
        ],
        listen_for: [
          { title: "霧霧的背景", text: "長長鋪著的合成器聲音（pad）泡在大量 reverb（殘響，像在很大的空間裡說話會有回音）裡，聽起來朦朦朧朧。" },
          { title: "夢幻的取樣", text: "常取樣柔和、空靈的歌聲或旋律，再把它拉長、弄模糊。" },
          { title: "慢慢的 trap 鼓", text: "鼓點借自 trap，有 808 和 hi-hat，但整體更慢、更輕。" },
          { title: "飄飄的人聲", text: "人聲常開 Auto-Tune，咬字含糊，像半睡半醒在喃喃自語。" }
        ],
        story: [
          "2011 年，紐約饒舌歌手 A$AP Rocky 發表單曲〈Peso〉，接著推出混音帶《Live. Love. A$AP》，裡面有幾首 beat 是 Clams Casino 做的。這讓 cloud rap 第一次被大量聽眾注意到。",
          "2013 年，瑞典的青少年饒舌歌手 Yung Lean 以〈Ginseng Strip 2002〉的音樂影片在網路上爆紅，證明這種聲音不只屬於美國，世界各地在房間裡做音樂的年輕人都能參與。"
        ],
        descendants: "Cloud rap 那種朦朧、感傷的聲音，影響了後來的 emo rap（情緒饒舌，歌詞常談寂寞和難過），以及 rage 等更新的網路嘻哈分支。",
        vocals: true,
        lyrics: "Floating on a cloud, I don't wanna come down\nCity looks small when I'm looking at the ground\nDrifting, drifting, lost inside a dream\nNothing in this world is ever what it seems\nStars in my pocket, moon on my chain\nSlow motion falling like the summer rain",
        lyrics_zh: "漂浮在雲上不想下來，城市看起來好小，在夢裡飄啊飄，像夏天的雨慢動作落下。（這是為這個示範另外寫的原創歌詞）",
        prompt: "cloud rap, 2010s, hazy ethereal reverb-soaked synth pads, dreamy atmosphere, slow trap drums, spaced-out auto-tuned mumbling male vocal, floating, 65 bpm",
        prompt_zh: "雲霧饒舌／2010 年代／泡在殘響裡、朦朧空靈的合成器鋪底／夢幻的氣氛／慢慢的 trap 鼓／恍神、開了自動修音、含糊喃喃的男聲／飄浮感／每分鐘 65 拍",
        takes: [
          { id: "d9b5ff63-aba3-4bc4-9457-bcae4b664ba2", duration: 30.76, bpm: 65.2, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "piano", "bass instrument", "trap"] },
          { id: "e867f688-bd5d-4ff1-9aed-4bd3ea93c9a4", duration: 30, bpm: 65.3, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "hip hop", "trap"] }
        ]
      }
    ],
    pairs: [
      { a: "boom_bap", b: "jazz_rap", difference: "兩個的鼓幾乎一樣，都是又重又帶搖擺感的「砰、啪」。請注意上面的聲音：boom bap 比較硬、比較街頭，取樣什麼都有，還常有刮碟；爵士饒舌一聽就有爵士樂器，像低音提琴、小號，饒舌的語氣也比較輕鬆、像在聊天。" },
      { a: "trap", b: "drill", difference: "兩個速度差不多，都有 808，第一耳很像。請注意 hi-hat 和低音：trap 的 hi-hat 平均地連發，還會突然加速；drill 的 hi-hat 照「三、三、二」一蹦一蹦，808 低音還會滑上滑下，整體更冷、更緊繃。" },
      { a: "grime", b: "drill", difference: "兩個都來自倫敦，速度都約每分鐘 140 拍。請注意鼓和 MC：grime 的鼓不走慢一半，聲音粗糙像老電玩，MC 饒舌又快又衝；drill 的鼓有 trap 那種慢一半的感覺，低音會滑，饒舌歌手的語氣比較冷淡。" },
      { a: "crunk", b: "trap", difference: "兩個都來自美國南方、都有轟轟的 808。請注意人聲：crunk 的重點是大喊口號，一人喊、全場回應，像在帶動派對；trap 的饒舌比較像在講故事或哼旋律，hi-hat 也打得密很多。" },
      { a: "lofi_hiphop", b: "jazz_rap", difference: "兩個都帶爵士味，也都有搖擺的鼓。最簡單的分法是：有沒有人在饒舌。爵士饒舌是饒舌歌手的舞台；lo-fi hip hop 大多是純音樂，速度更慢、聲音更模糊，還故意加上沙沙聲，是拿來當背景聽的。" }
    ]
  }
;
