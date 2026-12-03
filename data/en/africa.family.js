// Data for the genre listening guide: the African music family (index.html renders whatever is in this object).
// Drafted on 2026-12-02 by a research agent; facts were web-checked (Wikipedia plus independent sources such as
// grammy.com, UNESCO ich.unesco.org, NPR, Britannica, CBS News). Claims resting on a single source or on oral
// history are worded "reportedly" / "the usual story is".
// English edition translated from data/zh/africa.family.js.
// `prompt` is the exact style string sent to Suno. `takes`, `clips` and `compare.note` are placeholders that a
// script fills in later from the generation results; do not edit them by hand.
// No `pattern` grids in this family: several styles are in 12/8 or 6/8, and for the 4/4 ones no single
// well-documented one-bar drum-kit pattern was found, so `meaning` / `listen_for` describe the groove in words.
(window.FAMILIES = window.FAMILIES || {}).africa =
  {
    id: "africa",
    name: "African Music",
    en: "African Music",
    tagline: "From West African guitar dance halls to South African piano parties: ten sounds from one continent",
    intro: [
      "Africa is a huge continent, with more than fifty countries and over a thousand languages. So \"African music\" is not one kind of music. It is a big group of musics that are very different from each other. This page picks ten of them: from Morocco and the Sahara Desert in the north, to Ghana, Nigeria and Senegal in West Africa, Congo in Central Africa, Ethiopia in the east, and all the way down to South Africa.",
      "Many African musics share one habit: several rhythms run at the same time and lock into each other, like gears turning together. This is called polyrhythm. Another common habit is call and response: one person sings a line, and everyone answers with a line, like a teacher asking a question and the whole class answering together.",
      "In the 20th century, African music and the rest of the world shaped each other. Cuban records reached Congo through the radio. American jazz, soul and funk reached West Africa and Ethiopia. African musicians picked up the electric guitar, the saxophone and the electric keyboard. They did not just copy. They mixed these new instruments with their own rhythms, languages and melodies, and made new music.",
      "Later, this music changed the rest of the world in return. In the 1980s and 1990s, Western record companies put it on the \"world music\" shelf. By the 2020s, Nigerian Afrobeats and South African Amapiano were going straight into the American charts and winning Grammy Awards.",
      "Most demo clips on this page were made by asking Suno for instrumental music (no singing), so you can focus on the instruments and rhythms. But Suno does not always do what it is told: in the first highlife clip and in both mbaqanga clips, Suno added singing on its own. Also note that in the real world, many of these styles usually do have singing. Each genre's section will remind you."
    ],
    terms: [
      { term: "polyrhythm", zh: "several rhythms at once", explain: "Several different rhythms played at the same time, crossing each other. Imagine one person clapping in groups of 3 while another stamps in groups of 2. Do both together and you get a richer, bouncier rhythm." },
      { term: "call and response", zh: "one calls, others answer", explain: "One person sings (or plays) a line first, and the others answer with a line, back and forth. It is like a teacher calling \"Good morning, class!\" and the whole class answering \"Good morning!\" This is very common in African music." },
      { term: "bell pattern / timeline", zh: "a repeating bell rhythm", explain: "An iron bell plays the same uneven rhythm, of long and short notes, over and over. The whole band uses it to stay in time. It is like a background timer in a game: everyone plays different patterns, but nobody gets lost." },
      { term: "12/8", zh: "twelve beats per bar", explain: "Each bar has 12 small boxes, usually split into 4 groups of 3. It sounds like a swaying \"one-two-three, one-two-three,\" not the \"one-two-three-four\" you hear in most pop songs." },
      { term: "talking drum", zh: "a pitch-changing drum", explain: "An hourglass-shaped drum with two drumheads tied together by many strings. The player holds it under one arm and squeezes the strings. This makes the drum's pitch go up and down, so it can copy the rise and fall of speech." },
      { term: "shekere", zh: "a beaded gourd shaker", explain: "A dried gourd covered with a net of beads or shells. When you shake it or hit it, it makes a \"shh-shh, chk-chk\" sound." },
      { term: "horn section", zh: "the band's brass and saxes", explain: "The trumpets, saxophones, trombones and other brass and wind instruments that play together in a band. They often play short, punchy lines together, like a crowd shouting a slogan." },
      { term: "groove", zh: "the feel that makes you move", explain: "The rhythmic feel that makes your body move on its own. It is not just about speed. It is the feeling of the drums, bass and guitar locking tightly together." },
      { term: "pentatonic", zh: "a five-note scale", explain: "A scale made of only five notes. \"Do Re Mi Sol La\" is one pentatonic scale that many children know. Many traditional musics in Africa and Asia use pentatonic scales, but different places choose different sets of five notes." },
      { term: "riff", zh: "a short repeated phrase", explain: "A short, catchy bit of melody or rhythm that repeats again and again, usually played on guitar or bass. It is like the song's catchphrase." },
      { term: "trance", zh: "a deeply absorbed state", explain: "A state people can enter after listening to repetitive music, dancing or praying for a long time. They seem to forget what is around them and become completely absorbed. Some African ritual music is meant to lead people into this state." },
      { term: "log drum", zh: "a bouncy electronic bass", explain: "A springy \"boom-mmm\" bass sound in South African Amapiano. It is actually made on a computer. Its name is borrowed from the traditional African wooden drum." }
    ],
    lanes: [
      { id: "gnawa", label: "Gnawa", start: 1600, parent: null },
      { id: "highlife", label: "Highlife", start: 1920, parent: null },
      { id: "congolese_rumba", label: "Congolese Rumba", start: 1940, parent: null },
      { id: "ethio_jazz", label: "Ethio-jazz", start: 1960, parent: null },
      { id: "mbaqanga", label: "Mbaqanga", start: 1960, parent: null },
      { id: "soukous", label: "Soukous", start: 1966, parent: "congolese_rumba" },
      { id: "afrobeat", label: "Afrobeat", start: 1969, parent: "highlife" },
      { id: "mbalax", label: "Mbalax", start: 1970, parent: null },
      { id: "desert_blues", label: "Desert Blues", start: 1979, parent: null },
      { id: "kwaito", label: "Kwaito", start: 1990, parent: "mbaqanga" },
      { id: "afrobeats", label: "Afrobeats", start: 2005, parent: null },
      { id: "amapiano", label: "Amapiano", start: 2015, parent: "kwaito" }
    ],
    timeline: [
      { year: 1928, lane: "highlife", title: "Early guitar-band highlife", text: "In London, Jacob Asare of Ghana and his Kumasi Trio record \"Yaa Amponsah.\" It is often seen as one of the earliest guitar-band highlife recordings." },
      { year: 1948, lane: "congolese_rumba", title: "\"Marie-Louise\" becomes a hit across Africa", text: "\"Marie-Louise,\" written by Congolese singer Wendo Kolosoy and Henri Bowane, comes out. It becomes hugely popular across sub-Saharan Africa and is a classic of early Congolese rumba." },
      { year: 1956, lane: "highlife", title: "Louis Armstrong comes to Ghana", text: "American jazz trumpeter Louis Armstrong visits Accra, Ghana's capital, and plays on stage with E.T. Mensah, the \"King of Highlife.\" (Some sources say 1957, but most say 1956.)" },
      { year: 1960, lane: "congolese_rumba", title: "\"Indépendance Cha Cha\"", text: "Congo is about to become independent from Belgium. While Belgian and Congolese leaders meet in Brussels to talk about independence, Le Grand Kallé and his band African Jazz are also in the city. There they first perform his celebration song, \"Indépendance Cha Cha.\" Through the radio, the song spreads to many African countries." },
      { year: 1964, lane: "mbaqanga", title: "Mahlathini and the Mahotella Queens", text: "South African record producer Rupert Bopape brings together deep-voiced singer Mahlathini, the women's vocal group the Mahotella Queens and the backing band the Makgona Tsohle Band. Most sources date the start of this team to around 1964. They become the best-known act in mbaqanga." },
      { year: 1969, lane: "afrobeat", title: "Fela Kuti's American tour", text: "Nigerian musician Fela Kuti takes his band on a tour of the United States. By his own later account, the trip introduced him to the ideas of the African American civil rights movement. Back home, he renames his band Africa 70 and fully takes up the Afrobeat sound." },
      { year: 1979, lane: "desert_blues", title: "Tinariwen is formed", text: "A group of young Tuareg exiles forms Tinariwen in Tamanrasset, in southern Algeria. They are later seen as the first Tuareg band to use electric guitars and as the founders of desert blues. (Some sources say the band only took its final shape in the 1980s.)" },
      { year: 1982, lane: "soukous", title: "The name \"soukous\" spreads", text: "The compilation album Sound d'Afrique II: Soukous is released internationally and helps listeners outside Africa learn the name soukous. In the 1980s, many Congolese musicians moved to Paris, which became a second home base for soukous." },
      { year: 1994, lane: "mbalax", title: "\"7 Seconds\"", text: "\"7 Seconds,\" sung by Senegalese singer Youssou N'Dour and Swedish singer Neneh Cherry, comes out and becomes a big hit in Europe. The song itself is pop, but it makes many people notice this mbalax star." },
      { year: 1995, lane: "desert_blues", title: "Ali Farka Touré wins a Grammy", text: "Talking Timbuktu (released in 1994), an album by Malian guitarist Ali Farka Touré and American guitarist Ry Cooder, wins at the 1995 Grammy Awards. It lets Western listeners hear the guitar sound of West Africa's desert regions." },
      { year: 1997, lane: "ethio_jazz", title: "The Éthiopiques series begins", text: "French record label Buda Musique starts the Éthiopiques series, curated by Francis Falceto, which reissues old Ethiopian recordings from the 1960s and 1970s. In 2005, American director Jim Jarmusch uses several Ethio-jazz pieces by Mulatu Astatke in his film Broken Flowers, and many more people hear this sound." },
      { year: 1998, lane: "gnawa", title: "The Essaouira festival begins", text: "Essaouira, a small seaside town in Morocco, starts holding a Gnawa music festival. Gnawa musicians share the stage with jazz, blues and hip-hop artists from around the world, and the festival draws huge crowds." },
      { year: 2012, lane: "afrobeats", title: "Afrobeats reaches the UK top ten", text: "The name was made popular around 2011 by the radio show of London DJ Abrantee. In 2012, Nigerian singer D'banj's \"Oliver Twist\" reaches No. 9 on the UK Singles Chart, so D'banj is called the first Afrobeats singer to make the UK top ten." },
      { year: 2019, lane: "gnawa", title: "Gnawa added to UNESCO's list", text: "In December 2019, UNESCO (the United Nations' education, science and culture agency) adds Moroccan Gnawa to its Representative List of the Intangible Cultural Heritage of Humanity. This list protects culture you cannot touch, such as music, festivals and crafts." },
      { year: 2021, lane: "congolese_rumba", title: "Congolese rumba added to UNESCO's list", text: "In December 2021, UNESCO adds Congolese rumba to its Representative List of the Intangible Cultural Heritage of Humanity, after a joint application by the Democratic Republic of the Congo and the Republic of the Congo. In March of the same year, Nigerian singer Burna Boy wins the Grammy for Best Global Music Album with Twice as Tall." },
      { year: 2024, lane: "amapiano", title: "Tyla wins the first African music Grammy", text: "\"Water,\" an amapiano-flavored song by South African singer Tyla, peaks at No. 7 on the US Billboard Hot 100. In 2024 it wins the Grammy's newly created Best African Music Performance award, making Tyla the award's first winner." }
    ],
    rhythms_heading: "Start with 4 rhythms and sounds",
    rhythms_note: "African rhythms are often not built on one drum kit. Instead, several instruments, such as iron bells, hand drums and shakers, fit together to make the beat. Listen to these four first, and your ears will know what to look for later.",
    rhythms: [
      {
        id: "bell_pattern",
        term: "bell pattern",
        zh: "a repeating bell rhythm",
        meaning: "In drum groups around Ghana and Togo in West Africa, one player often does nothing but play an iron bell. From start to finish, he repeats the same uneven rhythm of long and short notes, and the other drummers use it as their guide while each plays a different pattern. The most common one has 7 hits spread over 12 small boxes. So it sounds like a swaying \"one-two-three, one-two-three\" (12/8 time), not a neat \"one-two-three-four.\" Try clapping along with the bell, and you will notice it feels a bit like going around in a circle.",
        clip_labels: ["Suno clip 1", "Suno clip 2"],
        clips: ["0a837064-6171-45b3-a3ea-63f98f1e4fb8", "3da4d331-5731-4121-ac73-cadf630e0b8c"]
      },
      {
        id: "afrobeat_drums",
        term: "Afrobeat drums",
        zh: "the Afrobeat drum groove",
        meaning: "The Afrobeat drum sound comes mainly from Nigerian drummer Tony Allen. Fela Kuti once said that without Tony Allen, there would be no Afrobeat. His style: the hi-hat (a pair of small cymbals worked by a foot pedal) keeps ticking lightly, while the kick drum and snare pop up here and there in different places, and the shekere adds a \"shh-shh\" sound on top. No instrument tries to stand out, but stacked together they make a thick, swaying net of rhythm.",
        clip_labels: ["Suno clip 1", "Suno clip 2"],
        clips: ["fd8b9792-7d9b-46bc-b462-3edb61d56b5f", "23e499b5-a88c-4206-ac9d-90c5dab84270"]
      },
      {
        id: "talking_drum",
        term: "talking drum",
        zh: "a pitch-changing drum",
        meaning: "The talking drum is held under the arm. When the player squeezes with the arm, the drumhead gets tighter and the sound goes up. When the arm relaxes, the sound goes down. It can even slide up and down within a single hit, like \"doo-oom.\" Many West African languages have tones, like Mandarin Chinese (the same sound means different things depending on its tone), so drummers can copy the rise and fall of speech with the drum. In the Yoruba language of Nigeria it is called dùndún, and in the Wolof language of Senegal it is called tama.",
        clip_labels: ["Suno clip 1", "Suno clip 2"],
        clips: ["adae4e80-ce6a-427c-ab2d-bc4a3a2b24eb", "25582bda-26d0-42f1-8614-add709c5a41d"]
      },
      {
        id: "log_drum",
        term: "log drum",
        zh: "a bouncy electronic bass",
        meaning: "This is the signature sound of South African Amapiano: a \"boom-mmm\" sound, part knock on wood and part bass, jumping around inside the beat. It is actually made with music software on a computer. The usual story is that it comes from a preset sound called \"Log Drum\" in one music program. Many amapiano producers, including Kabza De Small, give producer MDU aka TRP the credit for discovering this sound.",
        clip_labels: ["Suno clip 1", "Suno clip 2"],
        clips: ["01e7b648-255e-49da-9196-d6618a99c1db", "da97187d-ffaa-455a-8e35-0c031b40452d"]
      }
    ],
    genres: [
      {
        id: "highlife",
        name: "Highlife",
        zh: "",
        name_origin: "The name means \"high life,\" as in the life of the upper class. According to Ghanaian musician Yebuah Mensah (E.T. Mensah's older brother), the name appeared in the 1920s. Bands played in fancy clubs in seaside cities, where tickets were expensive and you had to wear formal clothes. The people standing outside who could not get in called the music inside \"highlife.\"",
        one_liner: "Bright, jingling guitars that weave around each other, plus cheerful horns: like a beach party in the sunshine.",
        born: [
          "Highlife was born in the seaside cities of Ghana (then the British colony called the Gold Coast). Its roots go back to the 19th century. Local musicians learned brass marches in colonial military bands and picked up guitar styles from passing sailors, then mixed these with their own rhythms and melodies.",
          "From the 1940s, highlife split into two paths. One was the city \"dance band\" highlife, with trumpets and saxophones, much like a jazz big band. Its leading figure was E.T. Mensah, called the \"King of Highlife,\" with his band the Tempos. The other was the smaller \"guitar band\" highlife, which became popular in the countryside."
        ],
        listen_for: [
          { title: "Jingling guitars", text: "Two guitars each play a short melody and weave in and out of each other, like two people taking turns to talk. The sound is clear, bright and light." },
          { title: "Cheerful horns", text: "Trumpets and saxophones play bright melodies together, with a little jazz flavor." },
          { title: "Bells and small percussion", text: "In the background, a bell or wooden sticks (claves) often repeat a fixed rhythm, so the dancers can stay on the beat." },
          { title: "Real highlife usually has singing", text: "We asked Suno for instrumental music, but in the first clip Suno added a male voice anyway; only the second clip is instrumental. Most real highlife recordings have singing, often in Ghanaian languages or English, and many songs are about love and everyday life." }
        ],
        story: [
          "In 1956, American jazz trumpeter Louis Armstrong visited Ghana and played with E.T. Mensah in Accra. This is often seen as a symbol of highlife and American jazz admiring each other.",
          "From the 1930s, Ghanaian workers carried highlife to neighboring countries such as Nigeria and Sierra Leone. In Nigeria, it became one of the most popular kinds of music of the 1960s. Even the young Fela Kuti started out playing highlife mixed with jazz."
        ],
        descendants: "In Nigeria, highlife grew into Igbo highlife, and it is also one of the main roots of Afrobeat. In the 1980s, Ghanaian immigrants living in Germany mixed it with disco and synth-pop and called it burger highlife (reportedly, \"burger\" comes from the German city of Hamburg).",
        bpm_range: [100, 130],
        vocals: false,
        prompt: "highlife, 1960s Ghana, bright jangling interlocking guitar lines, cheerful horn section, bell pattern, light dance band rhythm, sunny, instrumental, 115 bpm",
        prompt_zh: "Asks for sunny, light 1960s Ghanaian dance-band music with bright, weaving guitars, happy horns and a bell rhythm, with no singing, at a medium-fast speed.",
        takes: [
          { id: "f27ffb81-8f8b-481d-b411-0638acf94d50", duration: 30.76, bpm: 114.3, key: "F major", meter: "4/4", heard: ["song", "male vocals", "percussion", "highlife"] },
          { id: "261c1762-f1fb-47d3-8a75-8cdaf0d5db20", duration: 30.16, bpm: 113.3, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "highlife", "zouglou"] }
        ]
      },
      {
        id: "afrobeat",
        name: "Afrobeat",
        zh: "",
        name_origin: "Fela Kuti came up with this name himself, partly to set his music apart from American soul (such as James Brown). Note: it is a different kind of music from Afrobeats, the style with an extra \"s\" further down this page.",
        one_liner: "A single song can last more than ten minutes. Drums, guitars and horns keep running like a big machine, while the lyrics loudly criticize society.",
        born: [
          "Afrobeat was born in Nigeria in the late 1960s. It was created by singer and saxophonist Fela Kuti and drummer Tony Allen.",
          "As a young man, Fela studied music in London. Back home, he first played highlife mixed with jazz, but it was not very popular. In 1969 he toured the United States, where he came across the ideas of the African American civil rights movement and funk music. When he got back, he renamed his band Africa 70. He mixed highlife and the traditional music of the Yoruba people with American funk, jazz and soul, and created Afrobeat."
        ],
        listen_for: [
          { title: "Long and hypnotic", text: "A song often lasts more than ten minutes. For the first several minutes, only the instruments play, building up the same groove. The lead singer comes in late." },
          { title: "Locked-together guitars", text: "One guitar strums short chords while another plays a short repeating melody, going \"chk, chk, chk\" nonstop, just like funk." },
          { title: "Powerful horns", text: "Trumpets and saxophones play short, punchy lines together, like shouting slogans. You often hear an electric organ too." },
          { title: "Real Afrobeat has singing", text: "We asked Suno to make the demo clips on this page instrumental, and neither clip has any voice. But Fela's songs usually have long vocal parts, sung in Nigerian Pidgin English. He often traded lines with a chorus, call and response, to criticize the government and social injustice." }
        ],
        story: [
          "Fela opened a venue called the Afrika Shrine in Lagos, where Africa 70 played as the house band for many years. His lyrics often openly attacked Nigeria's military government of the time. That made him very popular with young people, and it also led to constant clashes with the government.",
          "Afrobeat also influenced Western music. The 1980 album Remain in Light by the American band Talking Heads borrowed Afrobeat rhythms. In 2009, Fela!, a musical about Fela's life, opened on Broadway in New York and received 11 Tony Award nominations."
        ],
        descendants: "From the late 1990s, a new wave of Afrobeat bands appeared in Brooklyn, New York, such as Antibalas. Fela's sons Femi Kuti and Seun Kuti also carry on this music. The later Afrobeats has a very similar name, but it is actually a different kind of music.",
        bpm_range: [100, 130],
        vocals: false,
        prompt: "Afrobeat, 1970s Lagos Nigeria, long hypnotic groove, interlocking funky guitars, driving polyrhythmic drums, shekere, punchy horn section riffs, electric organ, instrumental, 110 bpm",
        prompt_zh: "Asks for a long, hypnotic 1970s Lagos groove with funky guitars that lock together, layered drums, a gourd shaker, punchy horns and an electric organ, with no singing.",
        takes: [
          { id: "29b91726-2c07-4fd6-82bb-d80310549adb", duration: 30.76, bpm: 107.5, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "balafon", "highlife"] },
          { id: "20694309-e74b-411b-9148-6cc8170d4024", duration: 30.76, bpm: 112.6, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion"] }
        ],
        compare: {
          label: "Compare: what if you only give the genre name?",
          prompt: "afrobeat",
          note: "These two clips were made from just one word: \"afrobeat.\" For all four clips (including the two detailed ones above), the analysis model did not tag any genre, and all were between 105 and 113 beats per minute. In other words, the machine cannot help us here or tell us which clip sounds more like the real thing. Listen for yourself: do the horns play short lines together? Do the drums and guitars keep repeating and stacking up in layers?",
          takes: [
          { id: "03f6eb67-1083-4e54-9cc6-ce1126dfe8a3", duration: 29.76, bpm: 110, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "afrobeat"] },
          { id: "f2b56c0c-4cd6-491c-acbc-1e78571430bf", duration: 30, bpm: 104.6, key: "Gb minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "afrobeat"] }
        ]
        }
      },
      {
        id: "afrobeats",
        name: "Afrobeats",
        zh: "",
        name_origin: "According to the British newspaper The Guardian, the name was made up by London DJ Abrantee, who added an \"s\" to Afrobeat. It spread around 2011, when his radio show started. It is an \"umbrella\" name for modern West African pop music in general.",
        one_liner: "Relaxed, bouncy percussion and sweet melodies sung in English and Nigerian Pidgin: today's biggest African pop music.",
        born: [
          "Afrobeats grew up in the 2000s and 2010s in Nigeria, in Ghana, and among West African immigrants living in Britain.",
          "It mixes older West African music, such as highlife and jùjú (a guitar dance music of Nigeria's Yoruba people), with American hip-hop and R&B, Jamaican dancehall, and electronic music such as house. It is made on computers and is a very modern kind of pop."
        ],
        listen_for: [
          { title: "Bouncy percussion", text: "The beat is built from electronic drums and many kinds of percussion. The strong beats are often shifted off their usual spots on purpose, so it sounds bouncy and is great for swaying along easily." },
          { title: "Mixed-language lyrics", text: "Singers often use English with a West African accent, mixed with Nigerian or Ghanaian Pidgin English and local languages such as Yoruba." },
          { title: "Catchy choruses", text: "The melodies are simple and sweet, with lots of repeated short phrases. The lead vocal often has auto-tune on it (a pitch-correction effect that makes the voice sound smooth and shiny)." },
          { title: "Rarely political", text: "Unlike Fela's Afrobeat, Afrobeats lyrics are mostly about love, dancing and enjoying life, and rarely criticize society directly." }
        ],
        story: [
          "In 2012, D'banj's \"Oliver Twist\" reached No. 9 on the UK Singles Chart. In 2016, Nigerian singer Wizkid featured on \"One Dance\" by Canadian rapper Drake, and the whole world heard this rhythm. In 2021, Burna Boy won the Grammy for Best Global Music Album with Twice as Tall.",
          "In March 2022, the US magazine Billboard launched a chart just for this style, called \"U.S. Afrobeats Songs.\" Later, \"Calm Down,\" sung by Rema with American singer Selena Gomez, climbed to No. 3 on the Billboard Hot 100. Billboard called it the most successful Afrobeats crossover song."
        ],
        descendants: "Afrobeats and South African amapiano influence each other, and styles mixing the two have appeared. Afrobeats has also influenced British and American pop, and many Western singers now team up with Nigerian singers.",
        bpm_range: [100, 120],
        vocals: true,
        lyrics: "Baby, come closer, make we dance tonight\nYour smile dey shine like Lagos light\nNo wahala, everything alright\nOya, move your body, feel the vibe",
        lyrics_zh: "Baby, come closer, let's dance tonight / Your smile shines like the lights of Lagos / No worries, everything's all right / Come on, move your body, feel the vibe. (These are original lyrics written just for this demo, mixing English and Nigerian Pidgin.)",
        prompt: "Afrobeats, 2010s Nigeria, modern pop production, bouncy syncopated percussion, smooth auto-tuned male vocal in English and Nigerian Pidgin, catchy, sunny, 105 bpm",
        prompt_zh: "Asks for a catchy, sunny 2010s Nigerian pop song with bouncy, off-beat percussion and a smooth, auto-tuned male voice singing in English and Nigerian Pidgin.",
        takes: [
          { id: "0d128db4-f791-47b6-ad32-e7486cd66814", duration: 28.8, bpm: 104.5, key: "G major", meter: "4/4", heard: ["song", "male vocals", "afrobeat"] },
          { id: "29c9624c-efb4-4195-bffa-6133449b056f", duration: 29.28, bpm: 103.2, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "afrobeat"] }
        ]
      },
      {
        id: "soukous",
        name: "Soukous",
        zh: "",
        name_origin: "The usual story is that soukous comes from the French words secouer (to shake) and secousse (a jolt), so it means \"music that gets you shaking.\"",
        one_liner: "High, bright electric guitars swirl around fast like birdsong, and the dancers keep moving faster and faster until they can't stop.",
        born: [
          "Soukous grew out of Congolese rumba. In the early 1940s, Cuban music reached Congo through radio and records. These records were often labeled \"rumba.\" Congolese musicians mixed this music with their own, and that is how the name \"Congolese rumba\" came about.",
          "In the 1960s, young musicians in Kinshasa and Brazzaville played Congolese rumba faster and faster. The lead guitar went higher and became more improvised, and the music slowly grew into soukous. Some people see guitarist Franco and his band TPOK Jazz as the pioneers; others give the credit to bands from Brazzaville."
        ],
        listen_for: [
          { title: "Sweet high guitars", text: "Several electric guitars play quick, interlocking little melodies high up in their range. The sound is clear and sweet, as if the guitars are singing." },
          { title: "The sebene section", text: "Partway through a song, the rhythm suddenly speeds up and moves into a section led by improvised guitar. It is called the sebene, and it is when everyone rushes onto the dance floor." },
          { title: "Fast snare drum", text: "The drummer plays a very fast, dense rhythm on the snare drum, called cavacha, which makes the whole song feel like it is running." },
          { title: "Real soukous usually has singing", text: "We asked Suno to make the demo clips on this page instrumental, and neither clip has any voice. But real soukous and Congolese rumba usually have singing, mainly in Lingala. The first half is often a gentle, sung part with harmonies, and only the second half moves into the sebene." }
        ],
        story: [
          "In 1960, just before Congo's independence, \"Indépendance Cha Cha,\" written by Le Grand Kallé, was sung all over Africa. In December 1970, singer Tabu Ley Rochereau became the first African singer invited to perform at the famous Olympia theater in Paris.",
          "In the 1980s, many Congolese musicians moved to Paris and Brussels because things at home were unstable. In Paris, Kanda Bongo Man made shorter, faster songs, perfect for a dance called the kwassa kwassa. Singer Papa Wemba also became very popular there."
        ],
        descendants: "In the late 1990s, soukous turned into ndombolo, a style with lots of hip-swinging dance moves. It also influenced pop music in East Africa, in countries such as Kenya and Tanzania. In 2021, Congolese rumba was added to UNESCO's Representative List of the Intangible Cultural Heritage of Humanity.",
        bpm_range: [120, 150],
        vocals: false,
        prompt: "Congolese rumba and soukous, Kinshasa, sweet high-pitched interlocking electric guitars, fast sebene guitar section, bouncing bass, snare-driven cavacha rhythm, joyful, instrumental, 130 bpm",
        prompt_zh: "Asks for joyful, fast dance music from Kinshasa with sweet, high electric guitars weaving together, a quick guitar-solo section, a bouncing bass and a busy snare-drum beat, with no singing.",
        takes: [
          { id: "8745ccce-bf8b-4aa8-b19f-8329cdac7eeb", duration: 29.68, bpm: 126.1, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "plucked string", "keyboard", "medley", "gospel"] },
          { id: "c1da98d3-a075-46a4-a97f-e98a74bf11eb", duration: 30.76, bpm: 125.6, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "guitar"] }
        ]
      },
      {
        id: "mbalax",
        name: "Mbalax",
        zh: "",
        name_origin: "According to Patricia Tang, a scholar who studies Senegalese music, mbalax means \"accompaniment\" in the drummers' language of Wolof. It refers to the drums in a drum group that play the accompaniment.",
        one_liner: "A crowd of hand drums firing off like a string of firecrackers, fast and dense, with guitars and keyboards on top: so hot you can't stand still.",
        born: [
          "Mbalax was born in the cities of Senegal in the early 1970s. Its roots are in the sabar drumming of the Wolof people: a group of drummers uses hands and sticks to play sabar drums of different sizes, getting everyone dancing at weddings and celebrations.",
          "At the time, Senegalese bands often played Cuban music, American soul and Congolese rumba, and often sang in French. Later, musicians switched to singing in Wolof and brought sabar drums and the tama talking drum into the band, creating a pop music of their own. One of the most important early bands was Étoile de Dakar, whose lead singer was Youssou N'Dour, who later became a superstar."
        ],
        listen_for: [
          { title: "Explosive hand drums", text: "The sabar drums are fast and loud, going off in bursts like firecrackers, with several drums playing different rhythms at once." },
          { title: "A drum that talks", text: "Listen closely for a drum whose pitch slides, going \"doo-oom, doo-oom.\" That is the tama talking drum." },
          { title: "The band races with the drums", text: "Guitars, keyboards and bass also charge along with the drums. They often stop suddenly all together, then burst back in together, and the dancers follow with big, dramatic moves." },
          { title: "Real mbalax usually has singing", text: "We asked Suno to make the demo clips on this page instrumental, and neither clip has any voice. But real mbalax almost always has a lead singer, singing high and strong in Wolof, trading back and forth with the drums." }
        ],
        story: [
          "Youssou N'Dour is mbalax's most famous singer. In 1994, his pop song \"7 Seconds,\" sung with Swedish singer Neneh Cherry, became a big hit in Europe, and it made more people go back and listen to his mbalax.",
          "Through radio, cassette tapes and music videos, mbalax spread from Senegal to Mauritania, Mali and Ivory Coast, and also to France, where many Senegalese immigrants live."
        ],
        descendants: "Mbalax is still Senegal's main pop music today. Later musicians added more keyboards and synthesizers, and some have mixed it with hip-hop.",
        bpm_range: [120, 150],
        vocals: false,
        prompt: "mbalax, Senegal, explosive sabar drums and tama talking drum, rapid complex polyrhythms, guitar, keyboards, energetic dance, instrumental, 130 bpm",
        prompt_zh: "Asks for energetic Senegalese dance music driven by explosive hand drums and a talking drum playing fast, tangled rhythms, with guitar and keyboards and no singing.",
        takes: [
          { id: "91d268ac-1801-45d2-b26d-b5d7ea5b8723", duration: 29.56, bpm: 130.7, key: "E minor", meter: "3/4", heard: ["instrumental", "no voice", "mandolin", "bouzouki", "techno"] },
          { id: "ec199222-f190-4951-981c-844fc6041ff6", duration: 30.76, bpm: 150.6, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "mandolin", "bouzouki", "folk"] }
        ]
      },
      {
        id: "desert_blues",
        name: "Desert Blues",
        zh: "",
        name_origin: "It is generally thought that Western music critics came up with this name, because the music sounded to them like American blues. The Tuareg people themselves often call it tishoumaren or assouf. Tishoumaren comes from the French word chômeur (an unemployed person). It refers to the young Tuareg who left home in the 1970s because of a great drought and wandered around looking for work.",
        one_liner: "An electric guitar plays the same melody again and again, like endless sand dunes in the desert. Listen long enough and you feel like you are slowly riding along on a camel.",
        born: [
          "Desert blues comes from the Sahara Desert region and was developed mainly by the Tuareg people. The Tuareg are traditionally a nomadic people of the desert, living across countries such as Mali, Niger, Algeria and Libya.",
          "A great drought around 1973 left many Tuareg unable to keep herding animals, and young people drifted to cities or neighboring countries. The usual story is that in 1979, a group of young exiles in southern Algeria formed Tinariwen. They mixed traditional songs with the rock and blues they heard on the radio, picked up electric guitars, and sang about exile, homesickness and the situation of their people."
        ],
        listen_for: [
          { title: "Circling guitars", text: "The electric guitar repeats a short melody (a riff) for minutes at a time, like hypnosis." },
          { title: "Pentatonic scale", text: "The melodies mostly use five notes. They sound a bit like American blues, but with a wide-open, dry feeling." },
          { title: "Handclaps and gourd drums", text: "The rhythm is often held up by handclaps, percussion made from gourds and small drums. There is not always a full drum kit." },
          { title: "Real desert blues usually has singing", text: "We asked Suno to make the demo clips on this page instrumental, and neither clip has any voice. But real desert blues usually has a lead singer who sings in the Tuareg language (Tamasheq), often with a group answering in call and response." }
        ],
        story: [
          "Before Tinariwen, Malian guitarist Ali Farka Touré had already taken the guitar sound of West Africa's desert regions abroad. Talking Timbuktu, his album with American guitarist Ry Cooder, won at the 1995 Grammy Awards.",
          "In the 1990s, European listeners got to know Tinariwen through the French band Lo'Jo. In 2012, Tinariwen won the Grammy for Best World Music Album with Tassili."
        ],
        descendants: "After them came more young desert guitarists, such as Bombino from Niger and Mdou Moctar, who has been called \"the Hendrix of the Sahara.\" From the 2000s, mp3 files passed from phone to phone also helped this music spread further across the Sahara.",
        bpm_range: [80, 120],
        vocals: false,
        prompt: "desert blues, Tuareg guitar music, Sahara, hypnotic droning electric guitar riff, pentatonic, loping camel-gait rhythm, handclaps, calabash percussion, instrumental, 100 bpm",
        prompt_zh: "Asks for hypnotic Tuareg guitar music from the Sahara: a repeating electric guitar riff on a five-note scale, a rocking rhythm like a camel's stride, handclaps and gourd percussion, with no singing.",
        takes: [
          { id: "d163adab-289a-401c-8ae9-733c2b6ddb1d", duration: 30.76, bpm: 99.1, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "oud", "gnawa"] },
          { id: "f98b7716-d438-4a6b-93c6-cc52f5a1e71e", duration: 30.76, bpm: 100, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "plucked string", "gnawa"] }
        ]
      },
      {
        id: "ethio_jazz",
        name: "Ethio-jazz",
        zh: "",
        name_origin: "\"Ethio\" stands for Ethiopia. Mulatu Astatke, known as the \"Father of Ethio-jazz,\" gave the name Ethio-jazz to his new sound, which mixed Ethiopian music with jazz.",
        one_liner: "Saxophone and vibraphone play mysterious, slightly sad melodies, like walking into a smoky old jazz bar with dim yellow lights.",
        born: [
          "Ethiopia sits on a high plateau in East Africa and has its own very special system of music, called qenet (scales or modes). Four common ones are tezeta, bati, ambassel and anchihoye. Most are pentatonic (five-note) scales, but they use a different set of five notes from the ones most listeners know, so they sound exotic.",
          "Mulatu Astatke was born in 1943. As a young man he first studied music in London, England, and then in the 1960s studied jazz at Berklee College of Music in Boston, in the United States. He is often said to be the school's first African student. He mixed Ethiopian scales and melodies with the rhythms of American jazz and Latin music, and created Ethio-jazz."
        ],
        listen_for: [
          { title: "Mysterious scales", text: "The melodies use Ethiopian five-note scales. They sound a bit sad and a bit mysterious, very different from ordinary jazz or pop songs." },
          { title: "Vibraphone and saxophone", text: "You often hear the vibraphone (a keyboard instrument with metal bars that you hit; its sound shimmers slightly) and the deep tenor saxophone." },
          { title: "Swaying 6/8 time", text: "Many Ethio-jazz rhythms are in 6/8 time, counted \"one-two-three, four-five-six.\" They sway slowly, like a rocking boat." },
          { title: "Both instrumental and sung", text: "Many of Mulatu's pieces are instrumental to begin with. But Ethiopian pop from the same period also has many sung songs, by singers such as Mahmoud Ahmed and Tilahun Gessesse." }
        ],
        story: [
          "From the 1960s to the early 1970s, nightlife in the capital, Addis Ababa, was very lively. Fans later called this time \"Swinging Addis.\" Recordings from this period were later included in the Éthiopiques series, released from 1997 by the French label Buda Musique. Volume 4 is devoted to Mulatu's work from 1969 to 1974.",
          "In 2005, American director Jim Jarmusch used several pieces of Mulatu's music in his film Broken Flowers. Many people who had never heard Ethiopian music fell in love with it."
        ],
        descendants: "The Éthiopiques series and the film brought Ethio-jazz back into fashion in the 2000s. Many bands in Europe and America started covering Ethio-jazz, and hip-hop producers often sample these old records. Mulatu himself has kept touring around the world.",
        vocals: false,
        prompt: "Ethio-jazz, 1970s Addis Ababa, Ethiopian pentatonic scale, smoky tenor saxophone, vibraphone, wah guitar, organ, slow mysterious groove in 6/8, instrumental",
        prompt_zh: "Asks for slow, mysterious 1970s Ethiopian jazz on an Ethiopian five-note scale, with a smoky tenor sax, vibraphone, a wah-effect guitar and organ, swaying in 6/8 time, with no singing.",
        takes: [
          { id: "9af58df1-5ba7-454d-8e3c-ad030dec878d", duration: 30.76, bpm: 70.3, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "jazz", "tizita"] },
          { id: "ee0169c7-89bd-460e-b819-6eae05385bff", duration: 30.76, bpm: 134.1, key: "C minor", meter: "3/4", heard: ["instrumental", "no voice", "saxophone", "jazz"] }
        ]
      },
      {
        id: "mbaqanga",
        name: "Mbaqanga",
        zh: "",
        name_origin: "In the Zulu language, mbaqanga is a homemade cornmeal porridge (some sources say a steamed cornbread). The usual explanation is \"music like the home cooking you eat every day.\" It is also often called township jive (swing dance music from the Black townships).",
        one_liner: "The bass bounces around like a rubber ball, the guitars are bright and crisp, and the whole song rushes forward with a happy stride.",
        born: [
          "Mbaqanga was born in the early 1960s in the Black townships near Johannesburg, South Africa. South Africa had apartheid (racial segregation) at the time, and Black people were forced to live in townships on the edge of the cities. Music often spread through the small bars in these places.",
          "It mixed older South African styles, marabi (piano dance music from the townships) and kwela (street music led by the tin whistle), with American jazz and swing big bands and with Zulu singing and dancing. It was played on electric guitar, electric bass, drums and saxophone."
        ],
        listen_for: [
          { title: "Bouncing electric bass", text: "The electric bass is loud and lively, jumping up and down all the time. It is often the instrument that grabs your ear most." },
          { title: "Bright, crisp guitar", text: "The lead guitar plays bright, short melodies up high, talking back and forth with the bass, one high and one low." },
          { title: "Saxophone melodies", text: "The saxophone often plays the main melody, with a little jazz flavor." },
          { title: "Real mbaqanga usually has singing", text: "We asked Suno for instrumental music, but Suno added voices to both clips on its own (the first has male and female voices, the second a male voice). The most famous mbaqanga is sung: a deep, rough male voice with a women's group answering in tight harmony, call and response. Suno's voices are computer-made and do not represent real mbaqanga singers." }
        ],
        story: [
          "Rupert Bopape, a producer at the South African record company Gallo, put five musicians together as the backing band the Makgona Tsohle Band. He paired them with Mahlathini, a singer with a deep, rough voice who was called the \"Lion of Soweto,\" and with the women's vocal group the Mahotella Queens. Most sources say they started working together around 1964, and they became the most famous act in mbaqanga.",
          "In the 1970s, Western pop, soul and disco made mbaqanga less popular. In the 1980s it had a revival. American singer Paul Simon's 1986 album Graceland featured many South African musicians and is often credited with making the world pay attention to South African township music again (though some critics point out that the album owes more to Zulu a cappella singing than to mbaqanga). In 1988, Mahlathini and the Mahotella Queens performed at Nelson Mandela's 70th birthday concert at Wembley Stadium in London."
        ],
        descendants: "In the 1980s, mbaqanga was replaced by bubblegum (South African electronic pop), which was strongly influenced by it. Bubblegum then helped give rise to kwaito in the 1990s, and kwaito later became one of the roots of amapiano.",
        bpm_range: [115, 135],
        vocals: false,
        prompt: "mbaqanga, 1960s South African township jive, bouncing heavy electric bass, bright lead guitar, saxophone melody, stomping upbeat rhythm, joyful, instrumental, 125 bpm",
        prompt_zh: "Asks for joyful 1960s South African township dance music with a heavy, bouncing electric bass, a bright lead guitar, a saxophone tune and a stomping, upbeat rhythm, with no singing.",
        takes: [
          { id: "e4301e8e-0c9c-4468-b60e-6f6bda013a83", duration: 30.76, bpm: 126, key: "G major", meter: "3/4", heard: ["song", "male and female vocals", "saxophone"] },
          { id: "35e1b701-5462-4985-b25d-a564467af1e7", duration: 30.76, bpm: 125.1, key: "G major", meter: "4/4", heard: ["song", "male vocals"] }
        ]
      },
      {
        id: "gnawa",
        name: "Gnawa",
        zh: "",
        name_origin: "It is also spelled Gnaoua. Gnawa is the name of both the music and the people who play it. The usual story is that the word comes from a Berber language of North Africa and means \"Black people.\"",
        one_liner: "A deep three-string lute repeats the same melody while iron castanets clatter nonstop, like a mysterious ritual that will go on all night.",
        born: [
          "Gnawa is a kind of religious ritual music from Morocco. It goes back to people brought to Morocco from West Africa, south of the Sahara, in the 16th and 17th centuries. Many of them were brought through the slave trade across the Sahara Desert. They mixed West African music with the beliefs of Sufism, a branch of Islam in North Africa that uses music and dance to grow closer to God, and this became Gnawa.",
          "Traditional Gnawa music is played in a ritual called a lila (\"night\"), led by a master musician called a maâlem. It is a whole night of prayer and healing. People taking part may go into a trance during the music. Each part of the ritual has its own color, incense and melody."
        ],
        listen_for: [
          { title: "Deep three-string lute", text: "The star is the guembri (also called the sintir), a low-sounding plucked instrument with three strings. It sounds like a bass guitar and repeats the same melody over and over." },
          { title: "Clattering iron castanets", text: "Several musicians hold qraqeb, large iron castanets, and keep clattering them, like metal rain." },
          { title: "Faster and faster", text: "The same music repeats for a long time and often gets faster and more intense, pulling you in deeper the longer you listen." },
          { title: "Real Gnawa has singing", text: "We asked Suno to make the demo clips on this page instrumental, and neither clip has any voice. But real Gnawa has singing: the maâlem sings a line and the other musicians sing back together, call and response, with handclaps." }
        ],
        story: [
          "In 1998, Essaouira, a small seaside town in Morocco, started holding a Gnawa music festival. There, Gnawa musicians share the stage with jazz, blues, reggae and hip-hop artists from around the world, and Gnawa moved from the ritual onto big stages.",
          "In December 2019, UNESCO added Gnawa to its Representative List of the Intangible Cultural Heritage of Humanity. Even before that, many foreign musicians had come to seek it out. For example, American jazz saxophonist Pharoah Sanders worked with maâlem Mahmoud Guinia."
        ],
        descendants: "Today many bands mix Gnawa with jazz, rock and electronic music. The guembri and the iron castanets of Gnawa have become a \"Moroccan sound\" that many people recognize right away.",
        vocals: false,
        prompt: "Gnawa music, Morocco, deep guembri bass lute riff, clattering metal qraqeb castanets, hypnotic trance ritual, repetitive, pentatonic, handclaps, instrumental",
        prompt_zh: "Asks for hypnotic Moroccan ritual music built on a repeating riff on a deep three-string lute, clattering iron castanets and handclaps, using a five-note scale, with no singing.",
        takes: [
          { id: "4336d780-754d-41dc-9a2c-ad46d9555272", duration: 30.76, bpm: 194.1, key: "G minor", meter: "3/4", heard: ["instrumental", "no voice", "oud", "gnawa"] },
          { id: "488040a5-44a0-4649-863e-5423da0930af", duration: 30.76, bpm: 197.6, key: "G minor", meter: "3/4", heard: ["instrumental", "no voice", "oud", "gnawa"] }
        ]
      },
      {
        id: "amapiano",
        name: "Amapiano",
        zh: "",
        name_origin: "The word comes from Zulu and roughly means \"the pianos,\" because soft jazz piano is the signature of this music.",
        one_liner: "Relaxed jazz piano and a bouncy \"boom-mmm\" log drum bass slowly and patiently get the whole dance floor swaying.",
        born: [
          "Amapiano was born in the mid-2010s in the Black townships of Gauteng province, South Africa. People still argue over whether it started around Johannesburg or in Pretoria, and there is no agreed-upon inventor.",
          "It mixes South African kwaito from the 1990s (a South African take on house and hip-hop), deep house (a softer kind of house), jazz and soul. Young producers often make tracks at home with computer software, then spread them through the internet and parties."
        ],
        listen_for: [
          { title: "Log drum bass", text: "The easiest thing to spot is the log drum: a springy \"boom-mmm\" bass that jumps around inside the beat." },
          { title: "Soft jazz piano", text: "The piano plays warm chords with a bit of jazz flavor, which makes the whole track sound relaxed." },
          { title: "Swishing shakers", text: "In the background, shakers and light percussion keep moving. The speed is usually not very fast." },
          { title: "Slow build-up", text: "A track is often long, with sounds added slowly, layer by layer, in no hurry to reach a peak. We asked Suno to make the demo clips on this page instrumental, and neither clip has any voice, but many amapiano songs do have singing or rapping." }
        ],
        story: [
          "Around 2019, amapiano spread from South Africa across the whole continent. The Scorpion Kings, a duo of producers Kabza De Small and DJ Maphorisa, did a lot to make it popular.",
          "In 2023, \"Water,\" an amapiano-flavored song by South African singer Tyla, blew up thanks to an online dance challenge. It entered the US Billboard Hot 100, peaking at No. 7, and in 2024 it won the Grammy's newly created Best African Music Performance award."
        ],
        descendants: "Amapiano has already split into several sub-styles, and it also mixes with Nigerian Afrobeats. Songs such as \"Smart\" by the Korean girl group LE SSERAFIM have borrowed its sound.",
        bpm_range: [108, 115],
        vocals: false,
        prompt: "amapiano, 2020s South Africa, deep log drum bass hits, shakers, jazzy mellow piano chords, airy pads, slow-building house groove, instrumental, 112 bpm",
        prompt_zh: "Asks for a 2020s South African club track with deep log drum bass hits, shakers, soft jazzy piano chords and airy background chords, slowly building up, with no singing.",
        takes: [
          { id: "10fc1717-dfe6-4b78-8857-d064e166926c", duration: 30.76, bpm: 112.7, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "house"] },
          { id: "646a2cfe-aef1-4490-8f9f-3f1598a97770", duration: 30.76, bpm: 110.8, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "house"] }
        ],
        compare: {
          label: "Compare: what if you only give the genre name?",
          prompt: "amapiano",
          note: "These two clips were made from just one word: \"amapiano.\" The analysis model tagged both of them as amapiano. The two detailed clips above were only tagged as house. All four were between 111 and 114 beats per minute. This time, the \"name only\" version was the one the machine recognized better. Sometimes the name itself is the most effective prompt, and adding lots of other words can pull the result off course.",
          takes: [
          { id: "9b7e9618-a306-4d65-a983-fee419378826", duration: 30.76, bpm: 112, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "amapiano"] },
          { id: "93da4543-399d-49d9-8bbe-a69f813bc132", duration: 29.88, bpm: 114, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "amapiano"] }
        ]
        }
      }
    ],
    pairs: [
      { a: "afrobeat", b: "afrobeats", difference: "The names differ by just one \"s,\" but the music is decades apart. Afrobeat is Fela Kuti's big-band music from the 1970s: real musicians, long horn sections, songs over ten minutes long, and lyrics that criticize the government. Afrobeats is computer-made pop from the 2010s: short songs, catchy choruses, lead vocals often with auto-tune, and lyrics mostly about love and dancing." },
      { a: "amapiano", b: "afrobeats", difference: "Both are African pop music that is very popular today, and their speeds are similar. Listen to the bass and the piano: amapiano has the bouncy \"boom-mmm\" log drum bass and soft jazz piano, more like house that slowly builds up in a club. Afrobeats focuses on bouncy percussion and the singer's melody, more like a complete pop song." },
      { a: "highlife", b: "soukous", difference: "Both have bright, interlocking guitars, so they are easy to mix up. Highlife is more relaxed, often with trumpets and saxophones playing together, a bit like a jazz dance party. In soukous, the guitars are higher, faster and sweeter, the second half moves into a very fast sebene guitar section, and the drums are quick and dense." },
      { a: "desert_blues", b: "gnawa", difference: "Both keep repeating the same melody until you are lost in it. Listen to the main instrument: desert blues uses electric guitar, with a drier, more rock-like sound. Gnawa uses the guembri, a deep three-string lute, with iron castanets clattering nonstop, and it started out as religious ritual music." },
      { a: "mbaqanga", b: "highlife", difference: "Both are happy, bright guitar dance music from around the 1960s. Listen to the bass: in mbaqanga, the electric bass is very loud, keeps bouncing and is the star of the song. In highlife, the bass stays in the background, and the focus is on the interlocking guitars and horns." }
    ]
  }
;
