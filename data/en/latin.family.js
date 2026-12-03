// Data for the genre listening guide: the Latin & Caribbean family.
// Drafted 2026-12-02 by a research agent for Taiwanese junior-high readers (no music background), following
// lab/data/gen/BRIEF_family.md and matching the tone of edm.family.js. Facts were web-checked (Wikipedia
// in several languages, UNESCO ICH pages, other references); single-source claims are worded "reportedly / the usual story is".
// English edition: translated from data/zh/latin.family.js; structure and locked values are identical to the Chinese file.
// `prompt` / `lyrics` / `compare.prompt` are exact copies of the manifest strings (lab/data/gen/manifest.C.json).
// takes / clips / compare notes are placeholders (__TAKES__, __LOOP__, __NOTE__) that a script fills in later.
// `pattern` rows are a simplified one-bar grid: 16 steps, 4 steps per beat. x = hit, o = open hi-hat, . = rest.
// Patterns are given only where a 16-step grid fits (son clave, one drop, dembow). Note: one son clave cycle is
// 16 pulses, usually notated as two 4/4 bars (or one 2/2 bar); here it is squeezed into one 16-step row and the
// caption says so. 3/4 mariachi, tango,
// batucada, cumbia, bachata etc. have no grid on purpose.
(window.FAMILIES = window.FAMILIES || {}).latin =
  {
    id: "latin",
    name: "Latin & Caribbean",
    en: "Latin & Caribbean",
    tagline: "African drums, European guitars and trumpets, and the land of the Americas, mixed into the music that makes the whole world move",
    intro: [
      "The music on this page comes from Central and South America and the Caribbean (the sea east of Central America, full of islands). Each style has its own flavor, but most of them share the same family tree: three cultures mixed together.",
      "The first is the culture of the Indigenous peoples who already lived there. The second is the culture that European colonists brought, mainly from Spain and Portugal: guitars, violins, songs and languages. The third is African culture. For hundreds of years, huge numbers of Africans were taken to the Americas by force as slaves, and they brought their drums, their rhythms and their call-and-response singing with them. This history is very painful, but this music was born out of that mixing.",
      "Cuban son is the root of many Latin dance styles, and in New York it later became salsa. Brazil has lively samba, which in turn gave birth to soft, whispery bossa nova. Argentina and Uruguay have tango, Mexico has mariachi (street bands dressed in cowboy outfits), Colombia has cumbia, and the Dominican Republic has bachata.",
      "Jamaica, an island in the Caribbean, speaks English, so strictly speaking it is not \"Latin.\" But its music and Latin music have shaped each other deeply, so it is on this page too. In Jamaica, ska turned into reggae and then dancehall. Dancehall's drum beat then traveled to Panama and Puerto Rico and grew into reggaeton, which the whole world listens to today.",
      "Several of the twelve styles on this page are on UNESCO's list of the \"Intangible Cultural Heritage of Humanity.\" As you listen, pay special attention to each style's \"rhythm skeleton\": often you can tell them apart just by listening to the percussion."
    ],
    terms: [
      { term: "clave", zh: "rhythm sticks and pattern", explain: "Claves are two hard wooden sticks. When you hit them together, they make a sharp \"tock.\" The fixed rhythm they play is also called the clave. In Spanish, clave means \"key,\" because the whole band has to line up with this rhythm." },
      { term: "syncopation", zh: "accents off the beat", explain: "Putting the strong accent on purpose where the main beat is not, so the rhythm feels a little unexpected. It's like adding a little hop while you walk: suddenly your whole body starts to sway. Latin music is full of syncopation." },
      { term: "offbeat", zh: "between the beats", explain: "When you count \"one, two, three, four,\" those are the main beats. The \"and\" between them is the offbeat. In ska and reggae, the guitar plays only on the offbeat, so it sounds like \"(one) chk (two) chk.\"" },
      { term: "call and response", zh: "", explain: "One person sings a line, then a group sings a line back, like a conversation. This way of singing came to the Americas with African culture, and you hear it all the time in son, salsa and samba." },
      { term: "percussion", zh: "hit, shake, scrape instruments", explain: "Instruments that make sound when you hit, slap, shake or scrape them, like drums, maracas, cowbells and wooden sticks. Latin music often has a whole crowd of percussion instruments, each playing its own small rhythm, which stack up into one lively sound." },
      { term: "maracas", zh: "shakers", explain: "Rattles filled with seeds or small stones. When you shake them, they go \"shh, shh, shh.\" You can hear them in son and cumbia." },
      { term: "3/4 time", zh: "three beats per group", explain: "The beats come in groups of three, counted \"one, two, three, one, two, three,\" like the \"oom, pah, pah\" of a waltz. Most pop songs have four beats per group, so 3/4 time feels like spinning in circles." },
      { term: "carnival", zh: "", explain: "A huge festival held in Catholic countries just before Lent (a period of giving things up). The carnival in Rio de Janeiro, Brazil, is the most famous one, with grand samba parades." },
      { term: "sound system", zh: "Jamaican mobile street party", explain: "A street party special to Jamaica: a crew hauls huge speakers and turntables to an open lot or a dance hall and plays records for people to dance to. Ska, reggae and dancehall all grew up in sound system culture." },
      { term: "riddim", zh: "the backing track", explain: "Jamaican English for rhythm. It means the backing music of a song, without the vocals. In Jamaica, the same riddim can be used by many different singers to make many different songs." },
      { term: "deejay / toasting", zh: "Jamaican-style rapping", explain: "In Jamaica, a deejay is not just the person who plays records. It is the person on the microphone who talks and sings along with the riddim to get the crowd going. This style is called toasting. The usual story is that it also influenced American rap (hip hop) later on." },
      { term: "UNESCO intangible heritage", zh: "protected living traditions", explain: "A list kept by UNESCO (a United Nations agency) to protect culture you cannot see or touch, like music, dance, festivals and crafts. Son, tango, mariachi, bachata and reggae on this page are all on the list, and so is the samba de roda (circle samba) of Bahia." }
    ],
    lanes: [
      { id: "son_cubano", label: "Son Cubano", start: 1880, parent: null },
      { id: "salsa", label: "Salsa", start: 1964, parent: "son_cubano" },
      { id: "samba", label: "Samba", start: 1917, parent: null },
      { id: "bossa_nova", label: "Bossa Nova", start: 1958, parent: "samba" },
      { id: "tango", label: "Tango", start: 1880, parent: null },
      { id: "mariachi", label: "Mariachi", start: 1852, parent: null },
      { id: "cumbia", label: "Cumbia", start: 1940, parent: null },
      { id: "bachata", label: "Bachata", start: 1962, parent: null },
      { id: "ska", label: "Ska", start: 1959, parent: null },
      { id: "rocksteady", label: "Rocksteady", start: 1966, parent: "ska" },
      { id: "reggae", label: "Reggae", start: 1968, parent: "rocksteady" },
      { id: "dancehall", label: "Dancehall", start: 1979, parent: "reggae" },
      { id: "reggaeton", label: "Reggaeton", start: 1990, parent: "dancehall" }
    ],
    timeline: [
      { year: 1909, lane: "son_cubano", title: "Son arrives in Havana", text: "Around this year, son, which had been popular in the mountains of eastern Cuba, reached the capital, Havana. In 1917, the first son records were made there." },
      { year: 1917, lane: "samba", title: "\"Pelo Telefone\"", text: "\"Pelo Telefone\" (\"By Telephone\"), registered for copyright by Donga, came out on record in early 1917 and was a big hit at that year's carnival. It is often called the first samba ever recorded, but scholars have found even earlier recordings labeled \"samba,\" so whether it was really the \"first\" is still debated." },
      { year: 1917, lane: "tango", title: "Tango starts telling stories", text: "The singer Carlos Gardel recorded \"Mi noche triste\" (\"My Sad Night\"). This song turned tango from music just for dancing into songs that could tell a whole story. This kind of tango is called tango-canción (tango song)." },
      { year: 1947, lane: "cumbia", title: "Cumbia puts on a tuxedo", text: "Colombian bandleader Lucho Bermúdez officially launched his own big band in the capital, Bogotá. He arranged cumbia and porro, music from the coastal countryside, for big band, so middle-class people in the city started dancing to it too." },
      { year: 1958, lane: "bossa_nova", title: "\"Chega de Saudade\"", text: "Brazilian singer and guitarist João Gilberto released the single \"Chega de Saudade.\" His soft singing and his special guitar rhythm are generally seen as the starting point of bossa nova." },
      { year: 1962, lane: "bachata", title: "The earliest bachata record", text: "Dominican singer José Manuel Calderón recorded \"Borracho de amor\" (\"Drunk on Love\"), which is often considered one of the earliest bachata recordings." },
      { year: 1964, lane: "ska", title: "Ska takes over the UK and US", text: "\"My Boy Lollipop\" by the Jamaican teenage singer Millie Small reached No. 2 on the charts in both the UK and the US. It was the first big international hit of Jamaican music." },
      { year: 1965, lane: "bossa_nova", title: "Bossa nova wins a Grammy", text: "Getz/Gilberto, an album by American saxophonist Stan Getz with João Gilberto, won the Grammy for Album of the Year, and its song \"The Girl from Ipanema\" won Record of the Year." },
      { year: 1968, lane: "reggae", title: "Reggae gets its name", text: "Toots and the Maytals released \"Do the Reggay,\" the first popular song to use the word reggae. In a way, it gave the new music its name." },
      { year: 1973, lane: "salsa", title: "Salsa packs Yankee Stadium", text: "Fania All-Stars, the star band of the New York record label Fania, played at Yankee Stadium. Reports said more than 40,000 people came." },
      { year: 1973, lane: "reggae", title: "Bob Marley goes global", text: "Bob Marley and the Wailers released the album Catch a Fire on the British label Island, then toured abroad. Reggae started to be heard around the world." },
      { year: 1985, lane: "dancehall", title: "A riddim made on a keyboard", text: "Producer King Jammy produced \"Under Mi Sleng Teng\" for the singer Wayne Smith. Its rhythm came from a preset beat built into a Casio keyboard. It was one of the earliest digital music productions in Jamaica, and from then on dancehall entered the era of electronic drum machines." },
      { year: 1990, lane: "reggaeton", title: "The name of the dembow beat", text: "The song \"Dem Bow\" by Jamaican dancehall singer Shabba Ranks used a riddim made by the production duo Steely & Clevie. This beat later traveled to Puerto Rico and became reggaeton's signature drum beat. Because of this song, it is called dembow." },
      { year: 1997, lane: "son_cubano", title: "Buena Vista Social Club", text: "The album Buena Vista Social Club, recorded in Havana in 1996 by a group of elderly Cuban musicians, was released. The next year it won a Grammy, and it started a worldwide craze for rediscovering Cuban son." },
      { year: 2011, lane: "mariachi", title: "Mariachi joins the UNESCO list", text: "\"Mariachi, string music, song and trumpet\" was added by UNESCO to the Representative List of the Intangible Cultural Heritage of Humanity." },
      { year: 2026, lane: "reggaeton", title: "First Spanish-language Album of the Year", text: "Debí Tirar Más Fotos by Puerto Rican singer Bad Bunny won Album of the Year at the 68th Grammy Awards, the first Spanish-language album ever to win it. One week later, he performed at the Super Bowl halftime show." }
    ],
    rhythms_heading: "First, meet 4 rhythms and sounds",
    rhythms_note: "The ID card of Latin and Caribbean music is often hidden in the percussion. Below are four demos where we asked Suno to make only the rhythm, with no melody (listen for yourself to hear what it actually made). Two are drum-kit beats from Jamaica and Puerto Rico. The other two are Cuba's wooden sticks and Brazil's samba drum band.",
    rhythms: [
      {
        id: "son_clave",
        term: "son clave (3-2)",
        zh: "the Cuban key rhythm",
        meaning: "Five \"tocks\" played on two hard wooden sticks: three in the first half (tock, tock, tock), then two in the second half (tock, tock). That's why it's called 3-2. It is like the key or the foundation of the whole song: the piano, bass and drums all follow it. Underneath son and salsa, this rhythm is almost always running.",
        pattern: { bpm: 100, rows: { snare: "x..x..x...x.x..." }, caption: "Here the \"snare / clap\" row stands in for the wooden claves. One full clave takes exactly 16 small boxes, so it is drawn here as one row. In written music, though, it is usually written as two bars (four beats each), so the playback speed of this grid may not match real music. Just look at how the hits are spaced. First half: three hits, a bit unevenly spaced. Second half: two hits, closer together. Say it as \"tock..tock..tock...tock.tock\" a few times and you'll remember it." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["a3e0fdcd-a5b8-4d98-bc8e-c75d3c73794a", "580f2f6f-fec3-4fd4-a589-c61e6a729377"]
      },
      {
        id: "samba_batucada",
        term: "batucada",
        zh: "samba drum band",
        meaning: "Samba percussion played by a big group of people together. You hear it most at carnival parades. The lowest drum is the big surdo, going \"boom—boom—\" like a heartbeat to hold up the rhythm. The small hand drum called tamborim plays quick, sharp little rhythms. The agogô is two bells, one high and one low, going \"ding, dong\" back and forth. Many layers of rhythm happen at the same time, so it sounds like a whole street is shaking. This is many drums playing together, not one drum kit, so there is no grid here.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["299454a8-72d0-4ddc-ab09-32184aca0c97", "eb63dde8-2c52-428a-97a8-0776f8c5fe0b"]
      },
      {
        id: "one_drop",
        term: "one drop",
        zh: "reggae beat skipping beat one",
        meaning: "Most music hits the kick drum hard on beat 1. Reggae's one drop leaves beat 1 empty on purpose. Instead, on beat 3, the kick drum and the rim of the snare drum (a \"tock\" sound) hit at the same time. It sounds very relaxed and slow, as if the whole song is lazily swaying. Carlton Barrett, the drummer in Bob Marley's band, made this way of playing popular.",
        pattern: { bpm: 75, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "........x.......", kick: "........x......." }, caption: "Look at the bottom two rows: the kick and snare each hit only once, together, right in the middle on beat 3. Beat 1 has nothing at all. The hi-hat on top goes \"tss, tss, tss, tss\" steadily to keep time." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["7ad8afe6-5e77-4db5-b137-46717cd5928a", "4b3d2a7f-d709-4fb8-a21c-9ff025e3bc08"]
      },
      {
        id: "dembow",
        term: "dembow",
        zh: "the reggaeton drum beat",
        meaning: "Reggaeton's most famous drum beat. The kick drum hits on every beat, and the snare lands in spots that are shifted on purpose, making \"boom—ch-boom-ch, boom—ch-boom-ch.\" This beat comes from Jamaican dancehall around 1990, and its name comes from Shabba Ranks's song \"Dem Bow.\" You have probably already heard it hundreds of times in short videos on your phone.",
        pattern: { bpm: 95, rows: { snare: "...x..x....x..x.", kick: "x...x...x...x..." }, caption: "The kick is on every beat, as steady as house music. The difference is the snare: it hits twice in each half bar, the first time just before beat 1 ends and the second time in the middle of beat 2, so it sounds bouncy." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["43afff6a-646a-4e51-8983-b8257742d562", "083f458f-0662-4a2a-bc3e-39825e6c5c45"]
      }
    ],
    genres: [
      {
        id: "son_cubano",
        name: "Son Cubano",
        zh: "",
        name_origin: "Usually just called son, or son cubano (\"Cuban son\"). Son is a Spanish word that comes from the Latin sonus (sound) and means \"pleasing sound.\" In the late 19th century, people in eastern Cuba started using the word for the music that was popular in the mountains.",
        one_liner: "Wooden sticks tap out the clave, \"tock, tock,\" a guitar plays little melodies, and the lead singer and chorus answer each other: the grandparent of Cuban dance music.",
        born: [
          "Son was born in the mountains of eastern Cuba in the late 19th century. It mixed the guitars and songs that came from Spain with the rhythms and percussion that came from Africa.",
          "Around 1909, son reached the capital, Havana. In 1920, the band Sexteto Habanero (Havana Sextet) set the classic six-person lineup: guitar, tres, claves (wooden sticks), bongó (small drums), maracas and bass. From the late 1920s into the 1930s, many bands added a trumpet and became seven-person bands. By the 1940s, the musician Arsenio Rodríguez had added conga drums, piano and more trumpets, making son louder and livelier."
        ],
        listen_for: [
          { title: "The wooden clave", text: "Listen closely: two wooden sticks are tapping \"tock..tock..tock...tock.tock.\" That is the skeleton of the whole song." },
          { title: "The tres guitar", text: "The tres is a guitar found only in Cuba. It has just three pairs of strings, and its sound is bright and crisp. It keeps repeating a short, bouncy melody." },
          { title: "Call and response", text: "The lead singer sings a line and the chorus answers. In the second half of a song, they often keep going back and forth like this." },
          { title: "Small drums and maracas", text: "The bongó is two small drums joined together, played with the hands to make quick \"ta-ka ta-ka\" patterns. The maracas shake along, \"shh, shh.\"" }
        ],
        story: [
          "In 1996, American guitarist Ry Cooder and Cuban musician Juan de Marcos González gathered a group of very old musicians in Havana who had long been forgotten, and recorded an album. They called it Buena Vista Social Club (the name of an old club in Havana).",
          "The album came out in 1997 and won a Grammy the next year. In 1999, German director Wim Wenders made a documentary with the same name. These old musicians suddenly became world stars, and people everywhere started listening to traditional son again. In 2025, \"the practice of Cuban son\" was added to UNESCO's list of the Intangible Cultural Heritage of Humanity."
        ],
        descendants: "Salsa and cha-cha-chá both grew out of son. You could say that son runs in the blood of many Latin dance styles today.",
        bpm_range: [80, 120],
        vocals: true,
        lyrics: "En mi tierra sale el sol\nY la guitarra empieza a cantar\n(Coro) ¡Ay, qué rico es mi son!\nVen, mi amor, vamos a bailar",
        lyrics_zh: "(Original Spanish lyrics written for this demo) In my homeland the sun comes up, and the guitar starts to sing. Chorus: \"Oh, how sweet my son is!\" Come, my love, let's go dance.",
        prompt: "son cubano, 1940s Havana, tres guitar, bongos, claves playing the clave rhythm, maracas, upright bass, trumpet, male lead vocal with chorus call and response in Spanish, 100 bpm",
        prompt_zh: "Old-style Cuban son from 1940s Havana, with tres guitar, small drums, clave sticks, maracas, upright bass and trumpet, and a man and a chorus answering each other in Spanish at a medium pace.",
        takes: [
          { id: "303bfa8c-daa4-4d24-aaf3-05aca52093a5", duration: 29.56, bpm: 202.9, key: "F major", meter: "4/4", heard: ["song", "male vocals", "brass", "son cubano"] },
          { id: "cb9cd768-a02b-4166-b9cc-9be7caf5d5e6", duration: 29.56, bpm: 101.3, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "bolero"] }
        ]
      },
      {
        id: "salsa",
        name: "Salsa",
        zh: "",
        name_origin: "Salsa is Spanish for \"sauce,\" as if to say this music is spicy and full of flavor. Using salsa as the name of a music style caught on in New York in the 1960s and '70s. Izzy Sanabria, an event promoter of Puerto Rican background, claimed he was the first to call it that, but that is only his own claim.",
        one_liner: "Cuban son moves to New York, adds a row of loud trombones and a very fast tempo, and becomes party music that gets the whole street dancing.",
        born: [
          "Salsa was born in New York in the 1960s and '70s. Many people from Cuba and Puerto Rico lived in New York then, and they mixed Cuban dance music like son and mambo with American music such as jazz.",
          "In 1964, Johnny Pacheco, a bandleader born in the Dominican Republic, and lawyer Jerry Masucci started the record label Fania Records in New York. Fania brought together a huge number of musicians and almost became another word for salsa. Singer Celia Cruz once said that salsa was really just \"Cuban music with a different name.\""
        ],
        listen_for: [
          { title: "Very fast", text: "Salsa runs at about 160 to 220 beats per minute. It is dance music made for quick spins." },
          { title: "The piano goes around and around", text: "The piano keeps repeating a short, bouncy chord pattern called a montuno, like a gear that never stops turning." },
          { title: "Loud brass", text: "Trumpets and trombones blast short, punchy phrases together. Some bands love using lots of trombones, for a rough, bright sound." },
          { title: "A crowd of percussion", text: "Conga drums, timbales (small metal-rimmed drums played standing up) and cowbell each play their own part, with the clave leading the way underneath." }
        ],
        story: [
          "In 1973, Fania's star band, Fania All-Stars, played a concert at Yankee Stadium in New York. Reports said more than 40,000 people came. Music that had been popular only in Latino neighborhoods filled a huge stadium.",
          "Cuban singer Celia Cruz was called the \"Queen of Salsa.\" On stage she often shouted \"¡Azúcar!\" (\"Sugar!\"), which became salsa's most famous catchphrase. Siembra, the 1978 album by Panamanian singer Rubén Blades and trombonist Willie Colón, is often called the best-selling salsa album of all time."
        ],
        descendants: "In the 1980s, a softer kind of salsa about love appeared, called salsa romántica (romantic salsa). Salsa also became a partner dance that people learn all over the world.",
        bpm_range: [160, 220],
        vocals: true,
        lyrics: "Suena la campana, llegó la rumba\nLa calle entera se pone a gozar\n(Coro) ¡Baila, baila, que la noche es larga!\nCon mi tambor te voy a enamorar",
        lyrics_zh: "(Original Spanish lyrics written for this demo) The cowbell rings, the party is here, and the whole street starts having fun. Chorus: \"Dance, dance, the night is long!\" With my drum I'm going to make you fall in love with me.",
        prompt: "salsa, 1970s New York, fiery brass section with trombones, piano montuno, congas, timbales, cowbell, clave, energetic male vocal in Spanish with chorus, fast dance, 190 bpm",
        prompt_zh: "Fast 1970s New York salsa for dancing, with hot trombones and trumpets, a looping piano part, lots of Latin percussion, and an excited man and chorus singing in Spanish.",
        takes: [
          { id: "81fbe01d-8f7a-4af3-9b47-bfe2b794ca8a", duration: 29.6, bpm: 102.2, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "timbales", "salsa", "son cubano"] },
          { id: "c8b20ef5-1eb4-467c-aec9-e8dacc6c5273", duration: 29.44, bpm: 101.5, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "timbales", "salsa", "son cubano"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "salsa",
          note: "These two clips were given only one word: \"salsa.\" Their tempo measured 97 to 98 beats per minute, and the analysis model tagged one of them as salsa. The two detailed clips above were both tagged salsa, but their tempo measured only about 102 beats, while the prompt asked for 190. Maybe Suno didn't follow it, or maybe the machine counted the tempo at half speed. Both ways of writing produced music that sounds like salsa. Treat the BPM number as a rough guide only.",
          takes: [
          { id: "2bb97b5a-66b6-4efb-baba-b6e62a77a939", duration: 30.28, bpm: 98.3, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "piano", "salsa"] },
          { id: "623f15f5-bcae-4905-90ec-e1c887306090", duration: 30, bpm: 97.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "piano", "timbales", "salsa"] }
        ]
        }
      },
      {
        id: "samba",
        name: "Samba",
        zh: "",
        name_origin: "The word samba already appeared in 19th-century Portuguese, where it first meant a popular dance.",
        one_liner: "A whole row of big and small drums playing together in the street while everyone sings and dances, like a whole carnival packed into one song.",
        born: [
          "Samba's roots are in Bahia, in northeastern Brazil, in the music and dance of Africans who were brought to Brazil. In Bahia's samba de roda (circle samba), people stand in a circle clapping and singing, and take turns dancing in the middle.",
          "In the early 20th century, many Black residents of Bahia moved to Rio de Janeiro, which was then the capital. Musicians often gathered to play at the home of a woman called Tia Ciata (Aunt Ciata), and modern samba slowly took shape at these gatherings. In 1917, \"Pelo Telefone\" came out on record, and it is often seen as the milestone when samba officially arrived."
        ],
        listen_for: [
          { title: "Deep big drum", text: "The surdo is a very big bass drum. It goes \"boom—, boom—\" to hold up the whole song, usually hitting extra hard on the second beat." },
          { title: "Beats in twos", text: "Most samba has beats in groups of two (2/4 time). It sounds like \"one, two, one, two,\" always rushing forward." },
          { title: "A drum that \"talks\"", text: "The cuíca is a friction drum. There is a small stick inside, and when you rub it, it makes a \"whoo—whoo—\" sound, a bit like a voice or like laughing." },
          { title: "Small guitar and a big chorus", text: "The cavaquinho is a very small four-string guitar that strums bright, fast chords. On top, a big crowd sings together." }
        ],
        story: [
          "In the late 1920s, a new samba style appeared in the Estácio neighborhood of Rio de Janeiro. The musician Ismael Silva is credited with inventing the name \"samba school\" (escola de samba), and he also helped found an early samba school, Deixa Falar. A samba school is not actually a school with classes: it is a neighborhood samba group.",
          "Today, every year, each samba school in Rio writes a brand-new song for carnival and parades in a competition with thousands of drummers and dancers, scored by judges. In 2005, UNESCO declared Bahia's samba de roda a Masterpiece of the Intangible Heritage of Humanity."
        ],
        descendants: "Samba is one of Brazil's most important kinds of music and is often seen as a national symbol of Brazil. In the late 1950s, young people in Rio slowed samba down, made it softer and added jazz chords, creating bossa nova. The singer Carmen Miranda is often considered the first to make samba popular abroad.",
        bpm_range: [95, 135],
        vocals: true,
        lyrics: "Hoje a rua vai cantar\nO tambor já vai tocar\nVem sambar, meu coração\nAlegria é a nossa canção",
        lyrics_zh: "(Original Portuguese lyrics written for this demo) Today the street is going to sing, the drum is about to play. Come dance samba, my heart: joy is our song.",
        prompt: "samba, Rio de Janeiro carnival, batucada percussion, surdo bass drum, tamborim, pandeiro, cuica, cavaquinho, joyful group chorus singing in Portuguese, 105 bpm",
        prompt_zh: "Rio carnival samba with a full samba drum band, the talking cuíca drum and a small four-string guitar, and a happy crowd singing together in Portuguese.",
        takes: [
          { id: "ea041ee9-d037-429a-8bd6-05b08052ee4e", duration: 29.88, bpm: 107.7, key: "G major", meter: "4/4", heard: ["song", "male vocals", "cavaquinho", "pagode"] },
          { id: "19a06636-d570-4f1a-b246-876f3b4b983f", duration: 29.88, bpm: 109.8, key: "G major", meter: "4/4", heard: ["song", "male vocals", "cavaquinho", "pagode"] }
        ]
      },
      {
        id: "bossa_nova",
        name: "Bossa Nova",
        zh: "",
        name_origin: "Portuguese. Bossa is old-fashioned slang for doing something with flair, in a style all your own. Nova means \"new.\" Together it means something like \"new trend\" or \"new style.\"",
        one_liner: "Turn lively samba way down until only a guitar and a soft, whispery voice are left, like an afternoon in a café by the sea.",
        born: [
          "Bossa nova was born in Rio de Janeiro in the late 1950s, in the Zona Sul (South Zone) by the sea, where a group of young middle-class musicians often got together. It mixed samba with American \"cool jazz\" (a calmer, softer kind of jazz).",
          "The key figure was singer and guitarist João Gilberto. He squeezed the rhythm of a whole samba drum band into one right hand: his thumb plays the bass notes, copying the big surdo drum, and his other fingers pluck the chords, copying the small tamborim drum. In 1958 he released \"Chega de Saudade,\" with music by Antônio Carlos Jobim and words by the poet Vinicius de Moraes, and bossa nova was born."
        ],
        listen_for: [
          { title: "One nylon-string guitar", text: "The guitar sounds soft. The chords often come a little early or a little late on purpose, which gives a gentle swaying feel." },
          { title: "Like someone talking in your ear", text: "The singing is light and calm, almost effortless, as if someone next to you is quietly humming." },
          { title: "Jazzy chords", text: "The chords are more complex than in most pop songs. They sound a little hazy and a little sad. Bossa nova learned this from jazz." },
          { title: "Quiet drums", text: "The drummer often uses brushes (drumsticks that look like little brooms) to sweep the drums lightly, so the whole song never gets loud." }
        ],
        story: [
          "In November 1962, the Brazilian Consulate General in New York held a bossa nova concert at Carnegie Hall, which made the American music world notice this new sound.",
          "In 1963, American saxophonist Stan Getz recorded the album Getz/Gilberto in New York with João Gilberto and Jobim. It was released in 1964. In 1965 the album won the Grammy for Album of the Year, and its song \"The Girl from Ipanema\" won Record of the Year. Suddenly, bossa nova was famous all over the world."
        ],
        descendants: "Many bossa nova songs later became \"standards,\" songs that jazz musicians play all the time. After the military coup in Brazil in 1964, MPB (\"Brazilian popular music\"), with lyrics that cared more about society, slowly took bossa nova's place in Brazil.",
        bpm_range: [100, 140],
        vocals: true,
        lyrics: "Manhã de sol, o mar azul\nUm violão canta baixinho\nO vento leva o meu olhar\nE eu sonho devagarinho",
        lyrics_zh: "(Original Portuguese lyrics written for this demo) A sunny morning, the blue sea, a guitar singing softly. The wind carries my gaze away, and I slowly dream.",
        prompt: "bossa nova, early 1960s Rio de Janeiro, soft nylon-string guitar with syncopated chords, whispery gentle vocal in Portuguese, light brushed drums, quiet piano, intimate, relaxed",
        prompt_zh: "Calm early-1960s bossa nova from Rio, with a soft guitar playing off-the-beat chords, a gentle whispering voice in Portuguese, quiet drums and piano, close and relaxed.",
        takes: [
          { id: "0e5a50a7-f2c6-41b4-b6b2-30616f45bf91", duration: 30.76, bpm: 130.4, key: "G major", meter: "4/4", heard: ["song", "female vocals", "bossa nova"] },
          { id: "4a59728a-25cf-43e9-85ae-fa378f3f6a8b", duration: 29.6, bpm: 132.7, key: "C major", meter: "4/4", heard: ["song", "female vocals", "bossa nova", "jazz"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "bossa nova",
          note: "These two clips were given only two words: \"bossa nova.\" All four clips (including the two detailed ones above) were tagged bossa nova by the analysis model, with tempos between 130 and 144 beats per minute. This shows Suno knows this name very well. One of the name-only clips came out with a male voice: anything you don't spell out, Suno decides for itself.",
          takes: [
          { id: "3bab9580-f691-41b0-902f-a7bbea04d72c", duration: 29.76, bpm: 133.9, key: "C major", meter: "4/4", heard: ["song", "male vocals", "guitar", "bossa nova"] },
          { id: "389eb0b6-daa8-42e0-9e77-3baf1f4e5710", duration: 30.16, bpm: 143.8, key: "D major", meter: "4/4", heard: ["song", "female vocals", "bossa nova"] }
        ]
        }
      },
      {
        id: "tango",
        name: "Tango",
        zh: "",
        name_origin: "There are several theories about where the word tango comes from, and no one has settled the question yet.",
        one_liner: "The bandoneón squeezes in and out, every beat lands hard, then the music suddenly stops, like a tense conversation between two people.",
        born: [
          "Tango was born between the late 19th and early 20th centuries in the port cities on both sides of the Río de la Plata in South America: Buenos Aires in Argentina and Montevideo in Uruguay. At the time, huge numbers of European immigrants were pouring in, especially Italians and Spaniards.",
          "Tango mixed the habanera dance that came from Cuba, the local milonga songs and dances, and the candombe drumming of Uruguay's Afro-Uruguayan community. The bandoneón, a kind of concertina that was added later, became the soul of tango. This instrument came from Germany. Reportedly, it was first made for small country churches that could not afford a pipe organ."
        ],
        listen_for: [
          { title: "The bandoneón", text: "A square kind of accordion with a slightly nasal, very sad sound. As it squeezes in and out, it sounds like sighing." },
          { title: "A hard hit on every beat", text: "The piano and bass often hit every beat hard, \"thud, thud, thud, thud,\" short and strong, like firm footsteps." },
          { title: "Sudden stops", text: "The music often slams on the brakes at the end of a phrase, goes quiet for a moment, then continues. This builds tension." },
          { title: "Passionate and sad", text: "The violin plays long, emotional melodies. The whole song is fiery but also a little sorrowful." }
        ],
        story: [
          "In 1917, the singer Carlos Gardel recorded \"Mi noche triste,\" turning tango into songs that could tell a whole story. He went on to become the most famous singer in tango history, and died in 1935 in a plane crash in Medellín, Colombia. From about 1935 to the early 1950s was tango's \"Golden Age,\" when big tango orchestras played in dance halls night after night.",
          "In 1955, Argentine composer Astor Piazzolla formed the Octeto Buenos Aires (Buenos Aires Octet) and brought jazz and classical music into tango. This was called \"new tango\" (nuevo tango). Many old-school tango fans found it hard to accept, so he was very controversial at home. But today, works like his \"Libertango\" are played at concerts all over the world. In 2009, Argentina and Uruguay applied together, and tango was added to the list of the Intangible Cultural Heritage of Humanity."
        ],
        descendants: "Piazzolla's new tango brought tango into the concert hall. Bands like Gotan Project, formed in Paris in 1999, later mixed tango with electronic beats. This is called electrotango.",
        vocals: false,
        prompt: "Argentine tango, Buenos Aires, bandoneon, violin, piano, double bass, dramatic staccato marcato rhythm, sudden pauses, passionate, melancholic, instrumental, 120 bpm",
        prompt_zh: "Instrumental Argentine tango from Buenos Aires, with bandoneón, violin, piano and bass playing short, heavy, dramatic beats with sudden pauses, passionate but sad.",
        takes: [
          { id: "84488b34-3735-4b93-9a10-0158660145d3", duration: 30.76, bpm: 123, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "bandoneon", "violin", "tango"] },
          { id: "113365e4-4461-45e4-ab01-6ef5c05b281d", duration: 30.6, bpm: 119.7, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "bandoneon", "violin", "tango"] }
        ]
      },
      {
        id: "mariachi",
        name: "Mariachi",
        zh: "",
        name_origin: "Mariachi means both this kind of band and the music it plays. There are several theories about where the name comes from. Some people used to say it came from the French word mariage (wedding), but the word mariachi already appears in a letter from 1852, before the French came to Mexico, so that theory doesn't hold up.",
        one_liner: "Musicians in trimmed cowboy suits and big sombreros, bright trumpets, violins playing together, and a singer letting out a loud \"ay-yi-yi!\"",
        born: [
          "Mariachi was born in western Mexico, around the 19th century. The state of Jalisco, especially the area around Cocula, is generally seen as its main birthplace. It grew out of a local country song-and-dance style called son jalisciense.",
          "Early mariachi used only string instruments, and the musicians wore farmers' clothes. In the first half of the 20th century, the musicians switched to the fancy outfits of the Mexican cowboy (charro), and the bands added trumpets, slowly turning into the mariachi we know today. The oldest band, Mariachi Vargas de Tecalitlán, was formed in the late 1890s and is still performing."
        ],
        listen_for: [
          { title: "Bright trumpets", text: "Two trumpets often play together, with a bright, proud sound, as if announcing something important." },
          { title: "A row of violins", text: "Several violins play the same melody together, which sounds sweet and full." },
          { title: "One small and one big guitar", text: "The vihuela is a small guitar with a rounded back. It plays high and strums the rhythm. The guitarrón is a huge bass guitar that plays the low notes." },
          { title: "Shouts and 3/4 time", text: "Singers suddenly let out a shout, \"ay-yi-yi!\" (a grito), to show joy or strong feeling. Many ranchera songs are in 3/4 time, which sounds like \"oom, pah, pah.\"" }
        ],
        story: [
          "From the 1930s to the '50s, Mexican film and radio were booming. Movie stars who could sing, like Jorge Negrete and Pedro Infante, often sang with mariachi bands in their films, making mariachi famous across Mexico and all of Latin America.",
          "Today at Garibaldi Square in Mexico City, you can often see mariachi musicians in matching uniforms waiting to be hired for weddings, birthdays and parties. In 2011, mariachi was added to UNESCO's list of the Intangible Cultural Heritage of Humanity."
        ],
        descendants: "Mariachi carried ranchera (meaning \"ranch song,\" a kind of Mexican song about homesickness and love) around the world. In the late 1980s, American singer Linda Ronstadt also worked with Mariachi Vargas to record a whole album in Spanish.",
        vocals: true,
        lyrics: "¡Ay, ay, ay! Canta mi corazón\nBajo la luna de mi pueblo querido\nCon mi guitarra y mi sombrero\nTe traigo, mi vida, esta canción",
        lyrics_zh: "(Original Spanish lyrics written for this demo) Ay, ay, ay! My heart is singing, under the moon of my beloved hometown. With my guitar and my sombrero, my darling, I bring you this song.",
        prompt: "mariachi, Mexico, trumpets, violins, vihuela, guitarron bass, proud powerful male vocal in Spanish with grito shouts, festive ranchera, 3/4 waltz time",
        prompt_zh: "A happy Mexican mariachi song with trumpets, violins and the band's small and big guitars, a proud, strong man singing in Spanish with excited shouts, and a three-beat waltz rhythm.",
        takes: [
          { id: "2f513ac5-0bb8-488d-93e2-0641addc97f2", duration: 29.12, bpm: 193.2, key: "G major", meter: "3/4", heard: ["song", "male vocals", "trumpet", "mariachi"] },
          { id: "42927eeb-6408-49dc-aaf9-8c3c4f89ec6a", duration: 29.6, bpm: 186, key: "G major", meter: "3/4", heard: ["song", "male vocals", "brass", "mariachi", "ranchera"] }
        ]
      },
      {
        id: "cumbia",
        name: "Cumbia",
        zh: "",
        name_origin: "In Colombia this music is also called cumbiamba. There are different theories about where the word comes from.",
        one_liner: "A scraper going \"shk—shk-shk\" nonstop and a slow sway in twos: dance music that spread from the Colombian coast to all of Latin America.",
        born: [
          "Cumbia comes from the Caribbean coast of northern Colombia, especially the area around the Magdalena River. It is described as a mix of three cultures, Indigenous, African and Spanish: Indigenous flutes, African drums and Spanish song forms.",
          "Traditional cumbia is a courtship dance between a man and a woman. In the Atlantic-coast style, the woman holds lit candles and circles as she dances. A traditional band has three kinds of drums and a few flutes. Later, there were also versions where the accordion is the star."
        ],
        listen_for: [
          { title: "The scraper", text: "The guacharaca is a wooden scraper with grooves cut into its surface. It is scraped with a stick to go \"shk—shk-shk—shk\" from start to finish." },
          { title: "Beats in twos", text: "The rhythm is in twos, \"one, two, one, two,\" not fast and not slow, perfect for swaying side to side." },
          { title: "Accordion melody", text: "In accordion cumbia, the accordion plays a cheerful melody that repeats over and over." },
          { title: "Deep drum", text: "The tambora is a low drum that plays a steady bass. In traditional versions you will also hear the gaita flute." }
        ],
        story: [
          "In the 1940s, Colombian bandleader Lucho Bermúdez arranged cumbia and porro, music from the coastal countryside, for big band. Some people described this as \"putting porro in a tuxedo.\" He played at a nightclub in the capital, Bogotá, in 1943 and officially launched his own big band in 1947, so city people fell in love with this music too.",
          "From the 1940s on, cumbia records spread across Latin America, and it was most popular from the 1950s to the '70s. Reportedly, after salsa reached Colombia in the 1970s, cumbia went out of fashion for a while at home, while it became more and more popular in other countries."
        ],
        descendants: "Cumbia changes shape in every country it reaches: Mexico has its own cumbia, Texas has cumbia tejana, Peru added electric guitars to make chicha (also called psychedelic cumbia), and the poor neighborhoods of Argentina produced cumbia villera.",
        bpm_range: [80, 110],
        vocals: true,
        lyrics: "Suena el acordeón en la plaza\nLa cumbia nos llama a bailar\nCon velas y faldas de colores\nToda mi gente a gozar",
        lyrics_zh: "(Original Spanish lyrics written for this demo) The accordion plays in the town square, and the cumbia calls us to dance. With candles and colorful skirts, all my people, let's have fun.",
        prompt: "cumbia, Colombia, accordion melody, guacharaca scraper, tambora drum, shuffling two-beat groove, cheerful male vocal in Spanish, 95 bpm",
        prompt_zh: "Colombian cumbia with an accordion melody, a wooden scraper and a low drum, a relaxed swaying beat in twos, and a cheerful man singing in Spanish at a medium pace.",
        takes: [
          { id: "d3478f29-ef9e-4cca-9e50-a46839353814", duration: 30.52, bpm: 95, key: "C major", meter: "4/4", heard: ["song", "male vocals", "accordion", "cumbia"] },
          { id: "d8f57674-7cc4-4263-82f2-a3560762d347", duration: 30.76, bpm: 94.6, key: "C major", meter: "4/4", heard: ["song", "male vocals", "concertina", "accordion", "cumbia"] }
        ]
      },
      {
        id: "bachata",
        name: "Bachata",
        zh: "",
        name_origin: "Bachata was originally a word from the Dominican countryside for an informal party at home. In its early days this music was called amargue (bitterness), because the lyrics were often about the pain of a broken heart. Only later did people switch to the more neutral name bachata.",
        one_liner: "A high guitar picks out notes one by one as if crying, and the singer sings about a broken heart, yet it still makes you want to dance close together.",
        born: [
          "Bachata was born in the 1960s in the Dominican Republic, in the countryside and in poor neighborhoods on the edges of cities. UNESCO describes it as a mix of romantic bolero love songs with Caribbean dance music such as son and merengue. In 1962, singer José Manuel Calderón recorded \"Borracho de amor,\" which is often considered one of the earliest bachata records.",
          "For a long time, the Dominican middle and upper classes looked down on bachata and connected it with poor, rough places. But it kept being passed around among ordinary people."
        ],
        listen_for: [
          { title: "The crying high guitar", text: "The requinto is the high guitar that plays the main melody. It quickly plays the notes of each chord one at a time, sounding bright but sad." },
          { title: "Metal scraper", text: "The güira is a metal tube full of small holes. It is scraped with a brush to make a \"tsk, tsk, tsk\" sound." },
          { title: "Bongó drums", text: "The bongó is two small drums joined together, played with the hands to make light, quick little rhythms." },
          { title: "Heartbroken lyrics", text: "The lyrics are mostly about love, missing someone and heartbreak. The singer sings with deep feeling, sometimes almost begging." }
        ],
        story: [
          "In 1990, Dominican singer Juan Luis Guerra released the album Bachata Rosa, which made bachata more polished and poetic. The album won a Grammy in 1992, and bachata got international attention for the first time.",
          "In the 2000s, Aventura, a band of young Dominican Americans who grew up in New York, mixed bachata with American pop music such as R&B. Its lead singer, Romeo Santos, later became a superstar. In 2019, \"Music and dance of the Dominican bachata\" was added to UNESCO's list of the Intangible Cultural Heritage of Humanity."
        ],
        descendants: "Modern bachata uses electric guitars and adds more pop and R&B. The bachata partner dance has also spread around the world. Its basic step is \"three steps, then a light tap on beat four.\"",
        bpm_range: [110, 150],
        vocals: true,
        lyrics: "Sin tu amor no puedo dormir\nLa guitarra llora por ti\nVuelve, mi vida, vuelve a mí\nQue esta noche es para ti",
        lyrics_zh: "(Original Spanish lyrics written for this demo) Without your love I can't sleep, and the guitar cries for you. Come back, my darling, come back to me, because tonight is for you.",
        prompt: "bachata, Dominican Republic, bright arpeggiated requinto guitar, bongos, guira scraper, syncopated bass, romantic longing male vocal in Spanish, 125 bpm",
        prompt_zh: "Dominican bachata with a bright high guitar picking notes one by one, small hand drums, a metal scraper and a bouncy bass, and a man singing a romantic, longing song in Spanish.",
        takes: [
          { id: "f2db6012-09b2-4d2f-a121-da999e488b67", duration: 30.76, bpm: 125.9, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "bachata"] },
          { id: "220430da-cc2e-4e53-90b6-a8bc8855502c", duration: 30.76, bpm: 127.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "bachata"] }
        ]
      },
      {
        id: "ska",
        name: "Ska",
        zh: "",
        name_origin: "There are several stories about where the name comes from. One comes from Jamaican guitarist Ernest Ranglin: musicians strummed a \"skat, skat\" sound on the offbeat with their guitars, and that is how the name stuck.",
        one_liner: "The guitar strums \"chk, chk, chk\" on the offbeat and the horns play happily: Jamaican dance music that makes you want to bounce on the spot.",
        born: [
          "Ska was born in the late 1950s in Kingston, the capital of Jamaica. Jamaica's sound system parties loved playing American R&B records. Later, sound system owners like Coxsone Dodd, Duke Reid and Prince Buster started hiring musicians to record local songs themselves.",
          "They mixed mento, a Jamaican folk music, with American jazz and R&B, and made ska. Ska caught on right around 1962, when Jamaica became independent from Britain, and it became the sound of that time."
        ],
        listen_for: [
          { title: "Offbeat guitar", text: "The guitar and piano play only short strums on the offbeat, \"(one) chk (two) chk.\" This is called the skank." },
          { title: "A step-by-step bass", text: "The bass seems to go for a walk, moving up or down one note at a time (walking bass)." },
          { title: "Happy horns", text: "Trombone, saxophone and trumpet play the main melody together, like a lively little band." },
          { title: "Light and springy", text: "The overall tempo is brisk and the rhythm bounces, so it makes you want to jump along." }
        ],
        story: [
          "In early 1964, a group of Kingston's best studio musicians formed The Skatalites, including trombonist Don Drummond and saxophonist Tommy McCook. They played on a huge number of famous ska songs and are often seen as the most important ska band.",
          "That same year, \"My Boy Lollipop\" by the Jamaican teenage singer Millie Small reached No. 2 on the charts in both the UK and the US. The producer was Chris Blackwell, founder of Island Records. It was the first big international hit of Jamaican music."
        ],
        descendants: "In the mid-1960s, ska slowed down and became rocksteady, then reggae. In the late 1970s, the 2 Tone movement appeared in Coventry, England: bands with both Black and white members, like The Specials, mixed ska with punk rock. In the 1990s, America had \"third wave\" ska bands like No Doubt.",
        bpm_range: [110, 140],
        vocals: false,
        prompt: "Jamaican ska, early 1960s Kingston, upbeat guitar and piano chords chopping on the offbeat, walking bass, lively horn section with trombone and saxophone, instrumental, 125 bpm",
        prompt_zh: "Instrumental early-1960s Jamaican ska, with guitar and piano chopping short chords between the beats, a walking bass line and lively trombone and saxophone.",
        takes: [
          { id: "877dc10b-42e8-4952-be11-2b2c218afa17", duration: 30.76, bpm: 125.9, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "reggae"] },
          { id: "3d144671-64c5-42c0-b6ad-2ca37a8ba5f9", duration: 30.68, bpm: 123.3, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice"] }
        ]
      },
      {
        id: "reggae",
        name: "Reggae",
        zh: "",
        name_origin: "The 1968 song \"Do the Reggay\" by Toots and the Maytals was the first popular song to use the word. The word may come from Jamaican dialect, but there are different theories about exactly where it comes from.",
        one_liner: "Slow and lazy, with a thick bass that sings, and beat one left empty on purpose: the whole song sways easily in the sun.",
        born: [
          "Reggae was born in Jamaica in the late 1960s. In the mid-1960s, ska first slowed down into the more romantic rocksteady, and rocksteady then turned into reggae, which is even slower with heavier bass.",
          "Around 1970, many reggae singers were influenced by Rastafari (a religious movement that began in Jamaica in the 1930s and teaches that Africa is the root of Black people). Their lyrics started singing about Africa, faith and social injustice. This style is called roots reggae."
        ],
        listen_for: [
          { title: "The empty first beat", text: "Drummers often use the one drop: no kick drum on beat 1, and the kick and snare land together only on beat 3." },
          { title: "The bass is the star", text: "The bass is thick and round, and it sings its own melody. It is often the easiest part of the song to recognize." },
          { title: "Offbeat guitar", text: "Just like in ska, the guitar strums \"chk\" on the offbeat, but much more slowly, so it sounds relaxed." },
          { title: "Bubbling organ", text: "The organ taps out quick chords on the offbeat, \"bup-bup, bup-bup,\" like bubbles popping. Musicians call it the organ bubble." }
        ],
        story: [
          "In 1972, the film The Harder They Come, starring Jamaican singer Jimmy Cliff, introduced Jamaica's music to audiences outside Jamaica.",
          "In 1973, Bob Marley and the Wailers released the album Catch a Fire on the British label Island, then toured abroad. Bob Marley went on to become the most famous reggae musician in the world. In 2018, \"Reggae music of Jamaica\" was added to UNESCO's list of the Intangible Cultural Heritage of Humanity."
        ],
        descendants: "Reggae gave birth to dub, which remixes songs with lots of echo, and also to dancehall. It traveled to Panama and became Spanish-language reggae, which in the end became one of the roots of reggaeton.",
        bpm_range: [60, 90],
        pattern: { bpm: 75, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "........x.......", kick: "........x......." }, caption: "This is the one drop. The kick and snare land together on beat 3, and beat 1 is empty. Compared with electronic dance music, which hits the kick on every beat, there is only one hit per bar here, so it sounds especially slow and loose. When drummers play it for real, they often hit the rim of the snare with the stick, making a \"tock\" sound." },
        vocals: true,
        lyrics: "Sun is rising over the hill\nPeople wake up, time to heal\nEvery heart beating, brand new day\nLift your voice and sing the trouble away",
        lyrics_zh: "",
        prompt: "roots reggae, 1970s Jamaica, one drop drum rhythm, heavy melodic bass, choppy offbeat guitar chords, organ bubble, relaxed male vocal with harmony singers, 75 bpm",
        prompt_zh: "Slow 1970s Jamaican roots reggae with the one-drop drum beat, a heavy bass that plays melodies, short guitar chords between the beats, bubbling organ, and a relaxed man singing with backing singers.",
        takes: [
          { id: "635e4b12-3241-46ac-bcee-8bf4f398cdf7", duration: 30, bpm: 148.5, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "reggae"] },
          { id: "4d81bb82-6458-4ac5-9d21-e3a9f695c1a6", duration: 30, bpm: 147.3, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "reggae"] }
        ]
      },
      {
        id: "dancehall",
        name: "Dancehall",
        zh: "",
        name_origin: "The name comes from Jamaica's dance halls: sound systems played records there and people danced there, so the music was named after the place.",
        one_liner: "Drum machines pound out heavy, bouncy riddims, and the deejay talks and sings in a thick Jamaican accent, keeping the party hot until sunrise.",
        born: [
          "Dancehall was born in the late 1970s in working-class neighborhoods of inner-city Kingston, Jamaica. At first it was a simpler kind of reggae than roots reggae, played at sound system parties for people to dance to.",
          "At a dancehall party there are three roles: the selector picks the records, the engineer takes care of the speakers and the bass, and the deejay takes the microphone and raps along with the riddim. The lyrics are mostly in Jamaican Patois (the everyday Jamaican language, a mix of English and African languages)."
        ],
        listen_for: [
          { title: "The deejay's rapping", text: "The deejay talks and sings in a fast, rhythmic way (toasting), with a thick Jamaican accent." },
          { title: "Drum machines", text: "From the mid-1980s on, most beats were made with drum machines and electronic keyboards, so they sound very \"digital.\"" },
          { title: "Heavy bass", text: "The bass is very heavy, made to shake the whole dance floor through a sound system's giant speakers." },
          { title: "The same riddim", text: "You might hear songs by different singers that use the same backing track. That is riddim culture." }
        ],
        story: [
          "In 1985, producer King Jammy produced \"Under Mi Sleng Teng\" for the singer Wayne Smith. Reportedly, the backing track was made straight from a preset beat labeled \"rock\" built into a Casio keyboard. It was one of the earliest digital music productions in Jamaica. This riddim was later used in hundreds of songs, and dancehall entered the electronic era. This digital dancehall is also called ragga.",
          "In 1992, Shabba Ranks became the first dancehall artist to win a Grammy, and he won another the next year. In 2003, Sean Paul's \"Get Busy\" reached No. 1 on the US Billboard singles chart, and it is often called the first dancehall song to hit No. 1 there."
        ],
        descendants: "Dancehall's drum beat traveled to Panama and Puerto Rico and grew into reggaeton. In 2016, Rihanna's \"Work\" and Drake's \"One Dance\" took the dancehall style to the top of pop charts around the world.",
        bpm_range: [85, 110],
        vocals: true,
        lyrics: "Everybody come, the sound system loud\nHands in the air, me love the crowd\nRiddim a-bounce from wall to wall\nDance till the morning, one and all\nSelector, play it one more time\nFeel the bassline, feel the rhyme",
        lyrics_zh: "",
        prompt: "dancehall, 1990s Jamaica, digital riddim, punchy syncopated drum machine, heavy bass, energetic deejay toasting with Jamaican accent, party vibes, 100 bpm",
        prompt_zh: "1990s Jamaican dancehall party music, with a punchy, bouncy drum machine beat, heavy bass, and an energetic deejay rapping in a Jamaican accent.",
        takes: [
          { id: "485b421e-c7b4-485e-8878-400c7df187c5", duration: 30.76, bpm: 100.1, key: "F major", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "riddim"] },
          { id: "be994465-5e08-4570-ab19-4aeb0726e63a", duration: 30.4, bpm: 99.7, key: "G major", meter: "4/4", heard: ["song", "male vocals", "bass instrument"] }
        ]
      },
      {
        id: "reggaeton",
        name: "Reggaeton",
        zh: "",
        name_origin: "The name starts with reggae, which shows its connection to Jamaican music. There are different stories about who used it first: some say Daddy Yankee sang the word on a 1994 mixtape, others say it was the name of a 1995 album by DJ Erick.",
        one_liner: "A kick on every beat, a snare bouncing \"ch-boom-ch,\" Spanish rap and catchy melodies: the Latin music played most at parties around the world today.",
        born: [
          "Reggaeton's roots are in Panama in the late 1980s, where singers started singing reggae and dancehall in Spanish. In the early 1990s, this trend reached Puerto Rico and mixed with American hip hop.",
          "Early reggaeton was underground music. It spread mainly through mixtapes made by people like DJ Playero and DJ Negro (his series was called The Noise), sold in shops or out of cars. In 1995, Puerto Rican police raided record stores and seized these tapes, saying the lyrics were too explicit, but reggaeton only became more popular."
        ],
        listen_for: [
          { title: "The dembow beat", text: "The kick hits on every beat and the snare lands in shifted spots, making the signature \"boom—ch-boom-ch\" beat." },
          { title: "Singing and rapping", text: "Singers switch between rapping and singing melodies in Spanish. The chorus is usually very catchy." },
          { title: "Heavy bass", text: "The bass is heavy and full, pushing your body along with the kick drum." },
          { title: "Synthesizers", text: "There is often a simple synthesizer melody that repeats over and over, so you remember it after one listen." }
        ],
        story: [
          "In 2004, \"Gasolina\" by Puerto Rican singer Daddy Yankee was a hit around the world, and it is generally seen as the first big international reggaeton hit. In 2017, the video for \"Despacito\" (\"Slowly\"), sung by Luis Fonsi and Daddy Yankee, passed one billion views in about three months (97 days), and for more than three years after that it was the most-viewed video on YouTube.",
          "In February 2026, Debí Tirar Más Fotos by Puerto Rican singer Bad Bunny won the Grammy for Album of the Year, the first Spanish-language album ever to win it. One week later, he performed on one of the most-watched shows in the US: the Super Bowl halftime show."
        ],
        descendants: "Reggaeton's dembow beat now shows up in a huge number of pop songs, and it has helped Spanish-language songs reach charts around the world more often than before.",
        bpm_range: [85, 100],
        pattern: { bpm: 95, rows: { snare: "...x..x....x..x.", kick: "x...x...x...x..." }, caption: "This is dembow. The kick is on every beat, like a steady heartbeat. The snare hits twice in each half bar, avoiding the main beats on purpose, so overall it sounds like \"boom—ch-boom-ch, boom—ch-boom-ch.\"" },
        vocals: true,
        lyrics: "Sube el volumen, que llegó la fiesta\nToda la noche, nadie se acuesta\nMueve, mueve, siente el tambor\nBailando juntos con mucho calor",
        lyrics_zh: "(Original Spanish lyrics written for this demo) Turn up the volume, the party is here, and all night long nobody goes to bed. Move, move, feel the drum, dancing together with lots of heat.",
        prompt: "reggaeton, 2000s Puerto Rico, dembow rhythm, heavy bass, synth melody, rapped and sung male vocal in Spanish, club energy, 95 bpm",
        prompt_zh: "2000s Puerto Rican reggaeton with the dembow drum beat, heavy bass and a synth tune, and a man who raps and sings in Spanish, full of nightclub energy.",
        takes: [
          { id: "d26d8468-550e-4186-b15e-e04b75cb3869", duration: 30.36, bpm: 95, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "reggaeton"] },
          { id: "f5ccc70c-ecc8-4a2f-83e1-d708a2f7be01", duration: 29.6, bpm: 94, key: "D minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "reggaeton"] }
        ]
      }
    ],
    pairs: [
      { a: "son_cubano", b: "salsa", difference: "Salsa grew out of son, so both have the clave underneath. Listen for speed and volume: son is slower and simpler, and you often hear the tres guitar and the little bongó drums. Salsa is much faster, with a loud row of trumpets and trombones and a piano that keeps going around and around. Its percussion adds timbales and cowbell. It's like son turned all the way up." },
      { a: "samba", b: "bossa_nova", difference: "Bossa nova is the \"quiet version\" of samba. Samba has a big group of drums and a big chorus, as lively as a street parade. Bossa nova has little more than one guitar and a soft voice, with drums brushed lightly and jazzy chords, like someone whispering in your ear." },
      { a: "ska", b: "reggae", difference: "In both, the guitar plays on the offbeat, \"chk, chk,\" so they sound alike. Listen for the speed and the bass: ska is faster and bouncier, with lively horns and a bass that seems to go for a walk. Reggae is much slower and more relaxed, with a thick bass that sings melodies, and the drums often leave beat 1 empty (the one drop)." },
      { a: "dancehall", b: "reggaeton", difference: "Reggaeton's drum beat comes from dancehall, so both are great for parties. The easiest way to tell them apart is the language: dancehall raps in English and Jamaican dialect with a Jamaican accent, while reggaeton uses Spanish. Also, almost every reggaeton song uses the same dembow beat, while dancehall riddims vary more." },
      { a: "cumbia", b: "bachata", difference: "Both are Latin dance music sung in Spanish. Listen for the lead instrument: cumbia often has an accordion playing the melody, plus a scraper going \"shk-shk\" for a swaying beat in twos, with a cheerful mood. Bachata's star is a high guitar picking notes one by one, plus a metal scraper going \"tsk-tsk,\" and its lyrics are mostly about heartbreak and longing." }
    ]
  }
;
