// Data for the genre listening guide: the Folk & Country family (same shape as edm.family.js).
// Drafted 2026-12-02 by a research agent; facts were checked against web sources (Wikipedia, Britannica,
// Grammy.com, Smithsonian, NPR, UNESCO, Taiwanese news and others). Claims resting on one source or on
// oral history are worded with hedges such as "reportedly" or "the usual story is that".
// `prompt` is the exact style string sent to Suno. The `__TAKES__…__`, `__LOOP__…__` and `__NOTE__`
// placeholders are filled in later by a script (clip ids, measured bpm/key and notes come from Suno's analysis).
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat. x = hit, o = open hi-hat, . = rest.
(window.FAMILIES = window.FAMILIES || {}).folk_country =
  {
    id: "folk_country",
    name: "民謠與鄉村",
    en: "Folk & Country",
    tagline: "用木吉他、小提琴和班卓琴，唱出普通人的生活故事",
    intro: [
      "這一家的音樂，大多用「不插電」的樂器來演奏：木吉他、小提琴、班卓琴、曼陀林。歌詞常在講普通人的生活，像是家鄉、工作、失戀、離別。比起炫技，它更在乎「把故事說清楚」。",
      "故事要從很久以前說起。從英國、愛爾蘭漂洋過海來到美國的移民，帶來了小提琴舞曲和老民謠；被強迫帶到美洲的非洲人和他們的後代，則創造出班卓琴，也帶來了自己的節奏和唱法。這些聲音在美國東南部的阿帕拉契山區（Appalachia，一大片南北走向的山脈地帶）混在一起，長成了 old-time 音樂。",
      "1920 年代，唱片和收音機開始普及，唱片公司發現這種鄉下音樂也有人買。1923 年 Fiddlin' John Carson 的唱片賣得很好，1927 年的 Bristol Sessions（布里斯托錄音）又捧紅了 Carter Family 和 Jimmie Rodgers。從這裡開始，一條路長成了鄉村音樂（country）：藍草、酒館鄉村、鄉村流行、亡命之徒鄉村，都是它的枝幹。",
      "另一條路是民謠（folk）。1940 到 1960 年代，美國城市裡的年輕人重新拿起木吉他，唱老歌，也自己寫歌關心社會，這就是美國民謠復興。後來它又長出了「自己寫、自己唱」的創作歌手，以及把各種根源音樂混在一起的 Americana。",
      "這一頁還收了兩個「親戚」：大西洋另一邊的愛爾蘭傳統音樂，和以前帆船水手一邊拉繩子一邊唱的船夫號子。它們跟美國的民謠和鄉村，有著很深的血緣關係。"
    ],
    terms: [
      { term: "acoustic guitar", zh: "木吉他／原聲吉他", explain: "不用插電、靠木頭琴身的共鳴發出聲音的吉他。聲音溫暖、自然，是民謠和鄉村音樂裡最常見的樂器。" },
      { term: "fiddle", zh: "小提琴（民間拉法）", explain: "其實和古典音樂的小提琴是同一種樂器，只是拉法不同。拉民間舞曲、拉得輕快有勁的時候，大家就叫它 fiddle。" },
      { term: "banjo", zh: "班卓琴", explain: "琴身像一面小鼓，上面蒙著一層皮，所以聲音特別清脆、「噹噹噹」很有顆粒感。美國史密森尼學會（Smithsonian）的說法是，它是被奴役的非洲人和他們的後代在加勒比海和北美洲創造出來的。" },
      { term: "mandolin", zh: "曼陀林", explain: "一種小小的弦樂器，琴身像切成一半的梨子。它有 8 條弦、兩條兩條一組，聲音又亮又脆，可以彈旋律，也可以「恰」一聲打節奏。" },
      { term: "upright bass", zh: "直立貝斯（低音提琴）", explain: "一把比人還高的大提琴家族樂器，要站著演奏。在民謠和鄉村樂團裡，大多用手指撥弦，發出低沉的「咚、咚」聲，負責撐住整首歌的底部。" },
      { term: "pedal steel guitar", zh: "踏板鋼棒吉他", explain: "一種平放在架子上的電吉他。演奏者左手拿一根金屬棒在弦上滑動，腳下還有踏板可以改變音高，所以聲音會滑上滑下，聽起來像在嘆氣、在哭。它是鄉村音樂最有代表性的聲音之一。" },
      { term: "harmonica", zh: "口琴", explain: "放在嘴巴前面吹和吸的小樂器。民謠歌手常把它夾在掛在脖子上的架子上，這樣雙手可以同時彈吉他。" },
      { term: "twang", zh: "鄉村腔／鼻音腔", explain: "唱歌時帶一點鼻音、尾音往上一甩的唱法，是很多鄉村歌手的招牌口音。吉他彈出那種「噹～」又亮又帶點金屬味的聲音，也常被形容成 twangy。" },
      { term: "harmony", zh: "和聲", explain: "兩個或更多人同時唱不同高度的音，疊在一起變得更飽滿好聽。就像幾種顏色疊起來，畫面更豐富。" },
      { term: "call and response", zh: "一呼一應", explain: "一個人先唱一句（呼），其他人接著唱一句回答（應），像在對話。很多勞動歌、教會歌曲和水手歌都用這種方式。" },
      { term: "a cappella", zh: "無伴奏合唱", explain: "完全不用樂器，只靠人聲唱歌。有時會用踏腳、拍手來打拍子。" },
      { term: "shuffle", zh: "搖擺節奏", explain: "把每一拍分成「一長一短」，聽起來像「噠—搭、噠—搭」，像走路時輕輕晃著肩膀。和平均的「噠噠噠噠」比起來更輕鬆、更有彈性。" }
    ],
    lanes: [
      { id: "isles_folk", label: "英國與愛爾蘭的民間音樂", start: 1700, parent: null },
      { id: "irish_traditional", label: "Irish Traditional", start: 1800, parent: "isles_folk" },
      { id: "sea_shanty", label: "Sea Shanty", start: 1820, parent: "isles_folk" },
      { id: "old_time", label: "Old-time", start: 1923, parent: "isles_folk" },
      { id: "country", label: "鄉村音樂（Country）", start: 1927, parent: "old_time" },
      { id: "folk_revival", label: "American Folk Revival", start: 1940, parent: "old_time" },
      { id: "honky_tonk", label: "Honky-tonk", start: 1941, parent: "country" },
      { id: "bluegrass", label: "Bluegrass", start: 1945, parent: "old_time" },
      { id: "country_pop", label: "Country Pop", start: 1957, parent: "country" },
      { id: "singer_songwriter", label: "Singer-songwriter", start: 1968, parent: "folk_revival" },
      { id: "outlaw_country", label: "Outlaw Country", start: 1972, parent: "honky_tonk" },
      { id: "americana", label: "Americana", start: 1990, parent: "country" }
    ],
    timeline: [
      { year: 1923, lane: "old_time", title: "鄉下音樂第一次大賣", text: "Fiddlin' John Carson 在 Atlanta 為 Okeh 唱片錄下〈The Little Old Log Cabin in the Lane〉。唱片賣得出乎意料地好，常被稱為第一首商業成功的鄉村唱片，唱片公司從此開始大量錄這種音樂。" },
      { year: 1925, lane: "country", title: "Grand Ole Opry 開播", text: "Nashville 的 WSM 電台在 11 月 28 日開辦一個鄉村音樂節目，1927 年改名 Grand Ole Opry（大奧普里）。它被稱為美國史上播出最久的廣播節目，也讓 Nashville 慢慢變成鄉村音樂的首都。" },
      { year: 1927, lane: "country", title: "Bristol Sessions", text: "唱片製作人 Ralph Peer 在 Bristol 這個小城舉辦錄音，Carter Family 和 Jimmie Rodgers 都是在這裡第一次發行唱片。有人把它稱作鄉村音樂的「大爆炸」，不過也有學者寫文章重新檢討這個傳奇般的說法。" },
      { year: 1945, lane: "bluegrass", title: "Earl Scruggs 加入", text: "12 月，班卓琴手 Earl Scruggs 加入 Bill Monroe 的樂團 Blue Grass Boys。他的三指撥法讓班卓琴從伴奏變成主角，藍草音樂的經典聲音就此成形。" },
      { year: 1949, lane: "honky_tonk", title: "Hank Williams 登上 Opry", text: "6 月 11 日，Hank Williams 第一次在 Grand Ole Opry 演出〈Lovesick Blues〉，觀眾起立鼓掌，據說還一連要求他返場安可六次。" },
      { year: 1952, lane: "honky_tonk", title: "第一位女性冠軍", text: "Kitty Wells 的〈It Wasn't God Who Made Honky Tonk Angels〉衝上美國 Billboard 鄉村榜第一名，是第一首由女性獨唱歌手拿下這個榜冠軍的歌。" },
      { year: 1958, lane: "folk_revival", title: "民謠熱潮引爆", text: "三人團體 Kingston Trio 唱的老民謠〈Tom Dooley〉登上 Billboard 流行榜第一名，常被認為點燃了 1950 年代末到 1960 年代的民謠熱潮。" },
      { year: 1965, lane: "folk_revival", title: "Dylan 插電", text: "7 月 25 日，Bob Dylan 在 Newport 民謠音樂節背著電吉他上台，現場傳出噓聲。這常被當作民謠走向搖滾的轉捩點。至於觀眾到底在噓什麼，目擊者的說法並不一致，有人認為只是音響太差。" },
      { year: 1972, lane: "singer_songwriter", title: "Tapestry 拿下葛萊美", text: "Carole King 1971 年的專輯《Tapestry》在 1972 年的葛萊美獎拿下「年度專輯」等四座大獎。她也成為第一位拿下「年度歌曲」的女性。" },
      { year: 1976, lane: "outlaw_country", title: "第一張白金鄉村專輯", text: "合輯《Wanted! The Outlaws》收錄了 Waylon Jennings、Willie Nelson、Jessi Colter、Tompall Glaser 的歌，成為第一張賣破一百萬張、拿到白金唱片認證的鄉村專輯。" },
      { year: 1994, lane: "irish_traditional", title: "Riverdance 一夕爆紅", text: "4 月 30 日，歐洲歌唱大賽（Eurovision）在都柏林舉行。中場休息時演出的 7 分鐘愛爾蘭舞蹈〈Riverdance〉轟動全場，據估計全球約有 3 億人收看，後來發展成巡迴全世界的大型舞台秀。" },
      { year: 2002, lane: "bluegrass", title: "老歌原聲帶拿年度專輯", text: "電影《O Brother, Where Art Thou?》（霹靂高手）的原聲帶，收錄大量老派鄉村、藍草和福音歌曲，拿下葛萊美「年度專輯」，讓很多人重新認識這些老聲音。" },
      { year: 2010, lane: "country_pop", title: "Taylor Swift 年度專輯", text: "Taylor Swift 以鄉村流行專輯《Fearless》拿下葛萊美「年度專輯」和「最佳鄉村專輯」。" },
      { year: 2017, lane: "irish_traditional", title: "愛爾蘭風笛列入 UNESCO", text: "演奏 uilleann pipes（愛爾蘭風笛）的傳統，被列入聯合國教科文組織 UNESCO 的「人類非物質文化遺產代表作名錄」，是愛爾蘭第一個入選的項目。" },
      { year: 2021, lane: "sea_shanty", title: "TikTok 水手歌熱潮", text: "蘇格蘭歌手 Nathan Evans 在 TikTok 上唱的〈Wellerman〉爆紅，引發全球網友接力合唱水手歌。它的混音版後來登上英國單曲榜第一名。不過嚴格來說，〈Wellerman〉是一首敘事歌（ballad），不是工作時唱的號子。" },
      { year: 2025, lane: "country_pop", title: "Cowboy Carter 拿下年度專輯", text: "Beyoncé 的鄉村專輯《Cowboy Carter》拿下葛萊美「年度專輯」和「最佳鄉村專輯」，她是第一位拿下「最佳鄉村專輯」的黑人歌手。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "這一家的音樂很多根本沒有鼓，節奏是靠班卓琴、吉他和小提琴自己「彈」出來的。下面四段裡，只有最後一段是鼓，前三段請注意樂器本身怎麼打出拍子。",
    rhythms: [
      {
        id: "banjo_roll",
        term: "three-finger banjo roll",
        zh: "班卓琴三指滾奏",
        meaning: "右手的拇指、食指、中指戴上撥片，輪流撥不同的弦，彈出一串又快又連續、像水珠滾個不停的音。這種彈法不是 Earl Scruggs 發明的，但他把它練到出神入化，讓班卓琴從後面伴奏的配角變成能站出來獨奏的主角。這是藍草音樂最好認的聲音。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["1d750782-accb-4371-b857-fe30bf0443f4", "cf9212b8-5812-4a9f-890a-c5fbd6b4fabb"]
      },
      {
        id: "boom_chick",
        term: "boom-chick",
        zh: "咚—恰 伴奏",
        meaning: "吉他先撥一個低音（咚），再刷一下和弦（恰），接著換另一個低音（咚），再刷一下（恰），一直循環。低音通常落在第 1、3 拍，刷和弦落在第 2、4 拍。這是鄉村音樂最基本、最常見的伴奏方式，一把吉他就能同時撐起低音和節奏。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["339839c0-4e85-4586-b1ce-1bc667ba2655", "6dd5c40f-dfbc-4602-bf17-39e8f0543715"]
      },
      {
        id: "fiddle_reel",
        term: "reel",
        zh: "里爾舞曲",
        meaning: "reel 是愛爾蘭傳統音樂裡最常見的一種舞曲，每小節有兩個或四個大拍，旋律由一長串又快又平均的音組成，像一條停不下來的小溪。小提琴拉的時候還會加上很多小小的裝飾音，讓旋律聽起來閃閃發亮。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["ff3b95e4-1bc3-4713-abfb-e9dd36032e9f", "6ae33c54-a55d-4b28-9121-6c07b66de136"]
      },
      {
        id: "train_beat",
        term: "train beat",
        zh: "火車節奏",
        meaning: "鼓手拿鼓刷（一把細金屬絲做成的刷子）在小鼓上不停地刷，發出密密的「沙沙沙沙」，其中第 2、4 拍刷得特別重。聽起來就像火車輪子一節一節壓過鐵軌，一路往前開。很多鄉村歌曲都用它來表現「上路、出發」的感覺。",
        pattern: { bpm: 110, rows: { hat: "................", snare: "xxxxxxxxxxxxxxxx", kick: "x.......x......." }, caption: "中間的小鼓每一格都有，就是那串不停的「沙沙沙沙」；大鼓只在第 1、3 拍踩。這張表看不出輕重：實際上小鼓在第 2、4 拍（第 5 格和第 13 格）會打得特別重，像火車「喀噠、喀噠」的聲音。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["3b36d47d-1c31-41bc-a04a-48e7682c47c4", "3015e642-fb1f-4de8-9044-d213c686f013"]
      }
    ],
    genres: [
      {
        id: "old_time",
        name: "Old-time Music",
        zh: "老時代音樂",
        name_origin: "中文沒有固定的譯名，中文維基也沒有這個條目，這裡依字面翻成「老時代音樂」；台灣多半直接說 old-time。1920 年代唱片業把這類鄉下音樂叫做 hillbilly music（帶點嘲笑意味的「山地鄉巴佬音樂」），後來比較客氣的 old-time music（老時光的音樂）這個說法，慢慢變成演奏者和聽眾都愛用的名字。",
        one_liner: "像在山上老房子的門廊前，小提琴和班卓琴一起拉著同一段舞曲，讓大家踩著木地板跳舞。",
        born: [
          "Old-time 是美國阿帕拉契山區一帶流傳的鄉村音樂，主要是給人跳舞用的。它混合了英國、愛爾蘭等歐洲移民帶來的小提琴舞曲和民謠，以及非洲裔美國人的節奏、唱法和班卓琴。",
          "最典型的組合是「弦樂隊」（string band）：小提琴拉旋律，班卓琴一起彈，再加上吉他，有時還有曼陀林和低音樂器。這些音樂大多沒有寫成樂譜，是一代一代在家裡、在聚會上用耳朵學來的。"
        ],
        listen_for: [
          { title: "小提琴當主角", text: "小提琴是最重要的旋律樂器，一段舞曲常常反覆拉好幾遍，越拉越起勁。" },
          { title: "大家一起拉同一段", text: "小提琴和班卓琴通常同時演奏同一段旋律，像兩個人齊聲合唱，很少有人單獨跳出來獨奏。這是它和藍草最大的不同。" },
          { title: "往下敲的班卓琴", text: "班卓琴多用 clawhammer（爪錘式）彈法：手彎成爪子的形狀，用指甲背往下敲弦，再用拇指勾一下最短的那條弦，發出「噹—嗒噹、噹—嗒噹」的聲音。" },
          { title: "粗粗的、很有勁", text: "聲音不追求精緻，比較粗獷、樸素，但節奏一直往前推，讓人想跟著踏腳。" }
        ],
        story: [
          "1923 年，Atlanta 的唱片經銷商牽線，讓 Okeh 唱片的 Ralph Peer 幫 Fiddlin' John Carson 錄音。據說 Peer 一開始覺得他唱得很難聽，唱片原本只打算在當地賣，沒想到很快就賣光。唱片公司這才發現，南方鄉下的音樂也有很多人想買。",
          "幾十年後，城市裡的年輕人反過來迷上這些老唱片。1958 年，Mike Seeger、John Cohen、Tom Paley 在紐約組成 New Lost City Ramblers，認真重現 1920、30 年代唱片裡的弦樂隊聲音，不把它改得「好聽一點」，帶動了一波 old-time 復興。"
        ],
        descendants: "1940 年代，藍草從 old-time 長出來，兩者有很多一樣的曲子和樂器。它也是鄉村音樂的祖先之一，並深深影響了美國民謠復興。",
        prompt: "Appalachian old-time music, fiddle and clawhammer banjo duet, rhythmic driving dance tune, front porch, rustic, raw, instrumental, 110 bpm",
        prompt_zh: "阿帕拉契山區的 old-time 音樂／小提琴和爪錘式班卓琴二重奏／節奏一路往前推的舞曲／門廊前的感覺／鄉村、樸素／粗獷、不修飾／純演奏／每分鐘 110 拍",
        vocals: false,
        takes: [
          { id: "3b635ed6-0995-4b5e-8a4e-642544b14acd", duration: 29.8, bpm: 106.2, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "guitar", "banjo", "country", "folk"] },
          { id: "f826a050-ca93-489b-a005-0ff0afbff8ae", duration: 29.96, bpm: 107.3, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "banjo", "bluegrass"] }
        ]
      },
      {
        id: "bluegrass",
        name: "Bluegrass",
        zh: "藍草音樂",
        name_origin: "名字來自 Bill Monroe 的樂團 Blue Grass Boys（藍草男孩）。Monroe 來自美國 Kentucky 州，那裡的外號就是「藍草州」（Bluegrass State），因為當地有一種草叫 bluegrass。後來大家就把這個樂團開創的音樂叫做 bluegrass。",
        one_liner: "一群人站成一排，不用鼓、不插電，班卓琴像機關槍一樣滾動，每個人輪流站出來飆一段。",
        born: [
          "藍草在 1940 年代從 old-time 音樂發展出來。關鍵人物是 Bill Monroe（1911–1996），他從小彈曼陀林，1939 年帶著樂團 Blue Grass Boys 登上 Nashville 的廣播節目 Grand Ole Opry，常被稱為「藍草之父」。",
          "1945 年 12 月，年輕的班卓琴手 Earl Scruggs 加入樂團，再加上吉他手 Lester Flatt，樂團的聲音變得又快又亮。很多人認為，1945 到 1948 年這個陣容，就是藍草經典聲音的起點。"
        ],
        listen_for: [
          { title: "滾個不停的班卓琴", text: "班卓琴用三根手指快速輪流撥弦，一串音連續不斷地滾，這是藍草最好認的聲音。" },
          { title: "輪流獨奏", text: "樂手會輪流站出來演奏旋律、即興發揮，其他人在後面伴奏，像接力賽一棒接一棒。" },
          { title: "沒有鼓的節奏", text: "傳統藍草不用鼓。直立貝斯撥出「咚、咚」的低音，吉他刷節奏，曼陀林在反拍短短地「恰」一聲，就像在代替小鼓。" },
          { title: "高亢的和聲", text: "有唱歌的藍草，常是兩到四個人疊起來的和聲，最高的那個聲音又高又尖，被稱為「high lonesome sound」（高亢寂寞的聲音）。" }
        ],
        story: [
          "1948 年，Flatt 和 Scruggs 離開 Monroe，自己組團。1949 年 12 月，他們錄下班卓琴名曲〈Foggy Mountain Breakdown〉。",
          "將近二十年後，1967 年的電影《Bonnie and Clyde》（我倆沒有明天）在飛車追逐的場面用了這首曲子，讓它紅遍美國。他們趁這波熱潮重新錄了一個版本打進流行榜，這首曲子也在 1969 年替他們拿下葛萊美獎。"
        ],
        descendants: "Bill Monroe 的〈Blue Moon of Kentucky〉，1954 年被 Elvis Presley 翻唱，放在他第一張 Sun 唱片單曲的 B 面。2002 年，以老派鄉村和藍草為主的電影原聲帶《O Brother, Where Art Thou?》拿下葛萊美「年度專輯」，藍草歌手 Alison Krauss 和她的樂團那一晚也拿了好幾座獎。",
        prompt: "bluegrass, fast instrumental breakdown, three-finger banjo rolls, mandolin chop on the offbeat, flatpicked acoustic guitar, fiddle, upright bass, no drums, players taking turns soloing, 150 bpm",
        prompt_zh: "藍草音樂／快速的純演奏曲（breakdown，藍草裡讓樂手炫技的快歌）／班卓琴三指滾奏／曼陀林在反拍短促地刷和弦／用撥片彈的木吉他／小提琴／直立貝斯／沒有鼓／樂手輪流獨奏／每分鐘 150 拍",
        vocals: false,
        takes: [
          { id: "faab7ef4-ca8c-482e-a3ef-152d2f301302", duration: 29.88, bpm: 150.1, key: "D major", meter: "4/4", heard: ["instrumental", "no voice", "banjo", "guitar", "country", "folk", "bluegrass"] },
          { id: "8d5a4e4c-c94c-4e9f-bf8c-aee037ee4f0e", duration: 30, bpm: 150, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "banjo", "bluegrass"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "bluegrass",
          note: "這兩段只給了「bluegrass」一個字，結果只被分析模型標成 country 和 folk，速度是每分鐘約 127 到 137 拍。上面寫得很詳細的版本速度剛好是要求的 150 拍，其中一段被標出 bluegrass。這次寫得詳細的版本比較快，也比較接近藍草音樂該有的樣子。",
          takes: [
          { id: "4416c2fa-8359-4445-b228-f69ee84d4fef", duration: 29.28, bpm: 136.8, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "guitar", "country", "folk"] },
          { id: "55bd6214-6208-475c-ab16-bc176a8edba9", duration: 28.76, bpm: 127.4, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "guitar", "banjo", "country", "folk"] }
        ]
        }
      },
      {
        id: "irish_traditional",
        name: "Irish Traditional Music",
        zh: "愛爾蘭傳統音樂",
        name_origin: "中文沒有固定的譯名，中文維基也沒有這個名稱的獨立條目（相關內容在「愛爾蘭音樂」條目裡），這裡用描述性的譯名「愛爾蘭傳統音樂」。愛爾蘭人自己常簡稱它 trad。台灣有時也會籠統地叫它「凱爾特音樂」（Celtic music），但凱爾特音樂範圍更大，還包括蘇格蘭等地的音樂。",
        one_liner: "像走進一間熱鬧的酒館，角落一群人圍成一圈，小提琴、哨笛和風笛一首接一首拉個不停。",
        born: [
          "愛爾蘭傳統音樂主要是跳舞用的曲子，加上用愛爾蘭語或英語唱的老歌。很多曲子不知道是誰寫的，一代傳一代，靠耳朵學下來。20 世紀初，在芝加哥當警官的愛爾蘭移民 Francis O'Neill（1848–1936）收集出版了大量曲譜，對後來影響很大。",
          "最常見的演奏場合叫 session（愛爾蘭語 seisiún，即興聚會），樂手隨興坐在一起，一首接一首地演奏，旁邊常常根本沒人跳舞。以前很多地方的酒館不能有音樂表演，傳統音樂多半在家裡和舞廳演奏；據說現代這種在酒館裡的 session，是 1946 年一群愛爾蘭移民在倫敦的一間酒館開始的，後來才變成今天大家熟悉的景象。"
        ],
        listen_for: [
          { title: "舞曲的節拍", text: "最常見的 reel（里爾舞曲）是一串又快又平均的音；jig（吉格舞曲）則是「噠嗒嗒、噠嗒嗒」三個一組，像在蹦蹦跳。" },
          { title: "風笛和哨笛", text: "uilleann pipes（愛爾蘭風笛）聲音柔和、會持續發聲；tin whistle（錫口哨，一種便宜的小金屬笛子）聲音尖亮，像小鳥。" },
          { title: "手鼓 bodhrán", text: "bodhrán 是一面用木框蒙上羊皮的手鼓，用一根小棒子敲，發出「咚嗒嗒」的低沉節奏。" },
          { title: "大家一起拉同一段", text: "在 session 裡，大家通常同時演奏同一段旋律，再各自加一點小小的裝飾音，聽起來熱鬧又整齊。" }
        ],
        story: [
          "1951 年，一群音樂家成立 Comhaltas Ceoltóirí Éireann（愛爾蘭音樂家協會），想保存快要失傳的傳統音樂。1960 年代，受過古典訓練的作曲家 Seán Ó Riada 把傳統音樂搬上音樂會的舞台，他的樂團成員後來組成了著名的 The Chieftains。",
          "uilleann pipes 的風箱夾在演奏者的手肘和身體之間，靠手臂一壓一放來打氣，不用嘴吹。據說要真正學會它得花上 21 年。2017 年，這項演奏傳統被列入 UNESCO 的人類非物質文化遺產名錄。"
        ],
        descendants: "1994 年，舞蹈表演 Riverdance 讓愛爾蘭舞蹈和音樂紅遍全世界。愛爾蘭音樂也是美國 old-time 和藍草的重要祖先之一，很多小提琴曲是跟著移民一起漂洋過海的。",
        prompt: "Irish traditional music, lively pub session, reel, fiddle, tin whistle, uilleann pipes, bodhran frame drum, acoustic guitar, danceable, instrumental, 115 bpm",
        prompt_zh: "愛爾蘭傳統音樂／熱鬧的酒館即興聚會／里爾舞曲／小提琴／錫口哨／愛爾蘭風笛／bodhrán 框鼓／木吉他／可以跳舞／純演奏／每分鐘 115 拍",
        vocals: false,
        takes: [
          { id: "76af36ed-a0dc-4bf4-af4f-0577297d36c3", duration: 30.76, bpm: 116.7, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "bodhran", "folk", "country"] },
          { id: "d9a79284-2a08-4a6c-8d3b-4cca329f4447", duration: 30.76, bpm: 115.4, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "bodhran", "folk", "country"] }
        ]
      },
      {
        id: "folk_revival",
        name: "American Folk Revival",
        zh: "美國民謠復興",
        name_origin: "中文維基沒有這個條目，也沒有固定譯名，這裡依英文意思翻成「美國民謠復興」。revival 是「復興、重新流行」的意思：老民謠原本是鄉下人代代相傳的歌，1940 到 1960 年代被城市裡的年輕人重新拿出來唱，所以叫「復興」。",
        one_liner: "一個人、一把木吉他、一支口琴，用最簡單的方式，唱出對這個世界的想法。",
        born: [
          "1940 年代的紐約，歌手 Pete Seeger、Woody Guthrie 等人開始在城市裡唱鄉下的老民謠。1940 年，Guthrie 不滿收音機一直播〈God Bless America〉（天佑美國），寫下〈This Land Is Your Land〉（這片土地是你的土地）來回應。",
          "1950 年，Seeger 所在的團體 The Weavers 唱紅〈Goodnight, Irene〉，登上排行榜冠軍。但不久後，美國掀起懷疑共產黨的「紅色恐慌」，Seeger 被列入黑名單，樂團被電台和表演場地封殺，民謠只好退回紐約 Greenwich Village 和大學城的小咖啡館。"
        ],
        listen_for: [
          { title: "一人一吉他", text: "常常只有一個人唱歌，配上用手指撥的木吉他，聲音樸素、不加修飾。" },
          { title: "脖子上的口琴", text: "很多歌手把口琴架在脖子上，唱一段、吹一段，雙手同時彈吉他。" },
          { title: "歌詞最重要", text: "歌詞常在講故事或關心社會，例如反戰、爭取平等，這類歌叫 protest song（抗議歌曲）。" },
          { title: "大家一起唱", text: "副歌簡單好記，常常是寫來讓台下觀眾一起合唱的。" }
        ],
        story: [
          "1958 年，Kingston Trio 的〈Tom Dooley〉登上流行榜冠軍，民謠一下子變成大學生的流行音樂。1959 年 Newport 民謠音樂節開辦，Joan Baez、Bob Dylan 等新歌手陸續走紅。1963 年華盛頓大遊行（爭取黑人民權的大型集會），Baez、Dylan、Peter, Paul and Mary 等人都上台演唱，Baez 還帶著群眾一起唱〈We Shall Overcome〉。",
          "這股風潮也吹到了台灣。1970 年代，台灣年輕人流行彈吉他唱英文民謠。1975 年，楊弦在台北中山堂發表用余光中詩作譜成的歌，常被視為台灣「現代民歌」的起點；1976 年，李雙澤在淡江的西洋民謠演唱會上拿著一瓶可口可樂上台，質問大家為什麼不唱自己的歌，引發了後來的校園民歌風潮。"
        ],
        descendants: "1965 年 Bob Dylan 開始用電吉他，很多民謠歌手跟進，長出了 folk rock（民謠搖滾）。另一條路是「自己寫、自己唱」的創作歌手。今天的 Americana 也繼承了很多民謠的精神。",
        vocals: true,
        lyrics: "Walk with me down the dusty road, friend\nThere's a brand new day around the bend\nSing it loud in every town and hall\nA fair, fair share for one and all",
        lyrics_zh: "朋友，陪我走在塵土飛揚的路上，轉角就是嶄新的一天；在每個城鎮大聲唱出來：每個人都該得到公平的一份。（這是為這次示範另外寫的原創歌詞）",
        prompt: "American folk revival, early 1960s, solo singer with fingerpicked acoustic guitar and harmonica, plain earnest male voice, protest song, simple, sing-along",
        prompt_zh: "美國民謠復興／1960 年代初／一位歌手配上用手指撥的木吉他和口琴／樸素、真誠的男聲／抗議歌曲／簡單／適合大家一起唱",
        takes: [
          { id: "74c6da78-5d57-4b97-92a7-d339e11bea43", duration: 29.4, bpm: 101.3, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "country", "acoustic"] },
          { id: "ccc34d6c-5f4c-4fe0-872a-7b21d355796d", duration: 29.6, bpm: 105.5, key: "C major", meter: "4/4", heard: ["song", "male vocals", "guitar", "country", "acoustic"] }
        ]
      },
      {
        id: "honky_tonk",
        name: "Honky-tonk",
        zh: "酒館鄉村音樂",
        name_origin: "中文維基沒有這個條目，也沒有固定譯名，這裡依意思翻成「酒館鄉村音樂」；台灣多半直接說 honky-tonk。honky-tonk 原本是指美國南方播放鄉村音樂的小酒館，後來在那裡演奏的音樂也叫這個名字。這個字是怎麼來的沒人確定，目前找到最早的印刷紀錄是 1874 年的報紙。",
        one_liner: "像霓虹燈閃爍的小酒館裡，鋼棒吉他在哭，歌手用帶鼻音的嗓子唱著失戀和寂寞。",
        born: [
          "Honky-tonk 音樂在 1930 年代末到 1940 年代，從美國 Texas、Oklahoma 一帶的石油小鎮和酒館裡長出來，後來傳到加州，再透過 Nashville 紅遍全國。",
          "酒館裡人聲吵雜，原本的木吉他根本聽不見，所以樂手很早就開始用插電的樂器。1941 年 Ernest Tubb 的〈Walking the Floor Over You〉，常被認為幫這種風格定了型。據說 Tubb 也是第一個在 Grand Ole Opry 彈電吉他的人。"
        ],
        listen_for: [
          { title: "會哭的鋼棒吉他", text: "pedal steel guitar（踏板鋼棒吉他）的聲音滑上滑下，像在嘆氣、在哭，是 honky-tonk 最招牌的聲音。小提琴也常常和它搭配。" },
          { title: "帶鼻音的嗓子", text: "早期歌手唱得比較粗、帶濃濃的鼻音，聽起來很真、很心碎。" },
          { title: "好跳舞的節奏", text: "節奏簡單清楚，第 2、4 拍有乾脆的重拍，有時帶著一長一短的 shuffle 搖擺感，很適合在酒館跳雙人舞。" },
          { title: "失戀和寂寞", text: "歌詞多半在講工人階級的生活：失戀、孤單、借酒澆愁、想念離開的人。" }
        ],
        story: [
          "Honky-tonk 最有名的歌手是 Hank Williams。1949 年 6 月 11 日，他第一次登上 Grand Ole Opry，唱〈Lovesick Blues〉，觀眾一直叫他回來，據說連續安可了六次。可惜他在 1953 年就英年早逝。",
          "1952 年，Hank Thompson 唱紅了一首怪罪「酒館裡的女人」的歌。女歌手 Kitty Wells 用一首回嘴的歌〈It Wasn't God Who Made Honky Tonk Angels〉回應，結果衝上 Billboard 鄉村榜冠軍，成為第一首由女性獨唱歌手拿下這個冠軍的歌。"
        ],
        descendants: "Hank Williams 過世後，Nashville 的唱片公司轉向比較精緻的 Nashville sound（鄉村流行的前身）。但 honky-tonk 的粗獷精神沒有消失：加州 Bakersfield 的歌手繼續唱，1970 年代的亡命之徒鄉村也把它帶了回來。",
        vocals: true,
        lyrics: "Neon sign is flickering on the wall\nJukebox playing, I don't hear it at all\nSince you left, this old town's turned blue\nAnother lonesome night, just me missing you",
        lyrics_zh: "牆上的霓虹燈一閃一閃，點唱機在播歌我卻聽不見；你走了以後這座小鎮變得好憂鬱，又是一個只剩我想你的寂寞夜晚。（這是為這次示範另外寫的原創歌詞）",
        prompt: "1950s honky-tonk country, crying pedal steel guitar, fiddle, twangy electric guitar, shuffle beat, nasal heartbroken male vocal, barroom, 105 bpm",
        prompt_zh: "1950 年代的酒館鄉村音樂／像在哭的踏板鋼棒吉他／小提琴／聲音又亮又帶金屬味的電吉他／一長一短的搖擺節奏／帶鼻音、心碎的男聲／小酒館的氣氛／每分鐘 105 拍",
        takes: [
          { id: "952c056e-6f92-4dc6-b6cc-c92d95f4764a", duration: 29.2, bpm: 104, key: "A major", meter: "4/4", heard: ["song", "male vocals", "plucked string", "country", "1960s"] },
          { id: "0aa59d11-95c2-466a-8850-d96e56b157ce", duration: 29.88, bpm: 207.6, key: "E major", meter: "4/4", heard: ["song", "male vocals", "steel guitar", "country", "rock", "1950s"] }
        ]
      },
      {
        id: "outlaw_country",
        name: "Outlaw Country",
        zh: "亡命之徒鄉村",
        name_origin: "中文維基沒有這個條目，也沒有固定譯名，這裡依字面翻成「亡命之徒鄉村」；台灣多半直接說 outlaw country。outlaw 是「不守規矩的人、亡命之徒」，指這群歌手不聽唱片公司的話。名字的來源有兩種說法：一說來自 Waylon Jennings 1972 年唱的〈Ladies Love Outlaws〉（作者是 Lee Clayton），一說是 1973 年唱片公司的宣傳 Hazel Smith 開始這樣稱呼他們。",
        one_liner: "像一個留著長髮、開著破卡車的牛仔，用沙啞的嗓子唱著：我的人生我自己決定。",
        born: [
          "1960 年代的 Nashville，唱片公司掌控一切：歌手唱什麼歌、跟哪些樂手錄音、要加多少弦樂，都由製作人決定。Waylon Jennings 後來把那種錄音方式比喻成「工廠生產線」。",
          "1970 年代，Waylon Jennings 和 Willie Nelson 爭取到自己挑製作人和樂手的權利，也因此被叫做「outlaws」。Willie Nelson 在 1971 年離開 Nashville 回到 Texas，Austin 一帶的音樂人跟他一起，磨出這種比較粗獷的鄉村音樂。"
        ],
        listen_for: [
          { title: "粗啞的低沉嗓音", text: "歌聲不追求漂亮，常常沙啞、低沉，像在跟你講自己的故事。" },
          { title: "拿掉華麗包裝", text: "不要一大群弦樂和合聲，回到簡單的樂團編制，聲音比較生、比較直接。" },
          { title: "帶點搖滾味", text: "電吉他比較粗、比較有力，混進了搖滾和民謠的節奏感。" },
          { title: "咚—恰的低音", text: "低音和吉他常打出穩穩的「咚—恰、咚—恰」，像一台卡車一路往前開。" }
        ],
        story: [
          "1976 年，唱片公司 RCA 把 Waylon Jennings、Willie Nelson、Jessi Colter、Tompall Glaser 四人的歌集合起來，出了一張合輯，叫《Wanted! The Outlaws》（通緝！亡命之徒）。",
          "這張專輯成為史上第一張賣破一百萬張、拿到白金唱片認證的鄉村專輯。原本被唱片公司嫌「不聽話」的歌手，反而證明了自己最會賣。"
        ],
        descendants: "到了 1978 年，outlaw 已經變成一種被過度包裝的流行標籤，Waylon Jennings 甚至唱了一首歌，自嘲這股風潮「有點失控了」。1980 年代，Johnny Cash、Willie Nelson、Waylon Jennings、Kris Kristofferson 組成超級團體 The Highwaymen。它不服從主流的精神，也影響了後來的 alt-country 和 Americana。",
        vocals: true,
        lyrics: "Rolled out of town on a midnight wind\nDon't ask me, mister, where I've been\nGot an old guitar and a beat-up truck\nLiving my way and making my own luck",
        lyrics_zh: "趁著半夜的風離開小鎮，先生，別問我去過哪裡；我只有一把舊吉他和一台破卡車，照自己的方式過活，自己闖出好運。（這是為這次示範另外寫的原創歌詞）",
        prompt: "1970s outlaw country, Texas, rough gravelly baritone male vocal, gritty electric guitar, steady boom-chick bass, harmonica, rebellious, stripped-down, 110 bpm",
        prompt_zh: "1970 年代亡命之徒鄉村／Texas／粗糙沙啞的低沉男中音／粗獷的電吉他／穩定的「咚—恰」低音／口琴／叛逆／編制精簡、不加修飾／每分鐘 110 拍",
        takes: [
          { id: "c57aa7f0-b133-4d7a-917a-be5e05300c7f", duration: 29.32, bpm: 105.7, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "blues", "rock"] },
          { id: "157727e9-c989-4fa4-9dca-8ec98a7b5c21", duration: 30, bpm: 108.1, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "country", "blues", "rock"] }
        ]
      },
      {
        id: "americana",
        name: "Americana",
        zh: "美國根源音樂",
        name_origin: "中文維基沒有這個條目，也沒有固定譯名，這裡依意思翻成「美國根源音樂」；台灣多半直接說 Americana。Americana 原本的意思是「很有美國味道的東西」。用在音樂上，指的是把鄉村、民謠、藍調、靈魂樂、藍草、福音和搖滾混在一起的「根源音樂」（roots music，回到美國傳統音樂根部的音樂）。",
        one_liner: "像傍晚坐在農場的門廊上，木吉他、曼陀林和輕輕的鋼棒吉他，配上一男一女溫暖的和聲。",
        born: [
          "Americana 不是某一種固定的聲音，而是一把大傘。美國的 Americana 音樂協會在 2020 年這樣形容它：把鄉村、民謠、藍調、靈魂樂、藍草、福音和搖滾這些線，織成同一塊布。",
          "它的源頭之一是 1990 年前後的 alt-country（另類鄉村），一群聽龐克長大的年輕人回頭玩鄉村音樂。樂團 Uncle Tupelo 1990 年的專輯《No Depression》，常被認為是第一張 alt-country 專輯。1999 年，Americana 音樂協會成立。"
        ],
        listen_for: [
          { title: "木頭樂器為主", text: "木吉他、曼陀林、直立貝斯當主角，聲音溫暖、自然，有一種「土地的味道」。" },
          { title: "輕輕的鋼棒吉他", text: "常有踏板鋼棒吉他，但不像 honky-tonk 那麼哭哭啼啼，而是淡淡地在背景鋪著。" },
          { title: "用鼓刷的鼓", text: "如果有鼓，常用鼓刷輕輕地刷，不會蓋過歌聲。" },
          { title: "男女和聲", text: "很常聽到一男一女貼得很近的和聲，歌詞多在講家鄉、土地和回憶。" }
        ],
        story: [
          "Americana 一開始是一種電台的分類方式，用來播那些「太鄉村、進不了搖滾電台，又太粗、進不了主流鄉村電台」的歌。它到底是哪一家電台最早開始的，說法不一。",
          "2010 年，葛萊美獎第一次頒發「最佳 Americana 專輯」，得主是老牌樂手 Levon Helm 的《Electric Dirt》。2010 年代，Mumford & Sons、The Lumineers 等團體把這種帶著木吉他、班卓琴的聲音帶進了主流排行榜。"
        ],
        descendants: "Americana 本身就是很多支流匯合成的大河：它吸收了民謠復興、亡命之徒鄉村、鄉村搖滾和藍草的養分，今天仍有很多新歌手在這個標籤下創作。",
        vocals: true,
        lyrics: "Porch light glowing at the end of the lane\nSmell of the fields after summer rain\nWherever I wander, wherever I roam\nThat little light keeps calling me home",
        lyrics_zh: "小路盡頭的門廊燈亮著，夏天雨後飄著田野的味道；不管我流浪到哪裡，那盞小燈一直在呼喚我回家。（這是為這次示範另外寫的原創歌詞）",
        prompt: "Americana, roots music, warm acoustic guitar, mandolin, soft pedal steel, upright bass, brushed drums, close male and female harmony vocals, heartfelt, earthy, 95 bpm",
        prompt_zh: "Americana／根源音樂／溫暖的木吉他／曼陀林／輕柔的踏板鋼棒吉他／直立貝斯／用鼓刷打的鼓／貼得很近的男女和聲／真誠動人／樸實、有泥土味／每分鐘 95 拍",
        takes: [
          { id: "8891828b-b697-4ee9-9400-6942d6e7e65c", duration: 30.76, bpm: 187.5, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "guitar", "folk", "country", "pop", "acoustic"] },
          { id: "4fd5acbb-6dd5-4feb-a24b-a566d48679b3", duration: 30.76, bpm: 93.1, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "guitar", "banjo", "country", "folk", "acoustic"] }
        ]
      },
      {
        id: "singer_songwriter",
        name: "Singer-songwriter",
        zh: "創作歌手",
        name_origin: "中文維基的條目名稱是「創作歌手」，台灣也常說「創作型歌手」。意思就是「自己寫歌、自己唱」的歌手。用在曲風上，特別指 1960 年代末到 1970 年代那一批用鋼琴或木吉他、唱自己心事的歌手。singer-songwriter 這個英文詞大約從 1960 年代開始變得常用。",
        one_liner: "像在讀一個人的日記，只有一把吉他或一台鋼琴，歌手輕輕地把心事唱給你聽。",
        born: [
          "1960 年代的民謠復興，讓 Bob Dylan 這樣自己寫歌的歌手受到重視。到了 1960 年代末，一批歌手不再寫抗議社會的歌，而是轉向寫自己的感情和人生。",
          "1960 年代末，Leonard Cohen、Joni Mitchell 等人陸續發表第一張專輯；這股潮流的高峰，常被放在 1970 年代初。1970 年 James Taylor 的專輯《Sweet Baby James》和歌曲〈Fire and Rain〉，是這股潮流的代表之一。"
        ],
        listen_for: [
          { title: "一個聲音、一件樂器", text: "常常只有一個歌手，配上鋼琴或木吉他，偶爾加一點點其他樂器。" },
          { title: "像在講心事", text: "歌詞很私人，像日記或寫給某個人的信，這種寫法常被叫做 confessional（告白式的）。" },
          { title: "輕聲、貼近", text: "唱得很輕、很近，好像歌手就坐在你旁邊。" },
          { title: "溫暖的老錄音", text: "1970 年代用類比磁帶錄音，聲音聽起來溫暖、柔和，不會太亮太刺。" }
        ],
        story: [
          "1971 年，Carole King 發行專輯《Tapestry》。她原本是幫別人寫暢銷歌的幕後作曲家，這次自己彈鋼琴、自己唱。",
          "隔年的葛萊美獎，《Tapestry》一口氣拿下「年度專輯」「年度製作」「年度歌曲」等四座大獎，King 成為第一位拿下「年度歌曲」的女性。和《Tapestry》同樣在 1971 年，Joni Mitchell 的專輯《Blue》也發行了，常被樂評當作告白式創作歌手的經典。"
        ],
        descendants: "今天「自己寫、自己唱」已經非常普遍，從民謠、流行到獨立音樂，都有很多創作歌手。台灣的「創作歌手」一詞，也是在描述這種自己寫歌唱歌的音樂人。",
        vocals: true,
        lyrics: "I kept your letter in my winter coat\nRead it on the train, every word you wrote\nFunny how the years just slip away\nI still have so much I meant to say",
        lyrics_zh: "我把你的信放在冬天的大衣裡，在火車上一字一字地讀；說也奇怪，歲月就這樣溜走了，我還有好多話想對你說。（這是為這次示範另外寫的原創歌詞）",
        prompt: "1970s singer-songwriter, intimate and confessional, solo female voice with piano and gentle acoustic guitar, soft, personal, warm analog recording, 80 bpm",
        prompt_zh: "1970 年代創作歌手／親密、像在告白／一位女歌手配上鋼琴和輕柔的木吉他／柔和／很私人／溫暖的類比錄音／每分鐘 80 拍",
        takes: [
          { id: "2bbcc81d-adf5-4af0-9e0b-f5cfab9fb771", duration: 29.96, bpm: 65.2, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "piano"] },
          { id: "7103bf7e-432b-4764-b112-d7782e73bc51", duration: 29.8, bpm: 69.2, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "piano", "pop"] }
        ]
      },
      {
        id: "sea_shanty",
        name: "Sea Shanty",
        zh: "船夫號子",
        name_origin: "中文維基的條目名稱是「船夫號子」，「號子」是中文裡指勞動時一起喊唱的歌。這個詞在台灣不太常用，所以也有人叫它「水手歌」，或直接說 shanty。英文 shanty 這個字怎麼來的並不確定，常見的說法是來自法文 chanter（唱歌），但沒有被證實。",
        one_liner: "像一群水手在甲板上拉著粗繩子，帶頭的人唱一句，大家吼一句，一起用力！",
        born: [
          "船夫號子是以前大型商船上，水手一邊做粗重工作一邊唱的勞動歌。它在 19 世紀初的大西洋貿易航線上興起，興盛了大約五十年，1870 年代被認為是最高峰。",
          "它的來源很雜：有英國等地的水手吆喝聲，也有非裔美國人在碼頭搬貨時唱的勞動歌，還有陸地上流行的歌曲。"
        ],
        listen_for: [
          { title: "一人帶、大家接", text: "帶頭的 shantyman（號子手）先唱一句，可以自己即興編詞；其他水手再齊聲接唱，就是 call and response（一呼一應）。" },
          { title: "完全不用樂器", text: "通常是 a cappella（無伴奏）的人聲，頂多用踏腳和拍手打拍子。" },
          { title: "跟著工作的節奏", text: "拍子很穩、很有力，因為大家要在同一個時間點一起拉繩子或推動絞盤。" },
          { title: "粗獷的合唱", text: "唱的人不追求好聽，而是大聲、整齊、有氣勢，讓大家忘記工作的辛苦。" }
        ],
        story: [
          "不同的工作有不同的號子：拉繩子升帆的時候唱一種，繞著圓圈推動絞盤（capstan，用來拉起船錨的大轉盤）的時候又唱另一種。號子讓大家的力氣用在同一個時間點，也讓辛苦又無聊的工作比較好熬。",
          "19 世紀後期，蒸汽船和機器取代了人力，水手不再需要一邊拉繩子一邊唱歌，號子慢慢消失。後來靠著民俗學家把它們記錄下來，例如被稱為「最後的號子手」的 Stan Hugill，在 1961 年出版了一本重要的號子大全。"
        ],
        descendants: "2021 年初，蘇格蘭歌手 Nathan Evans 在 TikTok 上唱〈Wellerman〉爆紅，全世界網友接力加入合唱，混音版還登上英國單曲榜冠軍。有趣的是，嚴格來說〈Wellerman〉是一首來自紐西蘭、講捕鯨船的敘事歌，並不是真正在工作時唱的號子。",
        vocals: true,
        lyrics: "[Solo] Oh, the gulls are crying and the tide runs fast\n[All] Pull, lads, pull together!\n[Solo] There's salt on my lips and a flag on the mast\n[All] Pull, lads, through the stormy weather!",
        lyrics_zh: "（獨唱）海鷗在叫，潮水跑得飛快！（合唱）兄弟們，一起拉！（獨唱）嘴唇沾滿鹽巴，桅杆上旗子飄揚！（合唱）兄弟們，拉過這場暴風雨！（這是為這次示範另外寫的原創歌詞）",
        prompt: "sea shanty, a cappella group of men singing, call and response between a solo shantyman and the crew chorus, foot stomps and handclaps, rowdy, work song on a sailing ship, 100 bpm",
        prompt_zh: "船夫號子／一群男人無伴奏合唱／號子手獨唱和船員合唱一呼一應／踏腳和拍手／吵吵鬧鬧、很有氣勢／帆船上的勞動歌／每分鐘 100 拍",
        takes: [
          { id: "d3520205-1da7-4620-ad1e-db353d5d33f8", duration: 29.16, bpm: 102.8, key: "Bb major", meter: "4/4", heard: ["song", "male vocals"] },
          { id: "fa48c965-295b-4577-8599-7832c179b778", duration: 29.6, bpm: 100.8, key: "F major", meter: "4/4", heard: ["song", "male vocals", "percussion"] }
        ]
      },
      {
        id: "country_pop",
        name: "Country Pop",
        zh: "鄉村流行樂",
        name_origin: "中文維基的條目名稱是「鄉村流行樂」，台灣也常說「鄉村流行」。名字就是字面意思：鄉村音樂（country）加上流行音樂（pop），目標是讓鄉村歌曲也能打進流行排行榜。",
        one_liner: "像夏天搖下車窗、開在鄉間小路上，副歌一下就記住，忍不住跟著大聲唱。",
        born: [
          "鄉村流行的源頭是 1950 年代後期的 Nashville sound（納許維爾之聲）。當時搖滾樂搶走了很多年輕聽眾，鄉村唱片越賣越差。RCA 唱片的 Chet Atkins、Decca 唱片的 Owen Bradley 等製作人想出一個辦法：把鄉村音樂變得更精緻、更像流行歌。",
          "他們拿掉小提琴、鋼棒吉他和濃濃的鼻音，換上成群的弦樂、柔和的和聲和圓滑的唱法。Patsy Cline、Jim Reeves 都是這種聲音的大明星。"
        ],
        listen_for: [
          { title: "超好記的副歌", text: "副歌簡單、旋律很抓耳，聽兩次就能跟著唱，跟流行歌一樣。" },
          { title: "鄉村味的點綴", text: "明亮的木吉他刷奏、偶爾冒出來的班卓琴，提醒你這是鄉村音樂。" },
          { title: "精緻的錄音", text: "鼓很大聲、很整齊，整體聲音乾淨亮麗，是為電台播放打造的。" },
          { title: "一點點鄉村腔", text: "歌手唱法偏流行，但尾音帶一點 twang（鄉村腔）。歌詞常講小鎮、夏天、卡車和初戀。" }
        ],
        story: [
          "1970 年代，John Denver 的〈Take Me Home, Country Roads〉在 1971 年打進流行榜第 2 名；1990 年代，Garth Brooks 和 Shania Twain 讓鄉村流行賣出驚人的數字。2006 年，Taylor Swift 以鄉村歌手身分出道，2010 年靠《Fearless》拿下葛萊美「年度專輯」。",
          "什麼才算「鄉村」，一直有人在吵。2019 年，Lil Nas X 混合饒舌和鄉村的〈Old Town Road〉被 Billboard 從鄉村榜拿掉，理由是「鄉村元素不夠」，引起很大的爭議，這首歌後來在流行榜連續 19 週拿下冠軍。2025 年，Beyoncé 的《Cowboy Carter》拿下葛萊美「年度專輯」，她也是第一位拿下「最佳鄉村專輯」的黑人歌手。"
        ],
        descendants: "2010 年代出現了 bro-country（兄弟鄉村，歌詞常講卡車、派對和啤酒的派對風格），也有越來越多鄉村流行歌混入嘻哈的節奏和唱法。",
        pattern: { bpm: 105, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x......." }, caption: "這是流行歌和搖滾最基本的鼓：hi-hat 平均地打，大鼓在第 1、3 拍，小鼓在第 2、4 拍，形成「咚—啪—咚—啪」。鄉村流行的鼓大多就是這種又穩又大聲的流行鼓，鄉村味則來自上面的木吉他、班卓琴和唱腔。" },
        vocals: true,
        lyrics: "Back roads, windows down, summer in the air\nRadio's on, wind is in my hair\nWe were seventeen, singing out of tune\nChasing fireflies under a small-town moon",
        lyrics_zh: "鄉間小路、搖下車窗，空氣裡都是夏天；收音機開著，風吹亂我的頭髮。那年我們十七歲，五音不全地唱著歌，在小鎮的月光下追著螢火蟲。（這是為這次示範另外寫的原創歌詞）",
        prompt: "contemporary country pop, 2010s Nashville, polished radio production, bright acoustic guitar strum, banjo accents, big drums, catchy sing-along chorus, sweet female vocal with slight twang, 105 bpm",
        prompt_zh: "當代鄉村流行／2010 年代的 Nashville／為電台打造的精緻製作／明亮的木吉他刷奏／點綴用的班卓琴／大聲的鼓／好記、適合跟著唱的副歌／甜美、帶一點鄉村腔的女聲／每分鐘 105 拍",
        takes: [
          { id: "921001f7-8ec9-4831-b8e6-1a5b606b1f6d", duration: 29.44, bpm: 105.1, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "keyboard", "Christmas / holiday", "pop"] },
          { id: "76733430-4d6e-475e-9b69-391dc5dc639f", duration: 30.2, bpm: 105.8, key: "Bb major", meter: "4/4", heard: ["song", "vocals", "plucked string", "pop"] }
        ]
      }
    ],
    pairs: [
      { a: "old_time", b: "bluegrass", difference: "兩個都有小提琴和班卓琴，第一耳很像。請注意有沒有人「站出來獨奏」：old-time 是大家一起拉同一段旋律，班卓琴用往下敲的 clawhammer 彈法，聲音比較粗、比較樸素；藍草是樂手輪流獨奏、互相炫技，班卓琴用三根手指快速滾奏，速度通常更快、更亮。" },
      { a: "old_time", b: "irish_traditional", difference: "兩個都以小提琴舞曲為主，連很多曲子都是親戚。請注意其他樂器：愛爾蘭傳統音樂常有哨笛、愛爾蘭風笛和 bodhrán 手鼓；old-time 則是班卓琴的「噹噹」聲，帶著美國南方山區的味道。" },
      { a: "folk_revival", b: "singer_songwriter", difference: "兩個都常是一個人配一把吉他。請注意歌詞在講誰：民謠復興的歌常在講社會、講大家，副歌簡單、讓觀眾一起唱；創作歌手的歌在講自己的心事，像日記，唱得更輕、更私人，也常改用鋼琴伴奏。" },
      { a: "honky_tonk", b: "outlaw_country", difference: "兩個都粗獷、都有鄉村味。honky-tonk 是 1940、50 年代的酒館音樂，鋼棒吉他哭得很明顯，歌手帶濃濃鼻音唱失戀；outlaw country 是 1970 年代的「叛逆版」，嗓音更沙啞低沉，電吉他帶搖滾味，歌詞常在講自由、上路、不服從。" },
      { a: "country_pop", b: "americana", difference: "請注意聲音是「亮麗」還是「樸實」。鄉村流行的鼓又大又整齊，副歌超好記，錄音乾淨亮麗，目標是打進排行榜；Americana 以木頭樂器為主，鼓用鼓刷輕輕刷，男女和聲溫暖自然，比較不在乎是不是流行。" }
    ]
  }
;
