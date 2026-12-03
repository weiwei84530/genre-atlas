// Data for the genre listening guide: the "Blues & Soul" family (index.html renders whatever is in FAMILIES).
// English edition, translated from data/zh/blues_soul.family.js (drafted 2026-12-02 by a research agent for
// junior-high readers with no music background, same shape and reading level as edm.family.js). Facts were
// web-checked (Wikipedia zh/en, Grammy.com, Mississippi Blues Trail and others); single-source or oral-history
// claims are worded as "reportedly" / "the usual story is that".
// `prompt` / `lyrics` are exact copies of the Suno request in lab/data/gen/manifest.*.json.
// `takes`, `clips` and `compare.note` are placeholders (__TAKES__ / __LOOP__ / __NOTE__) that a script fills in later.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
(window.FAMILIES = window.FAMILIES || {}).blues_soul =
  {
    id: "blues_soul",
    name: "Blues & Soul",
    en: "Blues & Soul",
    tagline: "From the cotton fields and the church to the feeling in today's pop songs",
    intro: [
      "Blues and soul are a big family of African American music. What they share: the singing is full of feeling, often like someone telling you what's on their mind, and the rhythm makes you want to nod, clap or dance. Many ways of singing and many rhythms you hear in pop songs today can be traced back to this family.",
      "The story starts in the American South in the late 1800s and early 1900s. Many Black people worked hard in the cotton fields. They sang work songs in the fields and spirituals (religious songs sung by Black Christians) in church. Slowly these songs grew into two paths: one was the blues, which sings about the hard parts of life; the other was gospel music, which praises God in church.",
      "From the 1910s, millions of Black Southerners moved to big cities in the North to find work. This is called the Great Migration. The blues went to the city with them. In Chicago it was plugged in and became loud and rough. Elsewhere it added saxophones and stronger drums and became rhythm and blues, music made for dancing.",
      "In the 1950s, some singers took the fiery singing style of church gospel into pop songs about love. This became soul. Soul then pushed the rhythm to the very front and grew into funk. Funk and soul then moved into the dance clubs and became disco.",
      "After the 1980s, R&B added drum machines, synthesizers and hip-hop, and became what we usually call R&B today (contemporary R&B). In the late 1990s, a group of singers went back to the warm sound of 1970s soul. This is called neo soul. The nine genres on this page are nine branches of this family tree."
    ],
    terms: [
      { term: "12-bar blues", zh: "the 12-bar song pattern", explain: "The most common shape of a blues song. Each verse is always 12 bars (small units of music) long, and the chords change in a fixed order. When one verse ends, you start again from the top. The words often go \"first line, the first line sung again, then a third line that answers\", like telling your trouble twice and then giving the conclusion." },
      { term: "blue note", zh: "a slightly lowered note", explain: "A note sung or played on purpose \"a tiny bit lower\" than normal. It sounds a little off and a little sad. A big part of the blues' \"something's on my mind\" feeling comes from these notes." },
      { term: "slide guitar", zh: "guitar played with a slide", explain: "Instead of pressing the strings with your fingers, you slide a glass bottle neck, a metal tube or a knife along them. The sound bends up and down smoothly, like a person sighing or crying. A glass tube worn on a finger is often called a bottleneck." },
      { term: "call and response", zh: "one sings, others answer", explain: "One person sings a line (the call), then a group or an instrument answers with a line (the response), like a conversation. In Black churches, the preacher and the people, or the lead singer and the choir, often went back and forth like this. Later the whole blues and soul family used it." },
      { term: "shuffle", zh: "a long-short bouncing beat", explain: "Each beat is split into two parts, \"long, short\", so it sounds like \"da-dum, da-dum\", a bit like a horse trotting. A lot of blues and early rhythm and blues uses this rhythm." },
      { term: "backbeat", zh: "stress on beats 2 and 4", explain: "A bar has 4 beats. The heavy snare drum \"crack\" goes on beats 2 and 4. When people clap along, they naturally clap on these two beats too. Rhythm and blues played it extra loud, and it later became the basic beat of rock and pop." },
      { term: "groove", zh: "the beat's body-moving feel", explain: "The feeling in a song's rhythm that makes your body want to move. It isn't about how fast or how complicated the playing is. When the drums, bass and guitar \"lock\" together, you can't help nodding your head." },
      { term: "horn section", zh: "a team of brass players", explain: "A few horn-type instruments in a band that play together, usually trumpet, saxophone and trombone. In soul and funk they often play short, punchy \"bap! bap!\" sounds together, as if cheering the singer on." },
      { term: "Hammond organ", zh: "an electric organ", explain: "An electric organ first made in 1935. It was first sold to churches as a cheaper replacement for a pipe organ. Its sound can be warm, or sharp and powerful. It is a keyboard sound you often hear in gospel and soul." },
      { term: "melisma", zh: "many notes on one syllable", explain: "Instead of singing one note for one word, the singer winds through several notes in a row on it, as if the voice is \"turning circles\". Gospel singers are great at this, and it later became a signature skill of R&B singers." },
      { term: "Rhodes", zh: "a vintage electric piano", explain: "An old-style electric piano. Small metal bars make the sound, and electronics make it louder. The sound is round and soft, a bit like bells mixed with a piano. 1970s soul and, later, neo soul loved using it." }
    ],
    lanes: [
      { id: "roots", label: "Work Songs / Spirituals", start: 1870, parent: null },
      { id: "blues", label: "Blues", start: 1900, parent: "roots" },
      { id: "delta_blues", label: "Delta Blues", start: 1926, parent: "blues" },
      { id: "gospel", label: "Gospel", start: 1930, parent: "roots" },
      { id: "rhythm_and_blues", label: "Rhythm and Blues", start: 1945, parent: "blues" },
      { id: "chicago_blues", label: "Chicago Blues", start: 1946, parent: "delta_blues" },
      { id: "soul", label: "Soul", start: 1954, parent: "rhythm_and_blues" },
      { id: "funk", label: "Funk", start: 1965, parent: "soul" },
      { id: "disco", label: "Disco", start: 1970, parent: "soul" },
      { id: "contemporary_rnb", label: "Contemporary R&B", start: 1980, parent: "soul" },
      { id: "neo_soul", label: "Neo Soul", start: 1995, parent: "soul" }
    ],
    timeline: [
      { year: 1903, lane: "blues", title: "A strange sound at a train station", text: "The usual story is that around 1903, bandleader W.C. Handy was waiting for a train in the small town of Tutwiler, Mississippi, when he heard a Black man sliding a knife along his guitar strings while he played and sang. Handy later said it was the weirdest music he had ever heard. Handy went on to publish blues as sheet music and was called the \"Father of the Blues\" (but he did not invent the blues)." },
      { year: 1929, lane: "delta_blues", title: "Charley Patton records", text: "Charley Patton made his first recordings for Paramount Records in June 1929. He is often called one of the most important early figures of the Delta blues." },
      { year: 1932, lane: "gospel", title: "\"Take My Hand, Precious Lord\"", text: "Thomas A. Dorsey's wife died while giving birth. In his grief he wrote \"Take My Hand, Precious Lord\". That same year he also helped found a convention of gospel choirs in Chicago." },
      { year: 1936, lane: "delta_blues", title: "Robert Johnson's two sessions", text: "Robert Johnson recorded once in 1936 (San Antonio) and once in 1937 (Dallas), leaving only 29 songs in all. He died in 1938, at just 27." },
      { year: 1948, lane: "chicago_blues", title: "Muddy Waters takes off", text: "Muddy Waters had moved to Chicago. His recording of \"I Can't Be Satisfied\" became a hit, and he started to become popular in Chicago's clubs." },
      { year: 1949, lane: "rhythm_and_blues", title: "\"Rhythm & Blues\" replaces the old name", text: "In June 1949, the American music magazine Billboard renamed its chart for Black music from \"Race Records\" (a name with a racist ring to it) to \"Rhythm & Blues\". It is generally believed that the new name was suggested by Jerry Wexler, who worked at Billboard at the time." },
      { year: 1954, lane: "soul", title: "Ray Charles, \"I Got a Woman\"", text: "Ray Charles recorded \"I Got a Woman\" in November 1954. The melody was adapted from a gospel song, but the words were about love. In January 1955 it went to No. 1 on the R&B chart. It is often seen as one of the first models of soul music." },
      { year: 1963, lane: "gospel", title: "The March on Washington", text: "At the March on Washington, a rally for equal rights for Black Americans, gospel singer Mahalia Jackson sang before Martin Luther King Jr. gave his speech. It is said that during the speech she called out to King, \"Tell them about the dream!\", and King went on to deliver the famous \"I Have a Dream\" lines (though accounts differ about what she actually called out)." },
      { year: 1965, lane: "funk", title: "James Brown's new rhythm", text: "James Brown released \"Papa's Got a Brand New Bag\". It was No. 1 on the R&B chart for 8 weeks and won him his first Grammy Award. The song is often seen as a key work in the birth of funk." },
      { year: 1968, lane: "soul", title: "A No. 1 hit after his death", text: "Otis Redding died in a plane crash in December 1967, just days after recording \"(Sittin' On) The Dock of the Bay\". In March 1968 the song reached No. 1 on the US Billboard Hot 100. It was the first single on that chart to reach No. 1 after the singer had died." },
      { year: 1970, lane: "disco", title: "The Loft parties", text: "On February 14, 1970, David Mancuso held the first Loft party at his home in New York. It was a private, invitation-only dance party. Nothing was sold; there was only music for people to dance to. It influenced many later disco and house DJs." },
      { year: 1977, lane: "disco", title: "Disco explodes", text: "Donna Summer's \"I Feel Love\" built its backing almost entirely with synthesizers, and it went to No. 1 on the UK singles chart. Late that year, the soundtrack to the movie Saturday Night Fever came out. It was No. 1 on the US album chart for 24 weeks in a row and sold more than 40 million copies worldwide." },
      { year: 1987, lane: "contemporary_rnb", title: "New jack swing gets a name", text: "In an article about producer Teddy Riley, journalist Barry Michael Cooper coined the term \"new jack swing\". He used it to describe a new sound that mixed R&B singing with hip-hop drum-machine beats." },
      { year: 1997, lane: "contemporary_rnb", title: "R&B comes to Mandarin pop", text: "David Tao released his self-titled first album, David Tao, in Taiwan. He is often seen as a key figure in bringing R&B into Mandarin-language pop music." },
      { year: 1999, lane: "neo_soul", title: "Lauryn Hill wins five Grammys", text: "Lauryn Hill won five Grammy Awards in one night for her album The Miseducation of Lauryn Hill, including Album of the Year. It was the first time a hip-hop artist won Album of the Year, and she also set the record at the time for the most awards won by a female artist in a single night." },
      { year: 2021, lane: "soul", title: "The greatest song of all time", text: "The American music magazine Rolling Stone updated its list of the \"500 Greatest Songs of All Time\". No. 1 was \"Respect\", Aretha Franklin's 1967 hit." }
    ],
    rhythms_heading: "First, meet 4 drum beats",
    rhythms_note: "This family's music travels all the way from \"swinging blues\" to \"steady dance floor\". Listen to these four drum beats first. You'll notice that each generation takes the rhythm of the one before and puts the weight in a new place.",
    rhythms: [
      {
        id: "shuffle",
        term: "shuffle",
        zh: "a long-short bouncing beat",
        meaning: "Each beat is not split into two equal halves but into \"long, short\", so it sounds like \"da-dum, da-dum\", like a horse trotting. Listen closely to the hi-hat (the small cymbals in a drum kit that go \"tss tss\"): it limps along, instead of an even \"tss, tss, tss, tss\". The snare still lands on beats 2 and 4. Chicago blues and a lot of early rhythm and blues rely on this rhythm. (The \"long-short\" split can't be drawn accurately on an evenly divided drum grid like the ones below, so there is no grid here.)",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["6a390cd4-c283-4cbf-a08a-964d5fb9f3c0", "49e708a2-d3a6-41d9-a5c5-184e92aae2f0"]
      },
      {
        id: "backbeat",
        term: "backbeat",
        zh: "stress on beats 2 and 4",
        meaning: "A bar has 4 beats. The bass drum simply hits beats 1 and 3, and the loud snare \"crack\" hits beats 2 and 4, giving \"boom, crack, boom, crack\". 1950s rhythm and blues played the snare extra loud, which makes you want to clap along. Later, almost all rock and pop used this as its base.",
        pattern: { bpm: 120, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x......." }, caption: "Look at the snare row in the middle: two hits per bar, on beat 2 and beat 4. The bass drum is on beats 1 and 3. The two take turns, and that is the most basic \"boom, crack, boom, crack\"." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["76e34572-8d3b-4bf0-803e-8c31dfd7a275", "06863ec4-7ba0-4fc2-bd42-481596d26348"]
      },
      {
        id: "funk_groove",
        term: "funk groove",
        zh: "funk's tight, jumpy beat",
        meaning: "Funk puts the weight on the first beat of every bar (James Brown called it \"the one\"). The bass drum often shows up in unexpected places, and the hi-hat plays on every step. Besides the two heavy snare hits on beats 2 and 4, there are lots of soft little extra hits in between, called ghost notes, like someone muttering under their breath. The whole thing feels tight and bouncy, and your shoulders start moving on their own.",
        pattern: { bpm: 105, rows: { hat: "xxxxxxxxxxxxxxxx", snare: "....x..x.x..x...", kick: "x.x.......x..x.." }, caption: "The bass drum hits twice right at the start to stress the first beat, then pops up again in irregular spots. The snare hits on beats 2 and 4 are heavy; imagine the other ones as very soft ghost notes. The hi-hat plays every step, like quick little footsteps. This is a simplified example; real funk drummers keep adding changes." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["03fea126-464f-4c3e-9df2-e677504ff181", "bfa59712-2f5c-420c-8964-a951690aa0a5"]
      },
      {
        id: "disco_beat",
        term: "disco beat",
        zh: "a kick on every beat",
        meaning: "The bass drum hits on every beat (four-on-the-floor: \"boom, boom, boom, boom\"). Between each two bass drum hits there is an open hi-hat \"tsss\", and the snare is on beats 2 and 4. It is steady and even, so anyone can follow it. Later electronic dance music such as house took over this beat almost unchanged.",
        pattern: { bpm: 118, rows: { hat: "x.o.x.o.x.o.x.o.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "The bass drum at the bottom is on every beat, lined up neatly. The hi-hat at the top \"opens\" (o) between the bass drum hits and rings out a long \"tsss\", so it sounds like \"boom-tsss-boom-tsss\"." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["c7d98319-2021-4a00-a4f1-f2092a1900ca", "154c8f36-48b8-440b-8b2e-4c64ddfca014"]
      }
    ],
    genres: [
      {
        id: "delta_blues",
        name: "Delta Blues",
        zh: "",
        name_origin: "\"Delta\" usually means the land where a river meets the sea, but here it doesn't mean a river mouth. It means a large flat plain in northwest Mississippi, between the Mississippi River and the Yazoo River, which locals call the Delta. \"Blues\" originally meant feeling sad or down.",
        one_liner: "One person, one guitar and one stomping foot, singing about the hard parts of life line by line in a rough voice.",
        born: [
          "Delta blues was born in the Mississippi Delta in the early 1900s. The soil there is rich and there were cotton fields everywhere, but most of the Black people working in the fields were very poor and were treated unfairly in many ways.",
          "They mixed work songs from the fields, spirituals from church and their own life stories, and often sang alone while playing a guitar. In the late 1920s, record companies found out that Black listeners would buy records too, and only then started recording these singers. That is why we can still hear this music today."
        ],
        listen_for: [
          { title: "One person singing and playing", text: "Usually just one singer with an acoustic guitar, sometimes with a harmonica. No full band." },
          { title: "A guitar that sounds like crying", text: "Slide guitar is played by sliding a glass bottleneck or metal tube along the strings. The sound bends up and down smoothly, as if sighing along with the voice." },
          { title: "Lyrics said twice", text: "The first line is sung, then the same line is sung again, and only the third line gives the outcome. This is the typical way to write a 12-bar blues." },
          { title: "Rough old recordings", text: "Early recordings used only one microphone and sound scratchy. The voice is hoarse and direct, and you can often hear a foot stomping on the floor to keep time." }
        ],
        story: [
          "Robert Johnson is the most famous Delta blues musician. He recorded only twice in his life (1936 and 1937), left 29 songs, and died in 1938 at age 27. There is a widely told legend that he made a deal with the devil at a crossroads at midnight in exchange for amazing guitar skills. But people who study him point out that most of this story was made up after his death, and it was originally a legend about another musician, Tommy Johnson.",
          "In 1961, a record company collected his songs on the album King of the Delta Blues Singers and released them again. When the album reached Britain, it influenced a whole group of young rock musicians. Guitarist Eric Clapton said Johnson was \"the most important blues singer that ever lived\"."
        ],
        descendants: "Many Delta blues musicians later moved to cities in the North, plugged in their guitars, and gave rise to Chicago blues. British rock bands also covered many of these old songs, so Delta blues became one of the sources of rock music.",
        bpm_range: [60, 110],
        vocals: true,
        lyrics: "Woke up this morning, river running high\nWoke up this morning, river running high\nGot mud on my shoes and a long road to try\nLord, that old sun's gonna find me by and by",
        lyrics_zh: "",
        prompt: "Delta blues, 1930s Mississippi, solo male singer with acoustic slide guitar, bottleneck slide, raw weathered voice, foot stomp, lo-fi mono recording, slow 12-bar blues, 80 bpm",
        prompt_zh: "A man alone with an acoustic slide guitar, singing a slow blues in a rough voice, stomping his foot, sounding like a scratchy 1930s Mississippi record.",
        takes: [
          { id: "79d2c793-ae07-4480-a7eb-142484ef7aff", duration: 30, bpm: 82.6, key: "Ab major", meter: "4/4", heard: ["song", "male vocals", "harmonica", "slide guitar", "blues"] },
          { id: "b910b8ec-530d-40db-91e8-e4276e5e777d", duration: 30, bpm: 81.9, key: "D minor", meter: "4/4", heard: ["song", "male vocals", "harmonica", "slide guitar", "blues", "acoustic"] }
        ]
      },
      {
        id: "chicago_blues",
        name: "Chicago Blues",
        zh: "",
        name_origin: "The name simply means \"the blues that developed in Chicago\". Because it uses electric guitars and amplified harmonicas, it is also often grouped under \"electric blues\".",
        one_liner: "Country blues plugged in and moved into city bars: the harmonica sounds like a roar, and the whole band is loud and full of energy.",
        born: [
          "From the 1910s, millions of Black Southerners moved north to find work, and Chicago was one of the most important places they went. Delta blues went to the city with them.",
          "Muddy Waters was one of them. In 1941, folk music researcher Alan Lomax recorded him on a farm in Mississippi. In 1943 he moved to Chicago, and the next year he bought his first electric guitar. He said that nobody could hear an acoustic guitar in a noisy club. From then on, the blues became plugged-in band music, and he is often called the \"father of modern Chicago blues\"."
        ],
        listen_for: [
          { title: "Amplified harmonica", text: "The harmonica is played into a microphone and then through an amplifier. The sound becomes thick and distorted, like an animal roaring." },
          { title: "Gritty electric guitar", text: "The electric guitar is turned up loud and sounds a little fuzzy and distorted (overdrive). It is much fiercer than the acoustic guitar of Delta blues." },
          { title: "A full band", text: "Besides guitar and harmonica, there are piano, double bass and drums, all holding up the rhythm together." },
          { title: "A swinging shuffle", text: "The drums often play a \"da-dum, da-dum\" shuffle rhythm that limps forward and makes you want to sway." }
        ],
        story: [
          "Harmonica player Little Walter was annoyed that the band's electric guitars were so loud they drowned out his harmonica. So he came up with an idea: he held a small microphone in his hand together with the harmonica up to his mouth, plugged it into an amplifier, and deliberately pushed the volume until the machine could hardly take it. This created a rough, wild sound nobody had heard before.",
          "In 1952, his harmonica instrumental \"Juke\" was No. 1 on the Billboard R&B chart for 8 weeks. It is still the only harmonica instrumental ever to reach No. 1 on that chart."
        ],
        descendants: "Through record companies such as Chess, Chicago blues spread across the US and influenced early rock and roll musician Chuck Berry. In Britain, it inspired a whole generation of blues-rock bands: the British rock band The Rolling Stones took its name from Muddy Waters' song \"Rollin' Stone\".",
        bpm_range: [70, 130],
        vocals: true,
        lyrics: "I rode that train up north, a suitcase in my hand\nYes, I rode that train up north, a suitcase in my hand\nCity lights are buzzing, I plugged in with the band\nGonna play it loud tonight, make you understand",
        lyrics_zh: "",
        prompt: "Chicago blues, 1950s, electric band, amplified harmonica, overdriven electric guitar, piano, upright bass, shuffle drums, gritty male vocal, 12-bar blues, 110 bpm",
        prompt_zh: "A loud 1950s electric blues band with a roaring harmonica, gritty guitar, piano and a shuffle beat, led by a rough-voiced man.",
        takes: [
          { id: "80817fc7-752e-4dbc-a34f-0fbcda8281d4", duration: 30.68, bpm: 208.4, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "blues", "rock"] },
          { id: "694d9636-7a3b-41f8-a152-1b9a677dc207", duration: 28.8, bpm: 211.8, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "blues", "1950s"] }
        ]
      },
      {
        id: "gospel",
        name: "Gospel",
        zh: "",
        name_origin: "\"Gospel\" means \"good news\", the Christian message, so gospel music is named after it. On this page it means the gospel music of Black American churches (Black gospel).",
        one_liner: "A singer and a whole choir trade lines back and forth, with clapping and organ, so joyful it feels like the whole church is glowing.",
        born: [
          "The roots of Black gospel are the spirituals and hymns of Black churches. The congregation often clapped and stomped while singing in call and response.",
          "In 1930s Chicago, Thomas A. Dorsey turned it into a popular kind of music. He used to be a blues piano player under the stage name Georgia Tom, and later brought the rhythm and feeling of the blues into church songs. He wrote about 3,000 songs and is often called the \"Father of Gospel Music\"."
        ],
        listen_for: [
          { title: "Lead singer and choir in conversation", text: "One singer sings a line, then the whole choir answers loudly. Back and forth, it gets more and more exciting." },
          { title: "A huge voice", text: "The lead singer often sings with the whole body, high and bright, and winds through several notes on one word (melisma)." },
          { title: "Organ and piano", text: "You often hear a Hammond organ holding long chords, with a piano tapping out the rhythm beside it." },
          { title: "Clapping and tambourine", text: "Everyone claps and shakes tambourines, usually on beats 2 and 4. The whole song is full of joy." }
        ],
        story: [
          "Many people call Mahalia Jackson the \"Queen of Gospel\". She came to Chicago as a young woman and was coached by Dorsey. She vowed to sing only gospel, and refused even when people offered her big money to sing blues or pop. Her 1947 song \"Move On Up a Little Higher\" reportedly sold about eight million copies and is often called the best-selling gospel song of all time.",
          "In 1963, at the March on Washington, a rally for equal rights for Black Americans, she sang before Martin Luther King Jr.'s speech. It is said that halfway through the speech she called out from nearby, \"Tell them about the dream!\", and King put aside his notes and delivered the famous \"I Have a Dream\" lines. But accounts differ about what she actually called out and whether it really changed the speech."
        ],
        descendants: "Many soul singers grew up singing in church. Aretha Franklin's live gospel album Amazing Grace, recorded in a Los Angeles church in 1972, sold more than two million copies and is often called the best-selling live gospel album of all time. In 1969, the Edwin Hawkins Singers' \"Oh Happy Day\" reached No. 4 on the US singles chart and is often credited with leading the way to a more modern, more pop style of gospel.",
        vocals: true,
        lyrics: "[Lead] There's a light on the hill, shining for me\n[Choir] Shining, shining!\n[Lead] Lift your hands, let your heart be free\n[Choir] Oh, glory, we're gonna rise and sing!",
        lyrics_zh: "",
        prompt: "Black gospel, 1960s church choir, powerful female lead vocal, call and response with choir, Hammond organ, piano, handclaps, tambourine, joyful, uplifting, 120 bpm",
        prompt_zh: "A joyful 1960s church choir answering a powerful woman's voice, with organ, piano, clapping and tambourine.",
        takes: [
          { id: "1107480b-840c-41ca-9316-0c7c2ea46cf1", duration: 29.8, bpm: 117.7, key: "Eb major", meter: "4/4", heard: ["song", "male and female vocals"] },
          { id: "3b083b85-f2f6-466d-a2ca-ba4ace1ddbbd", duration: 29.6, bpm: 117.2, key: "Bb major", meter: "4/4", heard: ["song", "male and female vocals"] }
        ]
      },
      {
        id: "rhythm_and_blues",
        name: "Rhythm and Blues",
        zh: "",
        name_origin: "Rhythm and blues is just \"rhythm\" plus \"blues\", shortened to R&B. In 1949, the American magazine Billboard used it to replace the old, racist-sounding name \"Race Records\". Note: when people say \"R&B\" today, they usually mean contemporary R&B from the 1980s on. This card is about the earliest kind, from the 1940s–50s.",
        one_liner: "Screaming saxophones, rolling piano and a snare hitting hard on beats 2 and 4: party music that gets everyone dancing until they're soaked in sweat.",
        born: [
          "In the 1940s, big jazz bands became too expensive to hire, so small bands of just five or six players appeared. They mixed jazz, blues and boogie-woogie (a fast piano style where the left hand rolls nonstop) to play music for dancing. This music is called jump blues, and it was the starting point of rhythm and blues.",
          "The best-known figure was Louis Jordan, who was called the \"King of the Jukebox\". He sang as if shouting, with funny lyrics about city life. In all, 18 of his songs reached No. 1 on the Black music chart."
        ],
        listen_for: [
          { title: "Screaming saxophone", text: "The tenor saxophone is played thick and loud, as if yelling \"honk, honk\" (honking), often with a long solo." },
          { title: "Rolling piano", text: "The pianist's left hand keeps rolling \"dum-da dum-da\", while the right hand hammers out a lively rhythm on top." },
          { title: "A loud backbeat", text: "The snare hits hard on beats 2 and 4 (backbeat), which makes you want to clap along." },
          { title: "Shouted singing", text: "Singers often shout the words, full of energy and fun. The whole song is made for dancing." }
        ],
        story: [
          "In 1951, Ike Turner's band recorded \"Rocket 88\" in producer Sam Phillips' studio, with saxophonist Jackie Brenston singing. Many people say it is \"one of the first rock and roll songs\", but Ike Turner himself said: \"I think 'Rocket 88' is R&B.\"",
          "The same year, Alan Freed, a radio DJ in Cleveland, started calling the rhythm and blues he played \"rock and roll\". So in the 1950s the two names were often mixed up. In 1957, singer Fats Domino said that what people now called rock and roll was really just rhythm and blues."
        ],
        descendants: "Rhythm and blues led straight to rock and roll: Chuck Berry said he copied Louis Jordan's approach and just changed the lyrics to cars and girls, which teenagers loved. Another path added gospel singing to rhythm and blues and became soul.",
        bpm_range: [120, 180],
        vocals: true,
        lyrics: "Well, the band is jumping and the floor is hot\nCome on, baby, show me what you got\nSaxophone's a-honking, piano's rolling too\nGonna shake this joint till the night is through",
        lyrics_zh: "",
        prompt: "1950s rhythm and blues, jump blues, honking tenor saxophone, boogie-woogie piano, walking upright bass, strong backbeat, shouting male vocal, danceable, 140 bpm",
        prompt_zh: "A fast 1950s dance band with a honking sax, rolling boogie-woogie piano, a strong 2-and-4 snare and a man shouting the words.",
        takes: [
          { id: "ee8934cb-2367-472c-944e-eac9b556cc23", duration: 30, bpm: 137.1, key: "Eb major", meter: "4/4", heard: ["song", "male vocals", "piano", "blues"] },
          { id: "6214e518-1fb0-4da4-acec-ccb3334c56b9", duration: 29.6, bpm: 140.7, key: "C major", meter: "4/4", heard: ["song", "male vocals", "piano", "harmonica", "blues"] }
        ]
      },
      {
        id: "soul",
        name: "Soul",
        zh: "",
        name_origin: "\"Soul\" here means a person's soul, their deepest feelings. The name means that singers sing with their whole soul, giving everything as they would in church. The example on this card is \"Southern soul\" from the American South, best represented by Memphis.",
        one_liner: "Church-style passion turned toward love songs, with punchy horns and organ, every line sung straight from the heart.",
        born: [
          "In the mid-1950s, Ray Charles took a gospel song, changed the words to a love song, and recorded it as \"I Got a Woman\". Church singing plus a rhythm and blues band: this mix later came to be called soul.",
          "In the 1960s, Stax Records in the Southern city of Memphis became the home base of Southern soul. Its studio band, Booker T. & the M.G.'s, had two Black and two white members, which was rare at a time when racial segregation was still severe. They backed singers such as Otis Redding, and their own instrumental \"Green Onions\" reached No. 1 on the R&B chart."
        ],
        listen_for: [
          { title: "Heart-on-sleeve singing", text: "Singers sing hard and with lots of emotion. They shout and slide between notes, like giving testimony in church." },
          { title: "Short horn blasts", text: "Trumpets and saxophones play short \"bap, bap!\" sounds together, answering each line the singer sings." },
          { title: "Organ and clean guitar", text: "An organ holds chords in the background, and an electric guitar plays clean, short rhythm parts." },
          { title: "A steady backbeat", text: "The snare hits steadily on beats 2 and 4. The tempo is usually not fast, leaving room for the voice." }
        ],
        story: [
          "In December 1967, the small plane Otis Redding was on crashed, and he died. Just days before, he had finished recording \"(Sittin' On) The Dock of the Bay\" at the Stax studio. The song reached No. 1 on the US singles chart in March the next year, the first No. 1 on that chart that came after the singer's death.",
          "\"Respect\" was originally a 1965 song by Otis Redding. In 1967 Aretha Franklin rearranged it and added the part that spells out \"R-E-S-P-E-C-T\" (according to the recording engineer, this was her sister Carolyn's idea). It reached No. 1 on the US singles chart and became an anthem of both the civil rights movement and the women's rights movement."
        ],
        descendants: "Soul pushed the rhythm harder and harder and grew into funk; its strings and dance beats flowed into disco. Contemporary R&B from the 1980s on, and neo soul from the late 1990s, are also descendants of soul. At the same time, Motown Records in Detroit, in the North, created another, shinier and more pop kind of soul.",
        bpm_range: [70, 120],
        vocals: true,
        lyrics: "Every morning when the sun climbs high\nI think about you and I wonder why\nMy heart keeps beating like a marching drum\nCome on home, darling, won't you come",
        lyrics_zh: "",
        prompt: "1960s Southern soul, Memphis sound, passionate male vocal, punchy horn section, electric organ, clean rhythm guitar, steady backbeat, heartfelt, 100 bpm",
        prompt_zh: "A heartfelt 1960s Memphis soul song: a man singing with passion over punchy horns, organ, clean guitar and a steady beat.",
        takes: [
          { id: "01b3c12b-113b-41e6-9f37-4a4096d6c740", duration: 30.76, bpm: 99.3, key: "Eb major", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "blues"] },
          { id: "dd6e0309-b855-434d-9e8a-7c103f1c6b55", duration: 29.92, bpm: 98.6, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "blues"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "soul",
          note: "These two clips were given only one word: \"soul\". After listening, the analysis model labeled one as blues and gave the other no genre at all. The two detailed clips above were also both labeled blues; none was labeled soul. There are two reasons. Soul and blues are close relatives to begin with. And the analysis model's labels only show \"what it thinks this sounds like\"; they are not the right answer. Use your own ears to compare.",
          takes: [
          { id: "a6534ea5-8cd8-4f1e-9634-21122d740b74", duration: 30.76, bpm: 87.2, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "blues"] },
          { id: "72b9295e-3b78-4521-b300-f73dc556979c", duration: 29.8, bpm: 107.3, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "guitar", "blues"] }
        ]
        }
      },
      {
        id: "funk",
        name: "Funk",
        zh: "",
        name_origin: "The word \"funky\" first described a strong smell. Later, in jazz musicians' slang, it came to mean \"full of feeling, full of energy\", like the drive of musicians working so hard they're covered in sweat.",
        one_liner: "Every instrument plays rhythm, the first beat lands hard, and the bass bounces like a spring. You can't stand still.",
        born: [
          "Funk grew out of a mix of African American soul, rhythm and blues, jazz and gospel in the mid-1960s.",
          "The key person was James Brown. He asked his band to put the accent on the first beat of every bar, \"the one\". His 1965 song \"Papa's Got a Brand New Bag\" was No. 1 on the R&B chart for 8 weeks and is often seen as an important work in funk becoming its own genre."
        ],
        listen_for: [
          { title: "A heavy first beat", text: "The first beat of every bar is extra heavy, with the whole band landing on it together: \"BAM!\"" },
          { title: "Bouncing bass", text: "The electric bass player often \"thumps\" low notes with the thumb and \"pops\" high notes with a finger (slap bass). It sounds springy, almost like a drum." },
          { title: "Scratchy guitar", text: "The electric guitar mutes the strings and strums short \"chk, chk, chk\" sounds, often with a pedal that makes it go \"wah-wah\"." },
          { title: "Keyboards that act like drums", text: "You often hear an electric keyboard called a clavinet. It sounds sharp and choppy, as in Stevie Wonder's \"Superstition\"." }
        ],
        story: [
          "Larry Graham, bass player for Sly and the Family Stone, is considered the pioneer of slap playing on electric bass. He called it \"thumpin' and pluckin'\" (thumping with the thumb and plucking with the fingers). Reportedly, when he played in his mother's band early on, they had no drummer, so he had to find a way to make the bass beat out the rhythm like a drum.",
          "On James Brown's 1970 song \"Funky Drummer\", drummer Clyde Stubblefield played a short drum solo. Hip-hop producers later sampled it again and again (sampling means cutting a short piece from someone else's record and putting it into your own song). It became one of the most sampled recordings ever."
        ],
        descendants: "Parliament and Funkadelic, led by George Clinton, made funk even more trippy and over the top. This is called P-Funk. Many early disco musicians came out of funk, and from the late 1970s on, hip-hop sampled the drums and bass from funk records heavily.",
        bpm_range: [95, 120],
        pattern: { bpm: 105, rows: { hat: "xxxxxxxxxxxxxxxx", snare: "....x..x.x..x...", kick: "x.x.......x..x.." }, caption: "The bass drum hits twice right at the start, making the first beat, \"the one\", very heavy, then pops up in irregular places. The snare hits on beats 2 and 4 are heavy; the others are very soft ghost notes. This is a simplified typical example; real songs have lots of variation." },
        vocals: true,
        lyrics: "Get up! Get on the one!\nFeel that bass, we've just begun\nHey! Shake it left, shake it right\nEverybody on the floor tonight",
        lyrics_zh: "",
        prompt: "1970s funk, syncopated slap bass, tight drums with heavy emphasis on the first beat, scratchy wah rhythm guitar, clavinet, stabbing horn section, shouted male vocal, groovy, 105 bpm",
        prompt_zh: "Tight 1970s funk where every part plays rhythm: popping bass, a heavy first beat, scratchy guitar, clavinet, sharp horns and a man shouting.",
        takes: [
          { id: "91b621de-c10b-41fe-8422-03c19cad7948", duration: 30.6, bpm: 105.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "funk"] },
          { id: "b549477c-ee3f-4aa4-a776-06081b25c57c", duration: 29.6, bpm: 104.8, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "funk"] }
        ]
      },
      {
        id: "disco",
        name: "Disco",
        zh: "",
        name_origin: "Disco comes from the French word discothèque, a place where records are played for dancing, in other words a dance club.",
        one_liner: "Under a sparkling mirror ball, the bass drum hits every beat and strings float by grandly: dance-club music for everyone to dance to until morning.",
        born: [
          "Disco grew out of the nightlife of cities such as New York and Philadelphia in the early 1970s. Many of the early dancers were Black, Latino and gay. In February 1970, David Mancuso started The Loft parties at his home in New York, which played only music and sold nothing. They influenced many later DJs.",
          "Another source was Philadelphia soul. On recordings such as \"The Love I Lost\" (1973), drummer Earl Young hit the bass drum on every beat and played the hi-hat busily and loudly. He is seen as one of the inventors of the disco beat. This steady rhythm also made it easy for DJs to blend one song into the next."
        ],
        listen_for: [
          { title: "Kick on all four beats", text: "The bass drum goes \"boom\" on every beat, nonstop from start to finish (four-on-the-floor)." },
          { title: "A hiss between the beats", text: "Between two bass drum hits there is an open hi-hat \"tsss\", so it sounds like \"boom-tsss-boom-tsss\"." },
          { title: "Octave-jumping bass", text: "The bass jumps between a low note and a high note (an octave apart), bouncing \"doo-doo, doo-doo\". Very easy to dance to." },
          { title: "Lush strings", text: "Often a whole group of violins plays a lush melody, along with a finely strummed guitar going \"chk-a chk-a\" (chicken scratch)." }
        ],
        story: [
          "1977 was disco's wildest year. The soundtrack to the movie Saturday Night Fever was No. 1 on the US album chart for 24 weeks in a row, sold more than 40 million copies worldwide, and won the Grammy for Album of the Year. It is still the only disco album to win that award.",
          "The same year, Donna Summer and producer Giorgio Moroder's \"I Feel Love\" built its backing almost entirely with synthesizers. As singer David Bowie remembered it, musician Brian Eno heard it and told him this was \"the sound of the future\". It later came to be seen as one of the records that most influenced electronic dance music."
        ],
        descendants: "After \"Disco Demolition Night\" in 1979, disco faded from the US mainstream, and the Grammy for Best Disco Recording was given only once, in 1980 (to Gloria Gaynor's \"I Will Survive\"). But disco didn't disappear: in Chicago it grew into house, and it also influenced hip-hop and electronic dance music. In the early 2020s, singers such as Dua Lipa made the disco style popular again.",
        bpm_range: [100, 130],
        pattern: { bpm: 118, rows: { hat: "x.o.x.o.x.o.x.o.", snare: "....x.......x...", kick: "x...x...x...x...", bass: "x.x.x.x.x.x.x.x." }, caption: "The bass drum is on every beat. The hi-hat opens (o) halfway between beats and rings out a \"tsss\". The bass line at the bottom keeps bouncing; it actually jumps between a low note and a high note, an octave apart." },
        vocals: true,
        lyrics: "Under the mirror ball, the night comes alive\nGlitter on my shoes, I'm ready to fly\nDance with me, dance till the morning light\nSpinning round and round, everything's all right",
        lyrics_zh: "",
        prompt: "1970s disco, four-on-the-floor kick, open hi-hat on the offbeat, octave bassline, lush string section, chicken-scratch rhythm guitar, glamorous female vocal, dancefloor, 118 bpm",
        prompt_zh: "A glamorous 1970s dance-floor song with a kick on every beat, hissing hi-hats, a bouncing bass, lush strings and a woman's voice.",
        takes: [
          { id: "d00619c9-5a31-427c-9533-ec010ef1ed9b", duration: 30.76, bpm: 120, key: "G minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "synthesizer", "violin", "disco", "house"] },
          { id: "4e68caa0-0757-403f-81dc-f913fe9b2fba", duration: 30.76, bpm: 125, key: "C minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "synthesizer", "disco", "house"] }
        ]
      },
      {
        id: "contemporary_rnb",
        name: "Contemporary R&B",
        zh: "",
        name_origin: "When people say R&B today, they usually mean this kind: rhythm and blues from the 1980s on, with drum machines, synthesizers and hip-hop beats added.",
        one_liner: "Smooth voices swirl over drum-machine beats, with layer upon layer of harmony: sweet and polished.",
        born: [
          "From the late 1970s into the 1980s, R&B began to take in elements of pop, disco and funk, and the production got more and more polished. Works such as Janet Jackson's 1986 album Control brought in dance beats and electronic sounds.",
          "In 1987, journalist Barry Michael Cooper used \"new jack swing\" to describe the music of producer Teddy Riley: swinging hip-hop beats made on drum machines, with R&B singing on top. In the early 1990s, Sean Combs promoted Mary J. Blige's 1992 debut album What's the 411? under the label \"hip-hop soul\", and from then on R&B and hip-hop grew closer and closer."
        ],
        listen_for: [
          { title: "Smooth runs", text: "Singers often wind through several notes on one word (melisma), smoothly and with very precise control." },
          { title: "Layers of harmony", text: "The same line is stacked with several layers of vocal harmony, so it sounds thick and sweet." },
          { title: "Drum-machine beats", text: "The drums are mostly made by drum machines or computers. They are clean and even, often with a hip-hop flavor." },
          { title: "Electric piano and synth bass", text: "There is often a soft electric piano in the background, and the bass is made on a synthesizer: round and full." }
        ],
        story: [
          "The 1990s were the decade of the R&B diva. Whitney Houston's 1992 cover of \"I Will Always Love You\" was No. 1 on the US singles chart for 14 weeks in a row, a record at the time. Her singing and Mariah Carey's, high and full of runs, influenced countless singers after them.",
          "R&B also reached Taiwan. In 1997, David Tao released his first album, David Tao, and is often seen as a key figure in bringing R&B into Mandarin-language pop. Today you can hear traces of R&B in the vocal runs and rhythm of many Mandarin pop singers."
        ],
        descendants: "In the late 1990s, some singers went back to the warm sound of old soul, forming neo soul. From the 2010s on, R&B added more electronic sounds, Auto-Tune (automatic pitch correction) and trap drums. Some also think Bruno Mars' \"Finesse\" (2016) and K-pop groups such as NewJeans made the new jack swing beat popular again.",
        bpm_range: [60, 110],
        vocals: true,
        lyrics: "Late night, phone light, thinking of you\nEvery little word you say feels true\nBaby, stay a while, don't let go\nGot me singing soft and slow",
        lyrics_zh: "",
        prompt: "1990s contemporary R&B, new jack swing influence, smooth female vocal with melisma, layered vocal harmonies, drum machine groove, electric piano, synth bass, slick production, 95 bpm",
        prompt_zh: "A polished 1990s R&B song: a smooth woman's voice with runs and stacked harmonies over a drum-machine beat, electric piano and synth bass.",
        takes: [
          { id: "a1291362-2a26-474e-98d8-f08db5cf7555", duration: 30.76, bpm: 106.5, key: "Bb minor", meter: "4/4", heard: ["song", "female vocals", "R&B", "new jack swing", "1990s"] },
          { id: "b9a5ea53-dc0f-4d51-a19c-5d18dd6f80ea", duration: 30.68, bpm: 102.3, key: "Eb minor", meter: "4/4", heard: ["song", "female vocals", "new jack swing", "1990s"] }
        ]
      },
      {
        id: "neo_soul",
        name: "Neo Soul",
        zh: "",
        name_origin: "\"Neo\" means \"new\", so neo soul is \"a new generation of soul\". The name was created in the late 1990s by record executive Kedar Massenburg to promote the music.",
        one_liner: "Like curling up on the couch with old records on a Sunday morning: warm electric piano, lazy drums, and a voice singing softly close to your ear.",
        born: [
          "In the mid-1990s, some young singers felt that R&B had become too slick and too commercial. So they went back to the warm, thoughtful soul of 1970s artists like Marvin Gaye and Stevie Wonder, and added jazz and hip-hop.",
          "D'Angelo's 1995 album Brown Sugar is often seen as the starting point of the name, followed by Maxwell, Erykah Badu's Baduizm (1997) and Lauryn Hill's The Miseducation of Lauryn Hill (1998). Rather than piecing songs together on a computer, these singers preferred to have real musicians play together."
        ],
        listen_for: [
          { title: "Warm electric piano", text: "You often hear the round, soft sound of a Rhodes electric piano playing jazzy chords." },
          { title: "Lazy drums", text: "The drums are played \"a tiny bit late\" on purpose. It sounds lazy, a little tipsy, and very relaxed." },
          { title: "A voice close to your ear", text: "Singers often sing softly and breathily, like whispering to you, instead of showing off high notes." },
          { title: "The warmth of old records", text: "The sound is often made a little old and warm on purpose, like listening to a vinyl record." }
        ],
        story: [
          "In the late 1990s, D'Angelo, Questlove (drummer of the band The Roots), hip-hop producer J Dilla and others often made music together. They were called the Soulquarians. When J Dilla made beats, he often didn't line the drums up to the computer's grid, so the drums felt a little late and dragging. Reportedly, Questlove has said this changed the way he played drums. D'Angelo's 2000 album Voodoo used this feel: according to Questlove, J Dilla encouraged them to keep rhythms that were off the grid and imperfect, like a real human's.",
          "In 1999, Lauryn Hill's The Miseducation of Lauryn Hill won five Grammys, including Album of the Year, and this warm, thoughtful sound was heard around the world."
        ],
        descendants: "After the 2000s, neo soul faded from the mainstream charts, but its influence kept going. You can hear its warm chords and lazy rhythms in the work of singers such as John Legend, Frank Ocean and Tyler, the Creator. J Dilla's \"a little late\" drums also influenced later hip-hop and lo-fi music.",
        bpm_range: [70, 100],
        vocals: true,
        lyrics: "Sunday morning, incense in the air\nCoffee in my cup, no need to care\nSlow it down, let the rhythm breathe\nFind a little peace inside of me",
        lyrics_zh: "",
        prompt: "neo soul, late 1990s, warm Rhodes electric piano, laid-back behind-the-beat drums, deep mellow bass, jazzy chords, intimate breathy female vocal, vinyl warmth, 85 bpm",
        prompt_zh: "A relaxed late-1990s soul song with warm electric piano, lazy slightly-late drums, jazzy chords and a soft, breathy woman's voice that sounds like an old record.",
        takes: [
          { id: "c76549d4-59e6-4cd9-b31c-e4cdd3c8f4e4", duration: 30.76, bpm: 84.1, key: "A minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "R&B"] },
          { id: "4061e484-c0d1-4abc-ad78-b1bc377ff3d6", duration: 30.76, bpm: 84.8, key: "F minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "R&B"] }
        ]
      }
    ],
    pairs: [
      { a: "delta_blues", b: "chicago_blues", difference: "Notice how many people are playing and whether it's plugged in. Delta blues is usually one person with an acoustic guitar, quiet and rough. Chicago blues is a full band: the electric guitar and amplified harmonica are loud and distorted, and the drums play a shuffle." },
      { a: "gospel", b: "soul", difference: "The singing is very similar: both are passionate, use runs, and use call and response. The difference is what they sing about and what backs them. Gospel sings about God and faith, often with a whole choir and a church organ. Soul sings about love and life, backed by a pop band with horns, electric guitar and drums." },
      { a: "funk", b: "disco", difference: "Listen to the bass drum. In disco the bass drum hits every beat, steady and even, with lush strings on top. In funk the bass drum jumps around and stresses the first beat, and the bass and guitar are choppy too, so it feels tighter and rougher." },
      { a: "rhythm_and_blues", b: "contemporary_rnb", difference: "Both are called R&B, but they are decades apart. 1950s rhythm and blues is a real band playing live, with screaming saxophone, rolling piano and shouted singing. 1990s contemporary R&B uses drum machines and synthesizers, with smooth voices, lots of runs, and layer upon layer of harmony." },
      { a: "contemporary_rnb", b: "neo_soul", difference: "Both are soft and have beautiful voices. Contemporary R&B sounds clean and slick, with neatly lined-up drum machines. Neo soul is made to sound older and warmer on purpose, often with real musicians and a Rhodes electric piano, and the drums land lazily just behind the beat." }
    ]
  }
;
