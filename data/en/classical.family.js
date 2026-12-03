// Data for the genre listening guide: the "classical" family (Classical & Film Score).
// Same shape as edm.family.js. Story text drafted and web-checked by a research agent on 2026-12-02,
// written for young readers with no music background. English edition translated from data/zh/classical.family.js.
// This family is not drum-based, so there is no `pattern` anywhere, and no `bpm_range` either:
// most of these styles have no fixed tempo range that would be honest to state.
// `takes`, `clips` and `compare.note` are placeholders ("__...__") that a script fills in later
// with Suno clip ids and analysis results.
(window.FAMILIES = window.FAMILIES || {}).classical =
  {
    id: "classical",
    name: "Classical & Film Score",
    en: "Classical & Film Score",
    tagline: "From voices singing in church all the way to the big movie screen",
    intro: [
      "What people call \"classical music\" is really more than a thousand years of European art music, split into several eras. Each era has its own instruments, its own way of writing, and its own feelings to express. Like buildings from different periods, you can learn to recognize them at a glance.",
      "The story starts in medieval churches, where monks sang just one melody. This is Gregorian chant. Later, composers had several melodies run at the same time and weave together. By the Renaissance, this way of writing had become very skilled.",
      "Around 1600, opera appeared in Italy, and the Baroque era began. Bach and Vivaldi belong to this era. Next came the Classical period, centered on Vienna (Haydn, Mozart, Beethoven). Then came the Romantic era, full of strong feelings, and Impressionism, which appeared in France around 1900 and sounds hazy, like light on water.",
      "In the 20th century, a group of American composers went the other way and aimed for \"the simpler, the better.\" They made minimalist music out of short phrases repeated again and again. Around the same time, the classical orchestra also moved into movie theaters: film scores borrowed the big orchestras and writing style of the Romantic era to write themes for heroes and monsters.",
      "In the 21st century, movie trailers grew their own kind of music, \"trailer music,\" which uses huge drums and choirs to push the mood to its peak in two minutes. The ten styles on this page are ten stops along this river of music that is more than a thousand years long."
    ],
    terms: [
      { term: "orchestra", zh: "a large instrument group", explain: "A big group made up of many kinds of instruments. The main sections are strings (violin, cello, and so on), woodwinds (flute, clarinet, and so on), brass (trumpet, French horn, and so on), and percussion (timpani and others). It can have anywhere from a dozen or so players to more than a hundred." },
      { term: "monophony", zh: "one melody only", explain: "Music with only one melody from start to finish. Even when many people sing, they all sing the same note. This is called unison. It is like a whole class singing the school song together, with nobody singing harmony." },
      { term: "polyphony", zh: "many melodies at once", explain: "Two or more independent melodies running at the same time and sounding good together. It is like several people talking at once, each saying their own thing, yet together they make a smooth, friendly conversation." },
      { term: "a cappella", zh: "voices only, no instruments", explain: "Singing with only voices and no instruments at all. The term comes from Italian and means \"in the manner of the church.\"" },
      { term: "chord", zh: "notes sounded together", explain: "Three or more notes sounding at the same time to make a \"harmony.\" Some chords sound bright and happy, others sad or tense. Chords are the color palette of a song's mood." },
      { term: "harpsichord", zh: "a plucked keyboard instrument", explain: "A keyboard instrument that looks a lot like a piano. But when you press a key, a small pick \"plucks\" the string instead of a small hammer \"hitting\" it as in a piano. So it sounds bright and jingly, a bit like a plucked guitar, and it is hard to play louder or softer on it." },
      { term: "concerto", zh: "soloist plus orchestra", explain: "A piece in which one soloist (or a few) performs together with a whole orchestra. The soloist is like the star, and the orchestra is like the supporting cast and the stage. The two sides go back and forth, sometimes working together, sometimes competing." },
      { term: "symphony", zh: "a big orchestra piece", explain: "A large work written for a full orchestra. It is usually split into three or four parts called movements. Each movement has a different speed and mood, like a book split into chapters." },
      { term: "rubato", zh: "flexible tempo", explain: "Making the tempo speed up and slow down on purpose while playing. It is like pausing before an important word when you talk, or speeding up when you get excited. It makes music sound more emotional, and it is a trademark of Romantic-era piano music." },
      { term: "aria", zh: "an opera solo song", explain: "A song in an opera sung by one singer, which best shows how a character feels. It is often the most exciting and hardest part of the whole show, a bit like the big song in a musical." },
      { term: "leitmotif", zh: "a character's musical tag", explain: "A short melody that stands for a certain character, place or idea. As soon as it plays, the audience knows \"that person is coming.\" The German composer Wagner used this a lot in his operas, and film scores later picked up the trick too." },
      { term: "ostinato", zh: "a stubbornly repeated pattern", explain: "A short melody or rhythm that repeats over and over, like a stubborn person who won't change the subject. It can build tension or a hypnotic feeling, and it is especially common in trailer music and minimalism." }
    ],
    lanes: [
      { id: "gregorian_chant", label: "Gregorian chant", start: 800, parent: null },
      { id: "renaissance_polyphony", label: "Renaissance polyphony", start: 1400, parent: "gregorian_chant" },
      { id: "opera", label: "Opera", start: 1600, parent: "renaissance_polyphony" },
      { id: "baroque", label: "Baroque", start: 1600, parent: "renaissance_polyphony" },
      { id: "classical_era", label: "Classical period", start: 1750, parent: "baroque" },
      { id: "romantic", label: "Romantic era", start: 1820, parent: "classical_era" },
      { id: "impressionism", label: "Impressionism", start: 1890, parent: "romantic" },
      { id: "film_score", label: "Film score", start: 1908, parent: "romantic" },
      { id: "modern", label: "20th-century modern music", start: 1908, parent: "romantic" },
      { id: "minimalism", label: "Minimalism", start: 1958, parent: "modern" },
      { id: "epic_trailer", label: "Trailer music", start: 1993, parent: "film_score" }
    ],
    timeline: [
      { year: 800, lane: "gregorian_chant", title: "Chant takes shape", text: "Around the 8th to 9th centuries, the rulers of the Frankish kingdom blended the church songs of Rome and of Gaul (roughly today's France) and organized them into what was later called Gregorian chant." },
      { year: 1025, lane: "gregorian_chant", title: "The ancestor of the staff", text: "Around this time, the Italian monk Guido of Arezzo used \"lines\" and \"the spaces between lines\" in a systematic way to show how high or low a note is. This is the ancestor of today's five-line staff. The Do Re Mi we sing is also linked to the syllables he used to teach singing." },
      { year: 1562, lane: "renaissance_polyphony", title: "\"Pope Marcellus Mass\"", text: "Palestrina's \"Missa Papae Marcelli\" was most likely written around this year. It is said that this piece convinced the Church that polyphony could still let the words be heard clearly, and so it \"saved\" polyphony in church. But historians think this is more of a legend, with no documents to prove it." },
      { year: 1607, lane: "opera", title: "\"L'Orfeo\" premieres", text: "Monteverdi's opera \"L'Orfeo\" premiered at the court of Mantua in Italy. Of all the operas still performed often today, it is the oldest." },
      { year: 1725, lane: "baroque", title: "\"The Four Seasons\" is published", text: "A set of twelve violin concertos by Vivaldi was published in Amsterdam in the Netherlands. The first four are the pieces we now know as \"The Four Seasons.\" Each one comes with a short poem describing scenes like birdsong, thunderstorms, and ice and snow." },
      { year: 1824, lane: "classical_era", title: "Beethoven's Ninth Symphony", text: "Beethoven's Ninth Symphony premiered in Vienna. Its last movement adds a choir, and this is the famous \"Ode to Joy.\" By then he could hear almost nothing at all." },
      { year: 1844, lane: "romantic", title: "\"Lisztomania\"", text: "The German poet Heine coined the word \"Lisztomania\" to describe how wild audiences went at the concerts of the pianist Liszt. It is often compared to later fan crazes around pop stars." },
      { year: 1894, lane: "impressionism", title: "\"Afternoon of a Faun\" premieres", text: "Debussy's orchestral piece \"Prelude to the Afternoon of a Faun\" premiered in Paris. It opens with a drifting flute solo. The French composer Boulez later said that modern music began with this piece." },
      { year: 1908, lane: "film_score", title: "An early original film score", text: "The French composer Saint-Saëns wrote music specially for the silent film \"L'Assassinat du duc de Guise\" (The Assassination of the Duke of Guise). It is often listed as one of the first original film scores. Before this, silent films were mostly accompanied by live musicians who picked pieces as they liked." },
      { year: 1933, lane: "film_score", title: "The score for \"King Kong\"", text: "Max Steiner wrote a score for a big orchestra for the film \"King Kong,\" with the music closely following the action on screen. Many music histories treat it as an important starting point for the Hollywood orchestral score (though calling it \"the first\" is disputed)." },
      { year: 1964, lane: "minimalism", title: "\"In C\" premieres", text: "Terry Riley's \"In C\" premiered in San Francisco. The whole score is just one page with 53 short melodic fragments, and each player decides when to move on to the next one. It is often seen as the piece that made minimalism take off." },
      { year: 1977, lane: "film_score", title: "\"Star Wars\"", text: "John Williams' orchestral score for \"Star Wars\" made the big orchestra standard for Hollywood blockbusters again. In 2005, the American Film Institute (AFI) named it the number one score in American film history." },
      { year: 1990, lane: "opera", title: "\"Nessun dorma\" hits the pop charts", text: "Britain's BBC used tenor Pavarotti's recording of \"Nessun dorma\" as the theme for its World Cup soccer coverage, and this opera aria shot to No. 2 on the UK singles chart." },
      { year: 1994, lane: "gregorian_chant", title: "Monks' album becomes a hit", text: "\"Chant,\" an album by the monks of the Santo Domingo de Silos monastery in Spain, became a huge hit in the US. It reached No. 3 on the Billboard 200 album chart and sold two million copies in the US." },
      { year: 2010, lane: "epic_trailer", title: "The trailer \"BRAAAM\"", text: "In the trailer for the film \"Inception,\" a huge, deep \"BRAAAM\" that sounds like both a horn and a ship's foghorn became famous around the world, and countless trailers copied it. As for who invented the sound, several composers still tell different stories." },
      { year: 2022, lane: "film_score", title: "Hans Zimmer wins another Oscar", text: "German-born composer Hans Zimmer won the Oscar for Best Original Score for the film \"Dune.\" It was his second, after \"The Lion King\" in 1995." }
    ],
    rhythms_heading: "First, meet 4 rhythms and sounds",
    rhythms_note: "Classical music usually has no drum kit, so here we don't follow the drum beat. Instead, we listen to \"how the accompaniment moves.\" The four sounds below are the favorite moves of the Baroque, the Classical period, film scores and minimalism.",
    rhythms: [
      {
        id: "basso_continuo",
        term: "basso continuo",
        zh: "a continuous bass line",
        meaning: "The \"foundation\" of Baroque music. The composer writes only the lowest melody and puts numbers next to the notes to hint at which chords to add. The harpsichord (or organ) player reads the numbers and fills in the chords on the spot. It supports the melody above it from start to finish without stopping, so it is called \"continuo\" (continuous). Listen for jingly harpsichord chords plus a bass line that walks steadily forward.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["dd64f362-5b51-4f20-a550-d2dcaffdc1cc", "cee101bc-681a-4dec-b8f8-a6af669bf37a"]
      },
      {
        id: "alberti_bass",
        term: "Alberti bass",
        zh: "a broken-chord left hand",
        meaning: "A way for the piano's left hand to accompany. Instead of pressing a chord all at once, you break it apart and keep playing its notes in the order \"lowest, highest, middle, highest.\" It sounds like \"dum-ding-dong-ding, dum-ding-dong-ding.\" The name comes from the 18th-century Italian composer Domenico Alberti, who used this trick a lot (but did not invent it). Mozart's Piano Sonata in C major written for beginners (K. 545) opens with the left hand playing like this.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["17c4f85f-3103-44f2-89ce-2a223fa35261", "4f1ff061-1fc3-4a89-97bc-adbbd9f7cd88"]
      },
      {
        id: "string_tremolo",
        term: "string tremolo",
        zh: "fast trembling strings",
        meaning: "String players move the bow back and forth very fast on the same note, so the sound becomes a shivering \"shhhhh.\" Add a crescendo (getting louder and louder), and it makes you feel that \"something is about to happen.\" Film scores often use it before suspense, a storm, or a big scene.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["99a843c9-a378-4a31-a027-d2eb719c742e", "69fc9a83-9599-4e2a-9b3e-5ee37899d1f9"]
      },
      {
        id: "minimal_pattern",
        term: "minimalist pattern",
        zh: "a short repeating figure",
        meaning: "A short little melody repeats over and over, as steady as a clock. Listen closely and you'll hear it is not completely the same: every so often a note is added or taken away, or it drifts slightly out of line with another layer, so the whole thing slowly \"changes shape.\" The instrument here is the marimba, a kind of xylophone with a round, mellow sound, like tapping on wood.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["cdf8a940-93e9-4985-b573-dd33aa932b54", "f561d610-c300-4707-a753-f3fad3e8d74e"]
      }
    ],
    genres: [
      {
        id: "gregorian_chant",
        name: "Gregorian chant",
        zh: "",
        name_origin: "The name comes from Pope Gregory I (pope from 590 to 604). Legend says he wrote these chants, and medieval paintings often show a dove, standing for the Holy Spirit, \"dictating\" the melodies into his ear. But scholars think that at most he ordered them to be organized, and that most of the melodies we know took shape one or two hundred years after his death.",
        one_liner: "A group of monks in a stone cathedral, singing slowly with one voice, like a wisp of smoke floating in the air.",
        born: [
          "Gregorian chant is the music the Catholic Church sang in its services, in Latin. Around the 8th to 9th centuries, the rulers of the Frankish kingdom blended the church songs of Rome and Gaul and organized them into this collection of chants.",
          "Traditionally it was sung by choirs of monks or boys, with no instruments at all. At first, the melodies could only be passed on by memory, from mouth to ear. Later, monks drew small marks above the words to remind singers how high or low the notes went. Only after that did written music on lines develop."
        ],
        listen_for: [
          { title: "Only one melody", text: "No matter how many people are singing, they all sing the same note, with no harmony. This is monophony (one melody only)." },
          { title: "No beat", text: "You won't hear a steady \"one, two, three, four.\" The melody follows the natural rhythm of the Latin words, like someone reciting a poem." },
          { title: "No instruments", text: "Only men's voices, with no drums and no accompaniment. It is calm and quiet." },
          { title: "Cathedral echo", text: "A stone church has a long echo. A note keeps hanging in the air for several seconds after it is sung, which sounds wide and holy." }
        ],
        story: [
          "To pass the chants down accurately, the Italian monk Guido of Arezzo, around 1025, used lines and the spaces between them in a systematic way to show pitch. This is the ancestor of the five-line staff. It meant people no longer had to learn line by line from a teacher. They could read the music and learn new songs themselves.",
          "A thousand years later, chant unexpectedly became a hit. In 1994, \"Chant,\" an album recorded by the monks of the Santo Domingo de Silos monastery in Spain, sold two million copies in the US and climbed to No. 3 on the Billboard 200 album chart, right next to pop singers."
        ],
        descendants: "Later composers added one or two new melodies on top of chant melodies, and this slowly grew into polyphony, the source of Renaissance choral music. From the 19th century on, the monks of Solesmes Abbey in France put a lot of effort into studying and bringing back the old way of singing.",
        vocals: true,
        lyrics: "Lumen de caelo venit\nCor nostrum pacem quaerit\nCantemus in silentio\nLaudemus in aeternum",
        lyrics_zh: "Roughly: Light comes down from heaven, our hearts seek peace; let us sing in silence and give praise forever. (These are original Latin lyrics written for this demo, not a real ancient chant.)",
        prompt: "Gregorian chant, medieval, unaccompanied male monks singing in unison, single melodic line, free rhythm with no beat, sung in Latin, vast stone cathedral reverb, serene",
        prompt_zh: "Asks for calm medieval church singing: men singing one melody together in Latin, with no instruments and no beat, echoing in a huge stone church.",
        takes: [
          { id: "b1a4ee96-e1c4-48c0-be45-08dc89d83ce3", duration: 29.96, bpm: 75.9, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "cello", "ambient", "folk", "gregorian chant"] },
          { id: "aa390b03-95ab-4cf0-8ad5-07f257de91a5", duration: 28.8, bpm: 115.2, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "cello", "ambient", "gregorian chant"] }
        ]
      },
      {
        id: "renaissance_polyphony",
        name: "Renaissance polyphony",
        zh: "",
        name_origin: "The name joins \"Renaissance music\" (European music from about 1400 to 1600) and \"polyphony\" (several independent melodies running at the same time). Polyphony comes from Greek: \"poly\" means \"many\" and \"phony\" means \"sound.\"",
        one_liner: "Four melodies flow in one after another like four streams, weaving a clear, bright net of sound.",
        born: [
          "The Renaissance lasted from about 1400 to 1600. Building on chant, composers got better and better at writing choral pieces where \"several melodies are sung at once,\" with every one of them equally important.",
          "By this time the staff was fully developed, and printing was starting to be used for music, so good works could spread all over Europe. One of the most famous composers was Josquin des Prez, many of whose works were printed by the Italian publisher Petrucci. Another was Palestrina, who worked in Rome in the 16th century."
        ],
        listen_for: [
          { title: "Several melodies", text: "There are usually four voice parts (soprano, alto, tenor, bass), and each one sings its own melody." },
          { title: "You sing, then I follow", text: "One part sings a phrase first, and the other parts come in a moment later with the same melody, like a round. This is called imitation." },
          { title: "All voices", text: "Most of it is a cappella (voices only, no instruments). The sound is clean and soft." },
          { title: "Smooth, not excited", text: "The melodies mostly move step by step, rarely leaping or bursting out suddenly. The overall feeling is calm and pure." }
        ],
        story: [
          "There is a story that has been told for a long time: in the mid-16th century, when the Catholic Church met to discuss reform, some people complained that polyphonic choral music was too complicated and the words could not be heard, and they wanted to throw it out of church. It is said that Palestrina wrote the \"Missa Papae Marcelli\" (Pope Marcellus Mass), in which the words came through clearly, and this convinced everyone that polyphony could stay.",
          "But historians today think this is more of a legend: the Church's official decisions did not ban polyphony, and no documents show that this piece played such a role. Still, the story was so moving that in the 20th century the German composer Pfitzner turned it into an opera."
        ],
        descendants: "Baroque composers later inherited polyphonic writing; Bach's \"fugues\" are an example of the imitation technique taken to its limit. At the same time, some people wanted the words and feelings to be heard more directly, so around 1600 they developed a new style with one singer accompanied by instruments, which led to the birth of opera.",
        vocals: true,
        lyrics: "Ave lux serena\nStella matutina\nDona nobis gaudium\nNunc et in saecula",
        lyrics_zh: "Roughly: Hail, peaceful light, morning star, give us joy, now and forever. (These are original Latin lyrics written for this demo.)",
        prompt: "Renaissance polyphony, 16th century, a cappella mixed choir, four independent interweaving vocal lines in imitation, sacred motet, sung in Latin, smooth and pure, cathedral acoustics",
        prompt_zh: "Asks for a 16th-century religious choir piece in Latin: men and women singing four separate melodies that copy and weave around each other, with no instruments, in a cathedral.",
        takes: [
          { id: "c4ecf876-27b3-4048-9aff-250f1aba74c4", duration: 29.96, bpm: 71.9, key: "C minor", meter: "4/4", heard: ["song", "female vocals", "choir", "cello", "ambient", "folk", "gregorian chant"] },
          { id: "f524cc21-ed54-4c3d-9272-9a2abf19a595", duration: 29.92, bpm: 99.1, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "choir", "cello", "ambient", "folk", "gregorian chant"] }
        ]
      },
      {
        id: "baroque",
        name: "Baroque",
        zh: "",
        name_origin: "Baroque is generally thought to come from the Portuguese word \"barroco,\" meaning \"an oddly shaped pearl.\" The word was first an insult meaning \"weird, too fancy.\" It was used for architecture and art first, and only in the 18th century did people use it to describe music. But there are other theories about where the word comes from, and the question is not settled.",
        one_liner: "Like a fancy machine that never stops: the harpsichord jingles while violins race in circles on top.",
        born: [
          "The Baroque era lasted from about 1600 to 1750, and its end is often marked by the death of J. S. Bach in 1750. Opera was born in this era, instrumental music became more and more important, and the violin became a star instrument.",
          "The trademark of this era is basso continuo (a continuous bass line): a harpsichord or organ plus a cello hold up the bass and chords from start to finish, with fancy melodies placed on top. Leading composers include Bach, Handel and Vivaldi."
        ],
        listen_for: [
          { title: "The harpsichord sound", text: "In the background there is often a jingly harpsichord that sounds like plucked strings. This is the easiest Baroque sound to recognize." },
          { title: "A rhythm that won't stop", text: "Fast movements often charge ahead at the same speed the whole way, like a motor turning steadily, and rarely slow down suddenly." },
          { title: "Lots of ornaments", text: "The melody gets lots of quick little twirls added on, like lace sewn onto clothes." },
          { title: "Soloist and orchestra talk", text: "In a concerto, the solo violin and the whole orchestra take turns: one moment a solo, the next moment everyone together, with a clear contrast between soft and loud." }
        ],
        story: [
          "In 1725, Vivaldi published a set of twelve violin concertos in Amsterdam in the Netherlands. The first four are \"The Four Seasons.\" Each one comes with a short poem, and the music \"acts out\" the scenes in the poem, like birdsong, thunderstorms, and ice and snow.",
          "No one knows for sure who wrote these poems; some guess it was Vivaldi himself. Today, \"The Four Seasons\" is still one of the most often played Baroque works. Even people who don't know the title have heard some of its melodies."
        ],
        descendants: "After the Baroque, music moved toward the Classical period, which was simpler and had clearer melodies, and the harpsichord was slowly replaced by the piano. But Bach's works are still basic training for music students today, and the Baroque rhythm that keeps running forward is often compared to later minimalism.",
        vocals: false,
        prompt: "Baroque, early 18th century, harpsichord and string orchestra, fast concerto movement, busy continuous motor rhythm, ornamented solo violin, basso continuo, bright, 110 bpm",
        prompt_zh: "Asks for a bright, fast early-1700s concerto: harpsichord and strings with a busy rhythm that never stops, a solo violin full of decorations, and a steady bass underneath, at 110 beats per minute.",
        takes: [
          { id: "28d86a57-f4b5-4044-8215-7c72d314c12f", duration: 29.6, bpm: 114.8, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "violin", "western classical", "orchestral"] },
          { id: "c3f247ea-685f-4751-aaef-81bb0160f8b1", duration: 29.6, bpm: 115.8, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "violin", "western classical", "baroque", "orchestral"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "baroque",
          note: "These two clips were given just one word: \"baroque.\" All four clips (including the two very detailed ones above) were tagged by the analysis model only as \"western classical,\" with tempos between 108 and 116 beats per minute. In other words, the machine can tell this is classical music, but not which era. To hear that it is Baroque, you have to rely on your own ears: listen for the jingly harpsichord and a bass line that keeps moving forward without stopping.",
          takes: [
          { id: "987f98c9-77dc-4d50-b65c-7e0b91a68a0c", duration: 29.84, bpm: 108.1, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "violin", "cello", "harpsichord", "western classical", "baroque", "orchestral"] },
          { id: "724e75b9-25b6-49a3-83ca-7e84ef23cda2", duration: 29.04, bpm: 109.5, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "violin", "strings section", "western classical", "orchestral"] }
        ]
        }
      },
      {
        id: "classical_era",
        name: "Classical period",
        zh: "",
        name_origin: "Be careful: \"classical music\" usually means all art music of this kind, while the \"Classical period\" here means only the stretch from about 1750 to 1820. Because its leading figures all shone in Vienna, it is also called the \"Viennese Classical school.\"",
        one_liner: "Like a gentleman in a neat formal suit: polite, speaking in question and answer, elegant and clear.",
        born: [
          "The Classical period lasted from about 1750 to around 1820. Compared with the Baroque, composers aimed for a simpler, more balanced beauty: melodies that are clear and easy to remember, with a light accompaniment that doesn't steal the spotlight.",
          "The three most important figures are Haydn, Mozart and Beethoven, and most of their mature works were written in Vienna. This era also established musical forms such as the symphony, the string quartet and the piano sonata."
        ],
        listen_for: [
          { title: "Question-and-answer melody", text: "A melody is often split into two phrases: the first sounds like asking a question, the second like answering it. They are the same length, so it sounds very tidy." },
          { title: "Light accompaniment", text: "The accompaniment steps back, often using broken chords like the Alberti bass, so the melody stands clearly in front." },
          { title: "Changes in volume", text: "Unlike the Baroque harpsichord, the orchestra and the piano can get gradually louder and softer, so the emotions rise and fall more delicately." },
          { title: "Strings plus woodwinds", text: "The orchestra is mainly strings, with woodwinds such as flute, oboe and bassoon added for color. The sound is bright and clear." }
        ],
        story: [
          "In 1770, 14-year-old Mozart traveled to Rome with his father. It is said that the Sistine Chapel in the Vatican had a choral piece by Allegri, the \"Miserere,\" whose music was not allowed to be copied or taken out. Mozart heard it just once, went home and wrote down the whole thing. This story comes from letters his father wrote home.",
          "But scholars also point out that copies of this piece may already have been circulating elsewhere in Europe at the time, so the story may be exaggerated. Still, nobody disputes that Mozart was an amazing musical child prodigy."
        ],
        descendants: "Haydn wrote 104 symphonies and is called the \"Father of the Symphony\" (even though he did not invent the symphony). Beethoven's late works became more and more intense and full of personal feeling. His Ninth Symphony, which premiered in 1824, is often seen as the end of the Classical period, and it also opened the door to the Romantic era.",
        vocals: false,
        prompt: "Classical period, late 18th century Vienna, chamber orchestra, elegant balanced melody in clear question-and-answer phrases, light accompaniment, strings and woodwinds, graceful, allegro",
        prompt_zh: "Asks for graceful, lively music from late-1700s Vienna: a small orchestra of strings and woodwinds playing a neat, balanced tune that goes back and forth like a question and an answer.",
        takes: [
          { id: "a22a21a8-2282-4ce3-bd62-bc8b767de970", duration: 29.16, bpm: 126.3, key: "Eb major", meter: "4/4", heard: ["instrumental", "no voice", "strings section", "violin", "orchestral"] },
          { id: "99df424c-2292-4dd4-a279-d5e6155e7baa", duration: 29.12, bpm: 105.7, key: "E major", meter: "4/4", heard: ["instrumental", "no voice", "cello", "violin", "strings section", "orchestral"] }
        ]
      },
      {
        id: "romantic",
        name: "Romantic era",
        zh: "",
        name_origin: "\"Romantic\" here does not mean falling in love. It refers to a trend in 19th-century European art and literature that valued personal feelings, imagination and nature.",
        one_liner: "Like a deeply emotional movie: the melody swells and fades, and the mood goes from sweet to heartbroken, holding nothing back.",
        born: [
          "The Romantic era lasted from about 1820 to 1910. Composers no longer aimed only for neatness and balance. They wanted to write strong feelings, stories and landscapes straight into the music.",
          "Orchestras grew bigger and their sound grew thicker. The piano also became louder and more expressive, and piano masters such as Chopin and Liszt appeared. They were followed by composers such as Tchaikovsky, Brahms and Rachmaninoff."
        ],
        listen_for: [
          { title: "Big melodies", text: "The melodies are long and wide, as if they were singing, and often climb all the way up to an emotional peak." },
          { title: "Soft to loud", text: "The changes in volume are dramatic. The music can go from almost silent to the whole orchestra bursting out at once." },
          { title: "Flexible tempo", text: "Performers often use rubato (flexible tempo), slowing down at touching moments and speeding up at exciting ones." },
          { title: "Thick strings", text: "A large string section plays together, and the sound is full and warm, like being wrapped in a big blanket of sound." }
        ],
        story: [
          "Liszt was the most popular pianist in Europe at the time, and his concerts often drove audiences wild. In 1844, the German poet Heine invented the word \"Lisztomania\" to describe this, and today it is often compared to the fan crazes around pop superstars.",
          "Another story has to do with \"piano plus orchestra.\" The Russian composer Rachmaninoff's First Symphony flopped at its 1897 premiere, and for several years he could not write anything. With treatment from a doctor, Nikolai Dahl, he got back on his feet and wrote his Second Piano Concerto. It was a big success at its 1901 premiere in Moscow, and he dedicated the piece to the doctor."
        ],
        descendants: "At the end of the Romantic era, music split into many new directions: Impressionism in France, and bolder 20th-century modern music. Its style of big orchestras and big melodies later became the direct foundation of Hollywood film scores.",
        vocals: false,
        prompt: "Romantic era, 19th century, solo piano with full symphony orchestra, sweeping passionate melody, dramatic swells, expressive rubato tempo, lush strings, emotional",
        prompt_zh: "Asks for emotional 1800s-style music: a piano soloist with a full orchestra, a big passionate melody that rises and falls dramatically, a tempo that bends with feeling, and rich strings.",
        takes: [
          { id: "c35446c9-8821-4c83-9cdd-f380c0befd06", duration: 30.76, bpm: 66.5, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "piano"] },
          { id: "469a0136-da22-4259-af32-d87a1e48873c", duration: 29.84, bpm: 66.1, key: "A major", meter: "4/4", heard: ["instrumental", "no voice", "piano"] }
        ]
      },
      {
        id: "impressionism",
        name: "Impressionism",
        zh: "",
        name_origin: "The name is borrowed from painting. In 1874, the French painter Monet showed \"Impression, soleil levant\" (Impression, Sunrise), and the critic Louis Leroy used the word \"Impressionists\" to mock this group of painters for paintings that looked like rough sketches. Later the word was also used for music in a similar style. It is said that Debussy himself did not like being labeled this way.",
        one_liner: "Like sunlight on water: twinkling and blurry, with no clear outlines, yet as beautiful as a dream.",
        born: [
          "Impressionist music appeared in France between about 1890 and 1930. Its most important composers were Debussy and Ravel.",
          "They did not want to tell stories and pour out feelings loudly as the Romantics did. Instead, they wanted to use sound to paint \"feelings\" like light, water, clouds and mist. A chord did not have to resolve to a stable place; it could simply float there, creating hazy colors."
        ],
        listen_for: [
          { title: "Blurry harmony", text: "Chords slide by one after another, and the sound is like spreading watercolor, with no clear \"beginning\" or \"end.\"" },
          { title: "Whole-tone scale", text: "It often uses the whole-tone scale, where every two neighboring notes are the same distance apart. It sounds like it has no direction, like floating in a dream." },
          { title: "Flowing arpeggios", text: "The piano often plays the notes of a chord one by one, quickly (this is called an arpeggio), like ripples spreading across water." },
          { title: "Sustain pedal", text: "Pianists often hold down the sustain pedal so earlier notes keep ringing and blend with later ones, making the sound hazier." }
        ],
        story: [
          "In December 1894, Debussy's \"Prelude to the Afternoon of a Faun\" premiered in Paris. It opens with a flute solo whose melody slowly slides up and down, as if it had no fixed key.",
          "The French composer Boulez later said that modern music began with this flute passage. Another Debussy piano piece, \"Clair de lune\" (Moonlight), is one of the most often heard Impressionist works today."
        ],
        descendants: "Impressionism broke the old rule that \"a chord must resolve\" and cleared the way for 20th-century modern music. Its hazy, colorful harmony is also often thought to have influenced later jazz and quite a few film scores.",
        vocals: false,
        prompt: "Impressionist classical music, France around 1900, solo piano, shimmering blurred harmonies, whole-tone scale, gentle rippling arpeggios, sustain pedal, dreamy, like light on water",
        prompt_zh: "Asks for a dreamy French solo piano piece from around 1900: soft, blurry, shimmering chords and gentle rippling notes that ring together, like light dancing on water.",
        takes: [
          { id: "a26ba7d1-ad83-4f75-819b-59257c446e66", duration: 29.56, bpm: 96, key: "E minor", meter: "3/4", heard: ["solo instrument", "no voice", "piano", "ambient"] },
          { id: "af634565-1600-44bf-bc53-4dbfa09b73b8", duration: 29.92, bpm: 155, key: "Ab major", meter: "3/4", heard: ["solo instrument", "no voice", "piano", "ambient"] }
        ]
      },
      {
        id: "minimalism",
        name: "Minimalism",
        zh: "",
        name_origin: "The name is borrowed from \"minimalism\" in the visual arts. It is generally believed that the English composer and music critic Michael Nyman was the first to apply \"minimal music\" to music, in 1968, though this claim is also disputed.",
        one_liner: "The same little bit of music turns and turns, like looking into a kaleidoscope: look away for a moment, and the pattern has already changed.",
        born: [
          "Minimalism appeared in the US in the 1960s. Its leading figures include La Monte Young, Terry Riley, Steve Reich and Philip Glass. At the time, a lot of modern music was getting more and more complex and hard to understand, so this group of composers went the other way and aimed for \"simple, repetitive, slowly changing.\"",
          "La Monte Young's 1958 work is made almost entirely of long notes and rests, and it is often seen as one of the starting points of minimalism. In 1964, Terry Riley's \"In C\" premiered in San Francisco. With just one page of music and 53 short phrases, it made the whole style take off."
        ],
        listen_for: [
          { title: "Short phrases repeating", text: "A short melody repeats many, many times, like a skipping record, but on purpose." },
          { title: "A steady pulse", text: "Underneath there is a steady, unchanging rhythm, as regular as a clock's \"tick, tock.\"" },
          { title: "Slow change", text: "Listen closely: every so often a note is added or taken away, and the whole thing changes shape bit by bit instead of suddenly jumping to a new section." },
          { title: "Drifting out of line", text: "Two players play the same part, but one is just a tiny bit faster. The two slowly drift apart and then line up again. This is called phasing." }
        ],
        story: [
          "Steve Reich says he discovered his phasing technique by accident in 1965. He played the same recording on two tape machines at once, but the two machines ran at slightly different speeds. The sounds slowly drifted apart, creating strange echoes and new rhythms. That piece is \"It's Gonna Rain.\"",
          "Later, Philip Glass's opera \"Einstein on the Beach\" premiered in Avignon, France, in 1976, and was also performed at the Metropolitan Opera in New York the same year, bringing minimalism to a much wider audience."
        ],
        descendants: "After minimalism, composers such as John Adams brought it into operas and large orchestral works. Its repetitive, hypnotic feel is also often compared to the repeating patterns in electronic music and film scores.",
        vocals: false,
        prompt: "minimalism, 1970s New York, short repeating patterns that shift slowly over time, pulsing marimbas and pianos, steady pulse, phasing, hypnotic, bright",
        prompt_zh: "Asks for bright, hypnotic music like 1970s New York: marimbas and pianos repeating short patterns over a steady pulse, slowly changing and drifting out of line with each other.",
        takes: [
          { id: "fd585832-e631-47ee-b5de-79c4ea94568e", duration: 29.76, bpm: 133, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "ambient", "calm peaceful", "dreamy ethereal", "minimal / sparse"] },
          { id: "7a80a5ba-a5ef-4298-8d27-37ccfd17bd4f", duration: 29.56, bpm: 69.2, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "ambient", "electronic", "dreamy ethereal", "calm peaceful", "minimal / sparse"] }
        ]
      },
      {
        id: "opera",
        name: "Opera",
        zh: "",
        name_origin: "Opera is Italian for \"work,\" from the plural of the Latin \"opus\" (work). An opera is a \"big work\" that combines drama, music, singing, costumes and stage sets all together.",
        one_liner: "The actors don't speak their lines. They sing their feelings with all their strength, with a whole orchestra helping behind them.",
        born: [
          "Opera was born around 1600 in Florence, Italy. A group of writers and musicians wanted to bring back the feeling of ancient Greek drama by having actors sing their parts. Jacopo Peri's \"Euridice\" was performed in 1600 and is one of the oldest complete operas that still survive.",
          "In 1607, Monteverdi's \"L'Orfeo\" premiered at the court of Mantua. It is the oldest opera that is still performed often today. In the 19th century, Italian opera reached its golden age, and Verdi and Puccini wrote many of today's most popular works."
        ],
        listen_for: [
          { title: "Super-powerful voices", text: "Opera singers use no microphone, yet their voices can rise above the whole orchestra and reach the back row of the theater." },
          { title: "Shaking long notes", text: "Long notes have a clear vibrato: the voice wobbles slightly up and down, which sounds warmer and more emotional." },
          { title: "Climbing to the top note", text: "An aria often climbs higher and higher and finally bursts out on a very high, very long note. This is often when the audience applauds and cheers." },
          { title: "Orchestra backup", text: "A full orchestra accompanies the singer, getting louder and softer along with the singer's emotions." }
        ],
        story: [
          "In 1990, the soccer World Cup was held in Italy. Britain's BBC used \"Nessun dorma,\" recorded in 1972 by tenor (the highest male voice part) Pavarotti, as the theme of its coverage.",
          "Because of this, the aria from Puccini's opera \"Turandot\" shot to No. 2 on the UK singles chart. Lots of people who had never been inside an opera house came to remember the soaring final \"Vincerò!\" (I will win!)."
        ],
        descendants: "Opera's big orchestra plus solo singing influenced the later musical. The \"leitmotif,\" which Wagner used heavily in his operas, later became one of the most common techniques in film scores.",
        vocals: true,
        lyrics: "Oh notte di stelle,\nil mio cuore trema,\ncanto il tuo nome,\namore, non lasciarmi!",
        lyrics_zh: "Roughly: Oh, starry night, my heart is trembling, I sing your name, my love, don't leave me! (These are original Italian lyrics written for this demo, not a real opera.)",
        prompt: "Italian opera aria, 19th century, powerful dramatic tenor voice with strong vibrato, sung in Italian, full orchestra accompaniment, passionate, soaring high climax",
        prompt_zh: "Asks for a passionate 1800s Italian opera solo: a powerful male voice with a strong wobble, singing in Italian over a full orchestra and climbing to a big high note.",
        takes: [
          { id: "3fd9221f-06b7-4727-a568-395a70c97da1", duration: 29.56, bpm: 198.3, key: "F major", meter: "3/4", heard: ["song", "male vocals", "orchestral"] },
          { id: "f469ad62-de95-4888-92cd-f87c0f2e66ae", duration: 30.76, bpm: 67, key: "F major", meter: "4/4", heard: ["song", "male vocals", "choir", "bowed string", "keyboard", "orchestral"] }
        ]
      },
      {
        id: "film_score",
        name: "Film score",
        zh: "",
        name_origin: "A \"score\" originally means the full written music that has every instrument's part on one big page. A film score is music written specially for one film. It is often used interchangeably with \"soundtrack,\" but a soundtrack sometimes also includes the pop songs used in the film.",
        one_liner: "An invisible storyteller: horns ring out when the hero appears, and the low notes turn dark as the villain gets close, so the audience feels it before they see it.",
        born: [
          "Early silent films had no sound, so theaters hired a pianist or a small band to play live, often picking existing pieces to go with the film. In 1908, the French composer Saint-Saëns wrote music specially for the silent film \"The Assassination of the Duke of Guise,\" and it is often listed as one of the first original film scores.",
          "After talking pictures arrived, Hollywood started hiring composers to write big orchestral scores. Max Steiner's 1933 score for \"King Kong\" made the music closely follow the action on screen, and many music histories treat it as an important starting point for the Hollywood orchestral score."
        ],
        listen_for: [
          { title: "Heroic brass", text: "Trumpets and French horns play a bold main theme, and you know right away that the hero is about to appear." },
          { title: "Sweeping strings", text: "A large string section plays long melodies for moving, grand scenes." },
          { title: "Timpani", text: "Timpani are large drums that can be tuned to different pitches. Their rolling \"boom-ba-da-boom\" gives a scene more weight." },
          { title: "A character's theme", text: "The same melody comes back again and again in the film to stand for a certain character or feeling. This is the leitmotif." }
        ],
        story: [
          "In 1975, John Williams' score for \"Jaws\" used just two low notes going back and forth to make the audience feel the shark getting closer and closer, and it won the Oscar for Best Original Score. It is said that when director Spielberg first heard it, he thought Williams was joking.",
          "Two years later, he wrote a grand orchestral score for \"Star Wars,\" with its own theme for each main character. In 2005, the American Film Institute (AFI) named it the number one score in American film history."
        ],
        descendants: "Today's film scores often mix orchestra with electronic sounds, and Hans Zimmer is a leading example; in 2022 he won his second Oscar for \"Dune.\" Movie trailers also grew their own branch out of film scoring: \"trailer music.\"",
        vocals: false,
        prompt: "Hollywood film score, grand symphony orchestra, heroic brass fanfare theme, sweeping strings, timpani, adventurous, cinematic, majestic",
        prompt_zh: "Asks for grand Hollywood adventure music: a huge orchestra with a heroic brass theme, sweeping strings and big rolling drums, like the opening of a blockbuster movie.",
        takes: [
          { id: "9c04df1d-047f-481f-b687-ceb1ae131223", duration: 29.56, bpm: 140.2, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "timpani", "orchestral"] },
          { id: "b181272e-1f66-4536-863c-aa386f2b09d7", duration: 29.92, bpm: 107.9, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "timpani", "orchestral"] }
        ]
      },
      {
        id: "epic_trailer",
        name: "Epic trailer music",
        zh: "",
        name_origin: "In English it is usually called \"trailer music,\" named after the movie trailers it was made for. Online it is also often called \"epic music,\" because it sounds huge and grand.",
        one_liner: "It takes your heartbeat from zero to max in two minutes: giant drums, choirs and blasting brass, all just to make you want to buy a ticket.",
        born: [
          "A movie trailer is usually finished before the film score, so the trailer can't just use the film's own music and often has to find something else. From the 1990s on, companies appeared that wrote music just for trailers, such as Immediate Music, founded in the US in 1993.",
          "In 2006, Thomas Bergersen from Norway and Nick Phoenix from England founded Two Steps from Hell in Los Angeles. Music from companies like this was originally licensed only to film studios. Only in 2010, when they released their first public album, \"Invincible,\" could ordinary listeners buy it and listen directly."
        ],
        listen_for: [
          { title: "Huge percussion", text: "Deep, heavy hits like a giant pounding a war drum: \"BOOM! BOOM!\" right in your chest." },
          { title: "Urgent strings", text: "The strings repeat short, bouncy notes over and over (this is an ostinato, a stubbornly repeated pattern), making you more and more tense." },
          { title: "A choir with no words", text: "A big group sings vowels like \"ahh\" and \"ohh,\" which sounds holy and grand." },
          { title: "Building to an explosion", text: "The piece goes in almost only one direction: bigger and bigger, tighter and tighter, until it explodes at the top. The heavy blasts of low brass are often called the \"BRAAAM.\"" }
        ],
        story: [
          "In the trailer for the 2010 film \"Inception,\" a huge, deep \"BRAAAM\" that sounded like both a horn and a ship's foghorn made a deep impression around the world, and for years afterward countless trailers copied it.",
          "Interestingly, people still argue about who invented this sound. Mike Zarin, who made the sound for the teaser trailer, says he made it first. Film composer Hans Zimmer says he made it by following a description in the script of a deep, huge sound like a distant horn. The music for the official trailer was by Zack Hemsey; he does not claim he invented the sound, only that using it as part of the music was his idea. Their stories don't match."
        ],
        descendants: "The big drums, choirs and ostinatos of trailer music are also heard a lot in video game music, sports events and online videos. They have also made \"epic music\" its own genre with a large audience.",
        vocals: false,
        prompt: "epic trailer music, 2010s, massive pounding percussion hits, staccato string ostinato, huge wordless choir, low brass blasts, building tension to a giant climax, cinematic",
        prompt_zh: "Asks for 2010s movie-trailer music: huge pounding drums, short repeating string notes, a giant choir with no words and deep brass blasts, building tension up to a massive peak.",
        takes: [
          { id: "08b85c45-be4d-4c2b-9789-270ed2ad6f1a", duration: 29.2, bpm: 131.6, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "timpani", "cinematic", "techno", "epic", "orchestral"] },
          { id: "b7c0277a-d38a-4b14-9f04-5990632d805e", duration: 30, bpm: 201.9, key: "G minor", meter: "3/4", heard: ["instrumental", "no voice", "timpani", "orchestral"] }
        ]
      }
    ],
    pairs: [
      { a: "baroque", b: "classical_era", difference: "Listen to the accompaniment first. Baroque music often has a jingly harpsichord, a rhythm that charges ahead like a motor, and melodies covered in ornaments. Classical-period melodies are cleaner, with neat question-and-answer phrases; the accompaniment stays lightly in the background, and the volume grows louder and softer." },
      { a: "gregorian_chant", b: "renaissance_polyphony", difference: "Count how many melodies there are. Gregorian chant has only one: everyone sings the same note, and only men sing. Renaissance polyphony has several melodies at once, with one part singing a phrase and another following. Often both men and women sing, and it sounds like a woven blanket of harmony." },
      { a: "romantic", b: "impressionism", difference: "Both are full of feeling, but in different ways. The Romantic era is like telling a story out loud: the melody is clear and builds all the way to an exciting climax. Impressionism is like painting a blurry landscape: the harmony spreads like watercolor and rarely bursts out. What you remember afterward is a \"mood,\" not a melody." },
      { a: "film_score", b: "epic_trailer", difference: "Both use a big orchestra, but for different goals. A film score keeps the audience company for two hours, with clear main themes that change as the story twists and turns. Trailer music lasts only two or three minutes. What matters is huge drums, choirs and urgent repeating patterns building up to an explosion; the melody is not really the point." }
    ]
  }
;
