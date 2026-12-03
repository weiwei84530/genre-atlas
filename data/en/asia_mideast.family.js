// Data for the genre listening guide: family "asia_mideast" (Asian & Middle Eastern Traditions).
// Drafted 2026-12-02 by a research agent; facts were web-checked (Wikipedia zh/en/ja/ko, UNESCO ICH pages,
// maqamworld). Claims resting on a single source are worded "reportedly", "according to records", "the usual story is".
// These are parallel living traditions, not one family tree: most lanes have parent: null, and traditions
// older than 1800 start at 1800 on the chart only for readability (their real age is given in the text).
// No drum-kit `pattern` anywhere (this family is not drum-kit based); `bpm_range` is omitted because these
// styles either have free-rhythm sections or change tempo a lot within a piece.
// `takes` / `clips` / `note` are placeholders filled in later by a script.
// English edition translated from data/zh/asia_mideast.family.js.
(window.FAMILIES = window.FAMILIES || {}).asia_mideast =
  {
    id: "asia_mideast",
    name: "Asian & Middle Eastern Traditions",
    en: "Asian & Middle Eastern Traditions",
    tagline: "From Taiwan's Nanguan to India, the Middle East and Tuva beside the Mongolian steppe: a listening trip through old traditions",
    intro: [
      "This page is very different from the electronic dance music page. Electronic dance music is like a family tree, passed down from one generation to the next. The music here is more like a map, dotted with many traditions that grew up on their own and are not always related to each other.",
      "Most of them are very old, and many have been passed down for hundreds of years. To make the timeline below easier to read, the very old traditions are all drawn starting from 1800. That does not mean they began in 1800; each card tells you their real age.",
      "Even though they grew up separately, these kinds of music share a few common features. There is often a \"base note\" (drone) that keeps sounding underneath. The melody has to follow a set of \"rules,\" such as the raga in India or the maqam in the Arab world. Musicians often improvise on the spot. And the melody gets lots of small turns and decorations. Many places also use notes that a piano cannot play.",
      "Some of it has deep roots in Taiwan: Nanguan is traditional music that has been passed down in Taiwan for hundreds of years. Some is fairly new: Bollywood film songs only began in the 1930s, and Korea's samul nori percussion was born as late as 1978.",
      "When you listen, don't rush to find the \"chorus\" or the \"beat.\" Try noticing the sound of each instrument, how the melody bends and turns, and how the speed slowly picks up. You'll find that each style has its own \"flavor\" you can learn to recognize."
    ],
    terms: [
      { term: "drone", zh: "a constant background note", explain: "One or a few notes that keep sounding from start to finish, barely changing. It is like a horizon line that gives the melody above something to lean on. India's tanpura and Tuvan khöömei both use it." },
      { term: "raga", zh: "an Indian melody framework", explain: "The \"melody rules\" of Indian classical music. A raga sets which notes you may use, how the melody goes up and down, and which notes matter most. It often carries a mood, and may even suit a certain time of day." },
      { term: "tala", zh: "an Indian rhythm cycle", explain: "A rhythm cycle in Indian music. For example, one cycle may have 16 beats; after one full cycle you come back to beat 1, like a clock hand going all the way around back to 12." },
      { term: "maqam", zh: "an Arabic melody system", explain: "The \"melody rules\" of Arabic music, a bit like the Indian raga. A maqam sets which notes to use and how the melody develops, and each one has its own emotional color. Don't confuse it with the muqam of the Uyghur people in Xinjiang, China, which is a different tradition." },
      { term: "quarter tone", zh: "a note between piano keys", explain: "The gap between two neighboring piano keys can be split in half again. These notes \"stuck in the cracks between the keys\" are common in Arabic and Persian music, which gives them a special bending feel." },
      { term: "improvisation", zh: "making it up live", explain: "Instead of following written music, the player makes it up in the moment. But it isn't random: musicians play freely inside the rules of a raga or maqam, like playing freely inside a playground." },
      { term: "free rhythm", zh: "no steady beat", explain: "A passage with no fixed beat, so you can't tap along. The musician can stretch a note as long as they like or stop whenever they want, like talking or sighing rather than marching." },
      { term: "pentatonic scale", zh: "a five-note scale", explain: "A scale made of only five notes, such as Do, Re, Mi, Sol and La on the piano. Many East Asian traditions use it, and it often has an \"Eastern\" flavor." },
      { term: "ornament", zh: "small decorative notes", explain: "Little turns, trills and slides added around the main notes, like the flourishes in handwriting. Add different ornaments to the same melody and it gets a completely different flavor." },
      { term: "overtone", zh: "hidden higher notes in a sound", explain: "Every note actually hides several higher, softer notes inside it. Normally we only hear one note, but a khöömei singer can \"pick out\" these high notes, so you hear one person making two sounds at once." },
      { term: "silk and bamboo", zh: "strings and bamboo winds", explain: "An old Chinese way of sorting instruments. \"Silk\" means string instruments, such as the erhu and pipa. \"Bamboo\" means wind instruments made of bamboo, such as the dizi flute and the dongxiao. Jiangnan sizhu and Nanguan both belong to silk-and-bamboo music." },
      { term: "gong", zh: "", explain: "A round, plate-shaped percussion instrument made of bronze or another metal. When struck, it makes a long \"wummm.\" Gamelan uses a big gong to mark the end of a section, and samul nori has both a large and a small gong." }
    ],
    lanes: [
      { id: "hindustani", label: "Hindustani classical music", start: 1800, parent: null },
      { id: "qawwali", label: "Qawwali", start: 1800, parent: null },
      { id: "persian_classical", label: "Persian classical music", start: 1800, parent: null },
      { id: "arabic_maqam", label: "Arabic classical music", start: 1800, parent: null },
      { id: "gamelan", label: "Gamelan", start: 1800, parent: null },
      { id: "japanese_traditional", label: "Japanese traditional music", start: 1800, parent: null },
      { id: "nanguan", label: "Nanguan", start: 1800, parent: null },
      { id: "tuvan_throat_singing", label: "Tuvan throat singing", start: 1800, parent: null },
      { id: "pungmul", label: "Korean farmers' music (pungmul)", start: 1800, parent: null },
      { id: "jiangnan_sizhu", label: "Jiangnan sizhu", start: 1860, parent: null },
      { id: "bollywood", label: "Bollywood film songs", start: 1931, parent: null },
      { id: "samul_nori", label: "Samul nori", start: 1978, parent: "pungmul" }
    ],
    timeline: [
      { year: 1860, lane: "jiangnan_sizhu", title: "Jiangnan sizhu catches on", text: "According to Chinese Wikipedia, Jiangnan sizhu became popular around 1860 (in the Xianfeng reign of the Qing dynasty), and by the end of the Qing it had spread across Jiangsu, Zhejiang and Shanghai. Its roots, though, go back further, to the Ming dynasty." },
      { year: 1871, lane: "japanese_traditional", title: "The shakuhachi is banned for a time", text: "After Japan's Meiji Restoration, the Fuke sect, a Buddhist sect whose monks were the ones who played the shakuhachi, was abolished in 1871, and playing the shakuhachi was banned for a few years." },
      { year: 1889, lane: "gamelan", title: "Debussy hears gamelan in Paris", text: "At the Paris World's Fair (Exposition Universelle), musicians from Java played gamelan. French composer Claude Debussy was spellbound the first time he heard it, and traces of gamelan later showed up in his works, such as the piano piece \"Pagodes.\"" },
      { year: 1929, lane: "japanese_traditional", title: "\"Haru no Umi\" is born", text: "Blind koto player Michio Miyagi wrote \"Haru no Umi\" (\"The Sea in Spring\"), a duet for koto and shakuhachi. It later became the signature tune you hear everywhere in Japan at New Year." },
      { year: 1931, lane: "bollywood", title: "India's first sound film", text: "\"Alam Ara\" came out. It was India's first sound film, and it already had 7 songs. From then on, \"a film must have songs\" became a tradition of Indian cinema." },
      { year: 1932, lane: "arabic_maqam", title: "The Cairo Congress of Arab Music", text: "King Fuad I of Egypt held the Congress of Arab Music in Cairo. Musicians and scholars came from many countries; even the Hungarian composer Béla Bartók attended. They discussed whether to standardize Arabic music pitches as \"an octave cut into 24 equal parts,\" a system that includes quarter tones, and they recorded several hundred performances." },
      { year: 1965, lane: "hindustani", title: "The sitar enters rock music", text: "On the Beatles' song \"Norwegian Wood,\" guitarist George Harrison played the sitar. This is generally seen as the first time a Western rock record used this Indian instrument. The next year, he began studying the sitar with the Indian master Ravi Shankar." },
      { year: 1977, lane: "gamelan", title: "Gamelan flies into space", text: "The American Voyager space probes carried a \"Golden Record\" meant for any aliens they might meet. It included a piece of Javanese gamelan, \"Puspawarna\" (\"Kinds of Flowers\"). The same record also included a Hindustani classical song and a Japanese shakuhachi piece." },
      { year: 1978, lane: "samul_nori", title: "Samul nori's first performance", text: "In February 1978, four young musicians, including Kim Duk-soo (김덕수), gave their first performance in a small theater in Seoul. They took farmers' music, which was played outdoors while walking, moved it indoors and played it sitting down. This new form was called samul nori." },
      { year: 1988, lane: "qawwali", title: "Qawwali reaches Hollywood", text: "Pakistani qawwali singer Nusrat Fateh Ali Khan worked with English musician Peter Gabriel on the soundtrack of American director Martin Scorsese's film \"The Last Temptation of Christ,\" helping more Westerners hear qawwali." },
      { year: 1992, lane: "tuvan_throat_singing", title: "Huun-Huur-Tu forms", text: "The Tuvan group Huun-Huur-Tu was formed; its name means \"sunbeams.\" They sing Tuvan folk songs using khöömei and traditional instruments, and they soon toured all over the world." },
      { year: 1999, lane: "tuvan_throat_singing", title: "The documentary \"Genghis Blues\"", text: "The documentary \"Genghis Blues\" follows a blind American blues singer who taught himself throat singing from a shortwave radio, and in the end really flew to Tuva to take part in the local throat-singing contest. The film won the documentary audience award at the Sundance Film Festival and was nominated for the Oscar for Best Documentary." },
      { year: 2009, lane: "nanguan", title: "Nanguan named Intangible Cultural Heritage of Humanity", text: "Under the name \"Nanyin,\" Nanguan was added by UNESCO to its \"Representative List of the Intangible Cultural Heritage of Humanity\" (a list that protects culture you can't touch, such as performances, festivals and crafts). The nomination came from China. Taiwan is not a UNESCO member, but Nanguan has always been kept alive in Taiwan by its own music clubs and ensembles." },
      { year: 2009, lane: "persian_classical", title: "The Persian classical repertoire named heritage", text: "In the same year, the radif, the traditional repertoire of Iranian classical music, was also added to UNESCO's Representative List of the Intangible Cultural Heritage of Humanity." },
      { year: 2009, lane: "bollywood", title: "\"Jai Ho\" wins an Oscar", text: "\"Jai Ho,\" written by Indian composer A. R. Rahman for the British film \"Slumdog Millionaire,\" won the Oscar for Best Original Song. The same night, he also won Best Original Score, and the whole world took notice of Indian film music." },
      { year: 2021, lane: "gamelan", title: "Gamelan named Intangible Cultural Heritage of Humanity", text: "In December 2021, Indonesia's gamelan was added to UNESCO's Representative List of the Intangible Cultural Heritage of Humanity." }
    ],
    rhythms_heading: "First, meet 4 rhythms and sounds",
    rhythms_note: "Most music in this family isn't played on a drum kit, so there is no drum grid here. The four clips below are an Indian rhythm cycle, gamelan's interlocking parts, an Arabic hand-drum rhythm and an Indian drone. Get to know them by ear first.",
    rhythms: [
      {
        id: "tabla_teental",
        term: "teental (tabla)",
        zh: "a 16-beat tabla cycle",
        meaning: "The tabla is a pair of small Indian drums played with the fingers, one high and one low. Teental is the most common rhythm cycle in Indian music: 16 beats per cycle, split into 4 groups of 4 beats. Beat 1 is called sam, the most important landing point of the cycle. Beat 9 is called khali (\"empty\"): here the low drum deliberately stays silent, so it sounds more \"empty,\" reminding you that you are halfway around. As you listen, try to find \"beat 1,\" where each cycle comes back to the start.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["e3b92ed6-ba71-4fc3-93c6-e61da341c3ea", "c481ec50-5f7e-4f72-a282-ce20a733937b"]
      },
      {
        id: "gamelan_interlock",
        term: "gamelan interlocking",
        zh: "two parts making one melody",
        meaning: "In gamelan, two players often each play half of the notes: you hit one, I hit one. Only together do they make up one fast, dense melody, like two gears meshing. On top you hear shiny, tinkling metal sounds, and every so often a deep, low gong goes \"wummm\" to mark the end of a cycle.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["46641dba-0dd7-450e-be20-10293faaf458", "8ea49ee0-19f3-4df8-97eb-bf0311e8f362"]
      },
      {
        id: "darbuka_maqsum",
        term: "maqsum (darbuka)",
        zh: "a common Arabic drum rhythm",
        meaning: "The darbuka is a one-sided hand drum shaped like a goblet. Hitting the middle of the drumhead gives a deep \"dum\" (boom); hitting the edge gives a crisp \"tek\" (tak). Maqsum is one of the most common rhythms in Arabic music. Each bar has 4 beats, and it goes roughly \"dum, tek, tek, dum, tek.\" Many Arabic pop songs and belly-dance tunes use it.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["de56232a-7c9f-4598-91f4-97160886c95f", "7c086b73-256d-4462-8779-ccd78beb6085"]
      },
      {
        id: "tanpura_drone",
        term: "tanpura drone",
        zh: "the tanpura's steady hum",
        meaning: "The tanpura is a long-necked Indian string instrument, usually with 4 strings. It doesn't play a melody; it just plucks the same few notes over and over, making a nonstop layer of humming. Its bridge is curved, and the vibrating strings brush against it, so the sound is extra buzzy and humming, full of overtones. This clip has no beat. Listen for the sound that surrounds you all the time, like air.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["f566a171-dd20-42ed-85b2-e961ad975d2e", "5983cd4d-fe28-4663-b933-d3c2a64cb59c"]
      }
    ],
    genres: [
      {
        id: "hindustani",
        name: "Hindustani classical music",
        zh: "",
        name_origin: "Hindustani refers to the area of northern India, so the name simply means \"the classical music of North India.\" South India has a separate classical music of its own, called Carnatic music.",
        one_liner: "A sitar slowly tells a story over a humming drone. As the story goes on, the tabla joins in, and it gets faster and hotter.",
        born: [
          "Indian classical music is very old. Around the 12th and 13th centuries, the classical music of North India and South India began to go separate ways. North Indian music was later supported by the courts of the Delhi Sultanate and the Mughal Empire, and it took in a lot of Persian culture.",
          "Two figures from this period come up often: the poet and musician Amir Khusrau (1253–1325) of the 13th and 14th centuries, and Tansen, the legendary musician of the Mughal court. The sitar is generally thought to have developed under Persian influence. Around 1900, the scholar Bhatkhande sorted the many ragas into a few main groups; his four-volume work was published between 1909 and 1932."
        ],
        listen_for: [
          { title: "A steady humming drone", text: "In the background, the tanpura keeps plucking the same few notes, like a carpet. The melody stands on top of it." },
          { title: "Slow first, then fast", text: "It begins with the alap (the introduction), which has no drums and no fixed beat; the player slowly introduces the raga. Then a pulse appears and gets faster, and finally the tabla joins in for the gat, the part with a fixed rhythm." },
          { title: "Notes that slide around", text: "The sitar's notes often bend up and down and slide around, as if the instrument were \"singing.\"" },
          { title: "Back to beat 1", text: "The tabla goes around a rhythm cycle, such as 16 beats. After a long stretch of improvising, the player and the drummer often land on beat 1 together, exactly in time, and at that moment the audience often cheers." }
        ],
        story: [
          "In the 1960s, sitar master Ravi Shankar (1920–2012) brought Indian classical music to the West. The Beatles' George Harrison studied with him in 1966, and Shankar played at the Monterey Pop Festival in 1967 and at Woodstock in 1969.",
          "He won several Grammy Awards in his lifetime, and in 1999 he received India's highest civilian honor, the Bharat Ratna. For many young Westerners, he was how they first heard ragas and the tabla."
        ],
        descendants: "The sound of the sitar entered rock music in the 1960s and influenced psychedelic rock. Hindustani classical musicians also often team up with jazz and Western classical players to make fusion music. Qawwali and many Bollywood film songs also use ragas as the base of their melodies.",
        vocals: false,
        prompt: "Hindustani classical music, North India, sitar playing a raga, tabla drums, tanpura drone, slow alap introduction building into a rhythmic gat, improvised, meditative, instrumental",
        prompt_zh: "A calm, improvised North Indian instrumental: a sitar plays a raga over a humming drone, starting slow and free, then the tabla comes in with a steady rhythm.",
        takes: [
          { id: "a97779dc-906a-40c9-86a3-2cd74fca176a", duration: 30.76, bpm: 119.4, key: "Db major", meter: "4/4", heard: ["solo instrument", "no voice", "sitar", "tabla", "meditation", "carnatic"] },
          { id: "8b142873-6682-4318-b82c-03a28661c0de", duration: 29.36, bpm: 118.7, key: "Db minor", meter: "4/4", heard: ["solo instrument", "no voice", "sitar", "tabla", "meditation", "carnatic"] }
        ]
      },
      {
        id: "qawwali",
        name: "Qawwali",
        zh: "قوالی",
        name_origin: "The word comes from the Arabic qawl, meaning \"words that are spoken.\" A qawwali singer is called a qawwal, and their performance is called qawwali.",
        one_liner: "A group sits in a circle singing songs of praise. The clapping gets louder and the singing more and more excited, as if they want to set the whole room on fire.",
        born: [
          "Qawwali is the religious song of Sufism (Sufi, a branch of Islam that uses music and poetry to feel close to God). It was born in South Asia, in what is now India and Pakistan.",
          "The usual story is that in the 13th century the Delhi poet Amir Khusrau blended Persian, Arabic and Indian music to create qawwali, which is why he is called the father of qawwali. It was first sung at the tombs of saints (dargah), not to entertain, but to lift up the spirit. To this day, there is qawwali at the Nizamuddin shrine in Delhi every Thursday night."
        ],
        listen_for: [
          { title: "One leads, many answer", text: "A lead singer sings a line of poetry first, and a chorus of four or five people behind him repeats the important lines." },
          { title: "Strong clapping", text: "The chorus claps in time as they sing, and the clapping itself is part of the rhythm." },
          { title: "Harmonium and hand drums", text: "The harmonium (a small organ you pump with one hand while playing a keyboard) carries the melody, while the tabla and the dholak (a barrel-shaped drum you can play on both ends) carry the rhythm." },
          { title: "Hotter and hotter", text: "The start is often very quiet, sometimes with no beat at all. Once the drums and clapping come in, the speed and volume keep climbing, and the singing gets more and more fiery." }
        ],
        story: [
          "The person who made qawwali famous around the world was Pakistani singer Nusrat Fateh Ali Khan (1948–1997). His voice was high and explosive, and he could improvise on a single line of lyrics for a very long time.",
          "In 1985 he performed at the WOMAD world music festival in London. After that he worked with English musician Peter Gabriel and sang on the soundtracks of several Hollywood films. He recorded more than 125 qawwali albums, and in 2006 the American magazine Time named him one of the 12 most important Asian artists and thinkers of the past 60 years. He died of heart disease at just 48."
        ],
        descendants: "Reportedly, quite a few Bollywood film songs in the 1990s borrowed Nusrat's melodies. Qawwali has also often been mixed with electronic music, rock and Western pop singers, producing many fusion versions. But traditional qawwali, sung at shrines, still lives on today.",
        vocals: true,
        lyrics: "تیرے در پہ آیا ہوں\nدل میں روشنی بھر دے\nمولا میرے مولا\nمجھ کو اپنا کر لے",
        lyrics_zh: "I have come to your door; fill my heart with light. Lord, my Lord, make me your own. (These are original Urdu lyrics written for this demo.)",
        prompt: "qawwali, Sufi devotional music, Pakistan, powerful lead male voice with group chorus, harmonium, tabla and dholak, vigorous handclaps, building ecstatic intensity, sung in Urdu",
        prompt_zh: "A Pakistani Sufi religious song in Urdu: a strong male lead singer and a chorus, with harmonium, hand drums and loud clapping, building up to an ecstatic peak.",
        takes: [
          { id: "cff18ce5-bd60-416f-943c-27f03fbfc75d", duration: 30.76, bpm: 95.7, key: "Ab major", meter: "4/4", heard: ["song", "male vocals", "plucked string", "percussion", "folk"] },
          { id: "51690406-25f3-405e-8bad-85ab3538799f", duration: 29.84, bpm: 111, key: "Ab major", meter: "4/4", heard: ["song", "male vocals", "tabla", "rabab", "folk", "qawwali", "sad melancholic"] }
        ]
      },
      {
        id: "bollywood",
        name: "Bollywood (filmi)",
        zh: "",
        name_origin: "Bollywood is a blend of Bombay (the old name of Mumbai) and Hollywood. The word appeared around the 1970s and refers to the Hindi-language film industry centered in Mumbai. The songs in these films are called filmi (\"film songs\").",
        one_liner: "Halfway through the movie, the hero suddenly starts singing and dancing in the rain, on a mountaintop or in the middle of the street. That's Bollywood.",
        born: [
          "In 1931, India's first sound film, \"Alam Ara,\" came out, and it already had 7 songs. From then on, singing and dancing became a must in Indian films. Some early films even crammed in more than seventy songs (for example, \"Indrasabha\" in 1932); later films had far fewer songs each.",
          "The most special thing about Bollywood songs is \"playback singing\": the songs are recorded in a studio by professional singers, and the actors on camera only lip-sync. That's why some singers are even more famous than the movie stars."
        ],
        listen_for: [
          { title: "High, sweet female voices", text: "Classic Bollywood female singers often have high, thin, sweet voices with lots of vocal turns." },
          { title: "Indian drums plus a big orchestra", text: "The tabla and dholak play a bouncy rhythm, but behind them there is often a whole row of violins, setting the scene like a Hollywood film score." },
          { title: "Anything goes", text: "Bollywood loves mixing all kinds of styles: the Indian bansuri flute, Western strings, disco, rock, even electronic music can all turn up in the same song." },
          { title: "Written for dancing", text: "Many songs are written for the big song-and-dance scenes in the films, with a lively beat and a catchy chorus that make you want to move." }
        ],
        story: [
          "One of the most famous playback singers is Lata Mangeshkar (1929–2022). She sang for nearly eighty years, recorded songs in more than thirty Indian languages, and in 2001 received India's highest civilian honor, the Bharat Ratna. It is said that Guinness World Records once listed her as the most recorded singer, until she was overtaken by her own younger sister, Asha Bhosle, also a playback singer.",
          "The 1990s were one of the best-selling periods for Bollywood songs. Reportedly, the soundtrack of the 1995 film \"Dilwale Dulhania Le Jayenge\" sold tens of millions of copies, though the numbers given by different sources vary a lot."
        ],
        descendants: "Bollywood songs shaped pop music across South Asia, and they spread around the world with Indian communities abroad. In 2009, Indian composer A. R. Rahman won the Oscar for Best Original Song with \"Jai Ho,\" drawing more attention to Indian film music.",
        vocals: true,
        lyrics: "तेरी आँखों में सपने हैं\nदिल ये मेरा गाता है\nबारिश में हम नाचेंगे\nप्यार का मौसम आता है",
        lyrics_zh: "There are dreams in your eyes, and this heart of mine is singing; we'll dance in the rain, the season of love is coming. (These are original Hindi lyrics written for this demo.)",
        prompt: "Bollywood filmi song, 1990s Hindi film music, playback female singer with high sweet voice, dholak and tabla, string orchestra, bansuri flute, romantic, danceable, sung in Hindi, 110 bpm",
        prompt_zh: "A romantic, danceable 1990s Hindi movie song: a woman with a high, sweet voice, Indian drums, strings and a bamboo flute, at a medium-fast dance tempo.",
        takes: [
          { id: "d6d3dc91-b149-479f-8ae3-b34b37ad8ffe", duration: 30.76, bpm: 109.2, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "disco", "bhajan", "bollywood", "romantic", "1990s"] },
          { id: "5603e495-5fb0-4fcc-8a6b-03951d02df38", duration: 29.6, bpm: 109.3, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "disco", "bhajan", "bollywood", "1990s", "romantic"] }
        ]
      },
      {
        id: "gamelan",
        name: "Gamelan",
        zh: "",
        name_origin: "The word comes from the Javanese gamel, meaning \"to strike with a mallet.\" Gamelan means both a whole set of instruments and the music played on that set.",
        one_liner: "A whole orchestra of bronze instruments weaves a flickering sheet of light out of tinkling notes, and every so often a big gong gently wraps it up.",
        born: [
          "Gamelan comes from Indonesia, mainly the islands of Java and Bali. Relief carvings on the 8th-century Borobudur temple already show instruments similar to today's gamelan, and by the time of the Majapahit kingdom (13th to 16th centuries) the instruments looked much like they do now.",
          "Javanese gamelan is closely tied to the royal courts. The palaces of Yogyakarta and Surakarta both keep sacred gamelan sets that are played at royal ceremonies. Gamelan also often accompanies dance, theater and shadow puppet plays (wayang)."
        ],
        listen_for: [
          { title: "Metal sounds everywhere", text: "The stars are bronze keyed instruments struck with mallets, plus gongs big and small. The sound is bright and rings on for a long time." },
          { title: "The big gong closes the cycle", text: "The music goes around in cycles. When the deepest big gong (gong ageng) goes \"wummm,\" a big cycle has ended." },
          { title: "Layers of fast and slow", text: "Low instruments move slowly while high ones race along, like a clock's hour, minute and second hands all turning together, stacking up into a flickering sound." },
          { title: "Scales unlike the piano's", text: "Javanese gamelan has two scales: slendro, with five notes, and pelog, with seven notes spaced unevenly. So it sounds familiar yet a little \"off,\" which is what makes it so charming." }
        ],
        story: [
          "At the 1889 Paris World's Fair, French composer Claude Debussy heard Javanese gamelan for the first time. According to his biographers, its scales, melodies and layers of sound fascinated him, and they left clear traces in his later works.",
          "In 1977, the American Voyager probes flew into space carrying a \"Golden Record\" meant for aliens. It included a piece of Javanese gamelan, \"Puspawarna\" (\"Kinds of Flowers\"), played by the court orchestra of the Paku Alaman palace in Yogyakarta."
        ],
        descendants: "Gamelan inspired Western composers such as Debussy. In Indonesia, gamelan is still used in ceremonies, dance and shadow puppet plays, and in 2021 it was added to UNESCO's Representative List of the Intangible Cultural Heritage of Humanity. Balinese gamelan, for its part, developed a faster, flashier style.",
        vocals: false,
        prompt: "Javanese gamelan, Indonesia, bronze metallophones and gongs, interlocking shimmering patterns, slow cyclic structure marked by a deep gong, pelog scale, court music, instrumental",
        prompt_zh: "Instrumental Javanese court music from Indonesia: bronze keyed instruments and gongs play shimmering, interlocking patterns in the pelog scale, going around in slow cycles marked by a deep gong. (Note: another listening model judged that these two clips sound like gamelan, with bronze keyed instruments and gongs. But the auto-tagging model labeled them ambient and even tagged a shakuhachi, so the two judgments disagree.)",
        takes: [
          { id: "1e8c2828-2ff1-453c-bc77-0288901b968e", duration: 29.8, bpm: 111.5, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "shakuhachi", "flute", "ambient"] },
          { id: "242b418f-ce79-49fa-9e7b-71cb61188335", duration: 30, bpm: 112.2, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "shakuhachi", "meditation", "ambient"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "gamelan",
          note: "These two clips were given only the single word \"gamelan.\" The analysis model tagged one of them as gamelan and the other as ambient. The two detailed clips above were both tagged only as ambient. To be honest about one more thing: the first time we made the detailed version, one clip came out as pure piano, so we threw it out and made it again. With traditional music that Suno knows less well, the results are very unstable: the same prompt can come out very differently each time.",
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
        name_origin: "\"Jiangnan\" is the region south of the lower Yangtze River, including Shanghai, southern Jiangsu and northern Zhejiang. \"Sizhu\" means \"silk and bamboo\": string instruments and bamboo wind instruments. Put together, it means \"silk-and-bamboo ensemble music of the Jiangnan region.\" According to Chinese Wikipedia, this official name was only settled in the 1950s.",
        one_liner: "Picture an old Shanghai teahouse where a few friends sip tea and play together, the erhu, flute, pipa and yangqin gently winding their melodies around each other.",
        born: [
          "The roots of Jiangnan sizhu go back to folk ensembles of the Ming and Qing dynasties. According to Chinese Wikipedia, it became popular around 1860, and by the end of the Qing it had spread across Jiangsu, Zhejiang and Shanghai.",
          "In the early 20th century, Shanghai became the center of Jiangnan sizhu. Many fans formed amateur \"sizhu clubs\" and met in teahouses to play. It has always been seen as folk music for amateurs, a pastime among friends rather than a show by professional musicians."
        ],
        listen_for: [
          { title: "Silk plus bamboo", text: "The four core instruments are the erhu (a two-string fiddle), the dizi flute (or the xiao, an end-blown flute), the pipa (a plucked lute) and the yangqin (a hammered dulcimer). Sometimes a sheng (mouth organ), a sanxian (three-string lute) and a small clapper drum are added." },
          { title: "Everyone winds around the melody", text: "A common way to describe it: every player plays the same melody, but each adds different ornaments, so together it sounds like several silk threads twisted around one another." },
          { title: "Soft and flowing", text: "The melodies are light, delicate and full of turns, and mostly use the pentatonic scale. It sounds graceful and bright, never noisy." },
          { title: "Like a conversation", text: "The group is small, anywhere from two or three people to a dozen or so. There is no conductor; the players sound like they are talking with each other." }
        ],
        story: [
          "Jiangnan sizhu has a set of key pieces called the \"Eight Great Pieces,\" including \"Sanliu,\" \"Xingjie,\" \"Yunqing,\" \"Huanle Ge\" and \"Zhonghua Liuban.\" Many of them grew out of one old melody, \"Lao Liuban\" (\"Old Six Beats\"): some slow it down, some add more decoration, like different ways of cooking the same dish.",
          "In 1925, the Shanghai music society Datong Yuehui (the Great Unity Music Society) arranged an old pipa piece into an ensemble piece called \"Spring River Flower Moon Night.\" It went on to become one of the best-known pieces of traditional Chinese music."
        ],
        descendants: "In the mid-20th century, Shanghai's silk-and-bamboo ensembles became one of the foundations of the modern Chinese orchestra (a large orchestra of traditional Chinese instruments), and the music entered conservatory courses. In China, Jiangnan sizhu was added to the national list of intangible cultural heritage in 2006.",
        vocals: false,
        prompt: "Jiangnan sizhu, Chinese silk and bamboo ensemble, Shanghai teahouse, erhu, dizi bamboo flute, pipa, yangqin, graceful flowing ornamented melody, pentatonic, light and elegant, instrumental",
        prompt_zh: "Light, elegant Chinese teahouse music with no singing: erhu, bamboo flute, pipa and yangqin play a graceful, flowing five-note melody full of decorations.",
        takes: [
          { id: "0328009b-6627-479a-9bf6-b3b593f13993", duration: 28.76, bpm: 123.7, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "erhu", "guzheng"] },
          { id: "329e74e3-1418-4134-96ba-98b4ef485a2a", duration: 29.56, bpm: 115, key: "D major", meter: "4/4", heard: ["instrumental", "no voice", "erhu", "guzheng", "orchestral"] }
        ]
      },
      {
        id: "nanguan",
        name: "Nanguan",
        zh: "南管",
        name_origin: "In Taiwan it is mostly called Nanguan, while in Fujian and Southeast Asia it is often called Nanyin. Older generations also use names such as Xianguan, Nanyue and Langjun music. The \"nan\" (south) is in contrast to another kind of traditional Taiwanese music, Beiguan (\"bei\" means north): Nanguan is quiet and elegant, while Beiguan is lively and loud.",
        one_liner: "Very slow and very quiet, with single notes stretched out long, like someone from long ago softly sharing a secret in your ear.",
        born: [
          "Nanguan began in Quanzhou, in southern Fujian, as the music of the Southern Min people. The usual story is that its roots go back to the Tang and Song dynasties, so it is often called one of the oldest surviving kinds of Chinese music.",
          "Nanguan came to Taiwan with Southern Min immigrants and has been passed down there for hundreds of years. Tradition says the old Nanguan club Yazheng Zhai in Lukang was founded in the Qianlong reign of the Qing dynasty (around 1749), and some say even earlier. Nanguan later went into decline, then gained new attention in the 1980s. According to records, in 1982 the Nansheng She ensemble of Tainan toured Europe to great praise, setting off a wave of Nanguan fever in Taiwan."
        ],
        listen_for: [
          { title: "Very, very slow", text: "Nanguan is often surprisingly slow. One note can last several beats; the point is to savor each note closely." },
          { title: "A pipa held sideways", text: "The Nanguan pipa is played held sideways on the lap, not upright as usual. Its sound is reserved, never showy." },
          { title: "The soft dongxiao", text: "The dongxiao is an end-blown bamboo flute with a soft, slightly breathy sound. Together with the pipa, sanxian and erxian, it forms the heart of Nanguan." },
          { title: "Clappers keep time", text: "The singer holds wooden clappers (paiban) and gives a \"clack\" on the important beats, helping everyone stay together." }
        ],
        story: [
          "Nanguan's core instruments are called the \"upper four\": the pipa (a plucked lute), the sanxian (a three-string lute), the dongxiao (a bamboo flute) and the erxian (a two-string fiddle), plus the clappers in the singer's hands. The repertoire falls into three groups: zhi (long suites), pu (instrumental pieces with no words) and qu (shorter songs).",
          "Nanguan clubs often hang plaques with phrases such as \"Imperial Guests\" (yuqian qingke), showing that this is refined music. It is said that the Kangxi Emperor of the Qing dynasty also listened to Nanguan. In Taiwan today, besides the old clubs around the island, there are modern groups such as Han Tang Yuefu and Gang-a Tsui Theater that have taken Nanguan to the international stage."
        ],
        descendants: "Nanguan music also influenced Southern Min opera, such as Liyuan opera. In 2009, Nanguan was added under the name \"Nanyin\" to UNESCO's Representative List of the Intangible Cultural Heritage of Humanity. In Taiwan, Nanguan is still passed down in clubs, schools and professional ensembles across the island, and it often works with modern dance and theater.",
        vocals: false,
        prompt: "Nanguan (Nanyin), ancient chamber music of southern Fujian and Taiwan, small acoustic ensemble, sparse plucked pipa leading, dongxiao vertical bamboo flute, wooden clappers marking time, only traditional acoustic instruments, very slow, restrained, dry intimate room recording, instrumental",
        prompt_zh: "Very slow, quiet, ancient chamber music from southern Fujian and Taiwan, played by a small group on traditional acoustic instruments only: a sparse pipa leads, with a bamboo flute and wooden clappers, recorded close up in a small room. (Note: another listening model judged that both clips are only \"somewhat like Nanguan\": you can hear plucked strings, an end-blown flute and something like clappers, but a synthesizer pad hums underneath, and clip 2 also has soft humming, even though the auto-tags say there is no voice. Real Nanguan never uses synthesizers. To hear what Nanguan really sounds like, listen to the landmark recordings below.)",
        takes: [
          { id: "ad452af1-50f1-4642-8a93-7c8fc6d114d9", duration: 30.76, bpm: 119.4, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "flute", "meditation", "ambient", "calm peaceful"] },
          { id: "f25a70ee-2a4a-4f5d-abfa-85fb4e464434", duration: 30.76, bpm: 109.6, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "flute", "erhu", "guzheng", "meditation", "ambient"] }
        ]
      },
      {
        id: "japanese_traditional",
        name: "Japanese traditional music (hōgaku)",
        zh: "邦楽",
        name_origin: "The Japanese call their own traditional music hōgaku, meaning \"music of our own country,\" to set it apart from Western music. Here it mainly means the music for koto (a Japanese zither), shamisen and shakuhachi that developed in the Edo period (1603–1868).",
        one_liner: "The koto plucks a few clear notes, then comes a long silence, and the breathy sound of the shakuhachi blows past like wind, making you slow down.",
        born: [
          "Both the Japanese koto and the shakuhachi came over from China in the 7th and 8th centuries. In the Edo period, these instruments became popular among ordinary people.",
          "The blind musician Yatsuhashi Kengyō (1614–1685) is often called \"the father of modern koto music.\" \"Kengyō\" is a title Japan gave to highly skilled blind musicians. He changed the way the koto was tuned and greatly expanded its repertoire. The famous piece \"Rokudan no Shirabe\" is generally thought to be his work, though some doubt that he really wrote it."
        ],
        listen_for: [
          { title: "The plucked koto", text: "The Japanese koto usually has 13 strings, plucked with picks worn on the fingers. Its sound is crisp, one note ringing at a time." },
          { title: "The shamisen's \"twang\"", text: "The shamisen is a three-string plucked instrument played with a large pick. Its sound is dry and sharp, a bit like knocking." },
          { title: "The shakuhachi's breath", text: "The shakuhachi is an end-blown bamboo flute. Its sound often carries a clear \"whoosh\" of breath, and players sometimes blow it roughly on purpose so it sounds like wind." },
          { title: "Silence is music too", text: "Long gaps are often left between notes. The usual story is that the Japanese use the word \"ma\" for this empty space, and feel it matters as much as the sound." }
        ],
        story: [
          "In the Edo period, the shakuhachi was played only by monks of the Buddhist Fuke sect. Called komusō, they treated playing the shakuhachi as spiritual practice. It is said that the shogunate let them travel freely, and there were rumors at the time that they spied for the shogunate, but this is only legend with no reliable evidence. After the Meiji Restoration the Fuke sect was abolished, and the shakuhachi was banned for a time.",
          "In 1929, blind koto player Michio Miyagi wrote \"Haru no Umi\" (\"The Sea in Spring\"), a duet for koto and shakuhachi. According to records, when French violinist Renée Chemet visited Japan in 1932, she rewrote the shakuhachi part for violin, and the two performed and recorded it together, which carried the piece abroad. Today it is one of the pieces you hear most often at Japanese New Year."
        ],
        descendants: "From the 20th century on, Michio Miyagi and other musicians combined traditional Japanese instruments with Western music. Today the koto, shamisen and shakuhachi often appear in film, anime and game soundtracks and in pop bands, while some people still learn them the old traditional way.",
        vocals: false,
        prompt: "traditional Japanese music, Edo period, koto and shamisen with shakuhachi bamboo flute, sparse plucked notes, long silences, pentatonic in scale, calm, instrumental",
        prompt_zh: "Calm, old-style Japanese instrumental music: a few plucked koto and shamisen notes and a bamboo flute, five-note melodies, and long silences in between.",
        takes: [
          { id: "e18fc1a6-6954-4a76-afd2-b7e537749f61", duration: 29.76, bpm: 64.1, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "guzheng", "shakuhachi", "erhu", "meditation", "ambient"] },
          { id: "b189ef44-b417-48a2-8650-6b7ca427f685", duration: 29.44, bpm: 69.6, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "guzheng", "erhu", "shakuhachi"] }
        ]
      },
      {
        id: "samul_nori",
        name: "Samul nori (사물놀이)",
        zh: "",
        name_origin: "In Korean, samul (\"four things\") means the four instruments, and nori means \"play\" or \"performance.\"",
        one_liner: "Four people, four percussion instruments: thunder, rain, wind and clouds all at once, faster and faster until you can barely breathe.",
        born: [
          "Samul nori is a very young tradition: in February 1978, four young musicians, including Kim Duk-soo (김덕수), performed it for the first time in a small theater in Seoul. The founding members had close ties to the traditional traveling troupes called namsadang; some of them had fathers or teachers who were namsadang performers.",
          "Its source is the \"farmers' music\" of rural Korea (nongak, also called pungmul, 풍물). Farmers' music was festival music that large groups of farmers played outdoors while walking and dancing. Samul nori boiled it down to four people sitting on a stage, so that these old rhythms could be heard in concert halls."
        ],
        listen_for: [
          { title: "The small gong leads", text: "The kkwaenggwari (small gong) has the sharpest, brightest sound. Its \"clang-clang-clang\" acts like a conductor, and the others follow it." },
          { title: "The big gong's long hum", text: "The jing (large gong) isn't struck often, but each hit goes \"wummm\" for a long time, wrapping up the whole rhythm." },
          { title: "Two kinds of drums", text: "The janggu is an hourglass-shaped drum, wide at both ends and narrow in the middle, with a different sound on each side. The buk (barrel drum) has a deep sound and is the foundation of the whole group." },
          { title: "Faster and faster", text: "A rhythm section often starts slowly and keeps speeding up until it is very fast, then everyone stops together at the peak." }
        ],
        story: [
          "The usual story is that each of the four instruments stands for a kind of weather: the small gong is thunder, the large gong is wind, the janggu is rain and the barrel drum is clouds. Different sources tell it a bit differently, though, so just treat it as a picture to help you remember.",
          "There is also a yin-yang version: the janggu and barrel drum, made of leather, stand for \"earth,\" while the metal large and small gongs stand for \"heaven.\" When all four play together, it is like all the sounds between heaven and earth ringing out at once."
        ],
        descendants: "Samul nori quickly spread across South Korea and toured abroad, and later worked with orchestras and jazz bands. Reportedly, some middle schools in South Korea have even put it into music class. It also brought the original farmers' music back to young people's attention.",
        vocals: false,
        prompt: "samul nori, Korean traditional percussion quartet, kkwaenggwari small gong, jing large gong, janggu hourglass drum, buk barrel drum, accelerating intense rhythms, energetic, percussion only, instrumental",
        prompt_zh: "Four Korean percussion players with two gongs and two drums, and nothing else, playing fierce, energetic rhythms that keep speeding up.",
        takes: [
          { id: "5e8fc38b-32a5-4df3-8aab-8a643eabe5eb", duration: 29.8, bpm: 142.1, key: "Bb minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion", "techno"] },
          { id: "0030ace5-8613-4c0e-894c-e0c0bb12e6c5", duration: 29.96, bpm: 108.4, key: "D minor", meter: "4/4", heard: ["instrumental", "no voice", "percussion"] }
        ]
      },
      {
        id: "arabic_maqam",
        name: "Arabic maqam music",
        zh: "مقام",
        name_origin: "Maqam (plural maqamat) is the melodic system of Arabic music. Here, \"Arabic maqam music\" means Arabic art music built around the maqam. Note that it is different from the muqam of the Uyghur people in Xinjiang, China, which is a separate tradition.",
        one_liner: "An oud first plays freely, its melody full of bending notes; then a hand drum and other instruments join in, like a long late-night talk in Cairo.",
        born: [
          "Maqam is the melodic system of Arabic art music, used across the Arab world in the Middle East and North Africa. Each maqam sets which notes to use and how the melody develops, and each is often said to carry a different mood. For example, people often describe Rast as proud and strong, and Bayati as lively and joyful. But this is only tradition; no research has shown that everyone feels the same thing when they hear them.",
          "The main instrument, the oud, has a very long history. The European lute developed from the oud of the medieval Islamic world, and the English word \"lute\" reportedly comes from the Arabic al-ʿūd. In the 20th century, through records, radio and film, Cairo became a major center of Arabic music."
        ],
        listen_for: [
          { title: "A solo comes first", text: "It often opens with a taqsim (an improvised instrumental solo) with no fixed beat, in which the player slowly shows off the flavor of the maqam." },
          { title: "Notes in the cracks between keys", text: "The melody has quarter tones that a piano can't play. They sound like notes \"stuck in between,\" with a special bending feel." },
          { title: "The fretless oud", text: "The oud is shaped like a pear cut in half. Its neck has no frets, so notes can slide around, and its sound is warm and deep." },
          { title: "Hand drum, qanun and ney", text: "The darbuka drum plays the \"dum, tek\" rhythm. The qanun is a many-stringed instrument laid flat on the lap and plucked with the fingernails. The ney is a reed flute blown at an angle, with a breathy sound." }
        ],
        story: [
          "Egyptian singer Umm Kulthum (1904–1975) is one of the most beloved singers in the Arab world. Starting in 1934, she gave a live radio concert on the first Thursday night of every month, for about forty years. Her songs often grew longer and longer live; different live versions of one song, for example, range from 45 to 90 minutes. So a three- or four-hour concert often had only two or three songs.",
          "Reportedly, about 4 million people attended her funeral when she died in 1975. It has been described as one of the largest gatherings in Egyptian history."
        ],
        descendants: "Maqam is still the foundation of Arabic pop songs, religious chanting and film music today. Arabic rhythms such as maqsum also often turn up in belly-dance music. Neighboring regions such as Turkey and Iran have similar systems of their own.",
        vocals: false,
        prompt: "Arabic classical music, solo oud taqsim improvisation in a maqam with quarter tones, then joined by darbuka drum, qanun and ney flute, ornamented, Cairo, instrumental",
        prompt_zh: "An oud improvises alone in an Arabic mode with in-between notes, then a hand drum, a zither and a reed flute join in; a richly decorated instrumental with a Cairo feel.",
        takes: [
          { id: "36781edc-1368-466a-a0aa-6c1a63b24066", duration: 30.76, bpm: 132, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "oud"] },
          { id: "2fc6297c-edfa-4eb9-ad08-ce4669f25c84", duration: 29.6, bpm: 67.8, key: "G minor", meter: "4/4", heard: ["solo instrument", "no voice", "flute"] }
        ]
      },
      {
        id: "persian_classical",
        name: "Persian classical music",
        zh: "",
        name_origin: "Persia is the old name of Iran: until 1935, Iran was known internationally as Persia. This music is also called Iranian traditional music.",
        one_liner: "Like reciting a sad old poem, the melody sighs line by line, while the santur lightly taps out sounds like splashing water beside it.",
        born: [
          "Persian classical music comes from Iran. At its heart is a traditional repertoire called the radif: several hundred short melodies (gushe), sorted into seven main groups called dastgah (big musical families, each with its own scale and mood).",
          "The radif took shape around the 19th century, during Iran's Qajar dynasty. One of the oldest versions still in use today comes from Mirza Abdollah, a tar master of that time. Traditionally, the radif was passed by mouth from teacher to student, line by line, and students needed many years to learn it by heart."
        ],
        listen_for: [
          { title: "A free opening", text: "It often starts with a passage with no fixed beat. The melody is like reciting a poem or sighing, stretched out as long as the player likes." },
          { title: "The plucked tar", text: "The tar is a long-necked plucked string instrument with a bright, trembling sound. It is often the star." },
          { title: "The splashing santur", text: "The santur is a trapezoid-shaped string instrument struck with two thin little hammers. It sounds like splashing water or little bells. One view is that the Chinese yangqin may have come from this kind of instrument, but the yangqin's origin is still debated." },
          { title: "The tombak drum", text: "The tombak is a goblet-shaped drum, played with the fingers to make lots of fine, varied rhythms." }
        ],
        story: [
          "Persian classical music is very closely tied to poetry. Singers often sing poems by the 13th- and 14th-century Persian poets Rumi and Hafez, which is why it often sounds thoughtful and sad.",
          "Even though there is a fixed repertoire, most of a performance is improvised: musicians pick melodies from the radif based on their mood in the moment and the audience's reaction, and put them together into new music. In 2009, the radif was added to UNESCO's Representative List of the Intangible Cultural Heritage of Humanity."
        ],
        descendants: "Persian classical music is closely related to the music of nearby regions; Azerbaijani mugham, for example, has much in common with it. It is still passed down today in Iran and in Iranian communities around the world, and often works together with Western classical music and jazz.",
        vocals: false,
        prompt: "Persian classical music, Iran, tar lute and santur hammered dulcimer, tombak drum, ney flute, ornamented melancholic melody in a dastgah, free-rhythm opening, contemplative, instrumental",
        prompt_zh: "Thoughtful Iranian instrumental music: a plucked lute, a hammered zither, a hand drum and a reed flute play a sad, highly decorated melody in a Persian mode, opening with no steady beat.",
        takes: [
          { id: "91c03cbd-060f-424b-bbe2-10f4de2f2555", duration: 28.76, bpm: 77.2, key: "G minor", meter: "3/4", heard: ["instrumental", "no voice", "plucked string", "woodwind"] },
          { id: "f8ffd5d3-70f9-43bf-9c04-f30e3f4f87c3", duration: 29.56, bpm: 135.3, key: "G minor", meter: "3/4", heard: ["solo instrument", "no voice", "flute"] }
        ]
      },
      {
        id: "tuvan_throat_singing",
        name: "Tuvan throat singing (khöömei)",
        zh: "",
        name_origin: "Khöömei is a Tuvan word for this way of singing, which is also called throat singing or overtone singing. Tuva is a republic of Russia, north of Mongolia; Mongolia has khöömei too.",
        one_liner: "One person sings two sounds at once: a deep hum below, and a whistle-like high note floating on top.",
        born: [
          "Khöömei comes from the grasslands and mountains around Tuva, where people traditionally lived by herding animals. Nobody has an exact record of how old it is; we only know it has been passed down by mouth from generation to generation.",
          "The secret of khöömei is overtones: the singer first sings a low note, then changes the shape of the mouth, tongue and lips to pick out the high notes hidden inside it, turning them into a melody you can hear."
        ],
        listen_for: [
          { title: "One person, two voices", text: "Listen closely: the deep hum stays the same the whole time, but above it a high, whistling line is moving." },
          { title: "Three common styles", text: "Khöömei is softer; sygyt has a very sharp, bright high note, like a flute or a whistle; kargyraa is very deep, like a growl." },
          { title: "Copying nature", text: "Some styles are often described as sounding like birdsong or a flowing stream, or even like the bouncing rhythm of riding a horse." },
          { title: "Horsehead fiddle backing", text: "It is often accompanied by the igil, a two-string bowed instrument with a horse's head carved at the top. Its strings and bow are traditionally made of horsetail hair." }
        ],
        story: [
          "Nobel Prize-winning American physicist Richard Feynman became fascinated with Tuva in the 1980s and always wanted to go there, but in the end he never made it. In 1988, the BBC in Britain made this story into a documentary.",
          "The 1999 documentary \"Genghis Blues\" tells of a blind American blues singer who heard khöömei on the radio, taught himself, and then really went to Tuva to take part in the local throat-singing contest. The film was nominated for the Oscar for Best Documentary, and it let many people hear this amazing way of singing for the first time."
        ],
        descendants: "The group Huun-Huur-Tu, formed in 1992, took Tuvan khöömei around the world, and according to their descriptions they have also worked with American rock musician Frank Zappa, the string quartet Kronos Quartet and others. Today some bands also mix khöömei with rock, metal and electronic music.",
        vocals: true,
        lyrics: "[Wordless khoomei throat singing]\nOo-oo-ee-oo, ee-oo-oo-ee\nOo-oo-ee-oo, ee-oo-oo-ee",
        lyrics_zh: "",
        prompt: "Tuvan throat singing, khoomei overtone singing, deep droning male voice with whistling high harmonics above it, igil horsehead fiddle, galloping horse rhythm, steppe, Central Asia",
        prompt_zh: "Throat singing from the Central Asian steppe: a deep, humming male voice with whistle-like high notes above it, a horsehead fiddle, and a rhythm like a galloping horse. (Note: another listening model judged that both clips have overtone throat singing, but the backing is hand drums and a flute-like sound, not the igil we asked for; and this is an AI imitation, not a real Tuvan singer. The auto-tagging model labeled clip 1 as having no voice and clip 2 as a female voice, which disagrees with the listening model.)",
        takes: [
          { id: "1fe55f01-2ed8-4461-b47e-76ad18e18fde", duration: 29.6, bpm: 108.6, key: "Bb minor", meter: "4/4", heard: ["instrumental", "no voice", "techno"] },
          { id: "7a8e4312-942b-49a6-8b0d-5e7325056787", duration: 30.76, bpm: 89, key: "C minor", meter: "4/4", heard: ["song", "female vocals", "shakuhachi", "techno"] }
        ]
      }
    ],
    pairs: [
      { a: "nanguan", b: "jiangnan_sizhu", difference: "Both are Chinese silk-and-bamboo music, and both have the pipa and bamboo wind instruments. Pay attention to the speed and the mood. Nanguan is very slow and very quiet, with long, stretched-out notes; its pipa is held sideways with a reserved sound, alongside the dongxiao flute and clappers. Jiangnan sizhu is light and flowing; the erhu, flute and yangqin wind their melodies around each other with lots of decoration, more like a lively get-together among friends." },
      { a: "hindustani", b: "qawwali", difference: "Both use ragas and both have the tabla. Listen for singing and clapping. The Hindustani classical music here is an instrumental solo: a sitar improvises over the tanpura's drone. Qawwali is religious song: a lead singer leads a chorus, with harmonium and strong, tight clapping, getting more and more fiery." },
      { a: "arabic_maqam", b: "persian_classical", difference: "Both have notes a piano can't play, and both care a lot about improvisation and ornaments. Pay attention to the instruments. The Arabic side centers on the fretless oud, often joined by the qanun and the darbuka drum with its \"dum, tek\" rhythm. On the Persian side, the stars are the tar and the hammered santur, which sounds like splashing water, and the mood is often more like reciting a sad poem." },
      { a: "gamelan", b: "samul_nori", difference: "Both have gongs, and both are played by a group. But gamelan is mostly tuned metal keyed instruments: it has a melody, its sound is shimmering and soft, and it goes around in cycles with a big gong marking the sections. Samul nori has only four percussion instruments and no melody; it is loud and punchy, and often speeds up all the way to very fast." },
      { a: "bollywood", b: "hindustani", difference: "Both come from India, and both may use the tabla. But Bollywood film songs are pop songs: they have singers, catchy choruses and often a big orchestra, they are short, and they are written for song-and-dance scenes in films. Hindustani classical music can go on for a long time, growing by improvisation from a slow introduction with no beat, and the focus is on the raga itself." }
    ]
  }
;
