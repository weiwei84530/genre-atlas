// Data for the genre listening guide: the Metal family (rendered by index.html like edm.family.js).
// Drafted and web-checked by a research agent on 2026-12-02 for junior-high readers (no music background).
// `prompt` / `lyrics` are exact copies of the Suno request in lab/data/gen/manifest.*.json.
// `takes`, `clips` and `compare.note` hold __...__ placeholders that a script fills in later with clip ids,
// measured bpm/key/meter and analysis tags. Do not describe the clips here; they are not analysed yet.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat, . = rest.
(window.FAMILIES = window.FAMILIES || {}).metal =
  {
    id: "metal",
    name: "金屬",
    en: "Metal",
    tagline: "把電吉他開到最大聲、最破、最重的音樂",
    intro: [
      "金屬樂（metal）是搖滾樂家族裡最大聲、最重的一支。它的共同點是：電吉他的聲音被故意弄得又粗又破（distortion），鼓打得又重又密，整首歌聽起來像一面音牆朝你壓過來。歌迷聽到興奮處會跟著節奏用力點頭、甩頭髮，這叫 headbanging（甩頭）。",
      "故事要從 1960 年代末的英國和美國說起。當時的藍調搖滾和硬式搖滾（hard rock，比一般搖滾更大聲、更粗獷的搖滾）越玩越重。1970 年 2 月，英國工業城市 Birmingham（伯明罕）的樂團 Black Sabbath（黑色安息日）發行第一張專輯，一般被視為第一張真正的重金屬專輯。",
      "1970 年代後半，Judas Priest（猶太祭司）讓重金屬變得更快、更銳利，也帶起了皮衣、鉚釘這種經典打扮。1970 年代末到 1980 年代初，英國又冒出一大批新樂團，像 Iron Maiden（鐵娘子），被稱為「英國重金屬新浪潮」，讓金屬樂變得更有旋律、更像史詩。",
      "接下來，金屬樂像一棵大樹一樣不停分枝。有人追求更快（thrash），有人追求更兇、更黑暗（death、black），有人反過來追求超慢、超重（doom），有人走華麗派對路線（glam），有人寫奇幻史詩（power），有人比誰的技巧更複雜（progressive）。到了 1990 年代以後，金屬樂又和嘻哈、硬蕊龐克混在一起，長出 nu metal 和 metalcore。",
      "這一頁的十種曲風，就是這棵大樹上的十根枝幹。它們都很吵，但吵的方式完全不一樣。聽的時候，請特別注意三件事：速度有多快、主唱怎麼唱（唱、吼、還是尖叫），以及吉他和鼓是怎麼一起「轟」的。"
    ],
    terms: [
      { term: "distortion", zh: "破音／失真", explain: "故意把電吉他的聲音「弄破」，讓它變得又粗又沙、像在咆哮。原本乾淨的吉他聲，經過破音效果器或把音箱開到很大聲，就會變成金屬樂那種厚重的聲音。" },
      { term: "riff", zh: "重複樂句", explain: "一小段反覆出現、讓人一聽就記住的吉他句子，通常是整首歌的骨架。金屬樂迷常說「這首歌的 riff 好帥」，意思就是那段一直重複的吉他主題很有記憶點。" },
      { term: "power chord", zh: "強力和弦", explain: "只用兩、三個音組成的簡單和弦，聽起來不分快樂或悲傷，只有「很有力」的感覺。它特別適合配上破音，是金屬吉他手最常用的和弦。" },
      { term: "palm mute", zh: "悶音", explain: "吉他手用撥弦那隻手的手掌側邊，輕輕壓在琴弦靠近琴橋的地方再撥弦。聲音會變短、變悶，發出「恰、恰、恰」或「噔噔噔」的聲音，像引擎在低吼。" },
      { term: "down-tuning", zh: "降弦調音", explain: "把吉他弦轉鬆，讓整把吉他的音變得比平常更低。就像把一個人的說話聲調低，聽起來更沉、更重。很多金屬樂團都這樣做，有的甚至改用多一根低音弦的七弦吉他。" },
      { term: "tremolo picking", zh: "輪撥／快速撥弦", explain: "用撥片在同一個音上非常快地上下來回撥，讓一個音變成「嗒嗒嗒嗒嗒」一長串，聽起來像一陣細密的風暴。死亡金屬和黑金屬很常用。" },
      { term: "guitar solo", zh: "吉他獨奏", explain: "歌曲中間讓吉他手「站出來」表演的段落，其他樂器退到後面伴奏。金屬樂的吉他獨奏常常又快又炫，像在比賽誰的手指動得最快。" },
      { term: "double bass", zh: "雙大鼓", explain: "鼓手用兩個大鼓，或一個大鼓加上雙踏板，左右腳輪流踩。這樣就能踩出「咚咚咚咚咚咚」連續不停的大鼓聲，像機關槍一樣。" },
      { term: "blast beat", zh: "爆破鼓", explain: "一種極快的打鼓方式：大鼓和小鼓非常快地輪流打（或一起打），速度快到聽起來像一陣暴雨。它是死亡金屬和黑金屬的招牌。這個名字據說是英國樂團 Napalm Death 的鼓手 Mick Harris 取的。" },
      { term: "growl／scream", zh: "低吼／尖嘶", explain: "不是用一般的方式唱歌，而是用喉嚨發出很粗的聲音。growl 是又低又沉、像怪獸在吼；scream 是又高又尖、像在嘶喊。這需要練習特殊的發聲技巧，不是單純亂叫。" },
      { term: "breakdown", zh: "分解段", explain: "歌曲裡突然變慢、變重的段落，吉他用悶音「噔、噔、噔」地跟著大鼓一起重擊。在現場演出時，觀眾一聽到它就知道要開始激烈地跳動和推擠（mosh）。" },
      { term: "odd time signature", zh: "奇數拍號", explain: "大多數流行歌是一小節 4 拍，可以「1、2、3、4」一直數下去。奇數拍號是一小節 5 拍、7 拍這種比較少見的數法，聽起來會像「少一步」或「多一步」，讓人很難跟著拍手。" }
    ],
    lanes: [
      { id: "hard_rock", label: "Blues Rock／Hard Rock", start: 1967, parent: null },
      { id: "prog_rock", label: "Progressive Rock", start: 1969, parent: null },
      { id: "hardcore_punk", label: "Hardcore Punk", start: 1980, parent: null },
      { id: "heavy_metal", label: "Heavy Metal", start: 1970, parent: "hard_rock" },
      { id: "glam_metal", label: "Glam Metal", start: 1980, parent: "heavy_metal" },
      { id: "doom_metal", label: "Doom Metal", start: 1982, parent: "heavy_metal" },
      { id: "black_metal", label: "Black Metal", start: 1982, parent: "heavy_metal" },
      { id: "thrash_metal", label: "Thrash Metal", start: 1983, parent: "heavy_metal" },
      { id: "death_metal", label: "Death Metal", start: 1985, parent: "thrash_metal" },
      { id: "progressive_metal", label: "Progressive Metal", start: 1985, parent: "prog_rock" },
      { id: "power_metal", label: "Power Metal", start: 1987, parent: "heavy_metal" },
      { id: "metalcore", label: "Metalcore", start: 1990, parent: "hardcore_punk" },
      { id: "nu_metal", label: "Nu Metal", start: 1994, parent: "heavy_metal" }
    ],
    timeline: [
      { year: 1968, lane: "hard_rock", title: "歌詞裡的「heavy metal」", text: "美國樂團 Steppenwolf 的〈Born to Be Wild〉歌詞裡出現「heavy metal thunder」，常被認為是這個詞第一次出現在搖滾歌詞裡。不過歌詞說的其實是摩托車，不是音樂風格。「heavy metal」這個詞到底怎麼變成曲風名稱，至今說法不一。" },
      { year: 1970, lane: "heavy_metal", title: "Black Sabbath 第一張專輯", text: "1970 年 2 月 13 日（剛好是星期五），Black Sabbath 在英國發行同名專輯《Black Sabbath》，一般被視為第一張真正的重金屬專輯（也有人認為更早的樂團才算第一）。" },
      { year: 1979, lane: "heavy_metal", title: "「英國重金屬新浪潮」得名", text: "英國音樂週報《Sounds》刊出記者 Geoff Barton 的演出評論，編輯 Alan Lewis 替它下了「New Wave of British Heavy Metal」（英國重金屬新浪潮，簡稱 NWOBHM）這個標題，這個名字從此流傳開來。那場演出的樂團之一就是 Iron Maiden。" },
      { year: 1982, lane: "black_metal", title: "黑金屬的名字出現", text: "英國樂團 Venom 發行專輯《Black Metal》。這張專輯的音樂到底算哪一種還有爭論，但「黑金屬」這個曲風名稱就是從它的標題來的。" },
      { year: 1983, lane: "thrash_metal", title: "Metallica 第一張專輯", text: "Metallica（金屬製品樂團）在 1983 年 7 月發行第一張專輯《Kill 'Em All》，常被視為最早的鞭擊金屬專輯之一。" },
      { year: 1986, lane: "doom_metal", title: "Candlemass 的史詩末日", text: "瑞典樂團 Candlemass 發行《Epicus Doomicus Metallicus》（用假拉丁文寫的「史詩末日金屬」）。當時賣得很差，後來卻成了末日金屬的經典，「epic doom」（史詩末日金屬）這個名稱也來自這張專輯。" },
      { year: 1987, lane: "power_metal", title: "Helloween 定下力量金屬的樣子", text: "德國 Hamburg（漢堡）的樂團 Helloween 發行《Keeper of the Seven Keys: Part I》。樂評網站 AllMusic 稱它可能是史上最有影響力的力量金屬專輯。" },
      { year: 1987, lane: "death_metal", title: "Death 的第一張專輯", text: "美國 Florida 州的樂團 Death 發行《Scream Bloody Gore》。有報紙稱它是「第一張真正的死亡金屬唱片」，但到底誰才是第一，至今仍有爭論。" },
      { year: 1989, lane: "thrash_metal", title: "葛萊美史上最大冷門", text: "葛萊美獎第一次設立「最佳硬式搖滾／金屬表演」獎。大家都以為 Metallica 會贏，結果獎項頒給了以長笛聞名的英國樂團 Jethro Tull，引來一片譁然。隔年葛萊美把獎項拆開，新設「最佳金屬表演」，由 Metallica 的〈One〉拿下。" },
      { year: 1991, lane: "glam_metal", title: "Grunge 時代來臨", text: "Nirvana 發行專輯《Nevermind》，樸素、粗糙的 grunge（垃圾搖滾）爆紅。這張專輯常被當作華麗金屬時代結束的象徵，不過很多人也指出，華麗金屬在那之前其實已經開始退燒了。" },
      { year: 1992, lane: "progressive_metal", title: "超過 8 分鐘的熱門歌", text: "Dream Theater（夢劇院）發行《Images and Words》。歌曲〈Pull Me Under〉長達 8 分多鐘，卻在電台大受歡迎，唱片公司為它拍的 MV 也在 MTV 頻繁播出。" },
      { year: 1994, lane: "nu_metal", title: "Korn 第一張專輯", text: "來自 California 州 Bakersfield 的樂團 Korn 發行同名專輯《Korn》，一般被視為第一張 nu metal（新金屬）專輯。" },
      { year: 2000, lane: "nu_metal", title: "《Hybrid Theory》", text: "Linkin Park（聯合公園）發行第一張專輯《Hybrid Theory》。它是 2001 年全美最暢銷的專輯，常被稱為 21 世紀最暢銷的首張專輯。" },
      { year: 2004, lane: "metalcore", title: "metalcore 打進排行榜", text: "美國樂團 Killswitch Engage 的專輯《The End of Heartache》首週就衝上美國 Billboard 200 專輯榜第 21 名，是他們第一次登上這個榜。2000 年代，旋律派 metalcore 開始走進主流。" },
      { year: 2007, lane: "black_metal", title: "台灣樂團登上 Ozzfest", text: "台灣樂團閃靈（ChthoniC）參加美國大型金屬音樂節 Ozzfest 的巡迴演出，被報導為最早參加這個音樂節的亞洲樂團之一。" },
      { year: 2024, lane: "heavy_metal", title: "金屬樂登上奧運", text: "巴黎奧運開幕典禮上，法國金屬樂團 Gojira 在古蹟 Conciergerie（巴黎古監獄）的建築外牆和窗邊演出，被報導為第一個在奧運開幕式表演的金屬樂團。這段演出隔年（2025 年）拿下葛萊美「最佳金屬表演」獎。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "金屬樂的「重」，一半來自鼓，一半來自吉他。下面先聽兩種鼓（雙大鼓、爆破鼓）和兩種吉他聲（悶音、末日金屬的慢速 riff），之後聽到各種曲風時，就能認出它們用了哪一招。",
    rhythms: [
      {
        id: "double_bass",
        term: "double bass drumming",
        zh: "雙大鼓",
        meaning: "鼓手左右腳輪流踩大鼓，踩出「咚咚咚咚咚咚」連續不斷的低音，小鼓則穩穩地落在第 2 拍和第 4 拍。整首歌像一台坦克一路往前開。鞭擊金屬、力量金屬、metalcore 都很常用。",
        pattern: { bpm: 180, rows: { hat: "x...x...x...x...", snare: "....x.......x...", kick: "xxxxxxxxxxxxxxxx" }, caption: "看最下面的大鼓：16 格全部都有，一格都沒空，這就是雙腳輪流踩出來的。上面的小鼓還是規規矩矩地打第 2、4 拍，所以雖然大鼓很密，你還是數得出拍子。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["d6f20e6f-4883-4fc1-bdbe-a5f08e375e6d", "be33bfc3-b6eb-451d-b7dd-add3bf35caa2"]
      },
      {
        id: "blast_beat",
        term: "blast beat",
        zh: "爆破鼓",
        meaning: "大鼓和小鼓用極快的速度輪流打，鈸也跟著一起打，聽起來不像一拍一拍，而像一整片「噠噠噠噠」的暴雨。它是死亡金屬和黑金屬的招牌，速度常在每分鐘 180 到 280 拍之間。",
        pattern: { bpm: 220, rows: { hat: "x.x.x.x.x.x.x.x.", snare: ".x.x.x.x.x.x.x.x", kick: "x.x.x.x.x.x.x.x." }, caption: "看大鼓和小鼓：你打一下、我打一下，完全錯開，把每一格都填滿。最上面的鈸跟著大鼓一起打。這是最傳統的一種爆破鼓，實際上還有好幾種變化。" },
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["5f391a8b-7d87-4cfd-a59f-c190051cfe5a", "4c35a7ad-a1fa-4078-afe2-d602e830c3b6"]
      },
      {
        id: "palm_mute",
        term: "palm-muted riff",
        zh: "悶音 riff",
        meaning: "吉他手用手掌側邊輕壓琴弦再撥，破音吉他就會發出短短的、悶悶的「噔噔噔、恰恰恰」，像引擎在低吼。這種聲音常被叫做 chugging（像火車「咕嚕咕嚕」的聲音）。鞭擊金屬、nu metal、metalcore 都靠它製造衝勁。這段只有吉他，請專心聽每個音有多短、多扎實。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["47f1d346-1230-48bf-8489-aa0240c657a1", "e357ea2d-1838-450d-9321-55b5e760fb8f"]
      },
      {
        id: "doom_riff",
        term: "doom riff",
        zh: "末日金屬慢速 riff",
        meaning: "跟悶音的短促相反：吉他調得很低、破音很厚，一個和弦彈下去就讓它長長地拖著，慢得像巨石在地上拖行。這是末日金屬的核心聲音，最早可以追溯到 Black Sabbath。這段只有吉他，請注意每個音拖了多久才換下一個。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["e141600b-655f-4dd1-a8fc-627f625cb727", "fffe9b0d-35ee-47ea-adb9-8e9c10e4e1a5"]
      }
    ],
    genres: [
      {
        id: "heavy_metal",
        name: "Heavy Metal",
        zh: "重金屬音樂",
        name_origin: "台灣常說「重金屬」，英文 heavy metal 原本是化學和冶金用語。這個詞怎麼變成曲風名稱有好幾種說法：美國作家 William S. Burroughs 1961 年的小說裡有個角色叫「Heavy Metal Kid」；1968 年 Steppenwolf 的歌詞裡有「heavy metal thunder」；1970 年代初，美國樂評 Lester Bangs 等人讓這個詞流行起來。所以只能說它是慢慢被叫出來的。這張卡片指的是 1970–80 年代「經典款」的重金屬。",
        one_liner: "兩把吉他像雙胞胎一樣合奏旋律，節奏像騎兵衝鋒，主唱用又高又亮的嗓子把歌喊上天。",
        born: [
          "重金屬誕生在 1960 年代末到 1970 年的英國。最常被提起的起點，是 Birmingham 的樂團 Black Sabbath。他們的吉他手 Tony Iommi 17 歲時在金屬工廠工作，被機器切斷了右手兩根手指的指尖。他用融化的塑膠瓶自己做了假指尖，也改用比較細、比較好按的弦。後來樂團還把吉他弦調鬆、調低（常見的說法是為了讓手指不那麼痛，不過 Iommi 本人說主要是想要更重的聲音），做出了又低又沉的「重」聲音。",
          "到了 1970 年代中期，Judas Priest 把重金屬裡的藍調味道拿掉，變得更快、更銳利。接著「英國重金屬新浪潮」的 Iron Maiden 等樂團接手，讓重金屬有了今天大家熟悉的樣子：速度快、旋律多、像史詩故事一樣壯闊。"
        ],
        listen_for: [
          { title: "雙吉他合奏", text: "兩把吉他同時彈旋律，一高一低疊在一起，像兩個人在合唱（twin lead guitar harmony）。" },
          { title: "騎馬的節奏", text: "吉他和貝斯一起彈「噠—噠噠、噠—噠噠」，像馬在奔跑，這叫 gallop（馳騁節奏）。" },
          { title: "高亢的主唱", text: "主唱聲音又高又亮，常常飆到很高的音，有點像歌劇演員。" },
          { title: "史詩般的歌詞", text: "常唱戰士、戰爭、歷史和神話，有很強的畫面感。" }
        ],
        story: [
          "twin lead guitar（雙主奏吉他）其實不是 Iron Maiden 發明的，Judas Priest、Thin Lizzy、Wishbone Ash 更早就這麼做了，但它後來成了 Iron Maiden 的招牌。Iron Maiden 的歌〈The Trooper〉講的是戰爭中騎兵衝鋒，貝斯手 Steve Harris 彈的 gallop 節奏，就像馬蹄聲一樣。",
          "重金屬的打扮也很有名。大約 1978 年起，Judas Priest 的主唱 Rob Halford 穿著黑皮衣、戴著鉚釘上台，還曾騎著重型機車出場。這套皮衣加鉚釘的造型，後來變成很多金屬樂團的標準打扮。"
        ],
        descendants: "經典重金屬幾乎是這一頁所有曲風的祖先：把速度加快，變成鞭擊金屬；把速度放慢，變成末日金屬；把旋律和奇幻故事放大，變成力量金屬；把造型和派對感放大，變成華麗金屬。",
        bpm_range: [100, 180],
        pattern: { bpm: 150, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x.....", bass: "x.xxx.xxx.xxx.xx" }, caption: "上面三排是很普通的搖滾鼓：小鼓打第 2、4 拍。重點在最下面的貝斯：「一長兩短、一長兩短」，這就是 gallop，聽起來像馬蹄「噠—噠噠」。這是簡化的範例，實際的歌會再加上很多變化。" },
        vocals: true,
        lyrics: "Steel and thunder, riding through the flame\nRaise your fist and shout the name\nOver mountains, through the night\nWarriors of the endless fight",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）鋼鐵與雷鳴中穿越火焰，舉起拳頭高喊名字，翻山越嶺穿過黑夜，我們是永不停戰的戰士。",
        prompt: "classic heavy metal, 1980, twin lead guitar harmonies, galloping riff, powerful operatic male vocal, driving drums, epic, 150 bpm",
        prompt_zh: "經典重金屬／1980 年／兩把主奏吉他合奏和聲／像馬在奔跑的 riff／強而有力、像歌劇一樣的男聲／一路往前推的鼓／史詩感／每分鐘 150 拍",
        takes: [
          { id: "9a8c6468-503c-4640-8539-7e8e5dd3abc2", duration: 29.92, bpm: 153.4, key: "Eb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal", "power metal"] },
          { id: "37b77faf-7da4-4a13-b45c-885b604a3fa6", duration: 30.76, bpm: 150, key: "Eb minor", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock"] }
        ]
      },
      {
        id: "thrash_metal",
        name: "Thrash Metal",
        zh: "鞭擊金屬",
        name_origin: "中文維基稱「鞭擊金屬」，也有人叫「激流金屬」，台灣樂迷也常直接說 thrash。thrash 是「猛打、鞭打」的意思。這個字最早是用來形容速度飛快的硬蕊龐克（hardcore punk），例如 1982 年的合輯《New York Thrash》；到 1983 年左右，大家開始把這種「金屬加上龐克速度」的音樂叫做 thrash metal。",
        one_liner: "像一台全速衝刺的機器：吉他悶音「噔噔噔」快到停不下來，主唱用喊的，鼓像機關槍。",
        born: [
          "鞭擊金屬在 1980 年代初的美國誕生，主要有兩個基地：Los Angeles（洛杉磯）和舊金山灣區（Bay Area）。灣區的樂團 Exodus 1979 年成立；Metallica 的核心成員一開始是在洛杉磯湊在一起的；Slayer 則是 1981 年在洛杉磯成立。",
          "這些年輕人很迷「英國重金屬新浪潮」，也愛聽速度飛快、態度很衝的硬蕊龐克。他們把兩者結合起來：重金屬的吉他技巧，加上龐克的速度和怒氣，就成了鞭擊金屬。"
        ],
        listen_for: [
          { title: "速度非常快", text: "節奏快得像在狂奔，比經典重金屬快很多。" },
          { title: "悶音 riff", text: "吉他用悶音彈出又快又緊的「噔噔噔噔」，像機器在運轉。" },
          { title: "用喊的主唱", text: "主唱比較少飆高音，比較像在憤怒地大喊。" },
          { title: "炫技獨奏", text: "中段常有一段又快又尖銳的吉他獨奏，加上雙大鼓猛踩。" }
        ],
        story: [
          "Metallica、Slayer、Megadeth、Anthrax 這四個美國樂團賣得最好，被樂迷合稱為鞭擊金屬的「Big Four」（四巨頭）。",
          "Metallica 1986 年的專輯《Master of Puppets》是第一張在美國銷售達到白金的鞭擊金屬專輯。2016 年，美國國會圖書館把它選進「國家錄音登記冊」（National Recording Registry，專門保存具有歷史和文化價值的錄音），這是第一次有金屬唱片被選進去。"
        ],
        descendants: "鞭擊金屬傳到世界各地：德國有 Kreator、Sodom、Destruction 等團，巴西有 Sepultura。它也是死亡金屬的直接祖先。1991 年，Metallica 的同名專輯（俗稱「黑色專輯」）一發行就衝上美國專輯榜第一名，讓鞭擊金屬出身的樂團站上了主流舞台。",
        bpm_range: [160, 240],
        vocals: true,
        lyrics: "Sirens howling, the city burns\nWheels of chaos, the tables turn\nFaster, louder, break the chain\nRun for cover, here comes the rain",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）警笛狂嘯、城市燃燒，混亂的輪子讓局勢翻轉；更快、更大聲、扯斷鎖鏈，快找掩護，暴雨來了。",
        prompt: "thrash metal, 1980s, extremely fast palm-muted riffs, aggressive shouted male vocal, double bass drums, shredding guitar solo, 200 bpm",
        prompt_zh: "鞭擊金屬／1980 年代／極快的悶音 riff／兇猛、用喊的男聲／雙大鼓／飛快炫技的吉他獨奏／每分鐘 200 拍",
        takes: [
          { id: "c3076d4c-ea48-483e-9a1a-49ccfd6d231e", duration: 29.84, bpm: 108.5, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal", "funk"] },
          { id: "7bf2c556-0d0b-467a-ae26-a8d592a8b4f1", duration: 29.56, bpm: 218.7, key: "Eb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "thrash metal",
          note: "這兩段只給了「thrash metal」兩個字，量到的速度大約每分鐘 140 拍。上面寫得很詳細的版本，一段量到約 219 拍，另一段量到約 109 拍（很可能是同樣的速度被機器數成一半）。四段都只被標成 rock 或 metal，沒有一段被標成 thrash。分析模型分不出金屬的細分類，請自己聽吉他刷得多快、鼓有多密。",
          takes: [
          { id: "051d8ec9-0e2a-4898-a143-e0f7ef2f5abe", duration: 30.76, bpm: 143.5, key: "Eb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal"] },
          { id: "29bd65cf-58ae-426c-80a0-46123220d2c4", duration: 30.76, bpm: 140.1, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal"] }
        ]
        }
      },
      {
        id: "glam_metal",
        name: "Glam Metal",
        zh: "華麗金屬",
        name_origin: "glam 是 glamorous（華麗、耀眼）的簡寫。中文維基稱「華麗金屬」，也叫「髮型金屬」（hair metal）或「流行金屬」（pop metal）。hair metal 這個名字是在 1990 年代初才流行起來的，帶點嘲笑的意思，取笑這些樂團的頭髮都吹得又高又蓬。",
        one_liner: "又蓬又高的頭髮、緊身褲和濃妝，加上一聽就會跟著唱的副歌，是 1980 年代最熱鬧的派對搖滾。",
        born: [
          "華麗金屬在 1970 年代末到 1980 年代初誕生，大本營是 Los Angeles 的 Sunset Strip（日落大道，一條滿是夜店和表演場地的街）。",
          "它的打扮學自 1970 年代的華麗搖滾（glam rock）歌手，像 David Bowie、T. Rex，聲音和舞台表演則學自更重、更戲劇化的 Kiss 和 Alice Cooper。1978 年在日落大道竄紅的 Van Halen，吉他手 Eddie Van Halen 的炫技彈法，影響了一整代華麗金屬吉他手。"
        ],
        listen_for: [
          { title: "超好記的副歌", text: "副歌簡單、好記，一聽就想跟著大聲唱。" },
          { title: "一群人一起喊", text: "常有很多人一起吼同一句（gang vocals），像在演唱會上帶動大家。" },
          { title: "炫目的獨奏", text: "吉他獨奏又快又花俏，重點是「帥」。" },
          { title: "巨大的鼓聲", text: "鼓聲加了很多回音，聽起來像在體育館裡打。也常有抒情慢歌（power ballad，強力抒情曲）。" }
        ],
        story: [
          "專門播 MV 的 MTV 音樂頻道開播的時間，正好碰上華麗金屬崛起。這些樂團的造型很適合上電視，MV 被大量播放。1983 年 11 月，Quiet Riot 的專輯《Metal Health》登上美國 Billboard 專輯榜第一名，常被說是第一張拿下冠軍的重金屬專輯（不過也有人認為它更接近硬式搖滾）。",
          "1986 年，Bon Jovi（邦喬飛）的專輯《Slippery When Wet》在美國專輯榜待了 8 週冠軍，賣出上千萬張，讓華麗金屬吸引了更多原本不聽金屬的聽眾。"
        ],
        descendants: "1990 年代初，樸素粗糙的 grunge 和另類搖滾流行起來，華麗金屬很快退燒，MTV 的金屬節目《Headbangers Ball》也在 1994 年底停播。不過它的強力抒情曲和大合唱副歌，到今天仍是很多搖滾樂團的必殺技。",
        bpm_range: [100, 140],
        pattern: { bpm: 130, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.....x.x......." }, caption: "這是最典型的搖滾鼓：hi-hat 平穩地打，小鼓落在第 2、4 拍「啪」一聲，大鼓在中間點綴。很規矩、很好跟，所以大家可以一邊拍手一邊唱。" },
        vocals: true,
        lyrics: "Neon on the boulevard, engines start to roar\nTease your hair up higher, kick down the door\nWe are loud, we are wild, we are young tonight\nScream it from the rooftops till the morning light",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）大道上霓虹閃爍、引擎開始怒吼，把頭髮吹得更高、一腳踢開大門；今晚我們大聲、狂野又年輕，要在屋頂上喊到天亮。",
        prompt: "1980s glam metal, hair metal, big catchy sing-along chorus, flashy guitar solo, gang vocals, huge reverb drums, party anthem, high male vocal, 130 bpm",
        prompt_zh: "1980 年代華麗金屬／髮型金屬／超好記、讓人跟著唱的大副歌／炫目的吉他獨奏／一群人一起喊的和聲／加了大量回音、聲勢浩大的鼓／派對國歌／高音男聲／每分鐘 130 拍",
        takes: [
          { id: "9b62b4ac-6af3-4865-9fb4-062f11e31a5e", duration: 30.32, bpm: 133, key: "Eb major", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock", "hard rock", "polished"] },
          { id: "a594177a-e82d-470e-a01f-e38b910399b3", duration: 30.76, bpm: 131.8, key: "Ab major", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "hard rock", "polished"] }
        ]
      },
      {
        id: "death_metal",
        name: "Death Metal",
        zh: "死亡金屬音樂",
        name_origin: "中文維基稱「死亡金屬音樂」，平常多簡稱「死亡金屬」。據說這個名字是美國樂團 Possessed 的主唱 Jeff Becerra 在高中英文作業裡想出來的，他的理由是「speed metal 和 black metal 這兩個名字都已經被用掉了」。這是他本人的說法，所以只能說「據說」。",
        one_liner: "主唱像怪獸一樣低吼，吉他調得超低又彈得飛快，鼓像暴雨一樣打下來，是最兇猛的金屬之一。",
        born: [
          "死亡金屬在 1980 年代中期的美國誕生，主要在 Florida 州和舊金山灣區。它是從鞭擊金屬再往更兇、更重的方向推出去的結果。",
          "灣區的 Possessed 在 1985 年發行專輯《Seven Churches》，裡面有一首歌就叫〈Death Metal〉。Florida 州的 Chuck Schuldiner 在 1983 年於 Orlando 一帶組了樂團 Mantas，1984 年改名為 Death，1987 年發行第一張專輯《Scream Bloody Gore》。這兩個樂團常被視為死亡金屬的開路先鋒。"
        ],
        listen_for: [
          { title: "怪獸般的低吼", text: "主唱幾乎不用一般的唱法，而是用很低很粗的 growl，歌詞常常聽不清楚。" },
          { title: "超低的吉他", text: "吉他降弦調得很低，再加上又快又密的 tremolo picking。" },
          { title: "爆破鼓", text: "鼓常打 blast beat 和雙大鼓，密到像一面鼓牆。" },
          { title: "突然變速", text: "速度和節奏會突然換來換去，一下飛快、一下沉重。" }
        ],
        story: [
          "1980 年代末到 1990 年代初，Florida 州的 Tampa 變成死亡金屬的重鎮。關鍵是一間錄音室：Morris 兄弟在 1981 年開的 Morrisound Recording。製作人 Scott Burns 在這裡錄了大量死亡金屬專輯，Death、Morbid Angel、Obituary、Deicide、Cannibal Corpse 等樂團都在這裡錄過音。",
          "因為太多死亡金屬樂團來這裡錄音，有樂手形容它是死亡金屬的「聖地」，也吸引不少樂手搬到這一帶。所以後來大家會說「Florida 死亡金屬」，指的就是這一批樂團和這種聲音。"
        ],
        descendants: "死亡金屬傳到瑞典後，Gothenburg（哥特堡）的 In Flames、Dark Tranquillity、At the Gates 等團加入更多旋律，發展出旋律死亡金屬（melodic death metal）。它和末日金屬結合，變成又慢又兇的 death-doom；它的技巧也影響了後來的許多極端金屬。",
        bpm_range: [100, 250],
        pattern: { bpm: 210, rows: { hat: "x.x.x.x.x.x.x.x.", snare: ".x.x.x.x.x.x.x.x", kick: "x.x.x.x.x.x.x.x." }, caption: "這是 blast beat：大鼓和小鼓一前一後輪流打，把每一格都填滿。速度在每分鐘 200 拍以上時，耳朵已經分不出一下一下，只聽到一片轟炸聲。實際的歌會和雙大鼓、慢速的重拍段落輪流出現。" },
        vocals: true,
        lyrics: "Beneath the frozen earth, the ancient giant sleeps\nRoots like iron chains, the mountain slowly weeps\nAwaken, rise, the ground begins to break\nThunder in the deep, the world begins to shake",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）冰凍的大地下沉睡著遠古巨人，樹根像鐵鍊一樣，山在慢慢哭泣；醒來吧、站起來，大地開始崩裂，深處響起雷聲，世界開始搖晃。",
        prompt: "death metal, early 1990s Florida, deep guttural growled vocals, down-tuned tremolo-picked guitars, blast beat drums, double bass drums, brutal, 210 bpm",
        prompt_zh: "死亡金屬／1990 年代初的 Florida／從喉嚨深處發出的低吼人聲／降弦調低、快速輪撥的吉他／爆破鼓／雙大鼓／兇猛／每分鐘 210 拍",
        takes: [
          { id: "327364fc-dfc4-475b-9475-beecc7725bd4", duration: 30.32, bpm: 126, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "rock", "deathcore"] },
          { id: "ccc43716-99a6-4ae2-ae3d-377f1a651c09", duration: 30.76, bpm: 117.6, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "drum kit", "bass instrument", "rock", "deathcore"] }
        ]
      },
      {
        id: "black_metal",
        name: "Black Metal",
        zh: "黑金屬音樂",
        name_origin: "中文維基稱「黑金屬音樂」，平常多簡稱「黑金屬」。名字來自英國樂團 Venom 在 1982 年發行的專輯《Black Metal》。「黑」指的是這種音樂刻意營造的黑暗、陰冷氣氛。",
        one_liner: "像站在冬夜的北歐森林裡：尖細的嘶喊、颳風一樣的吉他、粗糙的錄音，冷到骨子裡。",
        born: [
          "黑金屬的「第一波」出現在 1980 年代初，代表樂團有英國的 Venom、瑞典的 Bathory，以及瑞士的 Hellhammer 和 Celtic Frost。Bathory 的主唱 Quorthon 帶起了尖細嘶喊的唱法，後來成為黑金屬的招牌。",
          "1990 年代初，挪威出現「第二波」黑金屬，代表樂團有 Mayhem、Darkthrone、Burzum、Immortal、Emperor。他們做出一種更冷、更粗糙、更有氣氛的聲音，很快影響了全世界。"
        ],
        listen_for: [
          { title: "尖細的嘶喊", text: "主唱不是低吼，而是又高又尖、像寒風一樣的 shriek（尖嘶）。" },
          { title: "颳風般的吉他", text: "吉他用 tremolo picking 快速撥弦，一串音連成一片，像暴風雪。" },
          { title: "故意粗糙的錄音", text: "錄音聽起來沙沙的、低音很少，像用很舊的機器錄的。這常常是刻意的。" },
          { title: "又快又冷", text: "爆破鼓一路狂打，但整體感覺不是火爆，而是寒冷、荒涼。" }
        ],
        story: [
          "挪威第二波黑金屬的樂手常在臉上畫黑白相間的妝，叫做 corpse paint（屍妝），讓自己看起來和其他金屬樂團不一樣。歌詞和專輯封面常出現森林、高山、冬天和暴風雪。Darkthrone 1992 年的專輯《A Blaze in the Northern Sky》就以刻意原始、粗糙的錄音聞名，後來很多樂團還特地模仿這種聲音。",
          "這個圈子在 1990 年代初也有黑暗的一面：當時有少數成員犯下縱火燒毀教堂等嚴重罪行，並被判刑入獄，讓黑金屬一度在新聞上惡名昭彰。"
        ],
        descendants: "黑金屬後來發展出用很多合成器、比較慢、像夢境一樣的 atmospheric black metal（氛圍黑金屬），也和其他風格混合成 post-black metal。台灣樂團閃靈（ChthoniC，1995 年在台北成立）把黑金屬、死亡金屬和二胡、台灣歷史與民間傳說結合，自稱「Orient Metal」（東方金屬），曾在 2003 年和 2019 年拿下金曲獎最佳樂團。",
        bpm_range: [140, 250],
        vocals: true,
        lyrics: "Winter moon above the silent pines\nFrozen wind across the mountain lines\nDarkness falls where no light remains\nEndless night on the northern plains",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）冬天的月亮掛在寂靜的松林上，冰冷的風吹過山稜；黑暗降臨在沒有光的地方，北方平原是無盡的長夜。",
        prompt: "black metal, early 1990s Norway, raw lo-fi production, high-pitched shrieked vocals, fast tremolo-picked guitars, relentless blast beats, cold bleak atmosphere, 180 bpm",
        prompt_zh: "黑金屬／1990 年代初的挪威／粗糙、低傳真的錄音／高音尖嘶的人聲／快速輪撥的吉他／毫不停歇的爆破鼓／寒冷荒涼的氣氛／每分鐘 180 拍",
        takes: [
          { id: "0afb6e2f-d5f2-4f1e-ac11-365fc21c1023", duration: 30.76, bpm: 184.4, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] },
          { id: "7b9dd99b-d5db-430f-ab78-dda4d01c6d50", duration: 30.76, bpm: 200, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "drum kit", "rock"] }
        ]
      },
      {
        id: "doom_metal",
        name: "Doom Metal",
        zh: "末日金屬",
        name_origin: "doom 是「厄運、毀滅、末日」的意思。中文維基稱「末日金屬」，也有人叫「毀滅金屬」或「厄運金屬」。名字直接點出它想給人的感覺：沉重、絕望、像世界末日一樣。",
        one_liner: "慢得像巨石在地上拖行，每一個吉他和弦都重重地壓下來，悲傷又壯觀。",
        born: [
          "末日金屬的祖先就是 Black Sabbath。他們 1970 年的歌〈Black Sabbath〉一開頭是雨聲、雷聲和遠方的鐘聲，接著是一段又慢又陰森的 riff。這段 riff 用了一個聽起來很不安的音程，叫 tritone（三全音，常被稱為「音樂裡的魔鬼」）。這首歌常被認為是末日金屬的起點。",
          "1970 年代初，美國樂團 Pentagram 也在做這種又重又暗的音樂。到了 1980 年代，英國的 Witchfinder General、美國的 Saint Vitus 和 Trouble、瑞典的 Candlemass 等團，讓這種風格有了「doom metal」這個名字。Pentagram、Saint Vitus、Trouble、Candlemass 常被合稱為末日金屬的「四巨頭」。"
        ],
        listen_for: [
          { title: "非常非常慢", text: "速度常常只有一般搖滾的一半，甚至更慢。" },
          { title: "又低又厚的吉他", text: "吉他調得很低，破音很厚，一個和弦拖很久。" },
          { title: "悲傷的主唱", text: "傳統末日金屬的主唱用乾淨的嗓音唱，聽起來哀傷、痛苦。" },
          { title: "陰鬱的氣氛", text: "常用鐘聲、長音和留白，營造出沉重的末日感。" }
        ],
        story: [
          "〈Black Sabbath〉開頭的雨聲、雷聲和鐘聲，據報導是製作人和錄音師在混音時加上去的，常見的說法是樂團事先並不知道。結果這三十多秒的音效，成了金屬史上最有名的開場之一。",
          "1986 年，Candlemass 發行《Epicus Doomicus Metallicus》。它剛推出時幾乎沒人買，唱片公司還因此和樂團解約。但後來它被公認是末日金屬的教科書，帶著古典音樂和史詩感的「epic doom」也因它而得名。"
        ],
        descendants: "末日金屬分出很多支：加入迷幻搖滾的 stoner doom（迷幻末日）、加入死亡金屬低吼的 death-doom，以及慢到極點、像喪禮輓歌一樣的 funeral doom（葬禮末日）。",
        bpm_range: [50, 80],
        pattern: { bpm: 60, rows: { hat: "x...x...x...x...", snare: "....x.......x...", kick: "x.......x......." }, caption: "格子幾乎都是空的：每拍只有一下鈸，大鼓和小鼓輪流慢慢地打。別忘了速度只有每分鐘 60 拍，大約是時鐘一秒走一格那麼慢，每一下之間的空白都很長。" },
        vocals: true,
        lyrics: "Slowly falls the evening grey\nHeavy stones upon the way\nBells are tolling, far and deep\nCarry me to endless sleep",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）灰色的黃昏慢慢落下，路上壓著沉重的石頭；遠方深沉的鐘聲響起，帶我進入永遠的長眠。",
        prompt: "doom metal, very slow and heavy, down-tuned crushing guitar riffs, thick fuzz, mournful clean male vocal, tolling bell, dark, 60 bpm",
        prompt_zh: "末日金屬／非常慢、非常重／降弦調低、壓得人喘不過氣的吉他 riff／厚厚的破音（fuzz）／哀傷、乾淨唱法的男聲／敲響的鐘聲／陰暗／每分鐘 60 拍",
        takes: [
          { id: "d8187559-6560-4c11-aaa8-da877750667a", duration: 30.76, bpm: 62.3, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "grunge"] },
          { id: "fd43c9d0-379c-4382-917e-2cd6647ea2bd", duration: 30.76, bpm: 124, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "alternative rock"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "doom metal",
          note: "這兩段只給了「doom metal」兩個字，量到的速度大約每分鐘 120 拍。上面寫得很詳細的版本要求 60 拍，量到的是約 62 和約 124（124 很可能是同樣的慢速被機器數成兩倍）。四段都只被標成 rock，沒有一段被標成 doom。想知道夠不夠「毀滅」，請自己聽：是不是又慢、又重、又低沉。",
          takes: [
          { id: "40e8ba8a-ae69-45b0-827e-e47eb9b95548", duration: 30.76, bpm: 122.9, key: "Bb minor", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock"] },
          { id: "ef219ac6-e47f-4ac3-bf89-468698eddc6e", duration: 30.76, bpm: 120.7, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] }
        ]
        }
      },
      {
        id: "power_metal",
        name: "Power Metal",
        zh: "力量金屬",
        name_origin: "中文維基稱「力量金屬」。power 是「力量」的意思，形容這種音樂又快又雄壯、充滿正能量的感覺。這個名字大約從 1980 年代中期開始使用。",
        one_liner: "像奇幻電影的主題曲：高亢的男高音、快速的雙大鼓和大合唱，唱的是龍、劍和英雄。",
        born: [
          "力量金屬在 1980 年代中期成形。它的歌詞風格可以追溯到 1970 年代末 Ronnie James Dio 替樂團 Rainbow 寫的奇幻歌詞，高亢的唱法則學自 Judas Priest 的 Rob Halford。",
          "1980 年代末，德國成為力量金屬的中心。1984 年在 Hamburg 成立的 Helloween，1987 年發行《Keeper of the Seven Keys: Part I》，樂評網站 AllMusic 說它可能是史上最有影響力的力量金屬專輯。同時期還有德國的 Blind Guardian、Running Wild，以及芬蘭的 Stratovarius。"
        ],
        listen_for: [
          { title: "飆高音的主唱", text: "主唱用乾淨、明亮的男高音，常常唱到很高，還會疊好幾層。" },
          { title: "飛快的雙大鼓", text: "雙大鼓一路「咚咚咚咚」往前衝，速度快但旋律很清楚。" },
          { title: "鍵盤和合唱", text: "常加上像管弦樂團的鍵盤和大合唱，聽起來壯闊又光明。" },
          { title: "勝利的副歌", text: "副歌常常像在慶祝勝利，讓人想跟著舉拳。" }
        ],
        story: [
          "力量金屬特別愛講奇幻故事。德國樂團 Blind Guardian 1998 年的專輯《Nightfall in Middle-Earth》，整張都在講《魔戒》作者 J. R. R. Tolkien 的《精靈寶鑽》（The Silmarillion）裡的故事。也有樂團專唱真實歷史，例如瑞典的 Sabaton 專寫戰爭和戰役。",
          "很多年輕人是從電玩認識力量金屬的。英國樂團 DragonForce 的〈Through the Fire and Flames〉被收進 2007 年的遊戲《Guitar Hero III》，是要解鎖才能玩的額外歌曲。它的吉他譜快到不可思議，常被認為是這類音樂遊戲裡最難的歌之一。"
        ],
        descendants: "1990 年代末，義大利的 Rhapsody（後來改名 Rhapsody of Fire）、芬蘭的 Nightwish 等團把力量金屬和管弦樂結合得更緊密，形成交響風格的力量金屬（symphonic power metal）。",
        bpm_range: [150, 200],
        pattern: { bpm: 170, rows: { hat: "x...x...x...x...", snare: "....x.......x...", kick: "xxxxxxxxxxxxxxxx" }, caption: "最下面的大鼓 16 格全滿，這就是雙大鼓。上面的小鼓還是打第 2、4 拍，所以雖然很快，聽起來卻很穩、很有前進感，像騎兵一路往前衝。" },
        vocals: true,
        lyrics: "Raise the banner, dragons in the sky\nOver kingdoms far, on wings of light we fly\nSword of glory, shining evermore\nWe are the heroes of the ancient lore",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）舉起旗幟，巨龍飛過天空，我們乘著光之翼飛越遙遠的王國；榮耀之劍永遠閃耀，我們是古老傳說裡的英雄。",
        prompt: "power metal, fast and melodic, soaring high tenor male vocal, epic fantasy, speedy double bass drums, symphonic keyboards, triumphant chorus with choir, 170 bpm",
        prompt_zh: "力量金屬／快速又有旋律／高飛的男高音／史詩奇幻／飛快的雙大鼓／像交響樂團的鍵盤／有合唱團的勝利副歌／每分鐘 170 拍",
        takes: [
          { id: "719aa5eb-713b-4a8e-8df5-91dd62ac5fdd", duration: 29.8, bpm: 175.7, key: "Bb major", meter: "4/4", heard: ["song", "male and female vocals", "power metal", "rock"] },
          { id: "96272e8c-0f43-43ed-9d99-414081e673e1", duration: 29.84, bpm: 178.1, key: "Bb major", meter: "4/4", heard: ["song", "male and female vocals", "rock", "power metal"] }
        ]
      },
      {
        id: "progressive_metal",
        name: "Progressive Metal",
        zh: "前衛金屬",
        name_origin: "中文維基稱「前衛金屬」，英文常簡寫成 prog metal。progressive 原意是「進步的」，在音樂裡指的是 progressive rock（前衛搖滾）：一種歌很長、結構複雜、喜歡借用古典和爵士樂的搖滾。前衛金屬就是把這種精神搬進金屬樂。",
        one_liner: "像一道很難的數學題：拍子數不太出來、段落一直變，樂手們還要比誰的技巧更驚人。",
        born: [
          "前衛金屬的根源是 1970 年代的前衛搖滾，例如英國的 King Crimson，以及把硬式搖滾和前衛搖滾結合起來的加拿大樂團 Rush。",
          "1980 年代，美國的 Queensrÿche、Fates Warning、Watchtower 等團把這種複雜的作曲方式帶進金屬樂。Queensrÿche 1988 年的《Operation: Mindcrime》是一張用整張專輯講一個故事的「概念專輯」，被視為前衛金屬的奠基作品之一。"
        ],
        listen_for: [
          { title: "數不出來的拍子", text: "常用 odd time signature，一小節可能是 5 拍、7 拍，或一直換來換去。" },
          { title: "七弦吉他", text: "常用多一根低音弦的七弦吉他，riff 又低又複雜，重拍常常故意錯開。" },
          { title: "吉他和鍵盤齊奏", text: "吉他和鍵盤會一起彈同一串飛快的音，像兩個人在比賽默契。" },
          { title: "一下輕一下重", text: "同一首歌裡，可能從安靜的鋼琴突然變成猛烈的金屬，歌也常常很長。" }
        ],
        story: [
          "美國樂團 Dream Theater 是幾個在 Berklee 音樂學院（美國有名的流行音樂大學）念書的學生，在 1985 年組成的，一開始叫 Majesty。1992 年的專輯《Images and Words》裡，〈Pull Me Under〉這首歌長達 8 分多鐘，卻意外在電台走紅，MV 也在 MTV 頻繁播出。",
          "Dream Theater 也常被認為是最早使用七弦吉他的前衛金屬樂團之一。後來瑞典樂團 Meshuggah 把低音、錯拍的悶音 riff 推到極致，影響了 2000 年代末流行起來的 djent（常見的說法是，這個名字是在模仿那種悶悶的吉他聲）。"
        ],
        descendants: "前衛金屬後來和很多風格結合：Tool、Mastodon 在商業上也很成功；瑞典的 Opeth 把死亡金屬和前衛搖滾混在一起；Periphery、Animals as Leaders 等團則讓 djent 流行起來。",
        vocals: false,
        prompt: "progressive metal, instrumental, odd time signatures, complex syncopated riffs on seven-string guitar, virtuosic keyboard and guitar unison solos, dynamic shifts, technical",
        prompt_zh: "前衛金屬／純演奏／奇數拍號／七弦吉他彈出複雜、重拍錯開的 riff／鍵盤和吉他一起齊奏的炫技獨奏／音量和強弱忽大忽小／講究技巧",
        takes: [
          { id: "71f41f42-60cf-4a01-9b4e-9128e331214b", duration: 30.76, bpm: 104, key: "E minor", meter: "3/4", heard: ["solo instrument", "no voice", "guitar", "metal", "rock", "djent"] },
          { id: "a98ca2de-1ed7-4010-ae92-13f654b2481d", duration: 30, bpm: 130.7, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "guitar", "metal", "rock"] }
        ]
      },
      {
        id: "nu_metal",
        name: "Nu Metal",
        zh: "新金屬",
        name_origin: "中文維基稱「新金屬」。nu 是 new（新的）的故意拼法。常見的說法是，這個名字和製作人 Ross Robinson 有關，他被稱為「nu metal 教父」；也有作家認為，最早被貼上這個標籤的是樂團 Coal Chamber。",
        one_liner: "把金屬吉他和嘻哈節奏混在一起：主歌用饒舌，副歌用吼的，還有 DJ 在旁邊刷唱盤。",
        born: [
          "Nu metal 在 1990 年代中期的美國 California 州誕生。它是另類金屬（alternative metal）的一支，混合了重金屬、嘻哈、放克（funk）和 grunge。",
          "最重要的起點是 1993 年在 California 州 Bakersfield 成立的 Korn。他們在 1994 年發行同名專輯，由 Ross Robinson 製作，一般被視為第一張 nu metal 專輯。"
        ],
        listen_for: [
          { title: "彈跳的低音 riff", text: "吉他調得很低（常用七弦吉他），彈出一跳一跳、讓人想跟著上下彈的 riff，比較少炫技獨奏。" },
          { title: "饒舌加嘶吼", text: "主歌常用饒舌（rap），副歌突然變成大吼或高唱，情緒很憤怒或很苦悶。" },
          { title: "刷唱盤的聲音", text: "有些樂團有 DJ，會用唱盤做出「嘰嘰嘰」的刷碟聲（scratch）。" },
          { title: "嘻哈鼓", text: "鼓的節奏不像傳統金屬那麼快，而是像嘻哈一樣有彈性、有律動。" }
        ],
        story: [
          "Linkin Park 2000 年的第一張專輯《Hybrid Theory》大賣，是 2001 年全美最暢銷的專輯，也拿到美國唱片業協會的「鑽石唱片」（美國銷量達到 1,000 萬張的認證）。歌曲〈Crawling〉在 2002 年拿下葛萊美「最佳硬式搖滾表演」獎。",
          "2000 年代中期，類似的樂團太多，nu metal 開始退燒，很多樂團解散或改變風格。但到了 2020 年代，年輕一代透過 TikTok 等平台重新愛上它。Linkin Park 也在 2024 年換了新成員回歸，發行專輯《From Zero》。"
        ],
        descendants: "Nu metal 帶紅了 Limp Bizkit、Slipknot、Deftones 等團。它的低音彈跳 riff 和嘶吼，也被後來的 metalcore 樂團借用，例如英國的 Bring Me the Horizon 在 2015 年的專輯《That's the Spirit》就借用了 nu metal 的元素。",
        bpm_range: [85, 115],
        pattern: { bpm: 100, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x......x..x....." }, caption: "小鼓在第 2、4 拍，看起來很普通，但看大鼓：它不是平均地踩，而是故意放在拍子和拍子之間，像嘻哈一樣有「頓一下」的感覺。速度也比傳統金屬慢很多，所以聽起來是沉重地上下彈跳，而不是往前衝。" },
        vocals: true,
        lyrics: "Walls are closing in, static in my brain\nSame old noise, driving me insane\nBack off! I need space to breathe\nBack off! Let me be me",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）四面的牆越逼越近，腦袋裡全是雜訊，同樣的噪音快把我逼瘋；走開！我需要呼吸的空間，走開！讓我做我自己。",
        prompt: "nu metal, late 1990s, down-tuned seven-string guitar bounce riff, rapped verses and screamed chorus, turntable scratches, hip hop groove drums, angsty male vocal, 100 bpm",
        prompt_zh: "新金屬／1990 年代後期／降弦調低的七弦吉他彈出彈跳感的 riff／主歌饒舌、副歌嘶吼／唱盤刷碟聲／嘻哈律動的鼓／苦悶憤怒的男聲／每分鐘 100 拍",
        takes: [
          { id: "ca3cfe61-0218-44e8-bf5f-342f72b191f0", duration: 30, bpm: 97.8, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "punk", "pop"] },
          { id: "7693cae6-270e-4dac-bcef-ca3b07e1559b", duration: 29.96, bpm: 99.3, key: "B minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "nu metal", "rock"] }
        ]
      },
      {
        id: "metalcore",
        name: "Metalcore",
        zh: "金屬蕊",
        name_origin: "metalcore 是 metal（金屬）和 hardcore（硬蕊龐克）兩個字拼起來的，一開始帶點開玩笑的意思。中文維基稱「金屬蕊」，取 hardcore 被譯成「硬蕊」的「蕊」；也有人叫「金屬核」。不過台灣樂迷大多直接說英文 metalcore。",
        one_liner: "主歌用吼的、副歌突然唱得很好聽，中間還有一段讓全場一起跳的超重「分解段」。",
        born: [
          "Metalcore 在 1980 年代末到 1990 年代初的美國，從硬蕊龐克（hardcore punk，速度快、歌很短、態度很衝的龐克）圈子裡長出來。早期的代表樂團有 Integrity、Earth Crisis 和 Converge，他們把鞭擊金屬的重 riff 帶進硬蕊龐克。",
          "到了 2000 年代初，一批「旋律派」樂團讓 metalcore 走進主流，例如美國的 Killswitch Engage、Trivium、As I Lay Dying，英國的 Bullet for My Valentine，以及澳洲的 Parkway Drive。"
        ],
        listen_for: [
          { title: "吼和唱輪流", text: "主歌用嘶吼（scream），副歌突然換成乾淨、好聽、容易記的歌聲。" },
          { title: "超重的分解段", text: "歌曲中間會突然變慢變重，吉他用悶音「噔、噔、噔」跟著大鼓重擊，這就是 breakdown。" },
          { title: "雙大鼓衝刺", text: "快的段落常用雙大鼓一路猛踩，很有爆發力。" },
          { title: "很亮很整齊的聲音", text: "錄音通常很乾淨、很大聲，每一下都很清楚。" }
        ],
        story: [
          "breakdown 在現場演出時有特別的功能：它是一個訊號，告訴觀眾「可以開始 mosh 了」。mosh 指的是觀眾在台前激烈地跳動、互相碰撞。所以樂團寫歌時，常會刻意安排一段讓全場爆發的分解段。",
          "2004 年，Killswitch Engage 的《The End of Heartache》首週就衝上美國 Billboard 200 專輯榜第 21 名，是 metalcore 走進主流的代表事件之一。"
        ],
        descendants: "2010 年代以後，英國的 Bring Me the Horizon 和 Architects 成為新一代領頭羊，兩團都曾拿下英國專輯榜冠軍（2020 年和 2021 年）。加拿大的 Spiritbox 等新樂團也很受歡迎。",
        bpm_range: [120, 180],
        vocals: true,
        lyrics: "[Screamed] Tear down the walls that hold me in\n[Screamed] I will not fall, I will begin\n[Clean chorus] And I will rise above the tide\nWith open eyes, nothing left to hide",
        lyrics_zh: "（這是為這個示範片段寫的原創歌詞）〔嘶吼〕拆掉困住我的牆，我不會倒下，我要重新開始；〔乾淨副歌〕我會升起、越過浪潮，睜開雙眼，不再隱藏。",
        prompt: "metalcore, 2000s, harsh screamed verses and clean sung melodic chorus, heavy breakdown with chugging guitars, double bass drums, intense, 160 bpm",
        prompt_zh: "金屬蕊／2000 年代／主歌粗糙嘶吼、副歌乾淨好聽的旋律／吉他悶音重擊的超重分解段／雙大鼓／很激烈／每分鐘 160 拍",
        takes: [
          { id: "41ab628e-d0c7-4600-9aa7-cfa51f8a7469", duration: 29.4, bpm: 160.3, key: "C minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "metal", "rock", "metalcore"] },
          { id: "0df923d1-a5fe-4d62-b295-8017939a22b3", duration: 30.6, bpm: 80.3, key: "Bb minor", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock", "metalcore"] }
        ]
      }
    ],
    pairs: [
      { a: "thrash_metal", b: "death_metal", difference: "兩個都很快、很兇，請注意主唱和吉他。鞭擊金屬的主唱是用喊的，你大概聽得出他在唱什麼；吉他是又緊又快的悶音 riff。死亡金屬的主唱是像怪獸一樣的低吼，幾乎聽不清歌詞；吉他調得更低，鼓也常常打成一片轟炸的 blast beat。" },
      { a: "death_metal", b: "black_metal", difference: "兩個都有 blast beat 和快速撥弦，很容易搞混。請注意主唱和錄音：死亡金屬是又低又粗的低吼，錄音厚重、低音很多，像地底的怪獸；黑金屬是又高又尖的嘶喊，錄音常常沙沙的、低音很少，感覺像寒風，不是火爆而是冰冷。" },
      { a: "heavy_metal", b: "power_metal", difference: "兩個都有高亢的主唱和史詩感，因為力量金屬就是從經典重金屬長出來的。請注意鼓和編曲：力量金屬通常更快，雙大鼓一路猛踩，還常加上鍵盤、管弦樂和大合唱，聽起來像奇幻電影配樂；經典重金屬比較精簡，主角是兩把吉他和 gallop 節奏。" },
      { a: "nu_metal", b: "metalcore", difference: "兩個都有嘶吼，也都有很重的低音吉他。請注意節奏和唱法：nu metal 比較慢，鼓像嘻哈一樣有彈跳感，主歌常用饒舌，有時還有 DJ 刷唱盤；metalcore 比較快，常用雙大鼓衝刺，主歌嘶吼、副歌乾淨地唱，中間還有一段超重的 breakdown。" },
      { a: "doom_metal", b: "heavy_metal", difference: "兩個都源自 Black Sabbath，主唱也都用乾淨的嗓音。差別在速度和情緒：末日金屬非常慢，一個和弦拖很久，氣氛哀傷、沉重；經典重金屬快得多，有 gallop 節奏和雙吉他合奏，感覺是熱血、往前衝。" }
    ]
  }
;
