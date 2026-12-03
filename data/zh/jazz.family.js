// Data for the genre listening guide: the jazz family (index.html renders whatever is in window.FAMILIES).
// Story text drafted and web-checked by a research agent on 2026-12-02, written for junior-high readers
// (no music background). Important claims were checked against at least two sources; single-source or
// disputed claims are worded with hedges such as "reportedly" or "the usual story is that".
// `prompt` is the exact style string sent to Suno. `takes`, `clips` and `compare.note` hold placeholders
// (__TAKES__ / __LOOP__ / __NOTE__) that a script fills in later with clip ids and analysis results.
// Drum grids (`pattern`) are omitted for most genres on purpose: jazz timekeeping lives on the ride cymbal
// with a swung triplet feel, which the 16-step hat/snare/kick grid cannot show honestly.
(window.FAMILIES = window.FAMILIES || {}).jazz =
  {
    id: "jazz",
    name: "爵士",
    en: "Jazz",
    tagline: "一邊演奏一邊「現場編曲」、走路都會搖擺起來的音樂",
    intro: [
      "爵士樂是一大家子的音樂。它們的共同點有兩個：一是即興，樂手常常不是照譜演奏，而是當場編出新的旋律；二是搖擺感（swing），節奏聽起來一長一短、一顛一顛的，讓人忍不住想點頭。",
      "故事要從 1900 年前後的美國 New Orleans（紐奧良，美國南方的港口城市）說起。這裡的非裔美國人社群把藍調（blues，一種唱出生活苦悶的歌）、拉格泰姆鋼琴曲、街頭銅管樂隊的進行曲和教會詩歌混在一起，慢慢長出了最早的爵士樂。",
      "1920 年代，爵士樂跟著樂手北上到 Chicago 和 New York。1930 年代，十幾個人組成的大樂團把它變成全美國最紅的跳舞音樂，那個時代叫「搖擺年代」。1940 年代，一群年輕樂手覺得跳舞音樂不夠過癮，把爵士變得又快又難，變成要坐下來專心聽的藝術。",
      "之後爵士樂像大樹一樣分枝：有人讓它變冷靜（cool jazz），有人讓它更熱、更有教會味（hard bop），有人把和弦減到只剩一兩個（modal jazz），有人乾脆連固定的拍子和和弦都丟掉（free jazz）。1970 年前後，爵士樂插上電，和搖滾、放克（funk，一種很重節奏的黑人舞曲）結合；再後來又長出輕柔好入耳的 smooth jazz。這一頁的十種曲風，就是這棵家族樹上的十根枝幹。"
    ],
    terms: [
      { term: "improvisation", zh: "即興", explain: "不看譜，當場想出旋律來演奏。就像跟朋友聊天，你不會先寫好講稿，而是想到什麼就說什麼，但還是要接得上對方的話。" },
      { term: "swing", zh: "搖擺感", explain: "爵士樂特有的節奏感覺：本來平均的「答答答答」，被彈成一長一短的「答—搭、答—搭」，像走路時一跛一跛又很帥的步伐。swing 也是 1930 年代一種曲風的名字。" },
      { term: "syncopation", zh: "切分音", explain: "故意把重音放在「不該重」的地方，例如拍子和拍子之間。聽起來像踩空一步，會讓人嚇一跳又覺得很有趣。" },
      { term: "chord", zh: "和弦", explain: "好幾個音同時彈出來，組成一個「聲音的顏色」，有的聽起來開心，有的聽起來憂鬱。一首歌的和弦一個換一個，就像故事的場景一幕換一幕。" },
      { term: "solo", zh: "獨奏", explain: "樂團裡輪到某一個人當主角，其他人退到後面伴奏。爵士樂手常一個接一個輪流 solo，每個人都即興表演一段。" },
      { term: "big band", zh: "大樂團", explain: "十幾個人的爵士樂團，分成小號組、長號組、薩克斯風組和節奏組，像一支分好幾個小隊的球隊。" },
      { term: "combo", zh: "小編制樂團", explain: "三到六個人左右的小樂團。人少，每個人都有很多機會 solo，也更方便即興。" },
      { term: "rhythm section", zh: "節奏組", explain: "樂團裡負責打底的那幾個人，通常是鋼琴、低音提琴、鼓（早期還有斑鳩琴或吉他）。他們像房子的地基，讓前面吹奏的人放心表演。" },
      { term: "double bass", zh: "低音提琴", explain: "比人還高的大提琴，要站著拉或用手指撥。爵士樂手大多用手指「撥」它，發出「噗、噗」的低音。也叫 upright bass。" },
      { term: "ride cymbal", zh: "疊音鈸", explain: "鼓組裡一片很大的銅鈸，敲下去會「叮——」地拖長。爵士鼓手主要靠它打出「叮、叮叮、叮、叮叮」的搖擺節奏，就像整個樂團的時鐘。" },
      { term: "mute", zh: "弱音器", explain: "塞在小號喇叭口的小東西，會讓聲音變小、變悶，或變得像在講悄悄話。Miles Davis 常用一種叫 Harmon mute 的弱音器，聲音細細的、有點寂寞。" },
      { term: "mode", zh: "調式", explain: "一組「這首歌可以用的音」，像一盒蠟筆。不同的調式像不同顏色組合的蠟筆盒，畫出來的感覺就不一樣。modal jazz 就是用一盒蠟筆畫很久，而不是一直換盒子。" }
    ],
    lanes: [
      { id: "blues", label: "Blues（藍調，祖先之一）", start: 1900, parent: null },
      { id: "ragtime", label: "Ragtime", start: 1895, parent: null },
      { id: "dixieland", label: "New Orleans／Dixieland", start: 1910, parent: "ragtime" },
      { id: "swing", label: "Swing", start: 1930, parent: "dixieland" },
      { id: "bebop", label: "Bebop", start: 1941, parent: "swing" },
      { id: "cool_jazz", label: "Cool Jazz", start: 1949, parent: "bebop" },
      { id: "hard_bop", label: "Hard Bop", start: 1954, parent: "bebop" },
      { id: "modal_jazz", label: "Modal Jazz", start: 1958, parent: "hard_bop" },
      { id: "free_jazz", label: "Free Jazz", start: 1959, parent: "bebop" },
      { id: "jazz_fusion", label: "Jazz Fusion", start: 1969, parent: "modal_jazz" },
      { id: "smooth_jazz", label: "Smooth Jazz", start: 1975, parent: "jazz_fusion" }
    ],
    timeline: [
      { year: 1899, lane: "ragtime", title: "〈Maple Leaf Rag〉出版", text: "Scott Joplin 出版鋼琴曲〈Maple Leaf Rag〉（楓葉拉格），大受歡迎，影響了之後很多 ragtime 作曲家。" },
      { year: 1917, lane: "dixieland", title: "常被稱為第一張爵士唱片", text: "來自 New Orleans 的白人樂團 Original Dixieland Jass Band 在紐約錄下〈Livery Stable Blues〉，一般認為這是第一張發行的爵士唱片。（「哪一張才算第一」仍有爭論，也有人指出最早把爵士帶上唱片的是白人樂手，而不是發明它的黑人樂手。）那時候「爵士」還拼成 jass，同一年稍晚才改成 jazz。" },
      { year: 1925, lane: "dixieland", title: "Louis Armstrong 的 Hot Five", text: "小號手 Louis Armstrong 在 Chicago 帶著 Hot Five 樂團開始錄音。他精彩的個人 solo，讓爵士從「大家一起即興」慢慢走向「一個人站出來獨奏」。" },
      { year: 1932, lane: "swing", title: "「沒有搖擺就沒意思」", text: "Duke Ellington 樂團錄下〈It Don't Mean a Thing (If It Ain't Got That Swing)〉（沒有搖擺就沒意思）。常見的說法是，這首歌讓 swing 這個字流行起來。" },
      { year: 1935, lane: "swing", title: "搖擺年代開跑", text: "單簧管手 Benny Goodman 的大樂團在洛杉磯 Palomar 舞廳演出，年輕人瘋狂跳舞。這件事常被當作「搖擺年代」的起點。" },
      { year: 1938, lane: "swing", title: "爵士進了 Carnegie Hall", text: "1 月 16 日，Benny Goodman 樂團在紐約的古典音樂殿堂 Carnegie Hall（卡內基音樂廳）開音樂會。台上有黑人和白人樂手一起演奏，在種族隔離還很普遍的年代非常難得。" },
      { year: 1940, lane: "bebop", title: "Minton's 的深夜即興", text: "紐約 Harlem 區的 Minton's Playhouse 請來 Teddy Hill 當經理，鋼琴手 Thelonious Monk、鼓手 Kenny Clarke 等人在這裡駐場。樂手下班後常來這裡即興比試，bebop 的新玩法在這種場合慢慢成形。" },
      { year: 1945, lane: "bebop", title: "Parker 與 Gillespie 合作錄音", text: "中音薩克斯風手 Charlie Parker 和小號手 Dizzy Gillespie 錄下〈Salt Peanuts〉〈Shaw 'Nuff〉等曲子，是 bebop 最有名的早期錄音。" },
      { year: 1949, lane: "cool_jazz", title: "九重奏的冷靜聲音", text: "Miles Davis 帶著一個九人樂團，在 1949 到 1950 年間錄了三次音，用上法國號、低音號這些爵士少見的樂器。這些錄音在 1957 年集結成專輯《Birth of the Cool》（酷派的誕生）。" },
      { year: 1958, lane: "hard_bop", title: "〈Moanin'〉", text: "鼓手 Art Blakey 的 Jazz Messengers 錄下〈Moanin'〉，曲子像教會裡牧師喊一句、會眾回一句，成為 hard bop 的代表作。" },
      { year: 1959, lane: "modal_jazz", title: "《Kind of Blue》", text: "Miles Davis 發行專輯《Kind of Blue》。2019 年它在美國拿到五白金（代表 500 萬張），是史上最暢銷的爵士專輯之一。" },
      { year: 1959, lane: "free_jazz", title: "Ornette Coleman 震撼紐約", text: "中音薩克斯風手 Ornette Coleman 在紐約 Five Spot 俱樂部駐場演出。有的樂手罵他亂吹，作曲家 Leonard Bernstein 卻大力稱讚，整個爵士圈吵成一團。" },
      { year: 1970, lane: "jazz_fusion", title: "《Bitches Brew》", text: "Miles Davis 發行用電子樂器、搖滾節奏錄成的專輯《Bitches Brew》。它後來成為 Miles Davis 第一張金唱片（1976 年，代表 50 萬張），是 jazz fusion 的里程碑。" },
      { year: 1976, lane: "smooth_jazz", title: "爵士吉他手登上榜首", text: "吉他手 George Benson 的專輯《Breezin'》衝上美國 Billboard 專輯榜第一名。這種好聽、柔和的爵士，後來發展成 smooth jazz。" },
      { year: 1976, lane: "ragtime", title: "Scott Joplin 得普立茲獎", text: "1973 年的電影《The Sting》（刺激）用 Scott Joplin 的曲子當配樂，讓 ragtime 重新紅起來。1976 年，普立茲獎頒給已過世 59 年的 Joplin 一個特別獎，表揚他對美國音樂的貢獻。" },
      { year: 2023, lane: "swing", title: "爵士歌手拿下最佳新人", text: "來自紐約 Bronx 的 23 歲爵士歌手 Samara Joy 拿下葛萊美「最佳新人」，是 2011 年 Esperanza Spalding 之後，第一位得到這個獎的爵士歌手。她在大學時愛上 Ella Fitzgerald、Sarah Vaughan 這些前輩爵士女歌手的唱片，也因為在 TikTok 上傳唱歌影片而累積了不少年輕聽眾。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "爵士樂的節奏不靠大鼓「咚咚咚」，而是靠疊音鈸、低音提琴和鋼琴左手一起撐起來。先聽懂這四種聲音，後面的曲風就容易分辨了。",
    rhythms: [
      {
        id: "swing_ride",
        term: "swing ride pattern",
        zh: "疊音鈸搖擺節奏",
        meaning: "爵士鼓手最招牌的聲音：右手在疊音鈸上打出「叮、叮叮、叮、叮叮」（英文常寫成 ding, ding-a-ding），中間那兩下「叮叮」是一長一短的搖擺感；左腳同時在第 2、4 拍把腳踏鈸踩合，發出短短的「喳」。它不像電子舞曲靠大鼓帶路，而是靠這片銅鈸當整個樂團的時鐘。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["a0d69b5a-a490-4da5-9d93-8a36b815dd84", "49ea2348-1917-4e8e-8fa3-b8d5e68722a2"]
      },
      {
        id: "walking_bass",
        term: "walking bass",
        zh: "走路低音",
        meaning: "低音提琴每一拍撥一個音，「噗、噗、噗、噗」，一步一步往上或往下走，就像有人穩穩地在散步。它一邊走，一邊把和弦裡的音串起來，告訴大家現在走到哪一個和弦了。swing、bebop、hard bop 都靠它打底。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["6419898d-73c0-47eb-88f2-2f4a0f341d25", "f1a48cd1-8044-49a3-ba29-8a41ef7c49fc"]
      },
      {
        id: "brushes",
        term: "brushes",
        zh: "鼓刷",
        meaning: "鼓手不用鼓棒，改用一把細鐵絲做成的刷子，在小鼓的鼓皮上畫圈、來回刷，發出「沙——沙——」像掃地或下小雨的聲音。它很輕、很柔，最常用在慢歌（ballad），cool jazz 也很愛用。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["4fd1f6cb-e854-47b2-9d30-215ecd555a6f", "d368e4dc-a5af-4ffb-a0fa-8dcdee64e166"]
      },
      {
        id: "stride_piano",
        term: "stride piano",
        zh: "跨步鋼琴",
        meaning: "鋼琴左手的招牌動作：第 1、3 拍先彈一個很低的低音，第 2、4 拍再跳到中間彈一個和弦，聽起來是「蹦—恰、蹦—恰」（oom-pah）。左手一直在鍵盤上大步跳來跳去，所以叫 stride（跨大步）。ragtime 就是用這種左手，1920 年代紐約的 stride 鋼琴手又把它彈得更自由、更即興。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["0eeee89a-69e8-4dae-88e1-407a5498d565", "4fc24079-eab7-470f-bf94-caf131f7188e"]
      }
    ],
    genres: [
      {
        id: "ragtime",
        name: "Ragtime",
        zh: "拉格泰姆",
        name_origin: "「拉格泰姆」是英文 Ragtime 的音譯，中文也有人叫它「散拍音樂」。這個字最早在 1896 年出現在文字紀錄中。來源有兩種說法：一說來自當時叫做「rags」的跳舞聚會；另一說是因為它的右手旋律節奏「破破爛爛」（ragged）、重音老是錯開。",
        one_liner: "左手像穩穩踏步的進行曲，右手旋律卻老是「踩空」搶拍，又俏皮又熱鬧。",
        born: [
          "Ragtime 在 1890 年代誕生於美國中西部和南方的非裔美國人社群，Missouri 州的 St. Louis 一帶特別重要。它其實比爵士樂還早一點，常被看作爵士樂的「前輩」。",
          "Ragtime 主要是鋼琴曲，而且大多是作曲家先寫好、印成樂譜賣給大家回家彈，不像後來的爵士那麼重視即興。它的骨架借自當時很流行的軍樂進行曲（例如 John Philip Sousa 的作品），再加上來自非洲音樂傳統的切分節奏。"
        ],
        listen_for: [
          { title: "左手蹦恰蹦恰", text: "左手第 1、3 拍彈低音，第 2、4 拍彈和弦，像進行曲一樣穩穩地「蹦—恰、蹦—恰」。" },
          { title: "右手搶拍", text: "右手旋律的重音常常落在拍子和拍子中間，這就是切分音，聽起來一跳一跳、很俏皮。" },
          { title: "只有一台鋼琴", text: "最典型的 ragtime 只有一個人彈鋼琴，沒有鼓、沒有樂團。" },
          { title: "節拍很平均", text: "跟後來的爵士比，ragtime 的節奏比較「方正」，沒有那麼明顯的一長一短搖擺感。" }
        ],
        story: [
          "最有名的 ragtime 作曲家是 Scott Joplin。他 1899 年出版的〈Maple Leaf Rag〉大受歡迎。他還在樂譜上提醒大家：彈 ragtime 不要彈太快，彈快永遠是不對的。他甚至寫了一部歌劇《Treemonisha》，1911 年自費出版了鋼琴伴唱譜。可惜他生前只在 1915 年辦過一場沒有布景、由他自己彈鋼琴的簡陋試演，反應冷淡。這部歌劇被遺忘了好幾十年，直到 1970 年才重新被發現；他原本寫的管弦樂編曲則已經失傳。",
          "Joplin 在 1917 年過世。1973 年，電影《The Sting》（刺激）用他的〈The Entertainer〉等曲子當配樂，還拿下奧斯卡獎，ragtime 一下子又紅了起來。1976 年，普立茲獎頒給 Joplin 一個特別獎，表揚他對美國音樂的貢獻。"
        ],
        descendants: "Ragtime 的鋼琴技巧在 1920、30 年代的紐約變成更自由、更即興的 stride piano（跨步鋼琴），代表人物有 James P. Johnson；他的〈Carolina Shout〉成了當時鋼琴手互相比試的考題。ragtime 的切分節奏也被早期 New Orleans 爵士吸收。",
        bpm_range: [80, 110],
        vocals: false,
        prompt: "ragtime, 1900s, solo upright piano, syncopated right-hand melody over steady oom-pah left hand, jaunty, saloon piano, 100 bpm",
        prompt_zh: "ragtime／1900 年代／一台直立式鋼琴獨奏／右手彈搶拍的切分旋律，左手穩穩地「蹦—恰」伴奏／輕快俏皮／像老西部酒館裡的鋼琴／每分鐘 100 拍",
        takes: [
          { id: "a65619da-74c0-4d90-855b-8efcc287dafe", duration: 30, bpm: 200.1, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "Christmas / holiday", "jazz"] },
          { id: "55245772-ee3b-4338-ab0d-6c37abb3f438", duration: 30.52, bpm: 196.9, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] }
        ]
      },
      {
        id: "dixieland",
        name: "Dixieland",
        zh: "迪克西蘭",
        name_origin: "中文維基條目叫「迪克西蘭」，是音譯；台灣也常說「迪克西蘭爵士」或「紐奧良爵士」。Dixie 是美國南方的暱稱，Dixieland 就是「南方之地」。這個名字其實是 1940、50 年代喜歡老爵士的人才廣泛拿來稱呼早期爵士的。因為它會讓人聯想到美國南方種族隔離的年代，有些人比較喜歡說「傳統爵士」（traditional jazz）或「New Orleans 爵士」。",
        one_liner: "小號、單簧管、長號三支樂器同時即興，像三個人搶著講話卻又句句接得上，熱鬧得像遊行。",
        born: [
          "最早的爵士樂在 1900 年前後的 New Orleans 誕生。這座港口城市混居著非裔、法裔、西班牙裔和各地移民，街頭常有銅管樂隊遊行。很多人認為，城裡的 Congo Square（剛果廣場）也是源頭之一：在奴隸制度時期，被奴役的非洲人星期天會聚在這裡唱歌、打鼓、跳舞。",
          "樂手們把藍調、ragtime、銅管進行曲和教會詩歌混在一起，用小號（或短號）、單簧管、長號，加上斑鳩琴、低音號（tuba）或低音提琴、鼓，做出一種熱鬧又自由的新音樂。早期的短號手 Buddy Bolden 常被當作第一批爵士樂手的代表。"
        ],
        listen_for: [
          { title: "三支樂器一起即興", text: "小號吹主旋律，單簧管在上面高高地繞來繞去，長號在下面低低地應和，三條線同時進行，這叫集體即興（collective improvisation）。" },
          { title: "長號的滑音", text: "長號常常「嗚——」地一路滑上滑下，聽起來很搞笑、很有精神。" },
          { title: "斑鳩琴和低音號", text: "節奏組常有斑鳩琴「鏘、鏘」地刷和弦，加上低音號「噗、噗」吹出低音。" },
          { title: "兩拍的進行曲感", text: "很多曲子有種「一、二、一、二」的進行曲感覺，像遊行隊伍邊走邊吹。" }
        ],
        story: [
          "1917 年，來自 New Orleans 的白人樂團 Original Dixieland Jass Band 在紐約錄下〈Livery Stable Blues〉，一般認為這是史上第一張發行的爵士唱片，結果意外大賣。不過，也有人提醒：發明這種音樂的主要是黑人樂手，第一個上唱片的卻是白人樂團。",
          "1920 年代，New Orleans 出身的小號手 Louis Armstrong 在 Chicago 錄下一系列 Hot Five 唱片。他的獨奏又亮又有感情，讓爵士從「大家一起即興」走向「一個人站出來 solo」，影響了之後所有的爵士樂手。"
        ],
        descendants: "New Orleans 爵士在 1920 年代傳到 Chicago 和 New York，樂團越變越大，就成了 1930 年代的 swing。1940 年代末，有一群人不喜歡新潮的 bebop，又把老式的 Dixieland 找回來，掀起一波「復古熱」。直到今天，New Orleans 街頭還聽得到這種音樂。",
        bpm_range: [110, 200],
        vocals: false,
        prompt: "Dixieland jazz, 1920s New Orleans, collective improvisation, trumpet lead, clarinet weaving above, trombone slides, banjo, tuba, lively two-beat feel, bright tempo",
        prompt_zh: "Dixieland 爵士／1920 年代的 New Orleans／集體即興／小號帶主旋律／單簧管在上面繞來繞去／長號的滑音／斑鳩琴／低音號／活潑的兩拍感／明亮輕快的速度",
        takes: [
          { id: "f713dfbf-e487-4609-953d-417e07a88044", duration: 30.76, bpm: 191.5, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "brass", "jazz"] },
          { id: "e7328047-730f-43dd-89ed-8739e4411ec1", duration: 30.76, bpm: 191.5, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "brass", "jazz", "electronic"] }
        ]
      },
      {
        id: "swing",
        name: "Swing",
        zh: "搖擺樂",
        name_origin: "Swing 的意思是「搖擺」，指的正是爵士樂那種一長一短、讓身體想晃起來的節奏感。常見的說法是，Duke Ellington 1932 年的歌〈It Don't Mean a Thing (If It Ain't Got That Swing)〉讓這個字流行起來，幾年後它就成了一整個時代的音樂名稱。",
        one_liner: "十幾個人的大樂團一起吹，銅管和薩克斯風你一句我一句，整個舞廳的人都跳起來。",
        born: [
          "Swing 在 1930 年代前半成形，大約從 1935 到 1946 年，是美國最主流的流行音樂。那時候的年輕人週末就去大舞廳，跟著大樂團跳 Lindy Hop 這種又甩又轉的雙人舞。",
          "它是從 1920 年代的爵士樂團慢慢變大而來的。在 Kansas City（堪薩斯城），Count Basie 等樂團喜歡用一小段反覆的旋律（riff）一來一往地堆出氣氛；在紐約，Duke Ellington、Chick Webb 等樂團也各自走紅。"
        ],
        listen_for: [
          { title: "大樂團對話", text: "小號組、長號組、薩克斯風組輪流吹短短的句子，像在互相喊話（call and response）。" },
          { title: "走路低音", text: "低音提琴每拍撥一個音，「噗、噗、噗、噗」穩穩地往前走，這就是 walking bass。" },
          { title: "一長一短", text: "節奏是明顯的一長一短，鼓手在疊音鈸或腳踏鈸上打出「叮、叮叮」的搖擺感。" },
          { title: "輪流 solo", text: "樂團合奏一段之後，常讓單簧管、小號或薩克斯風站起來即興獨奏一段。" }
        ],
        story: [
          "1935 年，單簧管手 Benny Goodman 的樂團在洛杉磯 Palomar 舞廳演出，台下年輕人瘋狂跳舞，他因此被叫做「搖擺之王」。1938 年 1 月 16 日，他把爵士帶進紐約的古典音樂殿堂 Carnegie Hall，台上還有 Teddy Wilson、Lionel Hampton 等黑人樂手。在那個黑人白人常被分開的年代，這是很勇敢的一步。",
          "搖擺年代後來為什麼退燒？原因不只一個：第二次世界大戰讓樂團很難巡迴；1942 年美國樂手工會發起罷錄，一年多不能進錄音室；1944 年政府又對「可以跳舞的夜店」課 30% 的稅。大樂團越來越養不起，人們的焦點也慢慢轉向歌手。"
        ],
        descendants: "搖擺年代結束後，大樂團變少，一部分樂手轉向小編制、又快又難的 bebop；另一部分改組成人數較少、節奏更強的小樂團（jump swing）。今天的 swing dance（搖擺舞）社團，跳的大多還是這個年代的音樂。",
        bpm_range: [120, 200],
        vocals: false,
        prompt: "1930s swing, big band, brass and saxophone sections trading riffs, walking bass, ride cymbal swing rhythm, dance hall, energetic, 150 bpm",
        prompt_zh: "1930 年代 swing／大樂團／銅管組和薩克斯風組輪流丟出反覆的短句／走路低音／疊音鈸打出搖擺節奏／像大舞廳／充滿活力／每分鐘 150 拍",
        takes: [
          { id: "b947aca0-9b90-4663-bff1-a0acf0284e82", duration: 30.76, bpm: 147.3, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice"] },
          { id: "6f405df7-7162-48ef-b46e-e5c6f7a9caad", duration: 30.76, bpm: 150, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz", "blues"] }
        ]
      },
      {
        id: "bebop",
        name: "Bebop",
        zh: "咆勃爵士樂",
        name_origin: "「咆勃」是 bebop 的音譯，也常簡稱 bop。這個字來自爵士歌手即興「亂唱」時用的無意義音節（scat，像「嘟比嘟巴」那樣），模仿那種又快又跳的旋律。有趣的是，bebop 最重要的人物 Charlie Parker 自己從來不用這個詞。",
        one_liner: "快到讓人喘不過氣的旋律，像爵士樂手在比賽誰的手指最快、腦袋最靈活。",
        born: [
          "Bebop 在 1940 年代初到中期的紐約 Harlem 區誕生。一群年輕樂手常在夜裡聚到 Minton's Playhouse、Monroe's Uptown House 這些小俱樂部即興到半夜。",
          "主要人物有中音薩克斯風手 Charlie Parker、小號手 Dizzy Gillespie、鋼琴手 Thelonious Monk 和 Bud Powell、鼓手 Kenny Clarke。他們把速度加快、把和弦變複雜，讓即興變成高難度的挑戰。"
        ],
        listen_for: [
          { title: "超快的速度", text: "很多曲子快到沒辦法跳舞，薩克斯風和小號常一起吹一段又快又彎的主旋律。" },
          { title: "炫技的 solo", text: "主旋律吹完後，每個人輪流即興，一口氣吹出一大串音符，像在走鋼索。" },
          { title: "疊音鈸當時鐘", text: "鼓手把打拍子的工作交給疊音鈸，大鼓只偶爾「碰！」地丟一下，樂手叫它「丟炸彈」。" },
          { title: "小樂團", text: "通常只有四、五個人，鋼琴手一邊彈一邊「插話」似地點和弦伴奏（comping）。" }
        ],
        story: [
          "Bebop 跟 swing 最大的不同是：swing 是讓人跳舞的，bebop 是讓人坐下來仔細聽的，常被說成「給樂手聽的音樂」。因為不用顧慮跳舞的人，樂手可以盡情加快、盡情炫技。",
          "可惜的是，1942 到 1944 年剛好碰上美國樂手工會罷錄，bebop 剛誕生的那幾年幾乎沒有錄音留下來。直到 1945 年，Parker 和 Gillespie 才錄下〈Salt Peanuts〉〈Shaw 'Nuff〉〈Hot House〉等代表作。"
        ],
        descendants: "Bebop 是「現代爵士」的起點。後來的 cool jazz、hard bop 都是從它分出去的；它的和弦和即興方法，到今天仍是學爵士的人必修的基本功。",
        bpm_range: [180, 320],
        vocals: false,
        prompt: "bebop, 1940s, small combo, very fast alto saxophone and trumpet unison melody, virtuosic improvised solo, walking upright bass, ride cymbal, piano comping, 240 bpm",
        prompt_zh: "bebop／1940 年代／小編制樂團／中音薩克斯風和小號齊奏一段非常快的旋律／炫技的即興獨奏／低音提琴走路低音／疊音鈸／鋼琴點和弦伴奏（comping）／每分鐘 240 拍",
        takes: [
          { id: "60bd676b-cf7d-4872-9b5c-16ba76dd124d", duration: 30.6, bpm: 130.1, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz", "electronic"] },
          { id: "ab2e6112-63ed-48c6-bfa6-6e2712f1b4f2", duration: 30.76, bpm: 125.4, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "trumpet", "jazz", "electro swing"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "bebop",
          note: "這兩段只給了「bebop」一個字，量到的速度大約每分鐘 180 拍。上面寫得很詳細的版本明明要求 240 拍，量到的卻只有 125 到 130 拍，其中一段還被聽出電子搖擺（electro swing）的味道。四段都只被標成 jazz。這次是「只給名稱」的版本比較接近咆勃爵士的快速度：提示詞寫得多，不保證每一項都會照做。",
          takes: [
          { id: "e9ec8e84-3431-46df-933c-004dbe35bd7e", duration: 30.76, bpm: 179.3, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] },
          { id: "fc873d11-3ba4-4e74-9c6c-992eabcd820f", duration: 30.76, bpm: 180.5, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] }
        ]
        }
      },
      {
        id: "cool_jazz",
        name: "Cool Jazz",
        zh: "冷爵士樂",
        name_origin: "中文維基叫「冷爵士樂」，也有人叫「酷派爵士」。cool 在這裡不是「冷冰冰」，而是「冷靜、不激動、很酷」。據說「cool」這個標籤是在 1953 年前後，因為 Capitol 唱片公司一張叫《Cool and Quiet》的合輯才流行起來。",
        one_liner: "像在下雨的午後窩在咖啡廳，樂手輕輕地吹、慢慢地彈，一點也不急。",
        born: [
          "Cool jazz 在 1940 年代末到 1950 年代初，從 bebop 和大樂團音樂發展出來。有些樂手覺得 bebop 太快、太激烈，想做出比較輕、比較放鬆、編排更細緻的爵士。",
          "最重要的起點是 Miles Davis 在 1949 到 1950 年帶的九人樂團，他們用了法國號、低音號、上低音薩克斯風這些少見的樂器，聲音柔和又飽滿。這些錄音後來在 1957 年集結成專輯《Birth of the Cool》（酷派的誕生）。"
        ],
        listen_for: [
          { title: "音量小、不激動", text: "樂手吹得很輕，很少尖叫式的高音，整體像在小聲聊天。" },
          { title: "柔和的音色", text: "常聽到加了弱音器的小號，或低沉溫和的上低音薩克斯風。" },
          { title: "鼓刷沙沙聲", text: "鼓手常用鼓刷在小鼓上「沙——沙——」地刷，取代響亮的鼓棒。" },
          { title: "留白", text: "音符比 bebop 少很多，句子和句子之間會留一點空，讓音樂有呼吸的空間。" }
        ],
        story: [
          "Cool jazz 在美國西岸的加州特別流行，所以也常被叫做「West Coast jazz」（西岸爵士）。上低音薩克斯風手 Gerry Mulligan 和小號手 Chet Baker 在 1952 年組了一個沒有鋼琴的四重奏，用兩支管樂器互相纏繞代替鋼琴，聲音非常清爽。",
          "1959 年，Dave Brubeck 四重奏的專輯《Time Out》裡有一首〈Take Five〉，由薩克斯風手 Paul Desmond 寫成，用的是很少見的「一小節五拍」。《Time Out》常被說是第一張賣破百萬張的爵士專輯。"
        ],
        descendants: "Cool jazz 那種輕柔的感覺，影響了 1960 年代從巴西紅到全世界的 bossa nova（巴薩諾瓦），例如薩克斯風手 Stan Getz 就錄過不少 bossa nova。它的留白和冷靜，也影響了後來的 modal jazz。",
        bpm_range: [90, 160],
        vocals: false,
        prompt: "cool jazz, 1950s West Coast, relaxed and soft, muted trumpet, baritone saxophone, brushed drums, gentle upright bass, understated, spacious, 110 bpm",
        prompt_zh: "cool jazz／1950 年代美國西岸／放鬆又柔和／加了弱音器的小號／上低音薩克斯風／用鼓刷打的鼓／溫和的低音提琴／低調、不張揚／空間感、留白多／每分鐘 110 拍",
        takes: [
          { id: "b586f72c-9d6b-45e2-9de2-da1636cc39c7", duration: 30.76, bpm: 106.8, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] },
          { id: "cbef1e63-08ea-462d-9ebc-793abff4c187", duration: 30.76, bpm: 109.3, key: "D minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "cool jazz",
          note: "這兩段只給了「cool jazz」兩個字，量到的速度大約每分鐘 120 到 124 拍。上面寫得很詳細的版本量到 107 到 109 拍，比較慢、比較鬆。四段都只被分析模型標成 jazz，沒有更細的分類，所以「酷不酷」要靠你自己聽：注意音量是不是比較輕、有沒有留很多空白。",
          takes: [
          { id: "c7940ba2-09fb-40b8-bad2-5b388a835d64", duration: 30.76, bpm: 119.9, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] },
          { id: "9612590d-686e-46d4-b712-92f42e32c906", duration: 30.76, bpm: 123.6, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] }
        ]
        }
      },
      {
        id: "hard_bop",
        name: "Hard Bop",
        zh: "硬博普樂",
        name_origin: "中文維基叫「硬博普樂」，「博普」就是 bop（bebop）的音譯；台灣多半直接說英文 Hard Bop。這個名字是 1950 年代中期記者和唱片公司開始用的。hard（硬）是相對於 cool 而言：它更用力、更熱血，也更有藍調和教會的味道。",
        one_liner: "像星期天的教會遇上深夜的爵士俱樂部，又藍調、又熱情，讓人想跟著拍手。",
        born: [
          "Hard bop 在 1950 年代中期的美國誕生，是 bebop 的延伸。它加進了藍調、黑人教會的福音音樂（gospel）和節奏藍調（R&B）的味道。有些樂評認為，它是對西岸那種冷靜 cool jazz 的反擊。",
          "最常被提起的源頭是鼓手 Art Blakey 和鋼琴手 Horace Silver 在 1954、55 年左右一起帶領的 Jazz Messengers（爵士信差）。Silver 1956 年離團後，樂團由 Blakey 帶領了好幾十年，培養出一代又一代的年輕樂手。"
        ],
        listen_for: [
          { title: "藍調和教會味", text: "旋律常帶著藍調的「哭腔」，有時像教會裡一呼一應的唱詩。" },
          { title: "薩克斯風加小號", text: "前排通常是次中音薩克斯風和小號，一起吹主旋律，再輪流 solo。" },
          { title: "鋼琴的短句", text: "鋼琴常重複彈一小段很有律動的句子（riff），讓人想跟著點頭。" },
          { title: "鼓很有勁", text: "鼓手打得比 cool jazz 用力得多，一路推著大家往前衝。" }
        ],
        story: [
          "1958 年，Jazz Messengers 錄下鋼琴手 Bobby Timmons 寫的〈Moanin'〉。主旋律一句問、一句答，像教會裡牧師喊、會眾回「阿們」，成了 Art Blakey 一生最受歡迎的曲子。",
          "1964 年，小號手 Lee Morgan 的專輯《The Sidewinder》打進美國 Billboard 專輯榜第 25 名，成為 Blue Note 唱片公司賣得最好的唱片。常見的說法是，這張唱片幫一度經營困難的 Blue Note 渡過難關。"
        ],
        descendants: "Hard bop 後來長出更重律動、常用電風琴的 soul jazz（靈魂爵士）。1980 年代，小號手 Wynton Marsalis 帶頭讓這種傳統爵士重新受到重視。",
        bpm_range: [110, 240],
        vocals: false,
        prompt: "hard bop, late 1950s, bluesy and gospel-tinged, tenor saxophone and trumpet front line, funky piano riff, driving swing drums, upright bass, soulful, 140 bpm",
        prompt_zh: "hard bop／1950 年代後期／有藍調和教會福音的味道／次中音薩克斯風和小號站前排／很有律動的鋼琴短句／一路往前推的搖擺鼓／低音提琴／充滿感情／每分鐘 140 拍",
        takes: [
          { id: "d6c37d79-91ed-4497-bb56-16ed31aa53c3", duration: 30.76, bpm: 137.1, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "saxophone", "jazz"] },
          { id: "68a9979c-bdf4-437e-adce-b933314bc514", duration: 30.76, bpm: 135.2, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "jazz"] }
        ]
      },
      {
        id: "modal_jazz",
        name: "Modal Jazz",
        zh: "莫達爾爵士樂",
        name_origin: "中文維基條目名稱是音譯的「莫達爾爵士樂」，內文也叫它「調式爵士」，後者比較容易懂。modal 是 mode（調式）的形容詞：這種爵士不再一直換和弦，而是在同一個調式（同一盒「可以用的音」）裡停留很久，讓樂手慢慢發揮。",
        one_liner: "和弦好幾十秒都不換，像在一片安靜的湖上划船，讓旋律自己慢慢漂。",
        born: [
          "Modal jazz 在 1950 年代末出現。bebop 和 hard bop 的和弦換得又快又密，樂手 solo 時像在障礙賽中一路閃躲。有些樂手開始想：如果和弦很久才換一次，是不是能吹出更自由、更有旋律感的東西？",
          "Miles Davis 1958 年的〈Milestones〉和 1959 年的專輯《Kind of Blue》是最重要的起點。參與的樂手包括薩克斯風手 John Coltrane 和 Cannonball Adderley、鋼琴手 Bill Evans。"
        ],
        listen_for: [
          { title: "和弦很少換", text: "同一個和弦一停就是好幾小節，背景聽起來像在原地輕輕搖晃。" },
          { title: "安靜、像冥想", text: "速度常常不快，氣氛冷靜、神祕，有點像在發呆或沉思。" },
          { title: "長長的旋律線", text: "因為不用一直閃避和弦，solo 可以慢慢鋪陳，像在講一個長長的故事。" },
          { title: "低音提琴先開口", text: "有些曲子由低音提琴彈出主題，其他樂器再輕輕回應。" }
        ],
        story: [
          "《Kind of Blue》在 1959 年 3 月和 4 月分兩天錄完。Miles Davis 幾乎沒讓大家排練，只事先給了簡單的草稿，很多樂手進錄音室時都還不太知道要錄什麼。",
          "專輯第一首〈So What〉整首只用兩個調式：先 16 小節，換到高半音的調式 8 小節，再回來 8 小節。巧的是，第一個調式用的剛好全是鋼琴的白鍵；第二個整組往上移半音，七個音裡有五個變成黑鍵。這張專輯 2019 年在美國拿到五白金，是史上最暢銷的爵士專輯之一。"
        ],
        descendants: "1960 年代，John Coltrane 的四重奏把 modal jazz 推得更深更強烈；鋼琴手 Herbie Hancock、McCoy Tyner 和薩克斯風手 Wayne Shorter 也延續了這條路。它的「少換和弦、多留空間」，後來也影響了 jazz fusion。",
        bpm_range: [90, 150],
        vocals: false,
        prompt: "modal jazz, 1959, slow and spacious, muted trumpet melody over a static two-chord vamp, piano, upright bass, soft ride cymbal, meditative, 100 bpm",
        prompt_zh: "modal jazz／1959 年／緩慢、空間感大／加了弱音器的小號吹旋律，底下是兩個和弦一直原地反覆／鋼琴／低音提琴／輕柔的疊音鈸／像冥想一樣／每分鐘 100 拍",
        takes: [
          { id: "12472a37-dc37-4709-b0f4-24f3f3f39704", duration: 30.76, bpm: 63.5, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "piano", "flugelhorn", "jazz", "smooth jazz", "pre 1950", "nostalgic"] },
          { id: "2304ccef-ae0a-4bb5-8b6c-867a80627a80", duration: 30.76, bpm: 120, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "flugelhorn", "jazz"] }
        ]
      },
      {
        id: "free_jazz",
        name: "Free Jazz",
        zh: "自由爵士樂",
        name_origin: "名字就是字面意思：free（自由）。它把爵士的規則一條一條拿掉：不一定有固定的和弦、不一定有穩定的拍子，大家一起自由地即興。這個名字來自 Ornette Coleman 1961 年的專輯《Free Jazz》。",
        one_liner: "像一群人同時大聲說話、尖叫、大笑，一開始很嚇人，仔細聽卻發現大家其實在互相回應。",
        born: [
          "Free jazz 在 1950 年代末到 1960 年代初出現。一些樂手覺得固定的拍子、固定的和弦進行太綁手綁腳，決定把它們丟掉。",
          "最重要的開路人是中音薩克斯風手 Ornette Coleman。他 1959 年的專輯《The Shape of Jazz to Come》（未來爵士的樣貌）和同年在紐約 Five Spot 俱樂部的演出，讓整個爵士圈吵翻天：有的樂手說他根本是亂吹，作曲家 Leonard Bernstein 卻大力稱讚他。"
        ],
        listen_for: [
          { title: "沒有固定拍子", text: "很難跟著打拍子，鼓手不是在「數拍子」，而是像在潑灑聲音。" },
          { title: "尖叫的薩克斯風", text: "薩克斯風常吹出尖銳、沙啞、像在嘶吼的聲音，故意不「好聽」。" },
          { title: "大家一起即興", text: "很多人同時即興，沒有誰是主角，像一團聲音的漩渦。" },
          { title: "拉奏的低音提琴", text: "低音提琴有時不用撥的，而是用弓「拉」出長長的、嗚咽般的聲音。" }
        ],
        story: [
          "1961 年，Ornette Coleman 發行專輯《Free Jazz: A Collective Improvisation》（自由爵士：集體即興）。他找來兩組四重奏同時演奏，一組放在左聲道、一組放在右聲道，一起即興。這張專輯的名字，後來就成了這種音樂的名稱。",
          "據說 Coleman 早年因為買不起金屬薩克斯風，吹的是一支白色的塑膠薩克斯風。很多樂評也把 free jazz 和 1960 年代美國黑人爭取平等權利的民權運動連在一起，認為「自由」不只是音樂上的自由。"
        ],
        descendants: "鋼琴手 Cecil Taylor、薩克斯風手 Albert Ayler、Sun Ra 的樂團，以及晚期的 John Coltrane，都把 free jazz 推往不同的方向。它後來影響了前衛音樂、實驗搖滾和噪音音樂。",
        vocals: false,
        prompt: "free jazz, 1960s, no fixed chords and no steady beat, wild squealing saxophones, collective improvisation, frantic drums, bowed double bass, chaotic, intense",
        prompt_zh: "free jazz／1960 年代／沒有固定的和弦，也沒有穩定的拍子／狂野、尖叫般的薩克斯風／集體即興／瘋狂的鼓／用弓拉奏的低音提琴／混亂／強烈",
        takes: [
          { id: "0a9c616a-cb9f-42f6-af8f-e4246ac27071", duration: 29.2, bpm: 146.9, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "jazz"] },
          { id: "f79f5a38-7c69-41c6-8791-dc0ae8043f59", duration: 29.8, bpm: 146.5, key: "F minor", meter: "4/4", heard: ["instrumental", "no voice", "jazz"] }
        ]
      },
      {
        id: "jazz_fusion",
        name: "Jazz Fusion",
        zh: "融合爵士樂",
        name_origin: "fusion 是「融合」的意思，指爵士樂和搖滾、放克、節奏藍調融合在一起。也常叫 jazz-rock（爵士搖滾）。台灣多半直接說 fusion 或「融合爵士」。",
        one_liner: "爵士樂插上電：電吉他嘶吼、電鋼琴閃爍，鼓打得像搖滾樂，但即興的精神還在。",
        born: [
          "Jazz fusion 在 1960 年代末出現。那時候搖滾樂和放克正紅，有些爵士樂手開始把電吉他、電鋼琴、電貝斯、合成器（用電路做出聲音的鍵盤樂器）搬進爵士樂。",
          "Miles Davis 又是關鍵人物。他 1969 年的《In a Silent Way》常被看作他的第一張 fusion 專輯；1969 年 8 月錄音、1970 年 3 月發行的《Bitches Brew》幾乎丟掉了 swing 節奏，改用搖滾式的鼓和電貝斯的律動。"
        ],
        listen_for: [
          { title: "電子樂器", text: "電鋼琴「叮叮」的閃亮音色、加了破音的電吉他，還有合成器的 solo。" },
          { title: "搖滾式的鼓", text: "鼓不再是「叮、叮叮」的搖擺，而是像搖滾樂那樣在第 2、4 拍重重打小鼓，而且常常很複雜。" },
          { title: "放克的低音", text: "電貝斯彈出跳來跳去、很有彈性的低音，讓人想跟著扭。" },
          { title: "超強技巧", text: "樂手常常炫技，一段 solo 又快又長，有時還會用很怪的拍子。" }
        ],
        story: [
          "《Bitches Brew》在 1976 年拿到金唱片（50 萬張），到 2003 年累積賣出一百萬張，讓很多原本聽搖滾的年輕人也開始聽爵士。當年跟 Miles Davis 合作過的樂手，後來各自組了重要的 fusion 樂團：John McLaughlin 的 Mahavishnu Orchestra、Joe Zawinul 和 Wayne Shorter 的 Weather Report、Chick Corea 的 Return to Forever。",
          "鋼琴手 Herbie Hancock 1973 年的專輯《Head Hunters》加進大量放克，打進美國 Billboard 專輯榜第 13 名，有一段時間是史上最暢銷的爵士專輯。"
        ],
        descendants: "到了 1980 年代初，很多 fusion 被更柔和、更適合電台播放的 smooth jazz 吸收。fusion 的技巧和電子音色，也影響了前衛搖滾和後來的爵士樂手。",
        bpm_range: [90, 140],
        vocals: false,
        prompt: "jazz fusion, 1970s, electric piano, distorted electric guitar, funky electric bass, complex rock drumming, synthesizer solo, virtuosic, 120 bpm",
        prompt_zh: "jazz fusion／1970 年代／電鋼琴／加了破音的電吉他／很放克的電貝斯／複雜的搖滾式鼓法／合成器獨奏／技巧高超／每分鐘 120 拍",
        takes: [
          { id: "93f93412-4c32-4774-8d0c-26c11934266e", duration: 30.76, bpm: 120, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "funk"] },
          { id: "de520375-02af-49b6-9548-8cd4f569344e", duration: 30.76, bpm: 120, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "jazz", "funk"] }
        ]
      },
      {
        id: "smooth_jazz",
        name: "Smooth Jazz",
        zh: "柔順爵士",
        name_origin: "中文維基叫「柔順爵士」，台灣也常聽到「輕爵士」的說法。smooth 是「滑順、柔和」的意思。據說這個名稱是 1980 年代後期，美國電台業者做聽眾調查時才定下來的。",
        one_liner: "像百貨公司或飯店大廳的背景音樂，薩克斯風溫柔地唱著旋律，一切都很舒服、很滑順。",
        born: [
          "Smooth jazz 從 1970 年代的 jazz fusion 發展出來，在 1980、90 年代最紅。它加進了節奏藍調、放克和流行歌的元素，重視好記好聽的旋律，而不是冒險的即興。",
          "早期常被提起的作品有：薩克斯風手 Grover Washington Jr. 1975 年的〈Mister Magic〉、吉他手 George Benson 1976 年的專輯《Breezin'》，以及 Grover Washington Jr. 和歌手 Bill Withers 1981 年合作的〈Just the Two of Us〉。"
        ],
        listen_for: [
          { title: "薩克斯風唱主角", text: "最常聽到高音薩克斯風或次中音薩克斯風，像人在唱歌一樣吹出溫柔的旋律；吉他也常當主角。" },
          { title: "速度不快", text: "大多是每分鐘 90 到 105 拍左右，輕鬆、不趕。" },
          { title: "整齊的電子節奏", text: "鼓常用鼓機或電腦編程，節奏乾淨、整齊、不搖擺，背後鋪著柔和的電鋼琴和弦。" },
          { title: "錄音很精緻", text: "聲音乾淨亮麗，沒有 free jazz 那種粗糙和衝突，聽起來像精心打磨過。" }
        ],
        story: [
          "1976 年，George Benson 的《Breezin'》登上美國 Billboard 專輯榜第一名，後來在美國賣出三白金。很多人第一次發現：爵士樂手也能拿下流行榜冠軍。",
          "最有名的 smooth jazz 樂手是吹高音薩克斯風的 Kenny G。他 1992 年的專輯《Breathless》在美國拿到 12 白金，常被說是史上最暢銷的演奏專輯（沒有人唱歌的專輯）。不過，很多爵士樂評覺得 smooth jazz 太安全、太像背景音樂，少了爵士該有的火花，所以它一直很有爭議。"
        ],
        descendants: "2000 年代起，美國許多 smooth jazz 電台陸續改播別的音樂。不過它的聲音沒有消失：2010 年代的網路曲風 vaporwave，就很愛把 1980 年代的 smooth jazz 放慢、剪碎，做成懷舊又夢幻的作品。",
        bpm_range: [90, 105],
        pattern: { bpm: 90, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.....x...x....." }, caption: "這是簡化的典型範例。跟 swing 最大的不同是：這裡的 hi-hat 平均地「次、次、次、次」，沒有一長一短的搖擺感；小鼓穩穩落在第 2、4 拍，像流行歌和 R&B 的節奏，整齊又放鬆。" },
        vocals: false,
        prompt: "smooth jazz, 1980s, mellow soprano saxophone melody, polished production, electric piano, soft drum machine groove, slick bass, relaxing, 90 bpm",
        prompt_zh: "smooth jazz／1980 年代／柔和的高音薩克斯風旋律／製作精緻亮麗／電鋼琴／輕柔的鼓機律動／滑順的低音／讓人放鬆／每分鐘 90 拍",
        takes: [
          { id: "744ff82f-2df1-49ec-92c5-6c289b96d0c9", duration: 30.76, bpm: 65.9, key: "Eb major", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "smooth jazz", "calm peaceful"] },
          { id: "9fc2db7a-0fe9-49cf-8739-c7424cc70006", duration: 30.76, bpm: 63.4, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "smooth jazz", "calm peaceful"] }
        ]
      }
    ],
    pairs: [
      { a: "swing", b: "bebop", difference: "請注意人數和速度。Swing 是十幾個人的大樂團，整組銅管、整組薩克斯風一起吹，速度適合跳舞。Bebop 通常只有四、五個人，速度快到很難跳舞，重點是一個人接一個人炫技 solo。" },
      { a: "cool_jazz", b: "hard_bop", difference: "兩個都是 1950 年代從 bebop 分出來的，但脾氣相反。Cool jazz 小聲、輕柔，常有弱音器小號和鼓刷，像在小聲聊天；Hard bop 用力、熱情，帶著藍調和教會的味道，鼓打得很有勁。" },
      { a: "bebop", b: "modal_jazz", difference: "請注意和弦換得多快。Bebop 的和弦又快又密，樂手一路閃躲、音符很多；Modal jazz 的和弦好幾小節才換一次，速度通常較慢，氣氛安靜，像在冥想。" },
      { a: "jazz_fusion", b: "smooth_jazz", difference: "兩個都用電子樂器，但請注意「刺激程度」。Jazz fusion 有破音電吉他、複雜的搖滾鼓和很長的炫技 solo，聽起來很刺激；Smooth jazz 節奏整齊、旋律溫柔好記，聽起來像舒服的背景音樂。" },
      { a: "ragtime", b: "dixieland", difference: "請注意有幾個人在演奏。Ragtime 通常只有一台鋼琴，而且大多照著寫好的樂譜彈；Dixieland 是一整個小樂團，小號、單簧管、長號同時即興，熱鬧得像遊行。" }
    ]
  }
;
