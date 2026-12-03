// Data for the genre listening guide: the "classical" family (Classical & Film Score).
// Same shape as edm.family.js. Story text drafted and web-checked by a research agent on 2026-12-02,
// written for Taiwanese junior-high readers with no music background.
// This family is not drum-based, so there is no `pattern` anywhere, and no `bpm_range` either:
// most of these styles have no fixed tempo range that would be honest to state.
// `takes`, `clips` and `compare.note` are placeholders ("__...__") that a script fills in later
// with Suno clip ids and analysis results.
(window.FAMILIES = window.FAMILIES || {}).classical =
  {
    id: "classical",
    name: "古典與配樂",
    en: "Classical & Film Score",
    tagline: "從教堂裡的歌聲，一路走到電影院的大銀幕",
    intro: [
      "大家口中的「古典音樂」，其實是歐洲一千多年來的藝術音樂，裡面又分成好幾個時代。每個時代的樂器、寫法和想表達的感覺都不一樣，就像不同年代的建築，一看就認得出來。",
      "故事從中世紀的教堂開始：修士們只唱一條旋律，這就是葛利果聖歌。後來，作曲家讓好幾條旋律同時進行、互相交織，到了文藝復興時代，這種寫法變得非常成熟。",
      "1600 年前後，義大利出現了歌劇，也開啟了巴洛克時代，巴哈、韋瓦第都屬於這個時代。接下來是以維也納為中心的古典時期（海頓、莫札特、貝多芬），再來是情感澎湃的浪漫時期，以及 1900 年前後在法國出現、像水光一樣朦朧的印象樂派。",
      "20 世紀，有一群美國作曲家反過來追求「越簡單越好」，用不斷重複的短句做出簡約音樂。同一個時期，古典音樂的管弦樂團也走進了電影院：電影配樂借用浪漫時期的大編制和寫法，替英雄和怪獸寫主題曲。",
      "到了 21 世紀，電影預告片又長出專門的「預告片音樂」，用巨大的鼓聲和合唱在兩分鐘內把氣氛推到最高。這一頁的十種音樂，就是這條一千多年長河上的十個停靠站。"
    ],
    terms: [
      { term: "orchestra", zh: "管弦樂團", explain: "由很多種樂器組成的大樂團，主要有弦樂（小提琴、大提琴等）、木管（長笛、單簧管等）、銅管（小號、法國號等）和打擊樂（定音鼓等）。人數可以從十幾人到一百多人。" },
      { term: "monophony", zh: "單音音樂", explain: "從頭到尾只有一條旋律的音樂。就算很多人一起唱，大家也是唱同一個音，叫做齊唱（unison），像全班一起唱校歌，沒有人唱和聲。" },
      { term: "polyphony", zh: "複音音樂", explain: "兩條以上獨立的旋律同時進行，而且合在一起很好聽。就像好幾個人同時聊天，每個人講自己的話，卻剛好組成一段和諧的對話。" },
      { term: "a cappella", zh: "無伴奏合唱", explain: "只有人聲、完全沒有樂器伴奏的唱法。這個詞來自義大利文，意思是「用教堂的方式」。" },
      { term: "chord", zh: "和弦", explain: "三個或更多的音同時響起，合成一個「和聲」。和弦有的聽起來明亮快樂，有的聽起來憂傷或緊張，是音樂情緒的調色盤。" },
      { term: "harpsichord", zh: "大鍵琴", explain: "長得很像鋼琴的鍵盤樂器，但按下琴鍵時，是用小撥片「撥」琴弦，而不是像鋼琴那樣用小槌「敲」。所以聲音亮亮的、叮叮噹噹，有點像吉他在撥弦，也很難彈出大小聲的變化。" },
      { term: "concerto", zh: "協奏曲", explain: "一位（或幾位）獨奏者和整個樂團一起演出的曲子。獨奏者像主角，樂團像配角和舞台，兩邊一來一往，有時合作、有時互相較勁。" },
      { term: "symphony", zh: "交響曲", explain: "寫給整個管弦樂團演奏的大型作品，通常分成三到四個段落（樂章），每個樂章的速度和心情都不一樣，像一本書分成好幾章。" },
      { term: "rubato", zh: "彈性速度", explain: "演奏時故意讓速度忽快忽慢，像說話時在重要的字前面停一下、講到激動處加快。它讓音樂聽起來更有感情，是浪漫時期鋼琴曲的招牌。" },
      { term: "aria", zh: "詠嘆調", explain: "歌劇裡由一位歌手獨唱、最能表現角色心情的歌，常常是整齣戲最精彩、最難唱的段落，有點像音樂劇裡的主題曲。" },
      { term: "leitmotif", zh: "主導動機", explain: "一小段專門代表某個角色、地方或想法的旋律。只要它一出現，觀眾就知道「那個人要來了」。德國作曲家 Wagner（華格納）在歌劇裡大量使用，後來電影配樂也常用這招。" },
      { term: "ostinato", zh: "頑固音型", explain: "一小段旋律或節奏一直重複、一直重複，像很固執的人不肯換話題。它可以製造緊張感或催眠感，在預告片音樂和簡約音樂裡特別常見。" }
    ],
    lanes: [
      { id: "gregorian_chant", label: "葛利果聖歌", start: 800, parent: null },
      { id: "renaissance_polyphony", label: "文藝復興複音音樂", start: 1400, parent: "gregorian_chant" },
      { id: "opera", label: "歌劇", start: 1600, parent: "renaissance_polyphony" },
      { id: "baroque", label: "巴洛克", start: 1600, parent: "renaissance_polyphony" },
      { id: "classical_era", label: "古典時期", start: 1750, parent: "baroque" },
      { id: "romantic", label: "浪漫時期", start: 1820, parent: "classical_era" },
      { id: "impressionism", label: "印象樂派", start: 1890, parent: "romantic" },
      { id: "film_score", label: "電影配樂", start: 1908, parent: "romantic" },
      { id: "modern", label: "20 世紀現代音樂", start: 1908, parent: "romantic" },
      { id: "minimalism", label: "簡約音樂", start: 1958, parent: "modern" },
      { id: "epic_trailer", label: "預告片音樂", start: 1993, parent: "film_score" }
    ],
    timeline: [
      { year: 800, lane: "gregorian_chant", title: "聖歌整理成形", text: "大約在 8 到 9 世紀，法蘭克王國的統治者把羅馬和高盧（今天的法國一帶）兩地的教堂歌曲融合起來，整理成後來所說的葛利果聖歌。" },
      { year: 1025, lane: "gregorian_chant", title: "五線譜的祖先", text: "義大利修士 Guido of Arezzo（阿雷佐的圭多）大約在這時候有系統地用「線」和「線之間的空格」來標示音的高低，這是今天五線譜的祖先。我們唱的 Do Re Mi，也跟他用來教唱的音節有關。" },
      { year: 1562, lane: "renaissance_polyphony", title: "〈馬切魯斯教宗彌撒〉", text: "Palestrina（帕萊斯特里納）的〈Missa Papae Marcelli〉最可能寫於這一年左右。據說這首曲子讓教會相信複音音樂也能把歌詞唱清楚，因而「拯救」了教堂裡的複音音樂。不過歷史學家認為這比較像傳說，找不到文件證據。" },
      { year: 1607, lane: "opera", title: "《奧菲歐》首演", text: "Monteverdi（蒙台威爾第）的歌劇《L'Orfeo》（奧菲歐）在義大利 Mantua（曼托瓦）的宮廷首演。它是今天還經常上演的歌劇裡，年代最早的一部。" },
      { year: 1725, lane: "baroque", title: "《四季》出版", text: "Vivaldi（韋瓦第）的一套十二首小提琴協奏曲在荷蘭阿姆斯特丹出版，前四首就是今天大家熟悉的《四季》。每首前面都附了一首短詩，描寫鳥叫、雷雨、冰雪等景象。" },
      { year: 1824, lane: "classical_era", title: "貝多芬第九號交響曲", text: "貝多芬的第九號交響曲在維也納首演，最後一個樂章加入合唱，就是著名的〈快樂頌〉。當時他的耳朵幾乎已經完全聽不見了。" },
      { year: 1844, lane: "romantic", title: "「李斯特狂熱」", text: "德國詩人 Heine（海涅）創造了「Lisztomania」（李斯特狂熱）這個詞，形容鋼琴家 Liszt（李斯特）的演奏會上觀眾瘋狂的程度，常被拿來跟後來的追星熱潮相比。" },
      { year: 1894, lane: "impressionism", title: "《牧神的午後》首演", text: "Debussy（德布西）的管弦樂曲《牧神的午後前奏曲》在巴黎首演，開頭是一段飄忽的長笛獨奏。法國作曲家 Boulez（布列茲）後來認為，現代音樂就是從這首曲子開始的。" },
      { year: 1908, lane: "film_score", title: "早期的原創電影配樂", text: "法國作曲家 Saint-Saëns（聖桑）替默片《L'Assassinat du duc de Guise》（吉斯公爵遇刺記）寫了專屬的音樂，常被列為最早的原創電影配樂之一。在這之前，默片多半由現場樂手隨意挑曲子伴奏。" },
      { year: 1933, lane: "film_score", title: "《金剛》的配樂", text: "Max Steiner 替電影《King Kong》（金剛）寫了大編制的管弦樂配樂，音樂緊緊跟著畫面的動作走。很多音樂史把它當作好萊塢交響配樂的重要起點（不過「第一部」的說法有爭議）。" },
      { year: 1964, lane: "minimalism", title: "《In C》首演", text: "Terry Riley 的《In C》在舊金山首演。整份樂譜只有一頁、53 個短短的旋律片段，每位樂手自己決定什麼時候換下一段。它常被看作簡約音樂起飛的作品。" },
      { year: 1977, lane: "film_score", title: "《星際大戰》", text: "John Williams 替《Star Wars》（星際大戰）寫的交響配樂，讓大型管弦樂重新成為好萊塢大片的標準配備。2005 年，美國電影學會（AFI）把它選為美國電影史上第一名的配樂。" },
      { year: 1990, lane: "opera", title: "〈公主徹夜未眠〉登上流行榜", text: "英國 BBC 電視台用男高音 Pavarotti（帕華洛帝）唱的〈Nessun dorma〉（公主徹夜未眠）當作世界盃足球賽轉播的主題曲，這首歌劇詠嘆調因此衝上英國單曲榜第 2 名。" },
      { year: 1994, lane: "gregorian_chant", title: "修士唱片大賣", text: "西班牙 Santo Domingo de Silos 修道院修士們的聖歌專輯《Chant》在美國爆紅，打進 Billboard 200 專輯榜第 3 名，在美國賣出兩百萬張。" },
      { year: 2010, lane: "epic_trailer", title: "預告片的「BRAAAM」", text: "電影《Inception》（全面啟動）的預告片裡，那聲巨大、低沉、像號角又像船笛的「BRAAAM」紅遍全球，後來被無數預告片模仿。至於這個聲音是誰發明的，幾位作曲家至今說法不一。" },
      { year: 2022, lane: "film_score", title: "Hans Zimmer 再拿奧斯卡", text: "德國出身的配樂家 Hans Zimmer 以電影《Dune》（沙丘）拿下奧斯卡最佳原創配樂，這是他繼 1995 年《獅子王》之後的第二座。" }
    ],
    rhythms_heading: "先認識 4 種節奏與聲音",
    rhythms_note: "古典音樂通常沒有鼓組，所以這裡不看鼓點，而是聽伴奏「怎麼動」。下面四種聲音，分別代表巴洛克、古典時期、電影配樂和簡約音樂最常用的招式。",
    rhythms: [
      {
        id: "basso_continuo",
        term: "basso continuo",
        zh: "數字低音／通奏低音",
        meaning: "巴洛克音樂的「地基」。作曲家只寫出最低的那條旋律，再在音符旁邊標上數字，提示要配哪些和弦；彈大鍵琴（或管風琴）的人看著數字，當場把和弦補出來。它從頭到尾不停地支撐著上面的旋律，所以叫「continuo」（持續不斷）。注意聽：叮叮噹噹的大鍵琴和弦，加上一條穩穩往前走的低音。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["dd64f362-5b51-4f20-a550-d2dcaffdc1cc", "cee101bc-681a-4dec-b8f8-a6af669bf37a"]
      },
      {
        id: "alberti_bass",
        term: "Alberti bass",
        zh: "阿爾貝蒂低音",
        meaning: "鋼琴左手的一種伴奏方式：不把和弦一次按下去，而是拆開來，照「最低、最高、中間、最高」的順序一直輪流彈，聽起來像「咚—叮—噹—叮、咚—叮—噹—叮」。名字來自 18 世紀義大利作曲家 Domenico Alberti，他很常用這招（但不是他發明的）。莫札特那首寫給初學者的 C 大調鋼琴奏鳴曲（K. 545），開頭左手就是這樣彈。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["17c4f85f-3103-44f2-89ce-2a223fa35261", "4f1ff061-1fc3-4a89-97bc-adbbd9f7cd88"]
      },
      {
        id: "string_tremolo",
        term: "string tremolo",
        zh: "弦樂顫音",
        meaning: "弦樂手用琴弓在同一個音上非常快速地來回拉，聲音變成一片「沙沙沙沙」的抖動。再加上越來越大聲（crescendo，漸強），就會讓人覺得「有事要發生了」。電影配樂常在懸疑、暴風雨或大場面出現前使用。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["99a843c9-a378-4a31-a027-d2eb719c742e", "69fc9a83-9599-4e2a-9b3e-5ee37899d1f9"]
      },
      {
        id: "minimal_pattern",
        term: "minimalist pattern",
        zh: "簡約重複音型",
        meaning: "一小段短短的旋律一直重複，速度穩定得像時鐘。仔細聽，它不是完全不變：每隔一陣子，會多一個音、少一個音，或和另一層錯開一點點，整體慢慢「變形」。這裡用的是木琴類的樂器 marimba（馬林巴琴），聲音圓潤、像敲木頭。",
        clip_labels: ["Suno 生成的片段 1", "Suno 生成的片段 2"],
        clips: ["cdf8a940-93e9-4985-b573-dd33aa932b54", "f561d610-c300-4707-a753-f3fad3e8d74e"]
      }
    ],
    genres: [
      {
        id: "gregorian_chant",
        name: "Gregorian chant",
        zh: "葛利果聖歌",
        name_origin: "名字來自教宗 Gregory I（葛利果一世，在位 590–604 年）。傳說是他寫下這些聖歌，中世紀的畫常畫一隻代表聖靈的鴿子在他耳邊「口述」旋律。不過學者認為他頂多是下令整理，現在的旋律大多是在他過世一兩百年後才成形的。中文也有人譯作「格里高利聖詠」或「額我略聖歌」。",
        one_liner: "一群修士在石頭砌的大教堂裡，用同一個聲音慢慢唱，像一縷煙在空中飄。",
        born: [
          "葛利果聖歌是天主教會在禮拜（宗教儀式）中唱的歌，用拉丁文演唱。大約在 8 到 9 世紀，法蘭克王國的統治者把羅馬和高盧兩地的教堂歌曲融合在一起，整理成這套聖歌。",
          "傳統上由修士或男童組成的詩班演唱，沒有任何樂器伴奏。一開始，旋律只能靠記憶口耳相傳；後來修士們在歌詞上方畫小記號提醒音的高低，再後來才發展出畫在線上的樂譜。"
        ],
        listen_for: [
          { title: "只有一條旋律", text: "不管有幾個人在唱，大家都唱同一個音，沒有和聲，這就是 monophony（單音音樂）。" },
          { title: "沒有拍子", text: "聽不到穩定的「一、二、三、四」，旋律跟著拉丁文歌詞的自然節奏走，像在吟誦一首詩。" },
          { title: "沒有樂器", text: "只有男聲，沒有鼓、沒有伴奏，安安靜靜的。" },
          { title: "大教堂的回音", text: "石頭建成的教堂回音很長，一個音唱完還會在空中繞好幾秒，聽起來寬廣又神聖。" }
        ],
        story: [
          "為了把聖歌準確地傳下去，義大利修士 Guido of Arezzo 在 1025 年左右，有系統地用橫線和線之間的空格來表示音高。這就是五線譜的祖先，讓人不必靠師父一句一句教，也能看譜學新歌。",
          "一千年後，聖歌還意外紅了一次。1994 年，西班牙 Santo Domingo de Silos 修道院修士們錄的專輯《Chant》在美國賣出兩百萬張，衝上 Billboard 200 專輯榜第 3 名，跟流行歌手排在一起。"
        ],
        descendants: "後來的作曲家在聖歌旋律上再加一條、兩條新旋律，慢慢發展出複音音樂，成為文藝復興合唱的源頭。19 世紀起，法國 Solesmes（索雷姆）修道院的修士們花了很多心力研究、恢復古老的唱法。",
        vocals: true,
        lyrics: "Lumen de caelo venit\nCor nostrum pacem quaerit\nCantemus in silentio\nLaudemus in aeternum",
        lyrics_zh: "大意是：光從天上降臨，我們的心尋求平安，讓我們在寂靜中歌唱、永遠讚美。（這是為了這段示範特別寫的原創拉丁文歌詞，不是真正的古老聖歌。）",
        prompt: "Gregorian chant, medieval, unaccompanied male monks singing in unison, single melodic line, free rhythm with no beat, sung in Latin, vast stone cathedral reverb, serene",
        prompt_zh: "葛利果聖歌／中世紀／沒有伴奏的男性修士齊唱／只有一條旋律線／自由節奏、沒有拍子／用拉丁文唱／石造大教堂的寬廣回音／寧靜安詳",
        takes: [
          { id: "b1a4ee96-e1c4-48c0-be45-08dc89d83ce3", duration: 29.96, bpm: 75.9, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "cello", "ambient", "folk", "gregorian chant"] },
          { id: "aa390b03-95ab-4cf0-8ad5-07f257de91a5", duration: 28.8, bpm: 115.2, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "cello", "ambient", "gregorian chant"] }
        ]
      },
      {
        id: "renaissance_polyphony",
        name: "Renaissance polyphony",
        zh: "文藝復興複音音樂",
        name_origin: "中文維基沒有這個名稱的獨立條目，這裡把「文藝復興音樂」（約 1400–1600 年的歐洲音樂）和「複音音樂」（好幾條獨立旋律同時進行）兩個條目名稱合起來。Polyphony 來自希臘文，poly 是「很多」，phony 是「聲音」。",
        one_liner: "四條旋律像四條溪流，一條接一條流進來，交織成一片清澈的聲音之網。",
        born: [
          "文藝復興時代大約是 1400 到 1600 年。在聖歌的基礎上，作曲家越來越會寫「好幾條旋律同時唱」的合唱曲，而且每一條都一樣重要。",
          "這時候五線譜已經很完整，印刷術也開始用來印樂譜，好作品可以傳遍歐洲。最有名的作曲家之一是 Josquin des Prez（若斯坎），很多作品由義大利出版商 Petrucci 印成樂譜出版；另一位是 16 世紀在羅馬工作的 Palestrina（帕萊斯特里納）。"
        ],
        listen_for: [
          { title: "好幾條旋律", text: "通常有四個聲部（女高音、女低音、男高音、男低音），每一條都在唱自己的旋律。" },
          { title: "你唱完我接著唱", text: "一個聲部先唱出一句，其他聲部隔一下再用同樣的旋律跟進，像輪唱，這叫做 imitation（模仿）。" },
          { title: "全部用人聲", text: "大多是 a cappella（無伴奏合唱），沒有樂器，聲音乾淨、柔和。" },
          { title: "平順不激動", text: "旋律大多一步一步地走，很少突然大跳或大爆發，整體感覺平靜、純淨。" }
        ],
        story: [
          "有一個流傳很久的故事：16 世紀中，天主教會開會討論改革時，有人嫌複音合唱太複雜、聽不清楚歌詞，想把它趕出教堂。據說 Palestrina 寫了一首〈Missa Papae Marcelli〉（馬切魯斯教宗彌撒），歌詞唱得清清楚楚，讓大家相信複音音樂可以保留。",
          "不過，現在的歷史學家認為這比較像傳說：教會的正式決議裡沒有要禁止複音音樂，也找不到文件證明這首曲子扮演了這種角色。但這個故事太動人，20 世紀還被德國作曲家 Pfitzner 寫成了一齣歌劇。"
        ],
        descendants: "複音的寫法後來被巴洛克作曲家繼承，巴哈的「賦格」就是把模仿手法發揮到極致的例子。另一方面，有人想讓歌詞和感情更直接地被聽見，於是在 1600 年前後發展出一個人唱、樂器伴奏的新風格，促成了歌劇的誕生。",
        vocals: true,
        lyrics: "Ave lux serena\nStella matutina\nDona nobis gaudium\nNunc et in saecula",
        lyrics_zh: "大意是：你好，寧靜的光、清晨的星，請賜給我們喜樂，從現在直到永遠。（這是為了這段示範特別寫的原創拉丁文歌詞。）",
        prompt: "Renaissance polyphony, 16th century, a cappella mixed choir, four independent interweaving vocal lines in imitation, sacred motet, sung in Latin, smooth and pure, cathedral acoustics",
        prompt_zh: "文藝復興複音音樂／16 世紀／無伴奏男女混聲合唱／四條獨立、互相交織、彼此模仿的聲部／宗教經文歌（motet，用宗教歌詞寫的合唱曲）／用拉丁文唱／平順純淨／大教堂的音響效果",
        takes: [
          { id: "c4ecf876-27b3-4048-9aff-250f1aba74c4", duration: 29.96, bpm: 71.9, key: "C minor", meter: "4/4", heard: ["song", "female vocals", "choir", "cello", "ambient", "folk", "gregorian chant"] },
          { id: "f524cc21-ed54-4c3d-9272-9a2abf19a595", duration: 29.92, bpm: 99.1, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "choir", "cello", "ambient", "folk", "gregorian chant"] }
        ]
      },
      {
        id: "baroque",
        name: "Baroque",
        zh: "巴洛克音樂",
        name_origin: "Baroque 一般認為來自葡萄牙文 barroco，意思是「形狀不規則的珍珠」。這個詞原本帶有貶意，指「怪裡怪氣、太花俏」，先用在建築和藝術，18 世紀才被拿來形容音樂。不過這個字的來源還有其他說法，並沒有定論。",
        one_liner: "像一台停不下來的華麗機器，大鍵琴叮叮噹噹，小提琴在上面飛快地繞圈圈。",
        born: [
          "巴洛克時代大約是 1600 到 1750 年，常以 1750 年巴哈（J. S. Bach）過世當作結束。歌劇在這個時代誕生，樂器音樂也越來越重要，小提琴成了明星樂器。",
          "這個時代的招牌是 basso continuo（數字低音）：大鍵琴或管風琴配上大提琴，從頭到尾撐住低音和和弦，上面再放華麗的旋律。代表作曲家有巴哈、Handel（韓德爾）和 Vivaldi（韋瓦第）。"
        ],
        listen_for: [
          { title: "大鍵琴的聲音", text: "背景常有叮叮噹噹、像在撥弦的大鍵琴，這是巴洛克最好認的聲音。" },
          { title: "節奏停不下來", text: "快的樂章常常一路用同樣的速度往前衝，像一台馬達穩穩地轉，很少突然慢下來。" },
          { title: "很多裝飾音", text: "旋律上會加很多快速的小轉音，像在衣服上繡花邊。" },
          { title: "獨奏和樂團對話", text: "在協奏曲裡，獨奏小提琴和整個樂團輪流出場，一下獨奏、一下大家一起，大小聲對比很明顯。" }
        ],
        story: [
          "1725 年，Vivaldi 在荷蘭阿姆斯特丹出版了一套十二首小提琴協奏曲，前四首就是《四季》。每一首前面都附了一首短詩，音樂則把詩裡的鳥叫、雷雨、冰雪等畫面「演」出來。",
          "這些詩是誰寫的沒有人確定，有人推測就是 Vivaldi 自己。今天，《四季》仍是最常被演奏的巴洛克作品之一，很多人就算不知道曲名，也聽過其中的旋律。"
        ],
        descendants: "巴洛克之後，音樂走向更簡潔、旋律更清楚的古典時期，大鍵琴也慢慢被鋼琴取代。不過巴哈的作品到今天仍是學音樂的基本功，巴洛克那種一直往前跑的節奏，也常被拿來和後來的簡約音樂相比。",
        vocals: false,
        prompt: "Baroque, early 18th century, harpsichord and string orchestra, fast concerto movement, busy continuous motor rhythm, ornamented solo violin, basso continuo, bright, 110 bpm",
        prompt_zh: "巴洛克／18 世紀初／大鍵琴加弦樂團／協奏曲的快樂章／忙碌、像馬達一樣不停的節奏／加了很多裝飾音的獨奏小提琴／數字低音／明亮／每分鐘 110 拍",
        takes: [
          { id: "28d86a57-f4b5-4044-8215-7c72d314c12f", duration: 29.6, bpm: 114.8, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "violin", "western classical", "orchestral"] },
          { id: "c3f247ea-685f-4751-aaef-81bb0160f8b1", duration: 29.6, bpm: 115.8, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "violin", "western classical", "baroque", "orchestral"] }
        ],
        compare: {
          label: "對照：只給曲風名稱會怎樣？",
          prompt: "baroque",
          note: "這兩段只給了「baroque」一個字。四段（包含上面寫得很詳細的兩段）都只被分析模型標成「西方古典音樂」，速度在每分鐘 108 到 116 拍之間。也就是說，機器分得出這是古典音樂，但分不出是哪一個時期。要聽出巴洛克，得靠你自己：注意有沒有大鍵琴叮叮咚咚的聲音，和一直不停往前走的低音。",
          takes: [
          { id: "987f98c9-77dc-4d50-b65c-7e0b91a68a0c", duration: 29.84, bpm: 108.1, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "violin", "cello", "harpsichord", "western classical", "baroque", "orchestral"] },
          { id: "724e75b9-25b6-49a3-83ca-7e84ef23cda2", duration: 29.04, bpm: 109.5, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "violin", "strings section", "western classical", "orchestral"] }
        ]
        }
      },
      {
        id: "classical_era",
        name: "Classical period",
        zh: "古典主義音樂",
        name_origin: "中文維基的條目叫「古典主義音樂」，台灣也常說「古典時期」或「古典樂派」。要注意，「古典音樂」平常泛指所有這類藝術音樂，而這裡的「古典時期」只指大約 1750 到 1820 年這一段。因為代表人物都在維也納發光發熱，也被稱為「維也納古典樂派」。",
        one_liner: "像一位穿著整齊禮服的紳士，說話有禮貌、一問一答，優雅又清楚。",
        born: [
          "古典時期大約是 1750 到 1820 年左右。和巴洛克相比，作曲家追求更簡潔、更平衡的美：旋律清楚好記，伴奏輕巧，不搶旋律的風采。",
          "三位最重要的人物是 Haydn（海頓）、Mozart（莫札特）和 Beethoven（貝多芬），他們成熟時期的作品大多在維也納完成。這個時代也確立了交響曲、弦樂四重奏和鋼琴奏鳴曲這些曲式。"
        ],
        listen_for: [
          { title: "一問一答的旋律", text: "旋律常常分成兩句：前一句像在問問題，後一句像在回答，長度對稱，聽起來很整齊。" },
          { title: "輕巧的伴奏", text: "伴奏退到後面，常用阿爾貝蒂低音這種分解和弦，讓旋律清清楚楚站在前面。" },
          { title: "大小聲有變化", text: "和巴洛克的大鍵琴不同，樂團和鋼琴可以漸強、漸弱，情緒起伏更細膩。" },
          { title: "弦樂加木管", text: "樂團以弦樂為主，加上長笛、雙簧管、低音管等木管樂器點綴，聲音明亮、透明。" }
        ],
        story: [
          "1770 年，14 歲的莫札特跟著父親到羅馬。據說，梵蒂岡西斯汀禮拜堂有一首 Allegri 的合唱曲〈Miserere〉，樂譜禁止外流，莫札特只聽了一次就回去整首寫下來。這個故事來自他父親寫的家書。",
          "不過學者也提醒，當時歐洲其他地方可能已經有這首曲子的抄本在流傳，所以故事可能被誇大了。但莫札特從小就是驚人的音樂神童，這一點倒是沒有爭議。"
        ],
        descendants: "海頓寫了 104 首交響曲，被稱為「交響曲之父」（雖然交響曲不是他發明的）。貝多芬晚期的作品越來越激烈、充滿個人情感，1824 年首演的第九號交響曲常被看作古典時期的尾聲，也替浪漫時期開了門。",
        vocals: false,
        prompt: "Classical period, late 18th century Vienna, chamber orchestra, elegant balanced melody in clear question-and-answer phrases, light accompaniment, strings and woodwinds, graceful, allegro",
        prompt_zh: "古典時期／18 世紀後期的維也納／室內管弦樂團（人數較少的小型樂團）／優雅平衡、清楚一問一答的旋律／輕巧的伴奏／弦樂和木管／優美／快板（allegro，義大利文的「輕快」）",
        takes: [
          { id: "a22a21a8-2282-4ce3-bd62-bc8b767de970", duration: 29.16, bpm: 126.3, key: "Eb major", meter: "4/4", heard: ["instrumental", "no voice", "strings section", "violin", "orchestral"] },
          { id: "99df424c-2292-4dd4-a279-d5e6155e7baa", duration: 29.12, bpm: 105.7, key: "E major", meter: "4/4", heard: ["instrumental", "no voice", "cello", "violin", "strings section", "orchestral"] }
        ]
      },
      {
        id: "romantic",
        name: "Romantic era",
        zh: "浪漫主義音樂",
        name_origin: "中文維基的條目叫「浪漫主義音樂」，台灣也常說「浪漫時期」或「浪漫樂派」。這裡的「浪漫」不是談戀愛的意思，而是指 19 世紀歐洲文藝界重視個人情感、想像力和大自然的風潮。",
        one_liner: "像一部感情濃烈的電影，旋律忽大忽小，心情從甜蜜到心碎，毫不保留。",
        born: [
          "浪漫時期大約是 1820 到 1910 年。作曲家不再只追求整齊平衡，而是想把強烈的情感、故事和風景直接寫進音樂裡。",
          "樂團越來越大，聲音越來越厚；鋼琴也變得更大聲、更有表現力，出現了 Chopin（蕭邦）、Liszt（李斯特）這些鋼琴大師。之後還有 Tchaikovsky（柴可夫斯基）、Brahms（布拉姆斯）、Rachmaninoff（拉赫曼尼諾夫）等作曲家。"
        ],
        listen_for: [
          { title: "大大的旋律", text: "旋律又長又寬，像在唱歌一樣，常常一路往上推到情緒最高點。" },
          { title: "忽大忽小", text: "音量變化很戲劇化，可以從幾乎聽不見，一下子漲成整個樂團一起爆發。" },
          { title: "速度有彈性", text: "演奏者常用 rubato（彈性速度），在動人的地方放慢、在激動的地方加快。" },
          { title: "厚厚的弦樂", text: "大批弦樂一起拉，聲音飽滿溫暖，像被一大片聲音包住。" }
        ],
        story: [
          "李斯特是當時歐洲最紅的鋼琴家，他的演奏會常讓觀眾陷入瘋狂。1844 年，德國詩人 Heine 發明了「Lisztomania」（李斯特狂熱）這個詞來形容這種現象，今天常被拿來和流行巨星的粉絲熱潮相比。",
          "另一個故事和「鋼琴加樂團」有關。俄國作曲家拉赫曼尼諾夫的第一號交響曲在 1897 年首演失敗，他因此好幾年寫不出作品。在 Nikolai Dahl 醫師的治療下，他重新振作，寫出第二號鋼琴協奏曲，1901 年在莫斯科首演大獲成功，他也把這首曲子獻給了這位醫師。"
        ],
        descendants: "浪漫時期的末尾分出許多新方向：法國的印象樂派、更大膽的 20 世紀現代音樂。它那種大樂團、大旋律的寫法，後來更直接成為好萊塢電影配樂的基礎。",
        vocals: false,
        prompt: "Romantic era, 19th century, solo piano with full symphony orchestra, sweeping passionate melody, dramatic swells, expressive rubato tempo, lush strings, emotional",
        prompt_zh: "浪漫時期／19 世紀／鋼琴獨奏加完整的交響樂團／氣勢寬廣、充滿熱情的旋律／戲劇性的漸強起伏／富有表情的彈性速度／豐厚的弦樂／情感強烈",
        takes: [
          { id: "c35446c9-8821-4c83-9cdd-f380c0befd06", duration: 30.76, bpm: 66.5, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "piano"] },
          { id: "469a0136-da22-4259-af32-d87a1e48873c", duration: 29.84, bpm: 66.1, key: "A major", meter: "4/4", heard: ["instrumental", "no voice", "piano"] }
        ]
      },
      {
        id: "impressionism",
        name: "Impressionism",
        zh: "印象主義音樂",
        name_origin: "中文維基的條目叫「印象主義音樂」，台灣也常說「印象樂派」。名字借自繪畫：1874 年，法國畫家 Monet（莫內）展出〈Impression, soleil levant〉（印象・日出），評論家 Louis Leroy 用「印象派」來嘲笑這群畫家畫得像草稿。後來這個詞也被用在風格相似的音樂上，據說德布西本人並不喜歡被這樣歸類。",
        one_liner: "像陽光灑在水面上，一閃一閃、模模糊糊，聽不清輪廓，卻美得像一場夢。",
        born: [
          "印象主義音樂大約在 1890 到 1930 年間出現在法國，最重要的作曲家是 Debussy（德布西）和 Ravel（拉威爾）。",
          "他們不想像浪漫時期那樣大聲地講故事、抒發情緒，而是想用聲音描繪光線、水、雲和霧這些「感覺」。和弦不一定要解決到穩定的地方，可以就這樣飄著，創造出朦朧的色彩。"
        ],
        listen_for: [
          { title: "模糊的和聲", text: "和弦一個接一個滑過去，聲音像暈開的水彩，沒有清楚的「開始」和「結束」。" },
          { title: "全音音階", text: "常用 whole-tone scale（全音音階）：每兩個相鄰的音距離都一樣，聽起來沒有方向、像在夢裡飄浮。" },
          { title: "流水般的琶音", text: "鋼琴常把和弦的音一個個快速地彈出來（arpeggio，琶音），像水波一層層盪開。" },
          { title: "延音踏板", text: "鋼琴家常踩住延音踏板，讓前面的音不會停，和後面的音混在一起，聲音更朦朧。" }
        ],
        story: [
          "1894 年 12 月，德布西的《牧神的午後前奏曲》在巴黎首演，開頭是一段長笛獨奏，旋律慢慢地滑上滑下，好像沒有固定的調。",
          "後來法國作曲家 Boulez 認為，現代音樂就是從這段長笛開始的。德布西另一首鋼琴曲〈月光〉（Clair de lune）則是今天最常被聽到的印象派作品之一。"
        ],
        descendants: "印象派打破了「和弦一定要解決」的老規矩，替 20 世紀的現代音樂開了路。它那種朦朧、有色彩的和聲，也常被認為影響了後來的爵士樂和不少電影配樂。",
        vocals: false,
        prompt: "Impressionist classical music, France around 1900, solo piano, shimmering blurred harmonies, whole-tone scale, gentle rippling arpeggios, sustain pedal, dreamy, like light on water",
        prompt_zh: "印象派古典音樂／1900 年前後的法國／鋼琴獨奏／閃閃發亮又模糊的和聲／全音音階／輕柔、像水波盪漾的琶音／延音踏板／夢幻／像水面上的光",
        takes: [
          { id: "a26ba7d1-ad83-4f75-819b-59257c446e66", duration: 29.56, bpm: 96, key: "E minor", meter: "3/4", heard: ["solo instrument", "no voice", "piano", "ambient"] },
          { id: "af634565-1600-44bf-bc53-4dbfa09b73b8", duration: 29.92, bpm: 155, key: "Ab major", meter: "3/4", heard: ["solo instrument", "no voice", "piano", "ambient"] }
        ]
      },
      {
        id: "minimalism",
        name: "Minimalism",
        zh: "簡約音樂",
        name_origin: "中文維基的條目叫「簡約音樂」，也有人叫「極簡音樂」或「極簡主義音樂」。這個名字借自美術界的「極簡主義」。一般認為是英國作曲家兼樂評 Michael Nyman 在 1968 年第一次把「minimal music」用在音樂上，不過這個說法也有爭議。",
        one_liner: "同一小段音樂一直轉、一直轉，像在看萬花筒，一不注意，花樣就已經變了。",
        born: [
          "簡約音樂在 1960 年代的美國出現，代表人物有 La Monte Young、Terry Riley、Steve Reich 和 Philip Glass。當時很多現代音樂越寫越複雜、難懂，這群作曲家反過來追求「簡單、重複、慢慢變化」。",
          "La Monte Young 1958 年的作品幾乎全是長長的音和休止，常被當作簡約音樂的起點之一。1964 年，Terry Riley 的《In C》在舊金山首演，只用一頁樂譜、53 個短句，就讓整個風格起飛。"
        ],
        listen_for: [
          { title: "短句一直重複", text: "一小段旋律重複很多很多次，像跳針的唱片，但這是故意的。" },
          { title: "穩定的脈搏", text: "底下有一個穩定不變的節奏，像時鐘「滴答、滴答」一樣規律。" },
          { title: "慢慢地變", text: "仔細聽，每隔一段時間會多一個音、少一個音，整體一點一點地變形，而不是突然換段落。" },
          { title: "錯開的相位", text: "兩個人演奏同一段，其中一個稍微快一點點，兩邊慢慢錯開又重新對齊，這叫 phasing（相位移動）。" }
        ],
        story: [
          "Steve Reich 的 phasing 手法，據他自己說是 1965 年意外發現的。他把同一段錄音放進兩台錄音機一起播，結果兩台機器的速度有一點點不同，聲音慢慢錯開，產生了奇妙的回音和新節奏。這首作品就是《It's Gonna Rain》。",
          "後來，Philip Glass 的歌劇《Einstein on the Beach》（沙灘上的愛因斯坦）1976 年在法國 Avignon（亞維儂）首演，同年還在紐約大都會歌劇院演出，讓簡約音樂被更多人看見。"
        ],
        descendants: "簡約音樂之後，John Adams 等作曲家把它寫進歌劇和大型管弦樂。它那種反覆、催眠般的感覺，也常被拿來和電子音樂、電影配樂裡的重複音型相比。",
        vocals: false,
        prompt: "minimalism, 1970s New York, short repeating patterns that shift slowly over time, pulsing marimbas and pianos, steady pulse, phasing, hypnotic, bright",
        prompt_zh: "簡約音樂／1970 年代紐約／短短的重複音型，隨著時間慢慢變化／一下一下跳動的馬林巴琴和鋼琴／穩定的脈搏／相位錯開（phasing）／催眠般／明亮",
        takes: [
          { id: "fd585832-e631-47ee-b5de-79c4ea94568e", duration: 29.76, bpm: 133, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "ambient", "calm peaceful", "dreamy ethereal", "minimal / sparse"] },
          { id: "7a80a5ba-a5ef-4298-8d27-37ccfd17bd4f", duration: 29.56, bpm: 69.2, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "ambient", "electronic", "dreamy ethereal", "calm peaceful", "minimal / sparse"] }
        ]
      },
      {
        id: "opera",
        name: "Opera",
        zh: "歌劇",
        name_origin: "Opera 是義大利文，意思是「作品」，來自拉丁文 opus（作品）的複數。歌劇就是把戲劇、音樂、歌唱、服裝和舞台布景全部結合起來的「大作品」。",
        one_liner: "演員不說台詞，而是用全身的力氣把心情唱出來，背後還有整個樂團幫忙。",
        born: [
          "歌劇在 1600 年前後誕生於義大利的 Florence（佛羅倫斯）。一群文人和音樂家想要重現古希臘戲劇的感覺，讓演員用唱的來演戲。Jacopo Peri 的《Euridice》（尤麗狄絲）在 1600 年演出，是現存最早的完整歌劇之一。",
          "1607 年，Monteverdi 的《L'Orfeo》（奧菲歐）在 Mantua 的宮廷首演，是今天還經常上演的最早一部歌劇。到了 19 世紀，義大利歌劇迎來黃金時代，Verdi（威爾第）和 Puccini（浦契尼）寫出了許多今天最受歡迎的作品。"
        ],
        listen_for: [
          { title: "超有力的歌聲", text: "歌劇歌手不用麥克風，也能讓聲音蓋過整個樂團、傳到劇院最後一排。" },
          { title: "抖動的長音", text: "長音會有明顯的 vibrato（顫音），聲音微微地上下抖動，聽起來更溫暖、更有感情。" },
          { title: "爬到最高音", text: "詠嘆調常常一路往上，最後在一個很高、很長的音上爆發，觀眾常在這時候鼓掌叫好。" },
          { title: "樂團撐腰", text: "整個管弦樂團在後面伴奏，跟著歌手的情緒一起變大、變小。" }
        ],
        story: [
          "1990 年，世界盃足球賽在義大利舉行。英國 BBC 電視台用男高音（tenor，男聲裡最高的聲部）Pavarotti 在 1972 年錄的〈Nessun dorma〉（公主徹夜未眠）當轉播主題曲。",
          "這首來自 Puccini 歌劇《Turandot》（杜蘭朵）的詠嘆調因此衝上英國單曲榜第 2 名，讓很多從來沒進過歌劇院的人，也記住了最後那聲高亢的「Vincerò!」（我會勝利！）。"
        ],
        descendants: "歌劇的大樂團加獨唱，影響了後來的音樂劇（musical）。華格納在歌劇裡大量使用的「主導動機」，後來更成為電影配樂最常用的技巧之一。",
        vocals: true,
        lyrics: "Oh notte di stelle,\nil mio cuore trema,\ncanto il tuo nome,\namore, non lasciarmi!",
        lyrics_zh: "大意是：喔，滿天星斗的夜晚，我的心在顫抖，我唱著你的名字，親愛的，不要離開我！（這是為了這段示範特別寫的原創義大利文歌詞，不是真正的歌劇作品。）",
        prompt: "Italian opera aria, 19th century, powerful dramatic tenor voice with strong vibrato, sung in Italian, full orchestra accompaniment, passionate, soaring high climax",
        prompt_zh: "義大利歌劇詠嘆調／19 世紀／充滿力量、戲劇性的男高音，帶有明顯顫音／用義大利文唱／完整管弦樂團伴奏／熱情／往上衝到最高點的高潮",
        takes: [
          { id: "3fd9221f-06b7-4727-a568-395a70c97da1", duration: 29.56, bpm: 198.3, key: "F major", meter: "3/4", heard: ["song", "male vocals", "orchestral"] },
          { id: "f469ad62-de95-4888-92cd-f87c0f2e66ae", duration: 30.76, bpm: 67, key: "F major", meter: "4/4", heard: ["song", "male vocals", "choir", "bowed string", "keyboard", "orchestral"] }
        ]
      },
      {
        id: "film_score",
        name: "Film score",
        zh: "電影配樂",
        name_origin: "Score 原本是「總譜」的意思，也就是把所有樂器的譜寫在一起的大樂譜。Film score 就是專門為一部電影寫的音樂，常和「原聲帶」（soundtrack）混用，不過原聲帶有時也包含電影裡的流行歌曲。",
        one_liner: "看不見的說書人：英雄出場時號角響起，壞人靠近時低音變暗，觀眾還沒看到就先感覺到了。",
        born: [
          "早期的默片沒有聲音，電影院會請鋼琴手或小樂團在現場伴奏，常常是挑現成的曲子來配。1908 年，法國作曲家 Saint-Saëns 替默片《吉斯公爵遇刺記》寫了專屬音樂，常被列為最早的原創電影配樂之一。",
          "有聲電影出現後，好萊塢開始請作曲家寫大型的管弦樂配樂。1933 年 Max Steiner 為《King Kong》（金剛）寫的配樂，讓音樂緊緊跟著畫面的動作走，被很多音樂史當作好萊塢交響配樂的重要起點。"
        ],
        listen_for: [
          { title: "英雄的銅管", text: "小號、法國號吹出雄壯的主題旋律，一聽就知道主角要出場了。" },
          { title: "寬廣的弦樂", text: "大批弦樂拉出長長的旋律，負責感動、壯闊的畫面。" },
          { title: "定音鼓", text: "timpani（定音鼓）是可以調音高的大鼓，「咚隆隆」地滾奏，讓場面更有份量。" },
          { title: "角色的主題", text: "同一段旋律會在電影裡反覆出現，代表某個角色或某種情緒，這就是 leitmotif（主導動機）。" }
        ],
        story: [
          "1975 年，John Williams 替《Jaws》（大白鯊）寫的配樂只用兩個低音一來一回，就讓觀眾感覺鯊魚越來越近，拿下了奧斯卡最佳原創配樂。據說導演 Spielberg 第一次聽到時，還以為他在開玩笑。",
          "兩年後，他替《Star Wars》（星際大戰）寫出氣勢磅礴的交響配樂，還替主要角色寫了專屬的主題旋律。2005 年，美國電影學會（AFI）把它選為美國電影史上的第一名配樂。"
        ],
        descendants: "今天的電影配樂常把管弦樂和電子聲音混在一起，Hans Zimmer 就是代表人物，他在 2022 年以《沙丘》拿下第二座奧斯卡。電影預告片也從配樂這一支長出了專門的「預告片音樂」。",
        vocals: false,
        prompt: "Hollywood film score, grand symphony orchestra, heroic brass fanfare theme, sweeping strings, timpani, adventurous, cinematic, majestic",
        prompt_zh: "好萊塢電影配樂／大型交響樂團／英雄般的銅管號角主題（fanfare，號角齊鳴的開場旋律）／氣勢寬廣的弦樂／定音鼓／冒險感／電影感／雄偉莊嚴",
        takes: [
          { id: "9c04df1d-047f-481f-b687-ceb1ae131223", duration: 29.56, bpm: 140.2, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "timpani", "orchestral"] },
          { id: "b181272e-1f66-4536-863c-aa386f2b09d7", duration: 29.92, bpm: 107.9, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "timpani", "orchestral"] }
        ]
      },
      {
        id: "epic_trailer",
        name: "Epic trailer music",
        zh: "預告片音樂",
        name_origin: "中文維基沒有這個條目，也沒有固定的中文名稱，這裡依字面譯成「預告片音樂」。英文常叫 trailer music，網路上也常被叫作 epic music（史詩音樂），因為聲音巨大、氣勢磅礴。",
        one_liner: "兩分鐘內把你的心跳從零拉到最高：巨鼓、合唱、銅管轟炸，一切只為了讓你想買票。",
        born: [
          "電影預告片通常比電影配樂更早做好，所以預告片沒辦法直接用電影本身的音樂，常常要另外找。1990 年代起，出現了專門替預告片寫音樂的公司，例如 1993 年在美國成立的 Immediate Music。",
          "2006 年，來自挪威的 Thomas Bergersen 和英國的 Nick Phoenix 在洛杉磯成立 Two Steps from Hell。這類公司的作品原本只授權給電影公司使用，直到 2010 年他們推出第一張公開發行的專輯《Invincible》，一般聽眾才能直接買來聽。"
        ],
        listen_for: [
          { title: "巨大的打擊樂", text: "像巨人在敲戰鼓一樣的低沉重擊，「轟！轟！」打在你胸口上。" },
          { title: "急促的弦樂", text: "弦樂用短促、跳動的音一直重複（ostinato，頑固音型），讓人越聽越緊張。" },
          { title: "沒有歌詞的合唱", text: "一大群人用「啊—」「喔—」這類母音合唱，聽起來神聖又壯觀。" },
          { title: "一路堆到爆炸", text: "整首曲子幾乎只有一個方向：越來越大、越來越緊，最後在最高點炸開。低音銅管的重擊常被叫做「BRAAAM」。" }
        ],
        story: [
          "2010 年電影《Inception》（全面啟動）的預告片裡，一聲巨大低沉、像號角又像船笛的「BRAAAM」讓全世界印象深刻，之後幾年無數預告片都在模仿。",
          "有趣的是，這個聲音到底是誰發明的，到現在都有爭論：替前導預告片做聲音的 Mike Zarin 說是他先做出來的；電影配樂家 Hans Zimmer 說，是他照著劇本裡「像遠方號角的低沉巨響」這段描述做出來的；正式預告片則由 Zack Hemsey 配樂，他沒有說聲音是自己發明的，只認為把它當成音樂的一部分是他的點子。幾個人的說法並不一致。"
        ],
        descendants: "預告片音樂的大鼓、合唱和頑固音型，在電玩配樂、運動賽事和網路影片裡也很常聽到，也讓「史詩音樂」成為一種有很多聽眾的獨立音樂類型。",
        vocals: false,
        prompt: "epic trailer music, 2010s, massive pounding percussion hits, staccato string ostinato, huge wordless choir, low brass blasts, building tension to a giant climax, cinematic",
        prompt_zh: "史詩預告片音樂／2010 年代／巨大的打擊樂重擊／短促跳動的弦樂頑固音型／沒有歌詞的龐大合唱／低音銅管轟鳴／張力一路堆疊到巨大的高潮／電影感",
        takes: [
          { id: "08b85c45-be4d-4c2b-9789-270ed2ad6f1a", duration: 29.2, bpm: 131.6, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "timpani", "cinematic", "techno", "epic", "orchestral"] },
          { id: "b7c0277a-d38a-4b14-9f04-5990632d805e", duration: 30, bpm: 201.9, key: "G minor", meter: "3/4", heard: ["instrumental", "no voice", "timpani", "orchestral"] }
        ]
      }
    ],
    pairs: [
      { a: "baroque", b: "classical_era", difference: "請先聽伴奏。巴洛克常有叮叮噹噹的大鍵琴，節奏像馬達一樣一路往前衝，旋律上掛滿裝飾音。古典時期的旋律比較乾淨，一問一答很整齊，伴奏輕巧地退在後面，音量也會漸強漸弱。" },
      { a: "gregorian_chant", b: "renaissance_polyphony", difference: "請數一數有幾條旋律。葛利果聖歌只有一條，大家唱同一個音，而且只有男聲。文藝復興複音音樂有好幾條旋律同時進行，你唱一句、我接一句，常常有男有女，聽起來是一片交織的和聲。" },
      { a: "romantic", b: "impressionism", difference: "兩種都很有感情，但方式不同。浪漫時期像在大聲說故事，旋律清楚，一路堆到激動的高潮。印象樂派像在畫一幅模糊的風景，和聲像暈開的水彩，很少有大爆發，聽完記得的是一種「氣氛」，而不是一段旋律。" },
      { a: "film_score", b: "epic_trailer", difference: "兩種都用大樂團，但目的不同。電影配樂要陪觀眾看兩小時，有清楚的主題旋律，會跟著劇情轉折變化。預告片音樂只有兩三分鐘，重點是巨大的鼓、合唱和不斷重複的急促音型，一路往上堆到爆炸，旋律反而不是重點。" }
    ]
  }
;
