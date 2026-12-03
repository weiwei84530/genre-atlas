// Data for the genre listening guide: family "asia_mideast" (Asian & Middle Eastern Traditions).
// Drafted 2026-12-02 by a research agent; facts were web-checked (Wikipedia zh/en/ja/ko, UNESCO ICH pages,
// maqamworld). Claims resting on a single source are worded with hedges such as "reportedly" or "the usual story is that".
// These are parallel living traditions, not one family tree: most lanes have parent: null, and traditions
// older than 1800 start at 1800 on the chart only for readability (their real age is given in the text).
// No drum-kit `pattern` anywhere (this family is not drum-kit based); `bpm_range` is omitted because these
// styles either have free-rhythm sections or change tempo a lot within a piece.
// `takes` / `clips` / `note` are placeholders filled in later by a script.
(window.FAMILIES = window.FAMILIES || {}).asia_mideast =
  {
    id: "asia_mideast",
    name: "亞洲與中東傳統",
    en: "Asian & Middle Eastern Traditions",
    tagline: "從台灣的南管到印度、中東、蒙古草原旁的圖瓦：一路聽過去的老傳統",
    intro: [
      "這一頁跟電子舞曲那一頁很不一樣。電子舞曲像一棵家族樹，一代傳一代；這裡的音樂卻像一張地圖，上面散布著很多各自長大的傳統，彼此不一定有血緣關係。",
      "它們大多非常古老，很多已經傳了好幾百年。下面的時間圖為了好看，把很老的傳統都從 1800 年畫起，但這不代表它們是 1800 年才開始的，真正的年紀會寫在每一張卡片裡。",
      "雖然各自獨立，這些音樂還是有幾個常見的共同點：常有一個一直不停的「底音」墊在下面；旋律要照著一套「規則」走，例如印度的拉格、阿拉伯的瑪卡姆；樂手常常現場即興；旋律上會加很多小小的轉音和裝飾。很多地方也用得到鋼琴彈不出來的音。",
      "這裡也有離我們很近的音樂：南管就是在台灣流傳了幾百年的傳統音樂。也有比較新的：寶萊塢電影歌曲從 1930 年代才開始，韓國的四物打擊樂更是 1978 年才誕生。",
      "聽這些音樂時不用急著找「副歌」或「鼓點」。試著注意樂器的音色、旋律怎麼轉彎、速度怎麼慢慢變快，你會發現每一種都有自己認得出來的「味道」。"
    ],
    terms: [
      { term: "drone", zh: "持續音／底音", explain: "從頭到尾一直響著、幾乎不變的一個或幾個音，像一條地平線，讓上面的旋律有個依靠。印度的坦布拉琴和圖瓦的呼麥都用得到。" },
      { term: "raga", zh: "拉格", explain: "印度古典音樂的「旋律規則」。它規定可以用哪些音、怎麼上行下行、哪幾個音特別重要，還常帶有一種情緒，甚至適合在一天中的某個時段演奏。" },
      { term: "tala", zh: "塔拉／節奏循環", explain: "印度音樂的節奏循環。例如一圈 16 拍，打完一圈又回到第 1 拍，像時鐘的指針轉了一圈又回到 12 點。" },
      { term: "maqam", zh: "瑪卡姆", explain: "阿拉伯音樂的「旋律規則」，有點像印度的拉格：規定用哪些音、旋律怎麼發展，每一種都有自己的情緒色彩。中文譯法不統一，也有人寫「馬卡姆」；中文的「木卡姆」通常是指新疆維吾爾族的木卡姆，那是另一種傳統，不要搞混。" },
      { term: "quarter tone", zh: "四分之一音（微分音）", explain: "鋼琴上相鄰兩個鍵之間，還可以再切一半。這種「夾在琴鍵縫裡」的音在阿拉伯和波斯音樂裡很常見，所以聽起來會有一種特別的轉彎感。" },
      { term: "improvisation", zh: "即興", explain: "不照著寫好的譜，而是演奏的當下自己編出來。不過不是亂彈，而是在拉格、瑪卡姆這些規則裡自由發揮，像在一個遊樂場裡自由地玩。" },
      { term: "free rhythm", zh: "自由節奏", explain: "沒有固定拍子、沒辦法跟著打拍子的段落。樂手可以想拉長就拉長、想停就停，像在說話或嘆氣，而不是在踏步。" },
      { term: "pentatonic scale", zh: "五聲音階", explain: "只用五個音組成的音階，例如鋼琴上的 Do、Re、Mi、Sol、La。很多東亞傳統音樂都用它，聽起來常帶著一種「東方」的味道。" },
      { term: "ornament", zh: "裝飾音", explain: "在主要的音旁邊加上的小轉音、顫音、滑音，像寫字時的筆鋒。同一段旋律，加不同的裝飾，味道就完全不同。" },
      { term: "overtone", zh: "泛音", explain: "任何一個音其實都藏著好幾個更高、更小聲的音。平常我們只聽到一個音，但呼麥歌手可以把這些高音「挑出來」，讓人聽見一個人同時發出兩種聲音。" },
      { term: "silk and bamboo", zh: "絲竹", explain: "中國對樂器的老分類：「絲」是用弦的樂器，例如二胡、琵琶；「竹」是用竹子做的吹管樂器，例如笛子、洞簫。江南絲竹和南管都屬於絲竹音樂。" },
      { term: "gong", zh: "鑼", explain: "用銅等金屬做成的圓盤形打擊樂器，敲下去會發出長長的「嗡—」聲。甘美朗用大鑼標出一段音樂的結尾，四物打擊樂也有大鑼和小鑼。" }
    ],
    lanes: [
      { id: "hindustani", label: "北印度古典音樂", start: 1800, parent: null },
      { id: "qawwali", label: "卡瓦力", start: 1800, parent: null },
      { id: "persian_classical", label: "波斯古典音樂", start: 1800, parent: null },
      { id: "arabic_maqam", label: "阿拉伯古典音樂", start: 1800, parent: null },
      { id: "gamelan", label: "甘美朗", start: 1800, parent: null },
      { id: "japanese_traditional", label: "日本傳統音樂", start: 1800, parent: null },
      { id: "nanguan", label: "南管", start: 1800, parent: null },
      { id: "tuvan_throat_singing", label: "圖瓦呼麥", start: 1800, parent: null },
      { id: "pungmul", label: "韓國農樂（風物）", start: 1800, parent: null },
      { id: "jiangnan_sizhu", label: "江南絲竹", start: 1860, parent: null },
      { id: "bollywood", label: "寶萊塢電影歌曲", start: 1931, parent: null },
      { id: "samul_nori", label: "四物打擊樂", start: 1978, parent: "pungmul" }
    ],
    timeline: [
      { year: 1860, lane: "jiangnan_sizhu", title: "江南絲竹開始流行", text: "據中文維基百科的記載，江南絲竹大約從 1860 年（清朝咸豐年間）開始流行，到清末傳遍江蘇、浙江和上海。不過它的根可以再往前追到明朝。" },
      { year: 1871, lane: "japanese_traditional", title: "尺八一度被禁", text: "日本進入明治維新後，原本專門吹尺八的佛教宗派「普化宗」在 1871 年被廢除，吹尺八也曾被禁止了幾年。" },
      { year: 1889, lane: "gamelan", title: "德布西在巴黎聽見甘美朗", text: "巴黎萬國博覽會上有來自爪哇的甘美朗演出。法國作曲家德布西（Debussy）第一次聽到就被迷住，後來在鋼琴曲〈寶塔〉（Pagodes）等作品裡留下了甘美朗的影子。" },
      { year: 1929, lane: "japanese_traditional", title: "《春之海》誕生", text: "盲人古箏家宮城道雄寫出古箏和尺八的二重奏《春の海》（春之海）。這首曲子後來成了日本過新年時到處都聽得到的代表曲。" },
      { year: 1931, lane: "bollywood", title: "印度第一部有聲電影", text: "《Alam Ara》上映，是印度第一部有聲電影，片中就有 7 首歌。從此，「電影裡一定有歌」成了印度電影的傳統。" },
      { year: 1932, lane: "arabic_maqam", title: "開羅阿拉伯音樂大會", text: "埃及國王 Fuad 一世在開羅召開阿拉伯音樂大會，各國樂手和學者都來了，連匈牙利作曲家 Bartók 也出席。會中討論要不要把阿拉伯音樂的音高統一成「一個八度切成 24 等分」，也就是包含四分之一音的系統，還錄下了好幾百場演出。" },
      { year: 1965, lane: "hindustani", title: "西塔琴進入搖滾樂", text: "披頭四（The Beatles）的歌曲〈Norwegian Wood〉由吉他手 George Harrison 彈奏西塔琴，一般認為這是西方搖滾唱片第一次用上這種印度樂器。隔年他開始跟印度西塔琴大師 Ravi Shankar 學琴。" },
      { year: 1977, lane: "gamelan", title: "甘美朗飛向太空", text: "美國發射的航海家號（Voyager）探測器帶著一張「金唱片」，要給可能遇到的外星人聽。裡面收錄了一首爪哇甘美朗〈Puspawarna〉（花的種類），同一張唱片也收錄了北印度古典歌曲和日本尺八曲。" },
      { year: 1978, lane: "samul_nori", title: "四物打擊樂首演", text: "1978 年 2 月，金德洙（김덕수）等四位年輕樂手在首爾一個小劇場首次演出。他們把原本在戶外邊走邊打的農樂搬進室內，改成坐著演奏，這種新形式就叫「四物打擊樂」。" },
      { year: 1988, lane: "qawwali", title: "卡瓦力登上好萊塢", text: "巴基斯坦卡瓦力歌手 Nusrat Fateh Ali Khan 和英國音樂人 Peter Gabriel 合作，為美國導演馬丁·史柯西斯的電影《基督最後的誘惑》做配樂，讓更多西方人聽見卡瓦力。" },
      { year: 1992, lane: "tuvan_throat_singing", title: "Huun-Huur-Tu 成軍", text: "圖瓦樂團 Huun-Huur-Tu 成立，名字的意思是「陽光」。他們用呼麥和傳統樂器唱圖瓦民歌，很快就到世界各地巡迴演出。" },
      { year: 1999, lane: "tuvan_throat_singing", title: "紀錄片《Genghis Blues》", text: "紀錄片《Genghis Blues》記錄一位美國盲人藍調歌手，靠短波收音機自學呼麥，最後真的飛到圖瓦參加當地的呼麥大會。這部片拿下日舞影展的紀錄片觀眾獎，還入圍奧斯卡最佳紀錄片。" },
      { year: 2009, lane: "nanguan", title: "南管列入人類非物質文化遺產", text: "南管以「南音」的名稱，被聯合國教科文組織（UNESCO）列入「人類非物質文化遺產代表作名錄」（專門保護表演、節慶、手藝這類看不見摸不著的文化）。這是由中國提報的項目；台灣雖然不是 UNESCO 會員，南管在台灣一直有自己的館閣和樂團在傳承。" },
      { year: 2009, lane: "persian_classical", title: "波斯古典樂曲庫列入遺產", text: "同一年，伊朗古典音樂的傳統曲庫「radif」（拉迪夫）也被列入 UNESCO 的人類非物質文化遺產代表作名錄。" },
      { year: 2009, lane: "bollywood", title: "〈Jai Ho〉拿下奧斯卡", text: "印度作曲家 A. R. Rahman 為英國電影《貧民百萬富翁》（Slumdog Millionaire）寫的歌〈Jai Ho〉拿下奧斯卡最佳原創歌曲，他同一晚還拿下最佳原創配樂，讓全世界注意到印度電影音樂。" },
      { year: 2021, lane: "gamelan", title: "甘美朗列入人類非物質文化遺產", text: "2021 年 12 月，印尼的甘美朗被列入 UNESCO 人類非物質文化遺產代表作名錄。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "這一家的音樂大多不是用爵士鼓打的，所以這裡沒有鼓譜格子。下面四段分別是印度的節奏循環、甘美朗的交錯敲擊、阿拉伯的手鼓節奏，以及印度的持續底音，先用耳朵認識它們。",
    rhythms: [
      {
        id: "tabla_teental",
        term: "teental (tabla)",
        zh: "塔布拉鼓的 16 拍循環",
        meaning: "塔布拉鼓（tabla）是一對用手指打的印度小鼓，一個高音、一個低音。teental 是印度最常用的節奏循環：一圈 16 拍，分成 4 組、每組 4 拍。第 1 拍叫 sam，是整圈最重要的落點；第 9 拍叫 khali（空），這時低音鼓會刻意不響，聽起來比較「空」，提醒你已經走到半圈。聽的時候試著找那個一圈又回到原點的「第 1 拍」。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["e3b92ed6-ba71-4fc3-93c6-e61da341c3ea", "c481ec50-5f7e-4f72-a282-ce20a733937b"]
      },
      {
        id: "gamelan_interlock",
        term: "gamelan interlocking",
        zh: "甘美朗的交錯敲擊",
        meaning: "甘美朗裡常有兩位樂手各敲一半的音，你敲一下、我敲一下，兩個人合起來才拼成一條又快又密的旋律，像兩個齒輪互相咬合。上面是閃閃發亮、叮叮咚咚的金屬聲，每隔一段時間，一聲低沉的大鑼「嗡—」會標出一圈的結尾。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["46641dba-0dd7-450e-be20-10293faaf458", "8ea49ee0-19f3-4df8-97eb-bf0311e8f362"]
      },
      {
        id: "darbuka_maqsum",
        term: "maqsum (darbuka)",
        zh: "達布卡鼓的 maqsum 節奏",
        meaning: "達布卡鼓（darbuka）是一種像高腳杯的單面手鼓。打鼓面中間是低沉的「dum」（咚），打鼓邊是清脆的「tek」（嗒）。maqsum 是阿拉伯音樂裡最常用的節奏之一，一小節 4 拍，口訣大致是「咚、嗒、嗒、咚、嗒」。很多阿拉伯流行歌和肚皮舞音樂都用得到它。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["de56232a-7c9f-4598-91f4-97160886c95f", "7c086b73-256d-4462-8779-ccd78beb6085"]
      },
      {
        id: "tanpura_drone",
        term: "tanpura drone",
        zh: "坦布拉琴的持續底音",
        meaning: "坦布拉琴（tanpura）是一種長頸的印度弦樂器，通常有 4 條弦。它不彈旋律，只是一遍又一遍地撥同樣幾個音，形成一層不斷的嗡嗡聲。它的琴橋是彎的，琴弦振動時會擦到琴橋，所以聲音特別「沙沙、嗡嗡」，充滿泛音。這段沒有節奏，請注意那種像空氣一樣一直包圍著你的聲音。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["f566a171-dd20-42ed-85b2-e961ad975d2e", "5983cd4d-fe28-4663-b933-d3c2a64cb59c"]
      }
    ],
    genres: [
      {
        id: "hindustani",
        name: "Hindustani classical music",
        zh: "北印度古典音樂",
        name_origin: "Hindustani（印度斯坦）指的是北印度一帶，所以這個名字的意思就是「北印度的古典音樂」。中文維基百科沒有專門的條目（相關內容放在範圍更大的「印度傳統音樂」條目裡），常見的寫法有「北印度古典音樂」或「印度斯坦古典音樂」，這裡用比較好懂的前者。南印度另有一套古典音樂，叫卡納提克音樂（Carnatic music）。",
        one_liner: "一把西塔琴在嗡嗡的底音上慢慢說故事，說著說著，塔布拉鼓加進來，越來越快、越來越熱。",
        born: [
          "印度古典音樂非常古老。大約在 12、13 世紀，北印度和南印度的古典音樂開始分成兩條路。北印度後來受到德里蘇丹國和蒙兀兒帝國宮廷的保護，也吸收了很多波斯文化。",
          "這段時期有兩位常被提起的人物：13 到 14 世紀的詩人兼音樂家 Amir Khusrau（1253–1325），以及蒙兀兒宮廷的傳奇樂師 Tansen。一般認為，西塔琴這種樂器也是在波斯文化的影響下發展出來的。到了 1900 年前後，學者 Bhatkhande 把眾多拉格整理成幾大類，他的四冊著作在 1909 到 1932 年間出版。"
        ],
        listen_for: [
          { title: "一直嗡嗡的底音", text: "坦布拉琴在背景一直撥同樣幾個音，像一層地毯，旋律都站在它上面。" },
          { title: "先慢後快", text: "一開始是沒有鼓、沒有固定拍子的 alap（序奏），樂手慢慢介紹這個拉格；接著節奏出現、越來越快，最後塔布拉鼓加入，進入有固定節奏的樂曲 gat。" },
          { title: "會滑來滑去的音", text: "西塔琴的音常常彎上彎下、滑來滑去，像在用樂器「唱歌」。" },
          { title: "回到第 1 拍", text: "塔布拉鼓繞著 16 拍之類的節奏循環轉，樂手即興一大段之後，常會和鼓手一起準確地落回第 1 拍，那一刻聽眾常會叫好。" }
        ],
        story: [
          "1960 年代，西塔琴大師 Ravi Shankar（1920–2012）把印度古典音樂帶到西方。披頭四的 George Harrison 在 1966 年跟他學琴，Shankar 也先後登上 1967 年的 Monterey 流行音樂節和 1969 年的 Woodstock 音樂節。",
          "他一生拿過好幾座葛萊美獎，1999 年獲頒印度最高的平民榮譽「印度國寶勳章」（Bharat Ratna）。很多西方年輕人第一次聽到拉格和塔布拉鼓，就是透過他。"
        ],
        descendants: "西塔琴的聲音在 1960 年代進入搖滾樂，影響了迷幻搖滾。北印度的古典音樂家也常跟爵士、西方古典樂手合作做融合音樂。卡瓦力和許多寶萊塢電影歌曲，也都用拉格作為旋律的基礎。",
        vocals: false,
        prompt: "Hindustani classical music, North India, sitar playing a raga, tabla drums, tanpura drone, slow alap introduction building into a rhythmic gat, improvised, meditative, instrumental",
        prompt_zh: "北印度古典音樂／北印度／西塔琴演奏一段拉格／塔布拉鼓／坦布拉琴的持續底音／先是緩慢的 alap 序奏，再慢慢進入有節奏的樂曲 gat／即興／像在冥想／純樂器",
        takes: [
          { id: "a97779dc-906a-40c9-86a3-2cd74fca176a", duration: 30.76, bpm: 119.4, key: "Db major", meter: "4/4", heard: ["solo instrument", "no voice", "sitar", "tabla", "meditation", "carnatic"] },
          { id: "8b142873-6682-4318-b82c-03a28661c0de", duration: 29.36, bpm: 118.7, key: "Db minor", meter: "4/4", heard: ["solo instrument", "no voice", "sitar", "tabla", "meditation", "carnatic"] }
        ]
      },
      {
        id: "qawwali",
        name: "Qawwali",
        zh: "卡瓦力",
        name_origin: "中文維基的條目叫「卡瓦力」，也有人寫成「卡瓦利」。這個字來自阿拉伯文 qawl，意思是「說出來的話」。唱卡瓦力的歌手叫 qawwal，他們的演出就叫 qawwali。",
        one_liner: "一群人圍坐著唱讚美詩，拍手聲越來越響、歌聲越來越激動，好像要把整個房間點燃。",
        born: [
          "卡瓦力是伊斯蘭教蘇非派（Sufi，重視用音樂和詩歌親近神的一支）的宗教歌曲，誕生在南亞，也就是今天的印度和巴基斯坦一帶。",
          "常見的說法是，13 世紀德里的詩人 Amir Khusrau 把波斯、阿拉伯和印度的音樂融合在一起，創造了卡瓦力，所以他被稱為卡瓦力之父。它原本在聖人的陵墓（dargah）演唱，目的不是娛樂，而是讓心靈提升。直到今天，德里的 Nizamuddin 聖陵每到星期四晚上仍有卡瓦力演出。"
        ],
        listen_for: [
          { title: "一人領唱、眾人應和", text: "一位主唱先唱出詩句，後面四、五個人組成的合唱團重複重要的句子。" },
          { title: "用力的拍手", text: "合唱團一邊唱一邊整齊地拍手，拍手聲本身就是節奏的一部分。" },
          { title: "簧風琴和手鼓", text: "簧風琴（harmonium，一種用手打氣、按鍵盤發聲的小風琴）負責旋律，塔布拉鼓和 dholak（一種兩面都能打的桶形鼓）負責節奏。" },
          { title: "越唱越熱", text: "開頭常常很安靜，甚至沒有節奏；等鼓和拍手加入後，速度和音量一路往上推，越唱越激昂。" }
        ],
        story: [
          "讓卡瓦力紅遍全世界的人，是巴基斯坦歌手 Nusrat Fateh Ali Khan（1948–1997）。他的嗓音又高又有爆發力，一句歌詞可以即興變化很久。",
          "1985 年他在倫敦的 WOMAD 世界音樂節演出，之後和英國音樂人 Peter Gabriel 合作，也為好幾部好萊塢電影配唱。他錄過的卡瓦力專輯超過 125 張，美國《時代》雜誌在 2006 年把他列為 60 年來亞洲最重要的 12 位藝術家與思想家之一。他 48 歲就因心臟病過世。"
        ],
        descendants: "據報導，1990 年代有不少寶萊塢電影歌曲借用了 Nusrat 的旋律。卡瓦力也常和電子音樂、搖滾、西方流行歌手合作，出現了許多融合版本，但在聖陵裡唱的傳統卡瓦力至今仍然存在。",
        vocals: true,
        lyrics: "تیرے در پہ آیا ہوں\nدل میں روشنی بھر دے\nمولا میرے مولا\nمجھ کو اپنا کر لے",
        lyrics_zh: "我來到你的門前，請用光照亮我的心；主啊，我的主，請接納我。（這是為這段示範寫的原創烏爾都語歌詞。）",
        prompt: "qawwali, Sufi devotional music, Pakistan, powerful lead male voice with group chorus, harmonium, tabla and dholak, vigorous handclaps, building ecstatic intensity, sung in Urdu",
        prompt_zh: "卡瓦力／蘇非派宗教音樂／巴基斯坦／有力量的男主唱加上合唱團／簧風琴／塔布拉鼓和 dholak 鼓／用力的拍手／情緒一路推高到忘我／用烏爾都語演唱",
        takes: [
          { id: "cff18ce5-bd60-416f-943c-27f03fbfc75d", duration: 30.76, bpm: 95.7, key: "Ab major", meter: "4/4", heard: ["song", "male vocals", "plucked string", "percussion", "folk"] },
          { id: "51690406-25f3-405e-8bad-85ab3538799f", duration: 29.84, bpm: 111, key: "Ab major", meter: "4/4", heard: ["song", "male vocals", "tabla", "rabab", "folk", "qawwali", "sad melancholic"] }
        ]
      },
      {
        id: "bollywood",
        name: "Bollywood (filmi)",
        zh: "寶萊塢電影歌曲",
        name_origin: "Bollywood 是 Bombay（孟買的舊名）和 Hollywood（好萊塢）拼起來的字，大約在 1970 年代出現，指以孟買為中心的印地語電影業。中文維基的「寶萊塢」條目講的是電影業本身；電影裡的歌英文叫 filmi（電影歌曲），中文沒有固定名稱，這裡寫成「寶萊塢電影歌曲」。",
        one_liner: "電影演到一半，主角突然在雨中、在山頂、在大街上唱起歌、跳起舞，那就是寶萊塢。",
        born: [
          "1931 年，印度第一部有聲電影《Alam Ara》上映，片中就有 7 首歌。從那時候開始，唱歌跳舞成了印度電影不可少的部分，早期甚至有電影塞了七十多首歌（例如 1932 年的《Indrasabha》），後來一部片的歌就少得多了。",
          "寶萊塢歌曲最特別的地方，是「代唱」（playback singing）：歌由專門的歌手在錄音室唱好，演員在鏡頭前只是對嘴。所以有些歌手的名氣，甚至比電影明星還大。"
        ],
        listen_for: [
          { title: "又高又甜的女聲", text: "經典的寶萊塢女歌手聲音常常又高、又細、又甜，轉音很多。" },
          { title: "印度鼓配上大樂團", text: "塔布拉鼓、dholak 鼓打出輕快的節奏，背後卻常有一整排小提琴像好萊塢電影配樂一樣鋪陳。" },
          { title: "什麼都能混", text: "寶萊塢很愛把各種風格混在一起：印度笛子 bansuri、西方弦樂、disco、搖滾，甚至電子樂，都可能出現在同一首歌。" },
          { title: "為跳舞而寫", text: "很多歌是為了電影裡的大型歌舞場面而寫，節奏明快、副歌好記，讓人想跟著動起來。" }
        ],
        story: [
          "最有名的代唱歌手之一是 Lata Mangeshkar（1929–2022）。她唱了將近八十年，錄過三十多種印度語言的歌，2001 年獲頒印度最高平民榮譽「印度國寶勳章」。據說她曾被金氏世界紀錄列為錄音最多的歌手，後來才被自己的妹妹、同樣是代唱歌手的 Asha Bhosle 超越。",
          "1990 年代是寶萊塢歌曲賣得最好的時期之一。據報導，1995 年電影《Dilwale Dulhania Le Jayenge》的原聲帶賣出了好幾千萬份，不過各家說的數字差很多。"
        ],
        descendants: "寶萊塢歌曲影響了整個南亞的流行音樂，也跟著海外的印度移民傳到世界各地。2009 年，印度作曲家 A. R. Rahman 以〈Jai Ho〉拿下奧斯卡最佳原創歌曲，讓更多人注意到印度電影音樂。",
        vocals: true,
        lyrics: "तेरी आँखों में सपने हैं\nदिल ये मेरा गाता है\nबारिश में हम नाचेंगे\nप्यार का मौसम आता है",
        lyrics_zh: "你的眼裡有夢想，我的心在歌唱；我們要在雨中跳舞，愛的季節來了。（這是為這段示範寫的原創印地語歌詞。）",
        prompt: "Bollywood filmi song, 1990s Hindi film music, playback female singer with high sweet voice, dholak and tabla, string orchestra, bansuri flute, romantic, danceable, sung in Hindi, 110 bpm",
        prompt_zh: "寶萊塢電影歌曲／1990 年代印地語電影音樂／聲音又高又甜的女代唱歌手／dholak 鼓和塔布拉鼓／弦樂團／印度竹笛 bansuri／浪漫／適合跳舞／用印地語演唱／每分鐘 110 拍",
        takes: [
          { id: "d6d3dc91-b149-479f-8ae3-b34b37ad8ffe", duration: 30.76, bpm: 109.2, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "disco", "bhajan", "bollywood", "romantic", "1990s"] },
          { id: "5603e495-5fb0-4fcc-8a6b-03951d02df38", duration: 29.6, bpm: 109.3, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "disco", "bhajan", "bollywood", "1990s", "romantic"] }
        ]
      },
      {
        id: "gamelan",
        name: "Gamelan",
        zh: "甘美朗",
        name_origin: "中文維基的條目在台灣正體裡就叫「甘美朗」，也有人寫成「甘美蘭」。這個字來自爪哇語 gamel，意思是「用槌子敲打」。甘美朗指的是一整組樂器，也指用這組樂器演奏的音樂。",
        one_liner: "一整座銅製樂器組成的樂團，叮叮咚咚交織成一片閃爍的光，每隔一段就被一聲大鑼溫柔地收住。",
        born: [
          "甘美朗來自印尼，主要在爪哇島和峇里島。8 世紀的婆羅浮屠佛塔浮雕上，已經刻有和今天甘美朗類似的樂器；到了滿者伯夷王國時期（13 到 16 世紀），樂器大致長成現在的樣子。",
          "爪哇的甘美朗和宮廷關係很深。日惹（Yogyakarta）和梭羅（Surakarta）的王宮都保存著神聖的甘美朗，在王室儀式上演奏。甘美朗也常替舞蹈、戲劇和皮影戲（wayang）伴奏。"
        ],
        listen_for: [
          { title: "滿滿的金屬聲", text: "主角是用槌子敲的銅製鍵盤樂器和大大小小的鑼，聲音明亮、帶著長長的餘韻。" },
          { title: "大鑼收尾", text: "音樂一圈一圈地循環，最低沉的大鑼（gong ageng）「嗡—」一聲，代表一大圈結束了。" },
          { title: "快慢好幾層", text: "低音的樂器走得慢、高音的樂器跑得快，像時鐘的時針、分針、秒針一起轉，疊成一片閃爍的聲音。" },
          { title: "跟鋼琴不一樣的音階", text: "爪哇甘美朗有兩種音階：五個音的 slendro，和七個音、音距不平均的 pelog。所以聽起來既熟悉又有點「不太對」，很迷人。" }
        ],
        story: [
          "1889 年巴黎萬國博覽會，法國作曲家德布西第一次聽到爪哇甘美朗。據他的傳記記載，甘美朗的音階、旋律和層層疊疊的聲響都深深吸引他，後來在他的作品裡留下了明顯的影子。",
          "1977 年，美國航海家號探測器帶著一張要給外星人聽的「金唱片」飛向太空，裡面就收錄了一首爪哇甘美朗〈Puspawarna〉（花的種類），由日惹 Paku Alaman 宮廷的樂團演奏。"
        ],
        descendants: "甘美朗啟發了德布西等西方作曲家。在印尼，甘美朗至今仍用在儀式、舞蹈和皮影戲裡；2021 年它被列入 UNESCO 人類非物質文化遺產代表作名錄。峇里島的甘美朗則發展出速度更快、更炫的風格。",
        vocals: false,
        prompt: "Javanese gamelan, Indonesia, bronze metallophones and gongs, interlocking shimmering patterns, slow cyclic structure marked by a deep gong, pelog scale, court music, instrumental",
        prompt_zh: "爪哇甘美朗／印尼／銅製的金屬鍵盤樂器和鑼／互相交錯、閃閃發亮的音型／緩慢循環的結構，由低沉的大鑼標出段落／pelog 音階／宮廷音樂／純樂器。（注意：另一個聆聽模型判斷這兩段聽起來像甘美朗，聽得到銅製金屬鍵盤樂器和鑼；但自動標籤模型把它們標成 ambient（氛圍音樂），還標出了尺八，兩邊的判斷不一致。）",
        takes: [
          { id: "1e8c2828-2ff1-453c-bc77-0288901b968e", duration: 29.8, bpm: 111.5, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "shakuhachi", "flute", "ambient"] },
          { id: "242b418f-ce79-49fa-9e7b-71cb61188335", duration: 30, bpm: 112.2, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "shakuhachi", "meditation", "ambient"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "gamelan",
          note: "這兩段只給了「gamelan」一個字，其中一段被分析模型標出 gamelan，另一段被標成 ambient（氛圍音樂）。上面寫得很詳細的兩段都只被標成 ambient。另外要老實說：詳細版第一次生成時，有一段做出來根本是鋼琴，我們把它換掉重做了。對 Suno 比較不熟的傳統音樂，結果很不穩定，同一句提示詞每次做出來都可能差很多。",
          takes: [
          { id: "17689cb9-7d6e-4fc4-9344-17d2c40b547a", duration: 29.56, bpm: 101, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "angklung", "gamelan"] },
          { id: "72f9af8e-dac2-4a36-b30e-b30093373d16", duration: 30, bpm: 110.1, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "keyboard", "loop", "ambient"] }
        ]
        }
      },
      {
        id: "jiangnan_sizhu",
        name: "Jiangnan sizhu",
        zh: "江南絲竹",
        name_origin: "「江南」指長江下游南邊的地區，包括上海、江蘇南部和浙江北部；「絲竹」指弦樂器和竹管樂器。合起來就是「江南地區的絲竹合奏」。據中文維基百科的記載，這個正式名稱是 1950 年代才定下來的。",
        one_liner: "像在上海的老茶館裡，幾個朋友一邊喝茶一邊合奏，二胡、笛子、琵琶、揚琴的旋律柔柔地繞在一起。",
        born: [
          "江南絲竹的根可以追到明朝和清朝的民間合奏。據中文維基百科的記載，它大約在 1860 年開始流行，到清末傳遍江蘇、浙江和上海。",
          "到了 20 世紀初，上海成了江南絲竹的中心。許多愛好者組成業餘的「絲竹社」，在茶館裡聚會演奏。它一直被看成一種民間、業餘的音樂，是朋友間的娛樂，而不是職業樂手的表演。"
        ],
        listen_for: [
          { title: "絲加竹", text: "最核心的四樣樂器是二胡、笛子（或簫）、琵琶和揚琴，有時再加笙、三弦和小小的板鼓。" },
          { title: "大家一起繞旋律", text: "常見的形容是：每位樂手演奏的是同一條旋律，但各自加上不同的裝飾，合起來就像好幾條絲線纏在一起。" },
          { title: "柔美流暢", text: "旋律輕快細膩、轉彎很多，大多用五聲音階，聽起來優雅、明亮，不吵不鬧。" },
          { title: "像在聊天", text: "樂團人數不多，從兩三人到十多人都可以，彼此像在對話，沒有指揮。" }
        ],
        story: [
          "江南絲竹有一組最重要的曲目，叫「八大曲」，包括〈三六〉〈行街〉〈雲慶〉〈歡樂歌〉〈中花六板〉等。很多曲子都是從一首古老的旋律〈老六板〉變化出來的，有的放慢、有的加花，像同一道菜的不同做法。",
          "1925 年，上海的音樂團體「大同樂會」把一首琵琶古曲改編成合奏曲〈春江花月夜〉，後來成了中國傳統音樂裡非常有名的曲子。"
        ],
        descendants: "20 世紀中期，上海的絲竹合奏成了現代「國樂團」（大型民族樂團）的基礎之一，也進入音樂學院的課程。在中國，江南絲竹在 2006 年被列入國家級非物質文化遺產名錄。",
        vocals: false,
        prompt: "Jiangnan sizhu, Chinese silk and bamboo ensemble, Shanghai teahouse, erhu, dizi bamboo flute, pipa, yangqin, graceful flowing ornamented melody, pentatonic, light and elegant, instrumental",
        prompt_zh: "江南絲竹／中國的絲竹合奏／上海茶館／二胡／竹笛／琵琶／揚琴／優雅流暢、加了很多裝飾音的旋律／五聲音階／輕快又雅緻／純樂器",
        takes: [
          { id: "0328009b-6627-479a-9bf6-b3b593f13993", duration: 28.76, bpm: 123.7, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "erhu", "guzheng"] },
          { id: "329e74e3-1418-4134-96ba-98b4ef485a2a", duration: 29.56, bpm: 115, key: "D major", meter: "4/4", heard: ["instrumental", "no voice", "erhu", "guzheng", "orchestral"] }
        ]
      },
      {
        id: "nanguan",
        name: "Nanguan",
        zh: "南管",
        name_origin: "台灣多叫「南管」，在福建和東南亞也常叫「南音」，老一輩還有「絃管」「南樂」「郎君樂」等名稱。「南」是相對於另一種台灣傳統音樂「北管」來說的：南管安靜優雅，北管熱鬧響亮。",
        one_liner: "非常慢、非常安靜，一個音可以拉得很長很長，像一位古人在你耳邊輕輕地說一段心事。",
        born: [
          "南管發源於福建南部的泉州，是閩南人的音樂。常見的說法是它的源頭可以追到唐朝和宋朝，因此常被稱為現存最古老的中國音樂之一。",
          "南管跟著閩南移民來到台灣，已經流傳了好幾百年。相傳鹿港的老館閣「雅正齋」在清朝乾隆年間（約 1749 年）就成立了，也有說法認為更早。南管後來一度沒落，1980 年代又重新受到重視；據記載，1982 年台南的南聲社到歐洲演出大受好評，在台灣帶起一波南管熱潮。"
        ],
        listen_for: [
          { title: "非常非常慢", text: "南管的速度常慢到讓人驚訝，一個音可以延長好幾拍，重點在細細品味每一個音。" },
          { title: "橫抱的琵琶", text: "南管的琵琶是橫著抱在腿上彈的，和一般直抱的彈法不同，聲音內斂，不炫技。" },
          { title: "洞簫的柔聲", text: "洞簫是一種直吹的竹簫，聲音柔和、帶點氣聲，和琵琶、三弦、二弦一起構成南管的核心。" },
          { title: "拍板打拍子", text: "唱曲的人手上拿著木製的拍板，在重要的拍子上「啪」地敲一下，幫大家對準節奏。" }
        ],
        story: [
          "南管的核心樂器叫「上四管」：琵琶、三弦、洞簫、二弦，加上演唱者手中的拍板。曲目分成三大類：「指」（成套的長篇曲目）、「譜」（不唱詞的純器樂曲）和「曲」（比較短的歌曲）。",
          "南管館閣裡常掛著「御前清客」之類的匾額，表示這是高雅的音樂。據說清朝的康熙皇帝也聽過南管。今天在台灣，除了各地的老館閣，也有漢唐樂府、江之翠劇場等現代團體，把南管帶上國際舞台。"
        ],
        descendants: "南管的音樂也影響了閩南的戲曲，例如梨園戲。2009 年南管以「南音」之名列入 UNESCO 人類非物質文化遺產代表作名錄。在台灣，南管仍在各地館閣、學校和專業樂團裡傳承，也常和現代舞蹈、劇場合作。",
        vocals: false,
        prompt: "Nanguan (Nanyin), ancient chamber music of southern Fujian and Taiwan, small acoustic ensemble, sparse plucked pipa leading, dongxiao vertical bamboo flute, wooden clappers marking time, only traditional acoustic instruments, very slow, restrained, dry intimate room recording, instrumental",
        prompt_zh: "南管（南音）／福建南部和台灣的古老室內樂／小型的原聲合奏／稀疏的琵琶帶頭／洞簫（直吹的竹簫）／木製拍板打拍子／只用傳統的原聲樂器／非常慢／內斂／乾淨、貼近的小房間錄音／純樂器。（注意：另一個聆聽模型判斷這兩段都只是「有點像南管」：聽得到撥弦、直吹的簫和像拍板的聲音，但底下墊了一層合成器長音，第 2 段還有輕輕的哼唱聲，雖然自動標籤寫沒有人聲。真正的南管不會用合成器，想聽南管真正的聲音，請聽下面的代表錄音。）",
        takes: [
          { id: "ad452af1-50f1-4642-8a93-7c8fc6d114d9", duration: 30.76, bpm: 119.4, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "flute", "meditation", "ambient", "calm peaceful"] },
          { id: "f25a70ee-2a4a-4f5d-abfa-85fb4e464434", duration: 30.76, bpm: 109.6, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "flute", "erhu", "guzheng", "meditation", "ambient"] }
        ]
      },
      {
        id: "japanese_traditional",
        name: "Japanese traditional music (hōgaku)",
        zh: "邦樂（日本傳統音樂）",
        name_origin: "日本人把自己的傳統音樂叫「邦樂」（hōgaku，意思是「本國的音樂」），用來和西洋音樂區分，中文維基的條目也叫「邦樂」。這裡說的主要是江戶時代（1603–1868）發展起來的古箏（日本叫「箏」，koto）、三味線和尺八音樂。",
        one_liner: "古箏撥出幾個清亮的音，接著是長長的安靜，尺八的氣聲像風一樣吹過，讓人慢下來。",
        born: [
          "日本的箏和尺八都是在 7、8 世紀從中國傳過去的。到了江戶時代，這些樂器在一般民眾之間流行起來。",
          "盲人音樂家八橋檢校（1614–1685）常被稱為「近代箏曲之父」。「檢校」是日本給技藝高超的盲人樂師的稱號。他改良了箏的調音，大大擴充了曲目；名曲〈六段之調〉一般認為是他的作品，不過也有人懷疑不一定是他寫的。"
        ],
        listen_for: [
          { title: "撥弦的古箏", text: "日本箏通常有 13 條弦，用戴在手指上的指甲撥，聲音清脆，一個音一個音地響。" },
          { title: "三味線的「噹」", text: "三味線是三條弦的彈撥樂器，用一片大撥子彈，聲音乾脆、有點像在敲。" },
          { title: "尺八的氣聲", text: "尺八是直吹的竹笛，聲音裡常帶著明顯的「呼—」氣聲，有時會故意吹得很粗、很像風聲。" },
          { title: "安靜也是音樂", text: "音和音之間常留下長長的空白。常見的說法是，日本人用「間」（ま）來形容這種空白，覺得它跟聲音一樣重要。" }
        ],
        story: [
          "江戶時代，尺八由佛教的「普化宗」僧人專門吹奏，他們叫「虛無僧」，把吹尺八當成一種修行。據說幕府准許他們自由旅行，當時還有傳聞說他們要替幕府打探消息，不過這只是傳說，沒有可靠的證據。明治維新後普化宗被廢除，尺八也一度被禁。",
          "1929 年，盲人古箏家宮城道雄寫出古箏和尺八的二重奏《春の海》（春之海）。據記載，1932 年法國小提琴家 Renée Chemet 來日本時把尺八的部分改成小提琴，兩人一起演出、錄音，這首曲子因此傳到國外。今天它是日本過新年時最常聽到的曲子之一。"
        ],
        descendants: "20 世紀起，宮城道雄等音樂家把日本傳統樂器和西洋音樂結合。今天，古箏、三味線、尺八也常出現在電影、動畫、遊戲配樂和流行樂團裡，同時仍有人照著老傳統學習。",
        vocals: false,
        prompt: "traditional Japanese music, Edo period, koto and shamisen with shakuhachi bamboo flute, sparse plucked notes, long silences, pentatonic in scale, calm, instrumental",
        prompt_zh: "日本傳統音樂／江戶時代／日本箏和三味線，加上尺八竹笛／稀疏的撥弦音／長長的安靜／五聲音階／平靜／純樂器",
        takes: [
          { id: "e18fc1a6-6954-4a76-afd2-b7e537749f61", duration: 29.76, bpm: 64.1, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "guzheng", "shakuhachi", "erhu", "meditation", "ambient"] },
          { id: "b189ef44-b417-48a2-8650-6b7ca427f685", duration: 29.44, bpm: 69.6, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "guzheng", "erhu", "shakuhachi"] }
        ]
      },
      {
        id: "samul_nori",
        name: "Samul nori (사물놀이)",
        zh: "四物打擊樂",
        name_origin: "韓文 사물놀이（四物놀이）的「四物」是四樣樂器，「놀이」是「玩、表演」。中文維基的條目叫「四物打擊樂」，也有人譯成「四物農樂」或直接音譯「撒姆爾諾里」。",
        one_liner: "四個人、四樣打擊樂器，雷聲、雨聲、風聲、雲聲一起來，越打越快，快到讓人喘不過氣。",
        born: [
          "四物打擊樂是很年輕的傳統：1978 年 2 月，金德洙（김덕수）等四位年輕樂手在首爾一個小劇場第一次演出。創始成員和傳統的巡迴表演團「男寺黨」很有淵源，有的人的父親或老師就是男寺黨的藝人。",
          "它的源頭是韓國農村的「農樂」（又叫風物，풍물）。農樂原本是農民在戶外邊走邊打、邊跳舞的節慶音樂，人數很多。四物打擊樂把它濃縮成四個人，改成坐在舞台上演奏，讓這些老節奏能在音樂廳裡被聽見。"
        ],
        listen_for: [
          { title: "小鑼帶頭", text: "kkwaenggwari（小鑼）聲音最尖、最亮，「鏘鏘鏘」地像在指揮，其他人跟著它走。" },
          { title: "大鑼的長嗡聲", text: "jing（大鑼）不常敲，但每一下都「嗡—」很長，把整段節奏包起來。" },
          { title: "兩種鼓", text: "janggu（杖鼓）是兩頭大、中間細，像沙漏的鼓，左右兩面聲音不同；buk（桶形鼓）聲音低沉，是整個樂團的地基。" },
          { title: "越來越快", text: "一段節奏常從慢慢開始，一路加速到非常快，最後在最高點一起收住。" }
        ],
        story: [
          "常見的說法是，四樣樂器各代表一種天氣：小鑼是雷、大鑼是風、杖鼓是雨、桶形鼓是雲。不過不同資料的說法不太一樣，把它當成幫助記憶的比喻就好。",
          "還有一種陰陽的說法：用皮做的杖鼓和桶形鼓代表「地」，用金屬做的大鑼和小鑼代表「天」。四個人一起打，就像天地之間的各種聲音同時響起。"
        ],
        descendants: "四物打擊樂很快就傳遍南韓，也到海外巡迴，後來還和管弦樂團、爵士樂團合作。據說南韓有些中學也把它放進音樂課。它也讓原本的農樂重新受到年輕人注意。",
        vocals: false,
        prompt: "samul nori, Korean traditional percussion quartet, kkwaenggwari small gong, jing large gong, janggu hourglass drum, buk barrel drum, accelerating intense rhythms, energetic, percussion only, instrumental",
        prompt_zh: "四物打擊樂／韓國傳統打擊樂四重奏／kkwaenggwari 小鑼／jing 大鑼／janggu 沙漏形的杖鼓／buk 桶形鼓／越來越快、很激烈的節奏／充滿能量／只有打擊樂器／純樂器",
        takes: [
          { id: "5e8fc38b-32a5-4df3-8aab-8a643eabe5eb", duration: 29.8, bpm: 142.1, key: "Bb minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "techno"] },
          { id: "0030ace5-8613-4c0e-894c-e0c0bb12e6c5", duration: 29.96, bpm: 108.4, key: "D minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion"] }
        ]
      },
      {
        id: "arabic_maqam",
        name: "Arabic maqam music",
        zh: "阿拉伯古典音樂（瑪卡姆）",
        name_origin: "中文沒有固定的名稱，中文維基也沒有專門的條目（「阿拉伯音樂」條目講的是範圍更大的阿拉伯音樂）。maqam（複數 maqamat）是阿拉伯音樂的旋律規則，中文有「瑪卡姆」「馬卡姆」等譯法。要注意：中文維基的「木卡姆」條目主要講的是新疆維吾爾族的木卡姆，那是另一種傳統，和這裡的阿拉伯瑪卡姆不一樣。這裡用「阿拉伯古典音樂」，表示以瑪卡姆為核心的阿拉伯藝術音樂。",
        one_liner: "一把烏德琴先自由地彈出帶著轉彎音的旋律，接著手鼓和其他樂器加入，像開羅夜晚的一場長談。",
        born: [
          "瑪卡姆是阿拉伯藝術音樂的旋律系統，通行在中東和北非的阿拉伯世界。每一種瑪卡姆規定了用哪些音、旋律怎麼發展，也常被認為帶著不同的情緒。例如常有人形容 Rast 驕傲、有力量，Bayati 有活力、歡樂；不過這只是傳統的說法，並沒有研究證明每個人聽了都會有同樣的感覺。",
          "主角樂器烏德琴（oud）歷史很悠久，歐洲的魯特琴就是從中世紀伊斯蘭世界的烏德琴發展出來的，英文 lute 這個字據說也來自阿拉伯文 al-ʿūd。20 世紀，開羅透過唱片、電台和電影，成了阿拉伯音樂的重要中心。"
        ],
        listen_for: [
          { title: "先來一段獨奏", text: "常以 taqsim（樂器的即興獨奏）開場，沒有固定拍子，樂手慢慢展示這個瑪卡姆的味道。" },
          { title: "琴鍵縫裡的音", text: "旋律裡有鋼琴彈不出來的四分之一音，聽起來像音「卡在中間」，帶著特別的轉彎感。" },
          { title: "沒有琴格的烏德琴", text: "烏德琴像一顆剖半的西洋梨，琴頸上沒有琴格，所以音可以滑來滑去，聲音溫暖低沉。" },
          { title: "手鼓、卡龍琴和奈伊笛", text: "達布卡鼓打出「咚、嗒」的節奏；卡龍琴（qanun）是平放在腿上、用指甲撥的多弦琴；奈伊笛（ney）是斜吹的蘆葦笛，聲音帶著氣息。" }
        ],
        story: [
          "埃及歌手 Umm Kulthum（1904–1975）是阿拉伯世界最受敬愛的歌手之一。從 1934 年起，她在每個月的第一個星期四晚上舉行電台直播音樂會，持續了大約四十年。她的歌在現場常常越唱越長，例如有一首歌的不同現場版本從 45 分鐘到 90 分鐘都有，所以一場三、四小時的音樂會常常只唱兩三首。",
          "據報導，她在 1975 年過世時，大約有 400 萬人參加她的葬禮，被形容為埃及歷史上規模最大的聚集之一。"
        ],
        descendants: "瑪卡姆至今仍是阿拉伯流行歌、宗教吟誦和電影音樂的基礎。maqsum 等阿拉伯節奏也常出現在肚皮舞音樂裡。土耳其、伊朗等鄰近地區也有各自的類似系統。",
        vocals: false,
        prompt: "Arabic classical music, solo oud taqsim improvisation in a maqam with quarter tones, then joined by darbuka drum, qanun and ney flute, ornamented, Cairo, instrumental",
        prompt_zh: "阿拉伯古典音樂／烏德琴獨奏的 taqsim 即興，使用帶有四分之一音的瑪卡姆／接著達布卡鼓、卡龍琴和奈伊笛加入／裝飾音很多／開羅／純樂器",
        takes: [
          { id: "36781edc-1368-466a-a0aa-6c1a63b24066", duration: 30.76, bpm: 132, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "oud"] },
          { id: "2fc6297c-edfa-4eb9-ad08-ce4669f25c84", duration: 29.6, bpm: 67.8, key: "G minor", meter: "4/4", heard: ["solo instrument", "no voice", "flute"] }
        ]
      },
      {
        id: "persian_classical",
        name: "Persian classical music",
        zh: "波斯古典音樂",
        name_origin: "中文維基百科沒有專門的條目，這裡用「波斯古典音樂」（也有人叫「伊朗傳統音樂」）。波斯是伊朗的舊稱，伊朗在 1935 年以前在國際上被稱為波斯。",
        one_liner: "像在吟一首帶著憂傷的古詩，旋律一句一句地嘆息，桑圖爾琴在旁邊輕輕敲出水花般的聲音。",
        born: [
          "波斯古典音樂來自伊朗。它的核心是一套叫做 radif（拉迪夫）的傳統曲庫：好幾百段短短的旋律（gushe），分成七大類「dastgah」（音樂的大家族，每一族有自己的音階和情緒）。",
          "radif 大約在 19 世紀伊朗的卡扎爾王朝時期成形。今天還在使用的最古老版本之一，來自當時的塔爾琴大師 Mirza Abdollah。radif 傳統上是師傅一句一句口傳給徒弟的，學生要花很多年才能背熟。"
        ],
        listen_for: [
          { title: "自由的開頭", text: "常以沒有固定拍子的段落開始，旋律像在吟詩、嘆氣，想拉長就拉長。" },
          { title: "撥弦的塔爾琴", text: "塔爾琴（tar）是一種長頸的撥弦樂器，聲音明亮、帶著顫動，常是主角。" },
          { title: "像水花的桑圖爾", text: "桑圖爾（santur）是用兩根細細的小槌敲打的梯形弦樂器，聲音像水花、像鈴鐺。有一種說法認為，中國的揚琴可能是從這類樂器傳來的，不過揚琴的來源到現在還有不同的看法。" },
          { title: "托巴克鼓", text: "托巴克鼓（tombak）是像高腳杯形狀的鼓，用手指打出很多細碎、變化豐富的節奏。" }
        ],
        story: [
          "波斯古典音樂和詩的關係非常密切。歌手唱的常是 13、14 世紀的波斯詩人 Rumi（魯米）和 Hafez（哈菲茲）的詩，所以聽起來常帶著一種沉思、憂傷的味道。",
          "雖然有固定的曲庫，但演出時大部分是即興的：樂手會根據自己當下的心情和聽眾的反應，從 radif 裡挑出旋律，重新組合成新的音樂。2009 年，radif 被列入 UNESCO 人類非物質文化遺產代表作名錄。"
        ],
        descendants: "波斯古典音樂和周邊地區的音樂關係密切，例如亞塞拜然的 mugham 就和它有許多相似之處。它今天仍在伊朗和世界各地的伊朗社群裡傳承，也常和西方古典、爵士音樂合作。",
        vocals: false,
        prompt: "Persian classical music, Iran, tar lute and santur hammered dulcimer, tombak drum, ney flute, ornamented melancholic melody in a dastgah, free-rhythm opening, contemplative, instrumental",
        prompt_zh: "波斯古典音樂／伊朗／塔爾琴和用小槌敲的桑圖爾／托巴克鼓／奈伊笛／在一種 dastgah 裡、加了很多裝飾音的憂傷旋律／開頭是自由節奏／沉思的氣氛／純樂器",
        takes: [
          { id: "91c03cbd-060f-424b-bbe2-10f4de2f2555", duration: 28.76, bpm: 77.2, key: "G minor", meter: "3/4", heard: ["instrumental", "no voice", "plucked string", "woodwind"] },
          { id: "f8ffd5d3-70f9-43bf-9c04-f30e3f4f87c3", duration: 29.56, bpm: 135.3, key: "G minor", meter: "3/4", heard: ["solo instrument", "no voice", "flute"] }
        ]
      },
      {
        id: "tuvan_throat_singing",
        name: "Tuvan throat singing (khöömei)",
        zh: "呼麥（圖瓦喉音唱法）",
        name_origin: "khöömei 是圖瓦語，中文音譯成「呼麥」，中文維基的「呼麥」條目就是在講這種唱法；也有人叫它「喉音唱法」或「泛音唱法」。圖瓦（Tuva）是俄羅斯的一個共和國，位在蒙古的北邊；蒙古也有呼麥。",
        one_liner: "一個人同時唱出兩個聲音：底下是低沉的嗡嗡聲，上面飄著像口哨一樣的高音。",
        born: [
          "呼麥來自圖瓦一帶的草原和山區，那裡的人傳統上以放牧為生。它到底有多古老，已經沒有確切的記錄，只知道是一代代口傳下來的。",
          "呼麥的祕密在於「泛音」：歌手先唱出一個低音，再用嘴形、舌頭、嘴唇的變化，把藏在這個音裡的高音挑出來，讓它變成一條聽得見的旋律。"
        ],
        listen_for: [
          { title: "一人兩聲", text: "仔細聽，低沉的嗡嗡聲一直沒變，上面卻有一條像吹口哨的高音在動。" },
          { title: "三種常見唱法", text: "khöömei 比較柔和；sygyt 的高音特別尖亮，像笛子或口哨；kargyraa 非常低沉，像低吼。" },
          { title: "模仿大自然", text: "有些唱法常被形容像鳥叫、溪水流動，甚至像騎馬時一顛一顛的節奏。" },
          { title: "馬頭琴的伴奏", text: "常用伊吉爾琴（igil）伴奏，這是一種兩條弦、琴頭刻著馬頭的拉弦樂器，弦和弓傳統上都是用馬尾毛做的。" }
        ],
        story: [
          "得過諾貝爾獎的美國物理學家費曼（Richard Feynman）在 1980 年代迷上了圖瓦，一直想去那裡看看，可惜最後沒能成行。英國 BBC 在 1988 年把這段故事拍成紀錄片。",
          "1999 年的紀錄片《Genghis Blues》，講一位美國盲人藍調歌手從收音機聽到呼麥，自學之後真的去圖瓦參加當地的呼麥大會。這部片入圍了奧斯卡最佳紀錄片，讓很多人第一次聽見這種神奇的唱法。"
        ],
        descendants: "1992 年成立的樂團 Huun-Huur-Tu 把圖瓦呼麥帶到世界各地，據介紹還和美國搖滾音樂家 Frank Zappa、弦樂四重奏 Kronos Quartet 等合作。今天也有樂團把呼麥和搖滾、金屬、電子音樂混在一起。",
        vocals: true,
        lyrics: "[Wordless khoomei throat singing]\nOo-oo-ee-oo, ee-oo-oo-ee\nOo-oo-ee-oo, ee-oo-oo-ee",
        lyrics_zh: "沒有歌詞，只用呼麥唱出「嗚—咿—」的母音，讓泛音的變化變成旋律。（這是為這段示範寫的原創填詞。）",
        prompt: "Tuvan throat singing, khoomei overtone singing, deep droning male voice with whistling high harmonics above it, igil horsehead fiddle, galloping horse rhythm, steppe, Central Asia",
        prompt_zh: "圖瓦呼麥／khoomei 泛音唱法／低沉、一直嗡嗡響的男聲，上面飄著像口哨的高泛音／伊吉爾馬頭琴／像馬兒奔跑的節奏／草原／中亞。（注意：另一個聆聽模型判斷這兩段都有泛音呼麥，但伴奏是手鼓和像笛子的聲音，不是我們要求的伊吉爾琴；而且這是 AI 模仿出來的，不是真正的圖瓦歌手。自動標籤模型則把第 1 段標成沒有人聲、第 2 段標成女聲，和聆聽的判斷不一致。）",
        takes: [
          { id: "1fe55f01-2ed8-4461-b47e-76ad18e18fde", duration: 29.6, bpm: 108.6, key: "Bb minor", meter: "4/4", heard: ["instrumental", "no voice", "techno"] },
          { id: "7a8e4312-942b-49a6-8b0d-5e7325056787", duration: 30.76, bpm: 89, key: "C minor", meter: "4/4", heard: ["song", "female vocals", "shakuhachi", "techno"] }
        ]
      }
    ],
    pairs: [
      { a: "nanguan", b: "jiangnan_sizhu", difference: "兩個都是中國的絲竹音樂，都有琵琶和竹管樂器。請注意速度和氣氛：南管非常慢、非常安靜，一個音拉得很長，琵琶橫抱、聲音內斂，旁邊有洞簫和拍板；江南絲竹輕快流暢，二胡、笛子、揚琴的旋律繞來繞去、裝飾很多，比較像朋友間熱鬧的合奏。" },
      { a: "hindustani", b: "qawwali", difference: "兩個都用拉格、都有塔布拉鼓。請注意有沒有人唱、有沒有拍手：這裡的北印度古典音樂是樂器獨奏，西塔琴在坦布拉琴的底音上即興；卡瓦力是宗教歌曲，一位主唱帶著合唱團，加上簧風琴和整齊有力的拍手，越唱越激昂。" },
      { a: "arabic_maqam", b: "persian_classical", difference: "兩個都有鋼琴彈不出來的音、都很重視即興和裝飾。請注意樂器：阿拉伯這邊以沒有琴格的烏德琴為主，常配上卡龍琴和打出「咚、嗒」節奏的達布卡鼓；波斯這邊的主角是塔爾琴和用小槌敲的桑圖爾，聲音像水花，氣氛常更像在吟一首憂傷的詩。" },
      { a: "gamelan", b: "samul_nori", difference: "兩個都有鑼，都是一群人合奏。但甘美朗主要是調好音的金屬鍵盤樂器，有旋律，聲音閃爍柔和，一圈一圈地循環，用大鑼標出段落；四物打擊樂只有四樣打擊樂器，沒有旋律，聲音又響又衝，常一路加速到非常快。" },
      { a: "bollywood", b: "hindustani", difference: "兩個都來自印度，也都可能用到塔布拉鼓。但寶萊塢電影歌曲是流行歌：有歌手唱、有好記的副歌，常配上大樂團，長度短，為電影裡的歌舞場面而寫；北印度古典音樂則可以演奏很久，從沒有拍子的慢序奏一路即興發展，重點在拉格本身。" }
    ]
  }
;
