// Data for the genre listening guide: the Pop family (index.html renders whatever is in window.FAMILIES).
// Same shape as edm.family.js. `prompt` is the exact style string sent to Suno.
// Story text drafted and web-checked by a research agent on 2026-12-02 for junior-high readers
// (no music background). Single-source or oral-history claims are worded "reportedly" / "the usual story is".
// English edition translated from data/zh/pop.family.js.
// `takes`, `clips` and `note` hold __...__ placeholders that a script fills in later with clip ids,
// measured bpm/key and analysis notes. Do not edit the placeholders by hand.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
// `bpm_range` is omitted for traditional_pop, j_pop, k_pop and mandopop: their tempo varies too widely
// (ballads to dance songs) for one usual range. The remaining ranges are reasonable estimates, not sourced figures.
(window.FAMILIES = window.FAMILIES || {}).pop =
  {
    id: "pop",
    name: "Pop",
    en: "Pop",
    tagline: "Songs written for the most people, the kind you start humming after one listen",
    intro: [
      "Pop music (short for \"popular\") isn't defined by one drum beat or one instrument. It's defined by a goal: to get as many people as possible to like a song, remember it and sing along. So what pop songs share is a catchy melody, clear lyrics and a chorus you can't forget after one listen.",
      "The story starts in New York in the late 19th century. A street called Tin Pan Alley was packed with publishers selling sheet music (songs printed on paper). Professional songwriters turned out songs like a factory, so people could buy them and play and sing them at home. Then radio, records and the charts came along, and singers moved to center stage. Those were the first pop songs.",
      "In the late 1950s, rock and roll and rhythm and blues won young people over. Pop changed its look too: the 1960s brought the sweet harmonies of girl groups, and the 1980s brought electronic sounds made with synthesizers and drum machines. On top of that, MTV made watching a song as important as hearing it.",
      "Pop doesn't belong only to the US and the UK. Shanghai already had Chinese-language pop songs in the 1920s. Japan grew city pop in the 1970s and '80s, which later developed into J-pop. South Korea built the K-pop idol industry in the 1990s. And Taiwan has been one of the most important centers of Mandarin pop.",
      "Some of the ten styles on this page are pop from different decades, and some are pop from different places. They borrow from each other all the time, so when you listen, pay attention to the era, the instruments and the language. Those are your best clues."
    ],
    terms: [
      { term: "verse", zh: "the storytelling part", explain: "The part of a song that tells the story. Each verse has about the same melody, but the words change, like chapter one and chapter two of a story." },
      { term: "chorus", zh: "the main repeated part", explain: "The most important part of a song and the part repeated most. It is usually the highest and liveliest part, too. The part everyone sings along to is almost always the chorus." },
      { term: "hook", zh: "the catchy bit", explain: "A short melody, line or sound you can't forget after one listen. Like a fishing hook, it \"catches\" your ear. It is often in the chorus." },
      { term: "chord", zh: "notes played together", explain: "Several notes played at the same time, like pressing three piano keys at once. Chords decide whether a song sounds happy, sad or tense." },
      { term: "key change", zh: "moving the song higher", explain: "Late in a song, the whole song suddenly moves up a step, and every note gets a bit higher. It feels like climbing the stairs to a new floor, and it makes the last chorus sound more exciting." },
      { term: "harmony", zh: "matching notes sung together", explain: "While the lead singer sings the melody, other people sing different notes that fit well with it. The voices stack up and sound fuller and prettier. Choirs depend on harmony." },
      { term: "crooner", zh: "soft, smooth singer", explain: "A type of male singer that appeared in the 1920s and was most popular in the 1940s and 1950s. A crooner sings close to the microphone in a soft, warm voice, as if talking right into your ear, instead of singing loudly." },
      { term: "producer", zh: "the song's director", explain: "The person who \"makes\" a song: they decide which instruments to use, how the sounds are shaped and how the singer should sing. Much like a film director, they may never go on stage, but they decide what the whole song sounds like." },
      { term: "synthesizer", zh: "electronic sound-making keyboard", explain: "An instrument that makes sounds \"out of thin air\" with electronic circuits or a computer. It usually looks like a keyboard. It can imitate all sorts of instruments, or make sci-fi sounds that don't exist in the real world." },
      { term: "drum machine", zh: "a machine that drums", explain: "A machine that plays drums by itself. You set which steps get the kick drum and which get the snare, and it repeats them exactly, over and over, without ever getting tired." },
      { term: "music video", zh: "a short film for a song", explain: "A short film made for a song that gives it pictures and a story. After the American channel MTV launched in 1981, music videos became a must-have weapon for pop singers." },
      { term: "idol", zh: "company-trained singing, dancing star", explain: "In Japan and South Korea, a singer who has been trained by a company for a long time and must be able to both sing and dance. Fans support not just the songs but the person. The training period before an official debut is called being a \"trainee.\"" }
    ],
    lanes: [
      { id: "tin_pan_alley", label: "Tin Pan Alley", start: 1885, parent: null },
      { id: "traditional_pop", label: "Traditional Pop", start: 1940, parent: "tin_pan_alley" },
      { id: "rhythm_and_blues", label: "Rhythm and Blues / Doo-wop", start: 1949, parent: null },
      { id: "girl_group", label: "Girl Group", start: 1958, parent: "rhythm_and_blues" },
      { id: "disco", label: "Disco", start: 1972, parent: "rhythm_and_blues" },
      { id: "synth_pop", label: "Synth-pop", start: 1977, parent: null },
      { id: "dance_pop", label: "Dance-pop", start: 1980, parent: "disco" },
      { id: "teen_pop", label: "Teen Pop", start: 1986, parent: "dance_pop" },
      { id: "city_pop", label: "City Pop", start: 1975, parent: null },
      { id: "j_pop", label: "J-pop", start: 1988, parent: "city_pop" },
      { id: "k_pop", label: "K-pop", start: 1992, parent: "dance_pop" },
      { id: "shidaiqu", label: "Shidaiqu (Shanghai)", start: 1927, parent: null },
      { id: "mandopop", label: "Mandopop", start: 1975, parent: "shidaiqu" },
      { id: "indie_pop", label: "Indie Pop", start: 1979, parent: null }
    ],
    timeline: [
      { year: 1885, lane: "tin_pan_alley", title: "Tin Pan Alley takes shape", text: "From around 1885, many sheet-music publishers gathered on West 28th Street in Manhattan, New York. The usual story is that a journalist thought all the cheap pianos playing at once sounded as noisy as people banging tin pans in an alley, so the street became known as Tin Pan Alley." },
      { year: 1927, lane: "shidaiqu", title: "\"Maomao Yu\" (\"Drizzle\")", text: "In 1927, Li Jinhui in Shanghai wrote \"Maomao Yu\" (\"Drizzle\"), which his daughter Li Minghui sang and recorded. It is often seen as the first Chinese-language pop song, and Li Jinhui is called \"the father of Chinese pop music.\"" },
      { year: 1940, lane: "traditional_pop", title: "The first national chart", text: "On July 27, 1940, Billboard magazine published its first national chart of best-selling records in the US. Number one was \"I'll Never Smile Again\" by Tommy Dorsey's band, sung by a still-young Frank Sinatra." },
      { year: 1961, lane: "girl_group", title: "A girl group reaches number one", text: "In early 1961, The Shirelles' \"Will You Love Me Tomorrow\" reached number one on the Billboard Hot 100 (the most important US singles chart). It is often called the first song by a girl group to top that chart. It was written by Gerry Goffin and Carole King, a songwriting duo from New York." },
      { year: 1975, lane: "mandopop", title: "The folk song movement begins", text: "On June 6, 1975, Yang Hsien held a \"Modern Folk Song Concert\" at Zhongshan Hall in Taipei, where he sang poems by the poet Yu Kwang-chung that he had set to music. This concert is seen as the start of Taiwan's campus folk song movement, when young people began to \"sing their own songs.\"" },
      { year: 1979, lane: "synth_pop", title: "Synths top the UK chart", text: "In the summer of 1979, Gary Numan's band Tubeway Army reached number one on the UK singles chart with \"Are 'Friends' Electric?\" British young people discovered that songs made with synthesizers could be huge hits too." },
      { year: 1981, lane: "synth_pop", title: "MTV launches", text: "On August 1, 1981, the American channel MTV went on the air, playing music videos 24 hours a day. The first video it showed was The Buggles' \"Video Killed the Radio Star.\" Many British synth bands became famous in the US thanks to their music videos." },
      { year: 1983, lane: "dance_pop", title: "Madonna's debut", text: "In July 1983, Madonna released her first album, and the single \"Holiday\" made the US top 20. Critics often say she is the one who made dance-pop truly popular." },
      { year: 1986, lane: "indie_pop", title: "The C86 tape", text: "In 1986, the British music weekly NME put out a compilation cassette called C86, with guitar bands from small record labels. It is often thought to have shaped people's idea of \"indie\" (independent) music." },
      { year: 1988, lane: "j_pop", title: "The word \"J-POP\" is born", text: "In 1988, the Tokyo radio station J-WAVE went on the air. The usual story is that J-WAVE staff came up with the word \"J-POP,\" which at first meant only Japanese music that sounded very Western. (Some say someone else used it first; accounts differ.)" },
      { year: 1992, lane: "k_pop", title: "Seo Taiji and Boys", text: "In April 1992, Seo Taiji and Boys performed \"Nan Arayo\" (\"I Know\") on a TV talent show, and the judges gave them the lowest score of the night. The song then sold hugely and brought rap and dance music into Korean pop. It is often treated as the starting point of modern K-pop." },
      { year: 1999, lane: "teen_pop", title: "Britney hits number one", text: "At 16, Britney Spears recorded her debut single, \"...Baby One More Time,\" in Stockholm, Sweden. In January 1999 it reached number one on the US Hot 100. It was written and produced by the Swedish producer Max Martin." },
      { year: 2012, lane: "k_pop", title: "\"Gangnam Style\" passes one billion", text: "On December 21, 2012, PSY's \"Gangnam Style\" became the first video in YouTube history to pass one billion views." },
      { year: 2017, lane: "city_pop", title: "\"Plastic Love\" is reborn online", text: "In 2017, someone uploaded Mariya Takeuchi's 1984 song \"Plastic Love\" to YouTube. The recommendation system kept pushing the video to users all over the world, and its views shot up into the tens of millions. Many young people outside Japan first discovered city pop through this song." },
      { year: 2020, lane: "indie_pop", title: "A winning album made in a bedroom", text: "Billie Eilish and her brother Finneas made the album When We All Fall Asleep, Where Do We Go? in a small bedroom studio at home. In January 2020 it won the Grammy for Album of the Year. This is often used to show that you don't need a big studio: you can make songs the whole world listens to at home." },
      { year: 2023, lane: "j_pop", title: "YOASOBI's \"Idol\"", text: "\"Idol,\" the opening theme YOASOBI wrote for the anime Oshi no Ko, reached number one on Billboard's Global Excl. US chart in June 2023. It was the first Japanese-language song to top that chart." }
    ],
    rhythms_heading: "First, meet 4 rhythms and sounds",
    rhythms_note: "Pop songs rarely stand out because of a special drum beat. They rely on catchy chords, bright sounds and a groove that makes you want to clap. The four sounds below are \"parts\" that lots of pop songs share.",
    rhythms: [
      {
        id: "four_chords",
        term: "four-chord progression",
        zh: "four chords on repeat",
        meaning: "Just four chords taking turns over and over, such as C, G, Am and F, can carry a whole song. In music terms it's called the I–V–vi–IV chord progression. It is so common that in 2008 the Australian comedy band The Axis of Awesome performed a piece called \"Four Chords,\" singing a long string of different famous songs over the same four chords. It showed that many hit songs share exactly the same \"skeleton.\" This clip is just piano, changing to a new chord every bar. Try counting: after four changes, are you back at the start?",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["8f202ec9-94a4-46be-a594-4127df1881b9", "458fa453-9884-45f5-b158-50cad14c8421"]
      },
      {
        id: "gated_snare",
        term: "gated reverb snare",
        zh: "a huge, cut-off snare",
        meaning: "Reverb is the echo you hear when sound bounces around a big room. A gate is like a switch: just as the echo starts to grow, it gets shut off with a \"click.\" Put them together and the snare drum sounds like a huge \"BAM!\" in a gym, yet it stays clean and sharp, with no long tail. According to recording engineer Hugh Padgham, he and drummer Phil Collins found this sound by accident around 1980 while recording the singer Peter Gabriel. It later became the most iconic drum sound of 1980s pop.",
        pattern: { bpm: 110, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "This is the most basic pop drum beat: the kick drum lands around beats 1 and 3, the snare on beats 2 and 4, and the hi-hat (a pair of small cymbals) plays evenly. What's special isn't where the hits are, but how the snare on beats 2 and 4 sounds: loud and explosive, yet cut off right away." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["5b522345-2765-4791-a257-b0436d6def8d", "79e99b1d-78c1-4fc9-aeba-bc860a747113"]
      },
      {
        id: "synth_arp",
        term: "synth arpeggio",
        zh: "rolling synth notes",
        meaning: "An arpeggio plays the notes of a chord one at a time in a quick cycle, rolling along like \"doo-dee-doo-dee-doo-dee,\" instead of pressing them all at once. A synthesizer can run this pattern automatically with perfect timing, so 1980s synth-pop loved it. It sounds sparkly and high-tech. This clip has no drums, so listen for that string of notes that keeps going around and around.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["8b3bd0d3-8cef-40bb-86b9-b7b1e2ddd0f5", "cff3b49e-e9d1-45b6-9cb6-f538ed17141c"]
      },
      {
        id: "claps",
        term: "handclaps on 2 and 4",
        zh: "",
        meaning: "A bar has four beats, and pop songs most often put the accent on beats 2 and 4. This is called the backbeat. When a concert crowd claps along, they usually clap on those two beats: \"one, CLAP, three, CLAP.\" This clip has no instruments at all, only claps and finger snaps. Clap along with it and feel the most basic groove in pop.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["a16b43ff-b0c6-4c8b-b982-04fe345ad49a", "498ca4c6-84ce-49fd-b6c7-bf7a22cfd7a0"]
      }
    ],
    genres: [
      {
        id: "traditional_pop",
        name: "Traditional Pop",
        zh: "",
        name_origin: "In English it is also called classic pop, or pre-rock and roll pop (the pop songs from before rock and roll arrived). The most classic songs in this style, the ones recorded again and again, are called standards.",
        one_liner: "Like a scene from an old movie: a singer in a suit softly sings a love song over a big orchestra. Elegant and romantic.",
        born: [
          "Traditional pop has its roots in America in the 1920s and 1930s. Most songs back then were written by professional songwriters for New York's Tin Pan Alley, Broadway musicals and Hollywood films. Irving Berlin and George Gershwin are leading examples.",
          "Around 1925, records started to be made with electric microphones. Singers no longer had to shout. They could get close to the mic and sing softly. This gave rise to the crooner (a singer with a soft, warm voice), and Bing Crosby was one of the first to make this way of singing big. This music was most popular from about the mid-1940s to the mid-1950s."
        ],
        listen_for: [
          { title: "A soft male voice", text: "The singer doesn't shout. He sings slowly in a warm, smooth voice, with every word clear, as if talking into your ear." },
          { title: "A lush orchestra", text: "Behind the singer there is often a whole big orchestra: strings spread underneath like silk, with touches of brass and woodwinds now and then." },
          { title: "Brushed drums", text: "The drummer often sweeps metal brushes across the snare drum, \"shh, shh.\" It is very quiet and has a bit of swing (a relaxed, bouncy feel)." },
          { title: "The song comes first", text: "The melodies and lyrics are neatly crafted, and the same song is often recorded by many singers. The more it's sung, the more classic it becomes." }
        ],
        story: [
          "In July 1940, Billboard magazine published its first national record chart. Number one was \"I'll Never Smile Again\" by Tommy Dorsey's band, sung by Frank Sinatra. The song's success is said to have been a big reason Sinatra later decided to leave the band and go solo.",
          "Sinatra went on to become the most famous singer of this music. But by the late 1950s, rock and roll was getting more and more popular, and traditional pop was slowly pushed off the charts. You could mostly only hear it on TV shows and in Las Vegas stage shows."
        ],
        descendants: "Traditional pop left behind a large collection of standards that singers still record today. The Grammys even have an award for Best Traditional Pop Vocal Album. Its way of making songs (professional songwriters write them, singers sing them) was also carried on by later pop music.",
        vocals: true,
        lyrics: "Moonlight on the avenue tonight\nEvery little star is shining bright\nTake my arm, we'll stroll a while\nAll I need is your sweet smile",
        lyrics_zh: "",
        prompt: "traditional pop, 1950s, crooner male vocal, lush orchestra with strings, gentle swing rhythm, brushed drums, romantic, elegant, 90 bpm",
        prompt_zh: "Asks for a romantic, elegant 1950s-style song: a man singing softly over a big string orchestra, with a gentle swinging rhythm and drums played with brushes, at 90 beats per minute.",
        takes: [
          { id: "8c66ecd5-74a5-4344-9290-638cd8374375", duration: 30.76, bpm: 130.8, key: "E major", meter: "4/4", heard: ["song", "male vocals", "timpani", "jazz"] },
          { id: "76c9e601-b149-4f71-abd9-2e43b007c193", duration: 30.76, bpm: 127.8, key: "Eb major", meter: "4/4", heard: ["song", "male vocals", "jazz", "1960s"] }
        ]
      },
      {
        id: "girl_group",
        name: "Girl Group",
        zh: "",
        name_origin: "Here, \"girl group\" means the pop groups of three or four young women who sang sweet harmonies in the US from the late 1950s to the mid-1960s.",
        one_liner: "Like a teenage girl's secret feelings on the walk home from school: the lead singer sings what's in her heart, her friends sing \"sha-la-la\" behind her, and a big band booms in the background.",
        born: [
          "Girl groups appeared in the US in the late 1950s. Their roots were Black rhythm and blues and doo-wop (a singing style where many people sing harmonies together using sounds like \"doo-wop\"). The Chantels' \"Maybe\" (1958) is often thought of as the earliest girl group sound.",
          "Most of these songs were written by professional songwriters in New York. They worked together in the Brill Building on Broadway and in nearby offices, so this way of writing songs is called the \"Brill Building sound.\" The duo Carole King and Gerry Goffin are leading examples."
        ],
        listen_for: [
          { title: "Lead singer plus harmonies", text: "One girl sings the main melody, and the others answer behind her with \"ooh,\" \"sha-la-la\" or by repeating the words." },
          { title: "A big, booming sound", text: "Many instruments play the same part at the same time, with lots of echo added, so the whole song sounds thick and huge. This is the Wall of Sound." },
          { title: "Castanets and tambourine", text: "You often hear castanets going \"clack-clack,\" a tambourine going \"shh-shh\" and handclaps, which make the rhythm livelier." },
          { title: "Lyrics about young love", text: "The words are mostly about secret crushes, dates and waiting for the one you love. They are stories written for teenagers." }
        ],
        story: [
          "Producer Phil Spector invented the famous \"Wall of Sound.\" At Gold Star Studios in Los Angeles, he brought in a big crowd of musicians and had several guitars and several pianos play the same part at once. Then he sent the sound into an echo chamber made of concrete, creating a sound as thick as a wall. He produced The Ronettes' \"Be My Baby\" (1963, number 2 in the US), and its opening drum beat (the snare hits hard on the fourth beat of each bar) is still very famous today.",
          "Around the same time, Motown Records in Detroit also launched many girl groups. One of them, The Supremes, scored 12 number ones on the Hot 100, making them the most successful girl group in chart history. From 1964, the Beatles and other British bands swept across America, and the girl group craze slowly faded."
        ],
        descendants: "The harmonies and production style of girl groups influenced later Motown soul music and many rock bands. From the Spice Girls and Destiny's Child in the 1990s to today's K-pop girl groups, the idea of a group of girls singing together and being seen together lives on.",
        bpm_range: [100, 140],
        vocals: true,
        lyrics: "He walked me home from school today (sha-la-la)\nI didn't know just what to say (sha-la-la)\nMy heart goes boom when he is near\nOh, I hope he'll stay right here",
        lyrics_zh: "",
        prompt: "early 1960s girl group pop, Brill Building songwriting, wall of sound production, female lead with doo-wop backing harmonies, castanets, big echoing drums, strings, sweet, 125 bpm",
        prompt_zh: "Asks for a sweet early-1960s girl group song: a female lead with doo-wop-style backing voices, a huge, echoey Wall of Sound with castanets, big drums and strings, at 125 beats per minute.",
        takes: [
          { id: "5870ea60-5160-4f6f-afd7-17a05ff585c4", duration: 30.76, bpm: 130.2, key: "F major", meter: "4/4", heard: ["song", "female vocals", "R&B", "1960s"] },
          { id: "7751ddf6-2716-41e3-9636-424c5accdade", duration: 30.76, bpm: 128.3, key: "D minor", meter: "4/4", heard: ["song", "female vocals", "R&B", "1960s"] }
        ]
      },
      {
        id: "synth_pop",
        name: "Synth-pop",
        zh: "",
        name_origin: "Synth is short for synthesizer, so synth-pop simply means \"pop made with synthesizers.\"",
        one_liner: "Like walking into a 1980s arcade full of flashing neon: the tunes sparkle, but the singing feels a little cold and a little lonely.",
        born: [
          "Synth-pop appeared in the late 1970s, mainly in the UK, West Germany and Japan. The German band Kraftwerk is considered the most influential pioneer. Japan's Yellow Magic Orchestra (YMO), which released its first album in 1978, was also an important early band.",
          "In the early 1980s, synthesizers became cheaper and easier to use. Young people didn't need to learn every instrument in a band: one synthesizer and one drum machine were enough to make a whole song. So a huge wave of synth bands popped up in the UK."
        ],
        listen_for: [
          { title: "Synths in the lead", text: "The melody, chords and bass are almost all played on synthesizers. The sound is bright, a bit like an electronic toy." },
          { title: "A catchy synth tune", text: "There's often a short tune played on a synth that keeps coming back. It's even easier to remember than the lyrics." },
          { title: "Drum machine beats", text: "The drums are played by a machine, so they are perfectly steady. In the 1980s you often heard that huge but very short snare sound, too." },
          { title: "Cool, distant vocals", text: "Early singers often sang in a calm, distant way, like a robot sharing its feelings. Later, there were also many singers full of emotion." }
        ],
        story: [
          "Gary Numan reportedly decided to switch to an electronic sound after he found a synthesizer in a recording studio in late 1978. The next summer, his band Tubeway Army reached number one in the UK with \"Are 'Friends' Electric?\"",
          "After MTV launched in 1981, British bands' carefully made music videos broke into America. The Human League's \"Don't You Want Me\" was first the UK Christmas number one in 1981, then reached number one on the US Hot 100 in July 1982. This wave of British bands taking over the US charts became known as the \"Second British Invasion.\""
        ],
        descendants: "In the late 1980s, synth-pop slowly gave way to dance music such as house and techno. But its sound never really went away: Lady Gaga in the 2000s and The Weeknd's \"Blinding Lights,\" a US number one in 2020, both carry a strong 1980s synth flavor.",
        bpm_range: [100, 135],
        pattern: { bpm: 120, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "The drum machine plays the most basic pop beat: the kick drum around beats 1 and 3, the snare on beats 2 and 4, and the hi-hat going evenly, \"tss, tss, tss, tss.\" The beat is very simple because the star is the synth melody on top. This is a simplified, typical example." },
        vocals: true,
        lyrics: "Neon city on a video screen\nYou and I in a pixel dream\nDial my number, don't be late\nSignals crossing, we can't wait",
        lyrics_zh: "",
        prompt: "1980s synth-pop, analog synthesizers, catchy synth lead hook, drum machine, synth bass, cool detached male vocal, bright yet melancholy, 120 bpm",
        prompt_zh: "Asks for 1980s synth-pop built on old-style analog synths and a drum machine, with a catchy synth tune, synth bass and a cool, distant male singer, sounding bright but a little sad, at 120 beats per minute.",
        takes: [
          { id: "7076b375-1d90-4855-9146-d98356b05452", duration: 30.76, bpm: 121.8, key: "D minor", meter: "4/4", heard: ["song", "male and female vocals", "synthesizer", "hi nrg", "disco", "1980s"] },
          { id: "542dc80d-b7ad-48d7-a553-e9f6256eae32", duration: 30.76, bpm: 127.1, key: "D minor", meter: "4/4", heard: ["song", "male vocals", "synthesizer"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "synth-pop",
          note: "These two clips were given only one word: \"synth-pop.\" The result was female vocals at about 136 to 139 beats per minute, and one clip was heard as having a synthwave flavor (a modern electronic style that imitates the 1980s). The detailed version above has male vocals at 122 to 127 beats per minute, and one clip was heard as hi-NRG (fast 1980s dance music). Both prompts produced synth-pop, but the feel of the era is a bit different: when you give only the name, Suno decides lots of details on its own.",
          takes: [
          { id: "439d36c6-976d-4c8b-8ce8-c25f3a0e80b4", duration: 29.96, bpm: 136.1, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "synthwave"] },
          { id: "39cdfa71-0d5c-466a-8cb4-d0333917dbb1", duration: 30.76, bpm: 139.1, key: "E minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "electronic", "dreamy ethereal"] }
        ]
        }
      },
      {
        id: "dance_pop",
        name: "Dance-pop",
        zh: "",
        name_origin: "The name is simply dance plus pop: pop songs that work on the dance floor and are also catchy and easy to sing.",
        one_liner: "Like a whole concert crowd dancing together: the beat keeps pounding, and the moment the chorus hits, everyone sings along at the top of their lungs.",
        born: [
          "Dance-pop appeared in the US and the UK in the late 1970s and early 1980s. It grew out of disco, synth-pop and other dance music.",
          "Its biggest feature is that producers are in charge: the producer builds the beat, the sounds and the chorus first, then hands the song to a singer. Critics often call Madonna, who debuted in 1983, the person who made dance-pop truly popular."
        ],
        listen_for: [
          { title: "A steady dance beat", text: "The drums are strong, and the kick drum often hits on every beat, so you want to move right away." },
          { title: "A huge chorus", text: "The song structure is simple. Everything is about pushing the chorus to the top so you remember it after one listen." },
          { title: "Bright synths", text: "Synths often hit short chords, \"dang, dang,\" over a bouncy synth bass." },
          { title: "Powerful vocals", text: "The lead voice is bright and strong, often a female singer who can carry the whole song." }
        ],
        story: [
          "In 1980s Britain there was a production team called Stock Aitken Waterman that was great at \"mass-producing\" dance hits. \"Never Gonna Give You Up,\" which they wrote and produced, kept Rick Astley at number one in the UK for five weeks in 1987, and reached number one in the US in 1988. They also made many dance songs for the Australian singer Kylie Minogue.",
          "Kylie Minogue still sings dance-pop today. In 2024, the Grammys gave out the award for Best Pop Dance Recording for the first time, and the winner was her song \"Padam Padam.\""
        ],
        descendants: "Dance-pop is the basic model for a lot of later pop: late-1990s teen pop, Lady Gaga and Katy Perry in the 2000s, and Dua Lipa's album and BTS's \"Dynamite\" in 2020 all belong to this big family. K-pop also borrows a lot from its methods.",
        bpm_range: [110, 130],
        pattern: { bpm: 122, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "As in disco and house, the kick drum hits on every beat (four-on-the-floor). The hi-hat sits between the kicks, and there is a snare or a clap on beats 2 and 4. This is a simplified, typical example. Real songs often change how busy the drums are between the verse and the chorus." },
        vocals: true,
        lyrics: "Turn the music up, I wanna feel the beat\nNothing's gonna stop me, I'm moving my feet\nHey, hey, come and dance with me\nTonight we're gonna be so free",
        lyrics_zh: "",
        prompt: "late 1980s dance-pop, punchy drum machine, bright synth stabs, funky synth bass, powerful female vocal, huge catchy chorus, club energy, 122 bpm",
        prompt_zh: "Asks for a late-1980s dance-pop club track: a punchy drum machine, short bright synth chords, funky synth bass, a powerful female singer and a huge, catchy chorus, at 122 beats per minute.",
        takes: [
          { id: "073cb0cf-2b98-434e-b68d-eccf02f62e33", duration: 30.76, bpm: 126.6, key: "D minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "hi nrg", "disco", "techno"] },
          { id: "4988b673-283f-4616-9075-c0508e5bdedc", duration: 29.16, bpm: 125.8, key: "D minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "bass instrument", "eurodance"] }
        ]
      },
      {
        id: "teen_pop",
        name: "Teen Pop",
        zh: "",
        name_origin: "Teen means teenager, so teen pop is \"pop written for teenagers.\" Its main listeners are roughly 10 to 18 years old.",
        one_liner: "Like the theme song of a teen TV drama: sweet harmonies, shiny production, and a sudden jump up in the last chorus that makes your heart race.",
        born: [
          "Pop songs for teenagers go back a long way: Frank Sinatra in the late 1940s and a group of teen idol singers in the early 1960s are examples. In the mid-to-late 1980s, groups like New Kids on the Block set off another wave.",
          "The most famous wave came in the late 1990s and early 2000s, when the Spice Girls from the UK and Backstreet Boys, *NSYNC and Britney Spears from the US were all huge at the same time. Many of the hits came from Cheiron Studios in Stockholm, Sweden, made by the producers Denniz Pop and Max Martin."
        ],
        listen_for: [
          { title: "Stacked harmonies", text: "Boy bands often have several members singing harmonies together, so the sound is sweet and full." },
          { title: "The final key change", text: "In the last chorus, the whole song often suddenly moves up a step (a key change), and the feeling gets pushed even higher." },
          { title: "Hooks you learn instantly", text: "A line or a short tune in the chorus repeats again and again. After two listens you're singing along." },
          { title: "Shiny production", text: "The sound is very clean and polished, mixing pop, R&B and dance-music drums." }
        ],
        story: [
          "When Max Martin wrote \"...Baby One More Time,\" he reportedly first wanted to give it to the R&B girl group TLC, but they turned it down. It then went to 16-year-old Britney Spears, who had just signed a record deal, and was recorded at Cheiron Studios in Stockholm.",
          "The song reached number one on the US Hot 100 in January 1999. It was the first US number one for both Britney and Max Martin. Max Martin went on to write many more number ones and became one of the most successful songwriters in US chart history."
        ],
        descendants: "In the early 2000s, teen pop cooled off, partly because it was everywhere and partly because its fans grew up. Many groups broke up or changed direction. But its methods (carefully built idols, singing and dancing as a group, professional production teams) were carried on by the idol industries in Japan and South Korea. K-pop is the clearest example.",
        bpm_range: [90, 130],
        vocals: true,
        lyrics: "Saw you by the lockers after class today\nMy heart did a backflip, words ran away\nMaybe it's a crush, maybe it's a sign\nText me back tonight and say you're mine",
        lyrics_zh: "",
        prompt: "late 1990s teen pop, boy band and bubblegum style, glossy production, layered vocal harmonies, key change, catchy hook, punchy synth beats, sweet young vocals, 100 bpm",
        prompt_zh: "Asks for a late-1990s teen pop song in a sugary boy-band style: sweet young voices in layered harmonies, a catchy hook, punchy synth beats, shiny production and a key change, at 100 beats per minute.",
        takes: [
          { id: "098a367c-1b64-4374-9c87-df5757053607", duration: 29.96, bpm: 101.8, key: "Eb major", meter: "4/4", heard: ["song", "vocals", "pop"] },
          { id: "5795ab6b-30c5-420d-b878-2f05340b1dee", duration: 30, bpm: 101, key: "Eb major", meter: "4/4", heard: ["song", "vocals", "bass instrument", "R&B"] }
        ]
      },
      {
        id: "city_pop",
        name: "City Pop",
        zh: "",
        name_origin: "City pop is an English-sounding term made up in Japan. Record companies and magazines started using it in the late 1970s to sell music that sounded urban and stylish.",
        one_liner: "Like driving through Tokyo's neon streets late at night: lights flow past the car window while the stereo plays something cool and relaxed.",
        born: [
          "City pop appeared in Japan in the mid-to-late 1970s. The bands Happy End and Sugar Babe (which released the album Songs in 1975) are seen as pioneers. Sugar Babe member Tatsuro Yamashita was later called the king of city pop.",
          "It soaked up the sounds of American AOR (soft, smooth rock for adult listeners), soft rock, funk and jazz. In the 1980s Japan's economy was booming (a time later called the \"bubble economy\"). Portable music players, car stereos and synthesizers became common, and this music, perfect for driving or shopping, reached its peak."
        ],
        listen_for: [
          { title: "Bouncy bass", text: "The bass player often hits the strings with a thumb, \"thwack, thwack\" (slap bass). It sounds springy and very funky." },
          { title: "Bright horns", text: "Trumpets, saxophones and other horns often play bright short phrases together, \"bap, bap.\"" },
          { title: "Warm electric piano", text: "You often hear the soft, glowing chords of an electric piano, together with a clean, crisp electric guitar." },
          { title: "A city-night mood", text: "The lyrics are often about the city, nighttime, driving, the beach and romance. The music is glamorous but has a light touch of loneliness." }
        ],
        story: [
          "In 1980, Tatsuro Yamashita wrote \"Ride on Time\" for a TV commercial for Maxell cassette tapes, and he even appeared in the ad himself. It became one of his best-known songs.",
          "City pop went out of style in Japan after the 1990s, but surprisingly it became popular again online in the 2010s. Besides Mariya Takeuchi's \"Plastic Love,\" Miki Matsubara's 1979 song \"Mayonaka no Door (Stay with Me)\" reached number one on Spotify's global Viral chart in December 2020. Young people around the world rediscovered this forty-year-old music."
        ],
        descendants: "City pop and other Japanese pop of the same era later flowed together into J-pop. When it came back to life online in the 2010s, it also inspired internet music styles like vaporwave and future funk, which slow down, speed up and re-edit old songs.",
        bpm_range: [95, 130],
        vocals: true,
        lyrics: "真夜中のハイウェイ　街の灯りが流れる\nラジオから聞こえる　あの夏のメロディー\n風に髪をなびかせ　どこまでも走ろう\nきらめく都会の夜　あなたと二人で",
        lyrics_zh: "On the highway at midnight, the city lights flow by. From the radio comes the melody of that summer. Let's drive on and on with the wind in our hair, just you and me in the sparkling city night. (Original Japanese lyrics written for this demo.)",
        prompt: "Japanese city pop, 1980s Tokyo, funky slap bass, bright horn section, glossy electric piano, clean chorus guitar, breezy female vocal in Japanese, urban night drive, 112 bpm",
        prompt_zh: "Asks for 1980s Tokyo city pop that feels like a night drive: funky slap bass, bright horns, smooth electric piano and a clean, shimmering guitar, with a breezy female singer in Japanese, at 112 beats per minute.",
        takes: [
          { id: "32123f66-0663-4191-8aa7-251f4e033c3a", duration: 30.36, bpm: 111.4, key: "E minor", meter: "4/4", heard: ["song", "female vocals", "saxophone", "city pop", "smooth jazz", "j pop"] },
          { id: "d3462968-4fae-4d19-b065-68e9cea1918a", duration: 29.6, bpm: 110.7, key: "D minor", meter: "4/4", heard: ["song", "female vocals", "keyboard", "city pop", "jazz", "j pop"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "city pop",
          note: "These two clips were given only two words: \"city pop.\" All four clips (including the two detailed ones above) were tagged as city pop by the analysis model. All were between 105 and 113 beats per minute, and all had female vocals. This shows Suno knows this name well: the name alone is enough to get the right sound. Here, a detailed prompt is mainly for choosing the instruments and mood you want, not for \"explaining what the genre is.\"",
          takes: [
          { id: "cf1e9471-a87f-4730-99b5-9aff02b21b62", duration: 29.88, bpm: 105.7, key: "D major", meter: "4/4", heard: ["song", "female vocals", "saxophone", "city pop", "smooth jazz"] },
          { id: "302644f3-33c8-443c-b5d0-4c8e1b14db27", duration: 30.76, bpm: 113, key: "F major", meter: "4/4", heard: ["song", "female vocals", "saxophone", "guitar", "city pop", "smooth jazz"] }
        ]
        }
      },
      {
        id: "j_pop",
        name: "J-pop",
        zh: "",
        name_origin: "J stands for Japan, so J-pop means Japanese pop music. This is another English-sounding term made up in Japan. The usual story is that it was coined in 1988 by the Tokyo radio station J-WAVE. The usual story is also that the name K-pop, for Korean pop, was later modeled on it.",
        one_liner: "Like an anime opening theme: the chords change fast, the melody climbs and dips, and when the chorus arrives you want to charge ahead.",
        born: [
          "Before the 1980s, mainstream pop songs in Japan were called kayōkyoku. The word J-POP appeared around 1988. At first it meant only Japanese music that sounded very Western, and it wasn't widely used for most Japanese pop until the mid-1990s. From the late 1980s, this music gradually replaced kayōkyoku as the mainstream.",
          "The 1990s were the biggest years for Japan's record market. In 1999, Hikaru Utada's album First Love sold more than 7 million copies in Japan, becoming the best-selling album in the history of Oricon (Japan's main music chart)."
        ],
        listen_for: [
          { title: "A three-part structure", text: "Songs often go A section, B section, then the most important part, the chorus (called \"sabi\" in Japanese), pushing the emotion up step by step." },
          { title: "Fast chord changes", text: "There are lots of chords and they change quickly. The melody rises and falls a lot, so it sounds dramatic." },
          { title: "Band plus piano", text: "The sound often comes from a band of piano, electric guitar, bass and drums, and the tempo is often fast." },
          { title: "Tied to anime", text: "Many J-pop songs are theme songs written for anime, TV dramas or commercials. This kind of tie-in is very common in Japan." }
        ],
        story: [
          "From the 2010s on, Japanese music moved into the age of streaming and the internet. The duo YOASOBI writes songs based on stories posted online, and it became hugely popular on streaming services.",
          "In 2023, \"Idol,\" the opening theme YOASOBI wrote for the anime Oshi no Ko, reached number one on Billboard's Global Excl. US chart. It was the first Japanese-language song to top that chart. Anime theme songs have become the way into J-pop for many people outside Japan."
        ],
        descendants: "J-pop has many branches, such as idol groups, visual kei rock and anime songs (anisong). Its idol culture and anime songs have also attracted huge numbers of fans overseas.",
        vocals: true,
        lyrics: "走り出そう　新しい朝へ\n胸のドキドキ　止まらないよ\n君と見た空　忘れないから\n明日へジャンプ　夢をつかもう",
        lyrics_zh: "Let's start running toward a new morning. My heart is pounding and won't stop. I'll never forget the sky I saw with you. Jump into tomorrow and catch your dream. (Original Japanese lyrics written for this demo.)",
        prompt: "J-pop, 2010s, bright and energetic, fast chord changes, piano and electric guitar band sound, cute clear female vocal in Japanese, big uplifting chorus, anime opening feel, 165 bpm",
        prompt_zh: "Asks for a bright, energetic 2010s J-pop song that feels like an anime opening: a piano-and-guitar band with quick chord changes, a cute, clear female singer in Japanese and a big, uplifting chorus, at 165 beats per minute.",
        takes: [
          { id: "bc8e1bd9-616e-42b9-97bb-f6b2238e9d4c", duration: 29.6, bpm: 168.2, key: "F major", meter: "4/4", heard: ["song", "female vocals", "piano", "pop"] },
          { id: "faf14890-755c-4a82-a708-e1bf723d176a", duration: 29.8, bpm: 168.5, key: "B major", meter: "4/4", heard: ["song", "female vocals", "piano", "pop"] }
        ]
      },
      {
        id: "k_pop",
        name: "K-pop",
        zh: "",
        name_origin: "K stands for Korea, so K-pop means Korean pop music. The usual story is that the name was modeled on J-pop.",
        one_liner: "Like a big, carefully rehearsed show: rap, group singing and hard-hitting dance beats come one after another, and every member gets a moment to shine.",
        born: [
          "Modern K-pop is often thought to have started in 1992. That year, Seo Taiji and Boys brought American rap and dance music into Korean pop. On their first TV appearance the judges gave them the lowest score, but their record sold hugely and turned Korean pop toward young people.",
          "In 1996, SM Entertainment launched the boy group H.O.T., which won over huge numbers of teenagers with catchy tunes and energetic dancing. From the late 1990s, entertainment companies began using a \"trainee system\" to build idols: young people spend years training in singing and dancing before they form a group and debut."
        ],
        listen_for: [
          { title: "Rap into chorus", text: "A song often has a rap section followed by a melodic group chorus, as if several styles were stitched together." },
          { title: "Korean mixed with English", text: "The lyrics are mostly in Korean, but the chorus and key lines are often in English, so people all over the world can sing along." },
          { title: "Heavy beats and bass drops", text: "The drums are heavy and loud. Often the music suddenly goes quiet for a moment, then bursts back in with a very heavy bass. This is called a \"drop.\"" },
          { title: "Members take turns", text: "Each member of the group handles a different part: some sing lead, some rap, and there are dance sections that make fans scream." }
        ],
        story: [
          "In 2012, PSY's \"Gangnam Style\" went viral on YouTube. In December it became the first video ever to pass one billion views, and the whole world was copying its \"horse-riding dance.\"",
          "BTS, who debuted in 2013, brought K-pop into the American mainstream. In 2020, their English-language single \"Dynamite\" debuted at number one on the US Hot 100, making them the first Korean group to top that chart."
        ],
        descendants: "K-pop combined teen pop, dance music, rap and polished music videos into an industry model. It has influenced idol groups across Asia and made South Korea a major source of the world's pop music.",
        vocals: true,
        lyrics: "오늘 밤 우리 빛나, shine like a star\n멈추지 마, 더 높이 날아\nYeah, turn it up, 심장이 뛰어\n우린 하나, we go all night",
        lyrics_zh: "Tonight we shine, shine like a star. Don't stop, fly higher. Yeah, turn it up, my heart is racing. We are one, we go all night. (Original Korean-English lyrics written for this demo.)",
        prompt: "K-pop, 2020s, slick high-budget production, hard-hitting dance beat, bass drop, rap verse then melodic chorus, group vocals in Korean and English, catchy hook, 125 bpm",
        prompt_zh: "Asks for a slick, big-budget 2020s K-pop dance track: a hard-hitting beat with a bass drop, a rap verse leading into a melodic chorus, and group vocals in Korean and English with a catchy hook, at 125 beats per minute.",
        takes: [
          { id: "44e2e966-6205-4aeb-b218-69c5c85f3873", duration: 30, bpm: 126.3, key: "F minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "electronic"] },
          { id: "80931fa2-7cab-4d7d-845d-fe0de4009939", duration: 29.84, bpm: 125.2, key: "Ab minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "electronic"] }
        ]
      },
      {
        id: "mandopop",
        name: "Mandopop",
        zh: "華語流行音樂",
        name_origin: "Mandopop is an English word made from Mandarin plus pop. It means pop songs sung in Mandarin Chinese. In early Shanghai, these songs were called shidaiqu (\"songs of the times\").",
        one_liner: "Like the ballad everyone picks at karaoke: as soon as the piano intro starts, everyone knows the chorus is going to hit the high notes.",
        born: [
          "Mandarin pop began in 1920s Shanghai, where it was called shidaiqu. \"Maomao Yu\" (\"Drizzle\"), written by Li Jinhui in 1927, is often seen as the first Chinese-language pop song. After 1949, Hong Kong and Taipei took over as the centers of Mandarin pop.",
          "In 1975, Taiwan's campus folk song movement took off, and university students began writing and singing their own songs. In the 1980s, Lo Ta-yu's album Zhi Hu Zhe Ye (1982) proved that pop lyrics could talk about society. At the same time, Teresa Teng's songs were hugely popular across the Chinese-speaking world. In mainland China there was even a joke: \"By day, listen to Old Deng (Deng Xiaoping); by night, listen to Little Deng (Teresa Teng, whose Chinese surname is also Deng).\""
        ],
        listen_for: [
          { title: "Piano or guitar intro", text: "Ballads often open with a quiet piano or acoustic guitar part that sets the mood right away." },
          { title: "Verses that take their time", text: "The verses are sung lower and softer, like telling a story. The lyrics matter a lot and are often about missing someone, breaking up and memories." },
          { title: "A chorus that soars", text: "In the chorus, the melody suddenly jumps higher and strings rush in. This is where the song's emotion is strongest." },
          { title: "Often very slow", text: "Ballads run at about 60 to 80 beats per minute, slower than walking. Mandopop has plenty of fast songs too; this is only the range for ballads." }
        ],
        story: [
          "In 1990, Taiwan held the first Golden Melody Awards (organized at the time by the Government Information Office of the Executive Yuan). They became one of the most important awards in Chinese-language music.",
          "In November 2000, Jay Chou released his first album, Jay, bringing R&B and hip-hop rhythms into Mandopop. The next year it won the Golden Melody Award for Best Pop Vocal Album. The 2000s are seen as the last golden age of the Chinese-language record market, and ballads by many Taiwanese singers were sung all over the Chinese-speaking world."
        ],
        descendants: "Mandopop has absorbed R&B, hip-hop, rock, electronic music and many other styles, and has branched into offshoots such as \"China wind\" (zhongguofeng), Mandarin rap and indie bands. In the streaming era, short-video platforms have become a key way for new songs to become hits.",
        vocals: true,
        lyrics: "窗外的雨還在下\n想起你說過的話\n那年夏天的晚風\n吹不散我的牽掛",
        lyrics_zh: "The rain outside the window is still falling. I remember the words you said. The evening breeze of that summer can't blow away my longing for you. (Original Chinese lyrics written for this demo.)",
        prompt: "Mandopop ballad, 2000s Taiwan, piano intro, strings, acoustic guitar, emotional male vocal in Mandarin Chinese, soaring chorus, heartfelt, 72 bpm",
        prompt_zh: "Asks for a heartfelt 2000s Taiwanese ballad: a piano intro, strings and acoustic guitar, an emotional male singer in Mandarin and a chorus that soars, at 72 beats per minute.",
        takes: [
          { id: "e4363b7a-ce98-459a-b346-0c251a298fdd", duration: 30.76, bpm: 70, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "piano", "guitar", "pop"] },
          { id: "0ee3603d-a1fe-4621-a4b2-5a0c618b6647", duration: 30.76, bpm: 71.5, key: "E major", meter: "4/4", heard: ["song", "male vocals", "duet", "piano", "pop"] }
        ]
      },
      {
        id: "indie_pop",
        name: "Indie Pop",
        zh: "",
        name_origin: "Indie is short for independent. It means music made without a big record company: the musicians record and release it themselves. A recent branch is called bedroom pop, meaning pop songs you can make in your own room.",
        one_liner: "Like writing in your diary alone in your room: jingly guitars, soft singing, a little dreamy and a little wistful.",
        born: [
          "Indie pop appeared in the UK in the late 1970s, branching off from post-punk (more experimental rock that came after punk). Scotland's Postcard Records (1979) and bands like Orange Juice often come up, and the later band The Smiths was one of the most successful examples.",
          "Its most important spirit is DIY (Do It Yourself): bands record and release their own music instead of chasing contracts with big record companies. In 1986, the C86 compilation cassette from the British weekly NME gave this music a name and an image."
        ],
        listen_for: [
          { title: "Jingly guitars", text: "Clean electric guitars with no distortion play bright, crisp chords. This sound is called jangle." },
          { title: "Soft, quiet vocals", text: "Singers usually don't belt out high notes. They sing gently, almost in a whisper." },
          { title: "Imperfect sound", text: "Recordings often keep a bit of roughness and hiss on purpose (lo-fi, short for low fidelity), which makes them feel more real and more personal." },
          { title: "Dreamy synths", text: "2010s bedroom pop often adds soft synths and cheap drum machines, like a daydream." }
        ],
        story: [
          "The internet made it easier to make music in your bedroom. American singer Clairo recorded \"Pretty Girl\" with simple equipment, and it went viral on YouTube in 2017. Her music is also classed as bedroom pop.",
          "Around the same time, Billie Eilish and her brother Finneas made a whole album in a small bedroom studio in their Los Angeles home. In January 2020, it won Album of the Year and other major Grammys. These two examples are often used to show that with just a computer and some ideas, you have a chance to be heard by the whole world."
        ],
        descendants: "Indie pop branched into styles such as twee pop (simple and sweet, with boys and girls singing together) and chamber pop (adding strings and other classical instruments). In the 2010s, bedroom pop used platforms like YouTube, SoundCloud and Spotify to send songs made at home straight to listeners' ears.",
        bpm_range: [90, 140],
        vocals: true,
        lyrics: "Polaroids taped to my bedroom wall\nWaiting all day for your call\nWe ride our bikes when the sun goes down\nQuiet little kings of a sleepy town",
        lyrics_zh: "",
        prompt: "indie pop, bedroom pop, 2010s, jangly clean guitar, soft dreamy synths, lo-fi drum machine, gentle whispery female vocal, intimate, wistful, 105 bpm",
        prompt_zh: "Asks for a soft 2010s indie or bedroom pop song: jingly clean guitar, dreamy synths, a lo-fi drum machine and a gentle, whispery female singer, personal and a little wistful, at 105 beats per minute.",
        takes: [
          { id: "22f5a941-4838-46bd-ac35-f95084bbedd7", duration: 30, bpm: 105.2, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "guitar", "bedroom pop", "rock", "alternative rock"] },
          { id: "3f2b0102-91db-46b2-bf2d-d4320984bf35", duration: 29.92, bpm: 105.9, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "guitar", "bedroom pop", "indie", "lo-fi"] }
        ]
      }
    ],
    pairs: [
      { a: "synth_pop", b: "dance_pop", difference: "Both use synthesizers and drum machines, and both were popular in the 1980s. Listen for what the song is for: in synth-pop, the stars are the synth sounds and melody, and the mood is often cool and a little sad. Dance-pop is all about dancing: the kick drum often hits every beat, the chorus is big and lively, and the vocals are more powerful." },
      { a: "teen_pop", b: "k_pop", difference: "Both are carefully produced pop songs sung by idol groups. Listen to how the songs are built: 1990s teen pop focuses on sweet harmonies and a final key change, with little rap. K-pop often stitches together rap, group singing and heavy bass drops, mixes Korean and English lyrics, and switches between sections more often." },
      { a: "city_pop", b: "j_pop", difference: "Both are Japanese pop, sung in the same language. Listen to the tempo and the instruments: city pop is more laid-back, with bouncy bass, horns and electric piano, like a night drive. J-pop (especially anime songs) is often much faster, with chords changing quickly and a chorus full of drive." },
      { a: "traditional_pop", b: "girl_group", difference: "Both have strings, and both are old songs. Listen to the voices and the drums: traditional pop is usually one singer crooning softly, with the drums lightly brushed. Girl groups have a group of girls singing the melody and harmonies, with big, echoing drums plus castanets and tambourine, so they sound younger and livelier." },
      { a: "indie_pop", b: "mandopop", difference: "Both can be very soft and emotional. Listen to the vocals and the production: in a Mandopop ballad, the chorus hits high notes, strings rush in, and the recording is very clean. In indie pop, the singing stays soft and rarely goes high, and the sound often keeps a bit of roughness on purpose, as if recorded in a bedroom." }
    ]
  }
;
