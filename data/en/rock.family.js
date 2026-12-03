// Rock family data for the genre listening guide (index.html renders whatever is in window.FAMILIES).
// Drafted 2026-12-02 by a research agent for junior-high readers (no music background); facts were
// web-checked, and claims resting on one source or on oral history are worded as "reportedly" / "the usual story is".
// English edition translated from data/zh/rock.family.js.
// `takes`, `compare.note`, `compare.takes` and `rhythms[].clips` hold placeholders (__TAKES__ / __NOTE__ /
// __LOOP__) that a script fills in later with the generated Suno clips and their analysis.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
(window.FAMILIES = window.FAMILIES || {}).rock =
  {
    id: "rock",
    name: "Rock",
    en: "Rock",
    tagline: "Young people's music of electric guitars, drums and singing out loud",
    intro: [
      "Rock is a big family of music. What its members share: they are usually played by a small band, the star is the plugged-in electric guitar, backed by an electric bass and a drum kit. The sound is direct and loud, and it often carries the energy and defiance of young people.",
      "The story starts in 1950s America. Back then, Black rhythm and blues (R&B for short: Black pop music with a strong beat, made for dancing) mixed with white country music, and rock and roll grew out of it. Singers like Elvis Presley and Chuck Berry drove teenagers all over America wild.",
      "In the 1960s, rock spread in two directions. In California, some musicians soaked the electric guitar in echo and made surf music. In Britain, bands like The Beatles learned American rock, reshaped it, and in 1964 became huge back in America. This is called the \"British Invasion.\" Then bands began experimenting in the recording studio, and psychedelic rock was born.",
      "In the 1970s, rock kept growing. Some bands turned the guitars up even louder, which became hard rock. Others wrote long, complicated pieces like symphonies: progressive rock. Some young people felt all of this was too showy, so they fought back with punk rock: three chords, fast and noisy. Later, others made punk colder and more experimental, and that became post-punk.",
      "In the early 1990s, grunge from Seattle took an underground band to No. 1 on the charts. In the 2000s, young bands from New York and Britain started a new wave of indie rock. The ten genres on this page are ten branches of this family tree."
    ],
    terms: [
      { term: "electric guitar & amplifier", zh: "", explain: "An electric guitar on its own is very quiet. It has to be plugged into an amplifier (amp for short) to get loud. The amp is like the guitar's loudspeaker, and most of the sound of rock comes out of it." },
      { term: "distortion", zh: "a rough, fuzzy guitar sound", explain: "Push the volume of an amp or effects pedal until it \"breaks up,\" and the guitar sounds rough, gritty and growling. It started as a \"broken\" sound, but it became rock's most famous sound." },
      { term: "riff", zh: "a short repeated guitar phrase", explain: "A short, catchy guitar tune that repeats again and again. You can usually name the song from it right away. It is like the song's catchphrase." },
      { term: "power chord", zh: "a simple two- or three-note chord", explain: "A simple chord made of only two or three notes, easy for the fingers. With distortion it sounds thick and strong without turning muddy, so hard rock and punk love it." },
      { term: "drum kit", zh: "a full set of drums", explain: "The whole set of drums one drummer plays at once. The three most important parts: the bass drum played with the foot (kick, \"boom\"), the sharp snare drum (\"clap\"), and the hi-hat, two small cymbals stacked together (\"tss, tss\")." },
      { term: "backbeat", zh: "accents on beats 2 and 4", explain: "Hitting the snare's \"clap\" hard on beats 2 and 4. When you clap along to a rock song, you naturally clap on these two beats. That is the backbeat, the backbone of the rock rhythm." },
      { term: "12-bar blues", zh: "a 12-bar song pattern", explain: "A song structure that comes from the blues: each section is exactly 12 bars long, the chords change in a fixed order, and after one section it starts again from the top. Many early rock songs were written with this \"formula.\"" },
      { term: "reverb", zh: "an echo effect", explain: "It makes a sound seem like it is in a big bathroom or a cave: the sound rings on (\"hmmm…\") for a moment before fading. Surf music soaks the guitar in lots of reverb." },
      { term: "solo", zh: "", explain: "In the middle of a song, one player (usually the guitarist) steps forward to play a section alone and show off their skills, while the others move into the background and accompany." },
      { term: "verse & chorus", zh: "", explain: "The verse tells the story, with different lyrics each time. The chorus is the catchiest part, repeated the most, the one everyone sings along to." },
      { term: "time signature", zh: "how many beats per bar", explain: "It tells you how many beats are in each bar. Most rock is in 4/4, so you can keep counting \"one, two, three, four.\" In 7/8, counting feels a little bumpy, as if half a beat is missing." },
      { term: "DIY", zh: "do it yourself", explain: "Short for Do It Yourself. It means not waiting for big record companies: you form your own band, record yourself, and print your own records and magazines. This is a key idea in punk and indie rock." }
    ],
    lanes: [
      { id: "blues_rnb", label: "Blues / R&B", start: 1940, parent: null },
      { id: "rock_and_roll", label: "Rock and Roll", start: 1951, parent: "blues_rnb" },
      { id: "surf_rock", label: "Surf Rock", start: 1961, parent: "rock_and_roll" },
      { id: "garage_rock", label: "Garage Rock", start: 1963, parent: "rock_and_roll" },
      { id: "british_invasion", label: "British Invasion", start: 1964, parent: "rock_and_roll" },
      { id: "hard_rock", label: "Hard Rock", start: 1964, parent: "british_invasion" },
      { id: "psychedelic_rock", label: "Psychedelic Rock", start: 1965, parent: "british_invasion" },
      { id: "progressive_rock", label: "Progressive Rock", start: 1967, parent: "psychedelic_rock" },
      { id: "punk_rock", label: "Punk Rock", start: 1974, parent: "garage_rock" },
      { id: "post_punk", label: "Post-Punk", start: 1977, parent: "punk_rock" },
      { id: "indie_rock", label: "Indie Rock", start: 1980, parent: "post_punk" },
      { id: "grunge", label: "Grunge", start: 1985, parent: "punk_rock" }
    ],
    timeline: [
      { year: 1951, lane: "rock_and_roll", title: "\"Rocket 88\"", text: "Jackie Brenston and Ike Turner's band record \"Rocket 88\" in Memphis, produced by Sam Phillips. It is often called \"one of the first rock records,\" but people still argue about which song was really the first." },
      { year: 1954, lane: "rock_and_roll", title: "Elvis's first record", text: "Nineteen-year-old Elvis Presley records \"That's All Right\" at Sun Records in Memphis. He later becomes the first rock superstar." },
      { year: 1955, lane: "rock_and_roll", title: "Rock hits No. 1 for the first time", text: "Bill Haley & His Comets' \"Rock Around the Clock\" is used as the theme song of the movie Blackboard Jungle. On July 9 it reaches No. 1 on the Billboard sales chart and stays there for 8 weeks. It is the first rock song to top the US pop chart." },
      { year: 1962, lane: "surf_rock", title: "\"Misirlou\"", text: "Dick Dale, called \"the King of the Surf Guitar,\" releases \"Misirlou.\" This piece, based on an Eastern Mediterranean folk song, became a hit again thanks to the 1994 movie Pulp Fiction." },
      { year: 1964, lane: "british_invasion", title: "The Beatles on American TV", text: "On February 9, The Beatles appear on American TV for the first time, on The Ed Sullivan Show. About 73 million people are estimated to have watched. In early April the same year, they hold all of the top five spots on the Billboard Hot 100 singles chart." },
      { year: 1964, lane: "hard_rock", title: "The slashed amp", text: "British band The Kinks release \"You Really Got Me.\" Guitarist Dave Davies slashed his amp's speaker with a razor blade to get a rough, distorted guitar sound. The song is often seen as one of the ancestors of hard rock, and even of heavy metal." },
      { year: 1967, lane: "psychedelic_rock", title: "The Summer of Love and Sgt. Pepper", text: "The Beatles release Sgt. Pepper's Lonely Hearts Club Band, an album full of studio experiments. That same summer, huge numbers of young people pour into San Francisco. This summer is called the \"Summer of Love.\"" },
      { year: 1969, lane: "progressive_rock", title: "Where progressive rock begins", text: "British band King Crimson release their first album, In the Court of the Crimson King. It uses a lot of Mellotron (a keyboard that plays back prerecorded string sounds) and is often treated as the starting point of progressive rock." },
      { year: 1971, lane: "hard_rock", title: "Smoke over the lake", text: "On December 4, a casino in Montreux, Switzerland, catches fire during a concert. British band Deep Purple happen to be nearby. They watch the smoke drift across Lake Geneva and write \"Smoke on the Water.\" Its guitar riff becomes one of the most famous riffs ever." },
      { year: 1973, lane: "progressive_rock", title: "The album that wouldn't leave the chart", text: "Pink Floyd release The Dark Side of the Moon. It once stayed on the US Billboard 200 album chart without a break for about 11 years (1976 to 1988). Counting all its time on and off the chart, it has spent nearly 1,000 weeks there, the longest run in the chart's history." },
      { year: 1976, lane: "punk_rock", title: "The Ramones' first album", text: "New York band the Ramones release their first album in April. The songs are short and fast, most only about two minutes long, and they set the basic shape of punk." },
      { year: 1977, lane: "punk_rock", title: "Punk explodes in Britain", text: "In the year of the Queen's 25th anniversary on the throne, the Sex Pistols release \"God Save the Queen,\" which mocks the royal family. The BBC bans it, yet it climbs to No. 2 on the official UK singles chart. That year, punk becomes a national talking point in Britain." },
      { year: 1979, lane: "post_punk", title: "Unknown Pleasures", text: "Manchester band Joy Division release their first album, Unknown Pleasures. Its cold sound and bass melodies that lead the way make it a classic of post-punk." },
      { year: 1992, lane: "grunge", title: "Knocking Michael Jackson off the top", text: "In January, Nirvana's album Nevermind pushes Michael Jackson's Dangerous out of No. 1 on the Billboard 200. An underground band from Seattle at the top of the chart marks grunge's breakthrough into the mainstream." },
      { year: 2001, lane: "indie_rock", title: "Is This It", text: "New York band The Strokes release their first album, Is This It, and British music magazine NME gives it a perfect score. It kicks off the 2000s \"garage rock revival\" and influences later bands such as Arctic Monkeys." },
      { year: 2021, lane: "hard_rock", title: "Rock wins Eurovision", text: "Italian rock band Måneskin win Eurovision (the Eurovision Song Contest) with \"Zitti e buoni.\" It is the first rock song to win since 2006, and it makes many young people notice rock bands again." }
    ],
    rhythms_heading: "First, meet 4 rhythms and sounds",
    rhythms_note: "The sound of rock rests mainly on two things: the rhythm of the drum kit and the sound of the electric guitar. Below are two drum rhythms and two guitar sounds. Get to know them first, and the genres after them will be easier to tell apart.",
    rhythms: [
      {
        id: "rock_beat",
        term: "rock beat",
        zh: "the basic rock drum beat",
        meaning: "The bass drum hits on beats 1 and 3, the snare on beats 2 and 4, and the hi-hat goes \"tss\" every half beat. It sounds like \"boom, clap, boom, clap.\" Almost every rock song is built from variations of this beat.",
        pattern: { bpm: 120, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x......." }, caption: "The bass drum at the bottom lands on beats 1 and 3, the snare in the middle lands on beats 2 and 4 (this is the backbeat), and the hi-hat at the top plays evenly all the way through." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["b297625b-0fd0-40bf-8c8c-09b597ec7e86", "8de42b0b-ff15-49dd-aa0e-48449a78f953"]
      },
      {
        id: "power_chords",
        term: "power chords",
        zh: "thick, simple guitar chords",
        meaning: "This clip has only distorted electric guitar, no drums. Listen to the guitar: it is not clear single notes, but a thick, rough \"vroom\" like a roaring engine. That is power chords plus distortion. Hard rock, punk and grunge all lean on this sound to carry a whole song.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["790a2e86-3377-48f9-9e69-849d67b2a236", "2784ee23-376d-4fc0-985e-fbebfc426ef9"]
      },
      {
        id: "punk_beat",
        term: "punk beat",
        zh: "a fast, nonstop beat",
        meaning: "The skeleton is about the same as the basic rock beat, but much faster, around 180 beats per minute. It hardly stops or changes from start to finish, it just charges ahead. Simple, fast and strong: that is the feeling punk wants.",
        pattern: { bpm: 180, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.........x....." }, caption: "This is one common way to play punk: the snare is still on beats 2 and 4, and the bass drum hits on beat 1 and on the second half of beat 3. The grid doesn't look busy, but the speed is 180 BPM, half again as fast as the basic rock beat above." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["dd8f08f6-030c-4b3d-85ba-3d00004d2de0", "42d01162-d354-41a3-962a-1ac9ec3665fa"]
      },
      {
        id: "jangle_guitar",
        term: "jangle guitar",
        zh: "bright, ringing guitar",
        meaning: "This clip has only a clean (not distorted) 12-string electric guitar. On a 12-string guitar, every note is played on two strings at once, so the sound is especially bright, like a bunch of jingling bells. In 1964 The Beatles' George Harrison played this kind of guitar in the movie A Hard Day's Night. American band The Byrds saw it and started using one too. It later became the signature sound of the 1960s and of indie rock.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["a6ff2d83-197e-4159-a197-892307440f07", "599dd068-2b58-4e27-9e4b-3276012769a1"]
      }
    ],
    genres: [
      {
        id: "rock_and_roll",
        name: "Rock and Roll",
        zh: "",
        name_origin: "Watch out for two names that sound alike: on this page, \"rock and roll\" means only the 1950s dance music of piano, guitar and a strong backbeat, while \"rock\" means the whole family it grew into. The words \"rock\" and \"roll\" were already used on earlier Black gospel and blues records. From 1951, Cleveland radio DJ Alan Freed used the term heavily for this music, and that made it catch on.",
        one_liner: "Pounding piano, ringing guitar and a snare hit hard on the backbeat gave 1950s teenagers \"their own music\" for the first time.",
        born: [
          "Rock and roll was born in America in the late 1940s and early 1950s, and its roots are generally thought to be in the American South. It mixed Black rhythm and blues with white country music, with a stronger beat that was better for dancing.",
          "In 1954, Elvis Presley recorded his first record at Sun Records in Memphis, and he later became the first rock superstar. Black singer and guitarist Chuck Berry wrote songs like \"Johnny B. Goode\" (1958), and his guitar intros influenced countless later guitarists."
        ],
        listen_for: [
          { title: "A hard backbeat", text: "The snare hits hard on beats 2 and 4, so you can't help clapping and dancing." },
          { title: "Ringing electric guitar", text: "The electric guitar is bright and a little bouncy, without the thick distortion that came later." },
          { title: "Pounding piano", text: "The piano often hammers chords fast or sweeps down from the high notes. Very lively." },
          { title: "Slapped double bass", text: "The bass player often uses an upright double bass, slapping the strings against the body while playing to make a \"clack-clack\" sound (slap bass)." }
        ],
        story: [
          "When \"Rock Around the Clock\" first came out in 1954, it didn't sell very well and was seen as a flop.",
          "In 1955, the movie Blackboard Jungle used it as its opening song. As soon as the movie came out, the song suddenly took off. In July it reached No. 1 on the Billboard sales chart, the first rock song to top the US pop chart. One movie let teenagers all over America hear rock together."
        ],
        descendants: "Rock and roll is the source of the whole rock family. It traveled to Britain and raised The Beatles' generation of bands. In California, it grew into surf music. Later, hard rock and punk both copied its simple, direct, high-energy feel.",
        bpm_range: [140, 190],
        vocals: true,
        lyrics: "Well, the drummer's got a hammer and the piano's got a grin\nSaturday is coming, let the party begin\nMy old shoes are tapping on the hardwood floor\nCome on, pretty mama, let's go one time more",
        lyrics_zh: "",
        prompt: "1950s rock and roll, twangy electric guitar, pounding piano, slap upright bass, strong backbeat, energetic young male vocal, 12-bar form, 165 bpm",
        prompt_zh: "This asks for lively 1950s dance music: a bright, bouncy guitar, hammering piano, a slapped double bass and a hard backbeat, with an energetic young man singing a 12-bar blues at 165 beats per minute.",
        takes: [
          { id: "5f808a80-3995-4464-ad7e-2c61058ce614", duration: 30.76, bpm: 170, key: "C major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "blues", "1950s"] },
          { id: "f7ec715d-e845-4653-9394-1ffa5fdcab0d", duration: 29.88, bpm: 171.2, key: "E major", meter: "4/4", heard: ["song", "male vocals", "guitar", "harmonica", "blues", "rock", "surf rock"] }
        ]
      },
      {
        id: "surf_rock",
        name: "Surf Rock",
        zh: "",
        name_origin: "The name comes from surfing: this music was born in the beach culture of Southern California, many of its listeners were young surfers, and some say its guitar sound imitates waves rolling in.",
        one_liner: "The electric guitar sounds soaked in seawater, humming with echo, and it picks so fast that the notes roll in like wave after wave.",
        born: [
          "Surf music was born in Southern California in the late 1950s and early 1960s. It was most popular from about 1962 to 1964.",
          "The pioneer was guitarist Dick Dale and his band, The Del-Tones. They played at the Rendezvous Ballroom by the beach in Balboa, California, and drew thousands of young people every time. Dick Dale played so loud that he often blew out his amps. Reportedly, this is why he worked with amp maker Leo Fender to improve the equipment."
        ],
        listen_for: [
          { title: "Wet echo", text: "The guitar is soaked in lots of reverb. Every note trails a \"hmmm…\" echo, as if it were underwater." },
          { title: "Lightning-fast picking", text: "The guitarist picks the same note back and forth very fast, making a \"da-da-da-da-da\" sound that runs together. This is called tremolo picking." },
          { title: "Often no singing", text: "The most typical surf music is instrumental: the guitar is the lead singer. Another branch, like The Beach Boys, adds lots of group vocal harmonies." },
          { title: "Drums that charge ahead", text: "The drums are fast and powerful, like a surfboard racing down a wave." }
        ],
        story: [
          "Dick Dale's most famous piece, \"Misirlou\" (1962), is actually an old folk song that had been around for a long time in Greece, Turkey and the Arab world. Dick Dale's family was of Lebanese descent, and he said that as a child he heard his uncle play the tune on the oud, a Middle Eastern instrument.",
          "He turned the folk song into a fast, fierce electric guitar version, and it became the classic surf piece. More than thirty years later, director Quentin Tarantino used it to open his 1994 movie Pulp Fiction, and a new generation got to know the song."
        ],
        descendants: "After the British Invasion of 1964, the surf music craze quickly faded. But its echo-soaked guitar sound didn't disappear. It was later often used in movie soundtracks, and it also influenced some punk and indie rock bands.",
        bpm_range: [150, 180],
        vocals: false,
        prompt: "surf rock, early 1960s California, instrumental, twangy electric guitar drenched in spring reverb, fast tremolo picking, driving drums, 170 bpm",
        prompt_zh: "This asks for an early-1960s California surf instrumental: a bright guitar drenched in spring reverb (an echo made by a metal spring inside the amp), very fast picking and pushing drums at 170 beats per minute. (Note: we asked for no vocals, but the analysis model heard a male voice in clip 1, so Suno added singing on its own. Only clip 2 is a true instrumental with no vocals.)",
        takes: [
          { id: "f6a28480-8f02-4769-8707-c51bfadd56bb", duration: 30.76, bpm: 174.9, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "surf rock"] },
          { id: "83f6c92b-3676-4c6d-86dc-118f9abed0ff", duration: 29.56, bpm: 171.4, key: "E major", meter: "4/4", heard: ["instrumental", "no voice", "plucked string", "surf rock"] }
        ]
      },
      {
        id: "british_invasion",
        name: "British Invasion",
        zh: "",
        name_origin: "\"British Invasion\" is not really the name of a genre. It is the name of a historical event: in the mid-1960s, a large group of British bands suddenly became huge in America, as if Britain had \"invaded\" the American charts. At the time, the British called the music these bands played beat music.",
        one_liner: "Ringing guitars, several voices singing in harmony, and happy, catchy tunes, like a group of British boys singing you a love song.",
        born: [
          "In the late 1950s, young people in Britain grew up listening to American rock and roll and R&B records. In cities like Liverpool and London they formed lots of bands, learned to play and sing these American songs, and slowly began writing their own.",
          "The biggest of them was The Beatles from Liverpool. After they became huge in America in 1964, other British bands such as The Rolling Stones, The Kinks, The Who and The Animals reached the American charts one after another."
        ],
        listen_for: [
          { title: "Ringing guitars", text: "The electric guitars sound clean and bright. Two guitars often weave around each other, with a jingling sound." },
          { title: "Several people singing", text: "The band members sing close harmonies together, or one person sings while the others answer \"yeah, yeah\" in the background." },
          { title: "A bass that sings", text: "The bass doesn't just keep the beat down low with a \"dum, dum.\" It also plays little melodies of its own." },
          { title: "Short love songs", text: "Songs are usually only two or three minutes long. Most are about having a crush on someone, and you can sing the chorus after hearing it once." }
        ],
        story: [
          "On February 9, 1964, The Beatles appeared on American TV for the first time, on The Ed Sullivan Show. About 73 million people are estimated to have been watching that night, one of the most-watched programs in American TV history at the time.",
          "In the months that followed, America was swept up in \"Beatlemania.\" By early April, they held all of the top five spots on the Billboard Hot 100 singles chart, the first time any artist had done this."
        ],
        descendants: "The British Invasion inspired young Americans to form bands too, which grew into rough garage rock, later an ancestor of punk. The British bands themselves kept changing: The Beatles moved toward psychedelic rock, while the loud guitars of The Kinks and The Who led to hard rock.",
        bpm_range: [120, 160],
        vocals: true,
        lyrics: "Hey girl, I saw you on the bus today\nYeah, yeah, you smiled and looked away\nWon't you come along and walk with me\nI'll be as happy as a boy can be",
        lyrics_zh: "",
        prompt: "1960s British Invasion, beat music, jangly electric guitars, close vocal harmonies, tambourine, melodic bass, catchy, upbeat, young male vocals with British accent, 135 bpm",
        prompt_zh: "This asks for a cheerful, catchy 1960s British band song: ringing guitars, tambourine, a tuneful bass and young men singing close harmonies with British accents, at 135 beats per minute.",
        takes: [
          { id: "218dd487-24c8-4661-bf1f-e22c7111989b", duration: 30.76, bpm: 135.1, key: "A major", meter: "4/4", heard: ["song", "male vocals", "plucked string", "pop"] },
          { id: "86b7eb6e-7cd2-4bb8-a2ae-b53a90f6eb61", duration: 29.92, bpm: 135.8, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "pop"] }
        ]
      },
      {
        id: "psychedelic_rock",
        name: "Psychedelic Rock",
        zh: "",
        name_origin: "The English word \"psychedelic\" was made up in the 1950s by a psychiatrist, Humphry Osmond. It originally meant \"making what is in the mind visible,\" and it was first used to describe certain drugs that cause hallucinations (illegal drugs that harm the body). Later, people used it for music, posters and clothes that imitate that dreamlike, unreal feeling.",
        one_liner: "Like walking into a dream where colors melt: swirling organ, buzzing guitar, and sounds that even play backwards.",
        born: [
          "Psychedelic rock was born in America and Britain in the mid-1960s. A group of bands in San Francisco, and bands in Britain like The Beatles and Pink Floyd, all started trying to make music sound like a strange, magical dream.",
          "They looked for new sounds everywhere: Indian music and the Indian sitar, all kinds of cut-and-paste tricks in the recording studio, and guitar sounds twisted by effects pedals. In 1967, huge numbers of young people poured into San Francisco. That summer was called the \"Summer of Love,\" and psychedelic rock was its soundtrack."
        ],
        listen_for: [
          { title: "Swirling organ", text: "The electric organ sounds like it is spinning and wobbling in waves, wrapping around the whole song." },
          { title: "Fuzzy guitar", text: "The guitar goes through fuzz (a kind of effects pedal), so it sounds furry and buzzing, like a swarm of bees." },
          { title: "A taste of India", text: "There is often a sitar, or one low note that keeps sounding without stopping (a drone), which gives an exotic feeling." },
          { title: "Backwards sounds", text: "Some sounds come from playing tape backwards. They sound strange, like breathing in, and your ears can hardly guess the next note." }
        ],
        story: [
          "In 1965, The Beatles' George Harrison played sitar on \"Norwegian Wood.\" It is often seen as one of the first times this Indian instrument was put on a rock recording.",
          "In 1966, while recording \"Tomorrow Never Knows,\" they went even further. They cut several pieces of tape into loops (tape loops) and mixed them into the song as they played. They also sent singer John Lennon's voice through a spinning speaker, so it seemed to float around. From then on, the recording studio became an \"instrument\" itself."
        ],
        descendants: "Psychedelic rock's long, free jams and more and more complex arrangements led straight to progressive rock. Its loud guitars and effects pedals also influenced hard rock. From the 2010s on, quite a few indie bands have gone back to psychedelic sounds.",
        bpm_range: [80, 130],
        vocals: true,
        lyrics: "Colors melting in the afternoon sky\nClocks are swimming as the clouds roll by\nFollow the river through a door in the wall\nEverything is nothing, nothing is all",
        lyrics_zh: "",
        prompt: "psychedelic rock, 1967, swirling organ, fuzz guitar, sitar drone, backwards tape effects, dreamy echoing male vocal, trippy, 100 bpm",
        prompt_zh: "This asks for a dreamy, strange-sounding 1967 rock song: swirling organ, buzzy fuzz guitar, a sitar drone, tape played backwards and a man's echoing voice, at 100 beats per minute.",
        takes: [
          { id: "7c1dfe28-ee73-42a1-983d-0c97fb465121", duration: 28.76, bpm: 99.9, key: "C major", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock"] },
          { id: "952f9d88-f7cf-489c-943b-5f400a0024ec", duration: 30.76, bpm: 100.7, key: "C major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] }
        ]
      },
      {
        id: "hard_rock",
        name: "Hard Rock",
        zh: "",
        name_origin: "\"Hard\" here means tough and fierce. It refers to a sound that is louder, rougher and hits harder than ordinary rock.",
        one_liner: "Distorted guitars roar, the drums hit like thunder and the singer shouts at the top of his voice. The whole song is like a heavy motorcycle going full speed.",
        born: [
          "Hard rock grew in Britain and America in the mid-1960s, out of blues rock (the blues played on loud electric guitars), garage rock and psychedelic rock.",
          "In the 1970s it became mainstream, with leading bands such as Led Zeppelin and Deep Purple from Britain and AC/DC from Australia. Its trademarks are loud amps and distorted electric guitars."
        ],
        listen_for: [
          { title: "A rough guitar riff", text: "A distorted guitar riff repeats again and again, like the song's trademark. Many people recognize the song from the intro alone." },
          { title: "Power chords", text: "The guitar uses lots of power chords, so the sound is thick and strong." },
          { title: "A high-pitched singer", text: "The singer often pushes his voice very high, like shouting or crying out." },
          { title: "Flashy guitar solos", text: "In the middle of the song, the guitarist plays a fast, showy solo." }
        ],
        story: [
          "On December 4, 1971, a casino in Montreux, Switzerland, was holding a concert. Someone in the audience fired a flare gun, and the whole building caught fire. British band Deep Purple happened to be in town getting ready to record, and from nearby they watched the smoke drift over Lake Geneva.",
          "The band turned the scene into a song: \"Smoke on the Water.\" Its guitar riff has only a few notes and is simple enough for beginners to play, and it went on to become one of the most famous guitar riffs ever."
        ],
        descendants: "Hard rock got heavier and faster, and in the 1970s it grew into heavy metal. In the 1980s it joined with pop music, and many flashy bands with long hair and tight pants appeared. 1990s grunge was influenced by it too.",
        bpm_range: [90, 140],
        pattern: { bpm: 125, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x......." }, caption: "This is the most basic rock drum beat: bass drum on beats 1 and 3, snare on beats 2 and 4, hi-hat played evenly. Hard rock drumming isn't always fancy; the point is that every hit is heavy and loud. This is a simplified typical example; real songs add all kinds of variations." },
        vocals: true,
        lyrics: "Engine screaming down the open road\nThunder rolling, got a heavy load\nTurn it up, let the speakers blow\nWe came to rock, so here we go!",
        lyrics_zh: "",
        prompt: "1970s hard rock, loud distorted guitar riff, power chords, pounding drums, heavy bass, high wailing male vocal, guitar solo, 125 bpm",
        prompt_zh: "This asks for loud 1970s hard rock: a distorted guitar riff with power chords, pounding drums, heavy bass, a man singing high and wailing, and a guitar solo, at 125 beats per minute.",
        takes: [
          { id: "55736b23-df54-4bcc-b5d0-15888b3c7d7c", duration: 30.76, bpm: 125.6, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] },
          { id: "8fc8f458-41ab-482e-b617-63d00341916f", duration: 30.76, bpm: 125.6, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "hard rock", "glam metal"] }
        ]
      },
      {
        id: "progressive_rock",
        name: "Progressive Rock",
        zh: "",
        name_origin: "\"Progressive\" means moving forward, and the genre is often shortened to \"prog.\" The idea was to make rock \"progress\": no longer just three-minute love songs, but long, complex and ambitious, like classical music.",
        one_liner: "A single song can last more than ten minutes, the beat feels bumpy to count, and keyboards and guitars take turns showing off, like a rock symphony.",
        born: [
          "Progressive rock was born in Britain in the mid-to-late 1960s and was most popular in the early 1970s. Most of its bands came from Europe, especially Britain.",
          "Leading bands include King Crimson, Yes, Genesis, Pink Floyd and Emerson, Lake & Palmer. They borrowed many ideas from classical music and jazz, and played rock as if it were a large-scale work."
        ],
        listen_for: [
          { title: "Bumpy beats", text: "It often uses unusual time signatures like 7/8. If you count \"one, two, three, four\" along with it, you lose your place." },
          { title: "A keyboard that sounds like an orchestra", text: "You often hear the Mellotron: a keyboard that plays prerecorded strings or choir sounds when you press a key. It sounds a bit old and very dreamy." },
          { title: "Synthesizer solos", text: "The keyboard player plays long, fast solos on a synthesizer (an instrument that makes sound with electronic circuits), competing with the guitarist." },
          { title: "Songs in many parts", text: "Pieces are often split into several sections, and the speed, beat and mood keep changing, like listening to a long story." }
        ],
        story: [
          "In 1969, King Crimson released their first album, In the Court of the Crimson King. It used a lot of Mellotron to create a huge sound like a symphony orchestra, and it is often treated as the work where progressive rock officially began.",
          "In 1973, Pink Floyd's The Dark Side of the Moon sold in amazing numbers. It once stayed on the US Billboard 200 album chart without a break for about 11 years (1976 to 1988). Adding the other times it went on and off the chart, it spent nearly 1,000 weeks there, the longest run on that chart."
        ],
        descendants: "In the late 1970s, as punk rose, many young people found progressive rock too showy, and the craze faded. But it didn't disappear. Later progressive metal and some experimental rock bands inherited its complex beats and long structures.",
        vocals: false,
        prompt: "progressive rock, 1970s, instrumental, odd time signature 7/8, Mellotron, analog synthesizer solo, complex shifting sections, virtuosic guitar and organ, symphonic, epic",
        prompt_zh: "This asks for a grand 1970s rock instrumental in an unusual 7/8 beat, with Mellotron, a synthesizer solo, sections that keep changing and very skilled guitar and organ playing. (Note: these two clips don't sound much like typical progressive rock. The analysis model tagged clip 1 as jazz and measured its beat as 3/4, not the 7/8 we asked for; another listening model also thought it sounded more like jazz fusion (a mix of jazz and rock). The same analysis model tagged clip 2 as pop with a male voice, but the other listening model said it has no vocals and sounds more like progressive rock. The two machines disagree, so listen and decide for yourself. To hear real progressive rock, listen to the landmark tracks below.)",
        takes: [
          { id: "b219a6a4-2583-41ec-9f5d-6f805b41ea45", duration: 29.64, bpm: 134.5, key: "E minor", meter: "3/4", heard: ["instrumental", "no voice", "keyboard", "jazz", "smooth jazz"] },
          { id: "1b7bb472-9ac9-4a9f-a1da-fb9c5e7f7c11", duration: 30.76, bpm: 134.2, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "pop"] }
        ]
      },
      {
        id: "punk_rock",
        name: "Punk Rock",
        zh: "",
        name_origin: "Often shortened to \"punk.\" In English slang, \"punk\" originally meant a young troublemaker or a good-for-nothing. In the early 1970s, American music critics started using \"punk rock\" to describe the rough garage bands of the 1960s, and later the name was taken over by this music.",
        one_liner: "Three chords, top speed, shouting at the top of your lungs, and done in two minutes, as if to say: \"Anyone can start a band!\"",
        born: [
          "Punk was born in the mid-1970s in America, Britain and Australia. At the time, many rock bands' songs were getting longer and their playing flashier, and some young people felt this was too showy and too far from their own lives.",
          "In New York, bands like the Ramones wrote short, fast songs. In London, the Sex Pistols and The Clash formed too. Their spirit was DIY: no waiting for big record companies; record it yourself, release it yourself."
        ],
        listen_for: [
          { title: "Fast and short", text: "The speed is very fast, and a song is often only about two minutes long, with no long intros or solos." },
          { title: "Chainsaw guitar", text: "The guitar strums simple power chords nonstop, with a sound as rough as a chainsaw cutting wood." },
          { title: "Shouting", text: "The singer doesn't care much about singing in tune. He shouts the words with scorn and anger." },
          { title: "Rough recordings", text: "The recordings are often very basic and rough (lo-fi, meaning low quality on purpose), which makes them feel real and powerful." }
        ],
        story: [
          "In January 1977, the hand-copied British punk zine Sideburns (a fanzine: a small magazine fans make themselves) drew how to play three guitar chords. Next to them, it said something like: \"This is a chord, this is another, this is a third. Now form a band.\"",
          "This line was later often wrongly credited to a more famous zine, Sniffin' Glue. But wherever it came from, it summed up the spirit of punk: music isn't only for experts. If you know three chords, you can get on stage too."
        ],
        descendants: "After punk came hardcore punk, faster and angrier, and some musicians who wanted to experiment grew post-punk out of it. In the 1990s, bands like Green Day, The Offspring and Blink-182 brought pop punk, with catchier tunes, back into the mainstream.",
        bpm_range: [130, 200],
        pattern: { bpm: 180, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.........x....." }, caption: "This is one common way to play punk: snare on beats 2 and 4, bass drum on beat 1 and on the second half of beat 3. It looks a lot like the basic rock beat, but the speed is 180 BPM, much faster, and it hardly changes from start to finish." },
        vocals: true,
        lyrics: "One, two, three, four!\nBored of the telly, bored of this town\nNothing to do, gonna shout it loud\nNo more rules, no more school\nWe don't care if we look like fools",
        lyrics_zh: "",
        prompt: "1977 punk rock, fast and raw, three power chords, buzzsaw guitar, shouted sneering male vocal, simple driving drums, lo-fi, 180 bpm",
        prompt_zh: "This asks for fast, rough 1977-style punk: three power chords on a chainsaw-like guitar, simple pushing drums, a basic-sounding recording and a man shouting with a sneer, at 180 beats per minute.",
        takes: [
          { id: "1b9ea64a-2e09-4190-b03f-6976429a39ac", duration: 30.44, bpm: 188.5, key: "E major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "surf rock"] },
          { id: "38fb6c42-ef05-43c2-bd7d-806a4440a790", duration: 28.8, bpm: 199.8, key: "E major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] }
        ],
        compare: {
          label: "Comparison: what if we give only the genre name?",
          prompt: "punk rock",
          note: "These two clips were given only the two words \"punk rock.\" Their measured speeds are about 177 to 182 beats per minute, and the analysis model tagged one of them as punk. The detailed version above is faster (about 189 to 200 beats), but was tagged only as rock. Both prompts made fast, noisy rock. The analysis model can't really tell punk from ordinary rock, so you have to listen for yourself to how short and direct the songs are.",
          takes: [
          { id: "cfae399b-c426-4fc5-af50-6c2e8c502c6a", duration: 29.96, bpm: 177, key: "E major", meter: "4/4", heard: ["song", "male vocals", "guitar", "punk"] },
          { id: "ec7494f6-1d6b-482c-81ad-0a60033645f0", duration: 28.92, bpm: 182, key: "A major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] }
        ]
        }
      },
      {
        id: "post_punk",
        name: "Post-Punk",
        zh: "",
        name_origin: "\"Post\" means \"after,\" so post-punk is the music that came \"after punk.\" It is often discussed together with new wave, a more popular and easier-to-like style from the same time, and the line between the two is very blurry.",
        one_liner: "The bass melody leads, the guitar scratches coldly, the drums are as exact as a machine, and the singer's low, detached voice sings about loneliness in the city.",
        born: [
          "Post-punk appeared in Britain around 1977, rising almost at the same time as punk. These musicians liked punk's energy and DIY spirit, but didn't want to keep repeating three chords.",
          "They found ideas in funk, electronic music, jazz, dance music, and even film and literature, and made colder, more experimental sounds. Leading bands include Joy Division from Manchester, Siouxsie and the Banshees and The Cure from Britain, and Talking Heads from America."
        ],
        listen_for: [
          { title: "The bass as the star", text: "The bass often plays a clear melody and sits at the front of the sound, while the guitar steps to the side." },
          { title: "Sharp-edged guitar", text: "The guitar avoids thick distortion. Instead it plays clean, sharp, choppy little phrases." },
          { title: "Machine-like drums", text: "The drums are tight and steady. Sometimes a drum machine is used instead, which sounds cold." },
          { title: "A cool, low voice", text: "The singer often uses a deep voice and sings without much emotion, as if watching from the side." }
        ],
        story: [
          "In 1979, Joy Division released their first album, Unknown Pleasures. Bassist Peter Hook often played melodies high up on the bass, so the bass could be heard like a lead singer. Because of this, he is seen as one of the most influential bassists.",
          "After Joy Division broke up, the remaining members formed New Order and combined post-punk with electronic dance music. Their 1983 song \"Blue Monday\" is often called the best-selling 12-inch single in British history."
        ],
        descendants: "Post-punk grew into gothic rock and industrial music, and it was an important source of 1980s alternative rock and indie rock. In the 2000s, bands like Interpol and Franz Ferdinand started a \"post-punk revival.\"",
        bpm_range: [110, 170],
        vocals: true,
        lyrics: "Neon signs in the pouring rain\nEmpty platform, the last night train\nStatic voices on the radio\nTell me, where did everybody go",
        lyrics_zh: "",
        prompt: "post-punk and new wave, 1980, driving melodic bassline up front, angular clean guitar, tight mechanical drums, cold synthesizer, detached baritone male vocal, 150 bpm",
        prompt_zh: "This asks for cold, 1980-style post-punk: a tuneful bass leading up front, sharp clean guitar, tight machine-like drums, a chilly synthesizer and a man singing in a flat, low voice, at 150 beats per minute.",
        takes: [
          { id: "1f6cdbad-91e9-4017-ac29-6f7940d212b7", duration: 30, bpm: 150, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "post punk"] },
          { id: "268833e2-998c-4217-bb54-c1b99bd05474", duration: 30.76, bpm: 150, key: "B minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "post punk"] }
        ]
      },
      {
        id: "grunge",
        name: "Grunge",
        zh: "",
        name_origin: "In English, \"grunge\" means dirt or grime. The usual story is that Seattle musician Mark Arm, in a 1981 letter to a local magazine, used \"pure grunge\" to describe his band's noisy sound. Later the word was used for this kind of music from Seattle.",
        one_liner: "The verse is quiet, like mumbling to yourself, then the chorus suddenly explodes. The guitar is dirty and thick, and the singer shouts out his frustration in a raspy voice.",
        born: [
          "Grunge was born in the mid-1980s around Seattle, in Washington State, as the sound of the local underground band scene. It mixed punk's roughness and attitude with the heavy guitars of hard rock and heavy metal.",
          "Seattle's independent record label Sub Pop released many early records and helped spread the name \"grunge.\" Leading bands include Nirvana, Pearl Jam, Soundgarden and Alice in Chains."
        ],
        listen_for: [
          { title: "Quiet, then explosion", text: "The verse is quiet and held back. In the chorus it suddenly gets super loud, like feelings bottled up for a long time bursting out all at once." },
          { title: "Dirty, thick guitar", text: "The guitar is heavily distorted, thick and smeared like mud. It doesn't try to sound clean or pretty." },
          { title: "A raspy voice", text: "The singer often uses a raspy, pained voice, as if screaming." },
          { title: "A gloomy mood", text: "The lyrics are mostly about anxiety, confusion and being unhappy with yourself and the world. Happy love songs are rare." }
        ],
        story: [
          "In September 1991, Nirvana released the album Nevermind. At first it entered the Billboard album chart at only No. 144. But the music video for the lead single, \"Smells Like Teen Spirit,\" played on TV again and again, and the album sold more and more. In January 1992, it pushed Michael Jackson's Dangerous out of the top spot and reached No. 1.",
          "Singer Kurt Cobain later admitted in an interview that when he wrote \"Smells Like Teen Spirit,\" he was actually trying to copy the way American band Pixies wrote songs: \"soft and quiet first, then loud and fierce.\" This strong contrast between quiet and explosion became grunge's most famous feature."
        ],
        descendants: "Grunge made alternative rock mainstream in the 1990s. Later post-grunge bands inherited its heavy guitars but had easier-to-like melodies. Grunge musicians' messy, careless look was also copied by the fashion world for a while.",
        bpm_range: [90, 130],
        vocals: true,
        lyrics: "Rain on the window, grey in my head\nWords I swallowed, things unsaid\nI don't mind, I don't know\nLet it burn, let it go",
        lyrics_zh: "",
        prompt: "grunge, early 1990s Seattle, sludgy distorted guitars, quiet verse then loud chorus, raspy anguished male vocal, heavy drums, angst, 115 bpm",
        prompt_zh: "This asks for early-1990s Seattle grunge: muddy distorted guitars, a quiet verse that bursts into a loud chorus, heavy drums and a man singing in a raspy, pained voice full of angst, at 115 beats per minute.",
        takes: [
          { id: "91b895e1-5ad5-404f-8641-b49eb7b5b1bb", duration: 30.76, bpm: 117.9, key: "Gb major", meter: "4/4", heard: ["song", "male vocals", "guitar", "drum kit", "grunge"] },
          { id: "09c71a6a-140d-4118-9ad7-a43c47b91fce", duration: 29.52, bpm: 113.7, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "grunge"] }
        ],
        compare: {
          label: "Comparison: what if we give only the genre name?",
          prompt: "grunge",
          note: "These two clips were given only one word: \"grunge.\" All four clips (including the two detailed ones above) were tagged grunge by the analysis model, which shows Suno knows this name well. The difference is speed: the detailed version measured a steady 114 to 118 beats per minute, while the two name-only clips measured about 68 and about 200. These two numbers are very likely the same kind of speed that the machine \"counted at half\" or \"counted double,\" so BPM measurements should only be taken as a rough guide.",
          takes: [
          { id: "e8726caa-9e6d-475a-bd23-5ee016426b7d", duration: 30, bpm: 67.5, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "grunge"] },
          { id: "c25f3434-040a-4197-91bb-fc01fdd403c5", duration: 29.56, bpm: 199.9, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "grunge"] }
        ]
        }
      },
      {
        id: "indie_rock",
        name: "Indie Rock",
        zh: "",
        name_origin: "\"Indie\" is short for \"independent.\" At first, indie rock meant rock released by independent record labels (small companies not owned by the big record groups). Over time it became the name of a sound and an attitude.",
        one_liner: "Clean guitars weave together, the drums are crisp, and the singer sounds cool and lazy, like a group of friends playing music in a garage, relaxed but stylish.",
        born: [
          "Indie rock appeared in Britain and America in the early 1980s. Most of these bands signed with independent labels, or didn't sign at all and released their own music, carrying on punk's DIY spirit.",
          "In 1986, British music magazine NME put out C86, a cassette compilation of independent bands. It is often seen as the starting point of British indie pop. In the early 2000s, New York's The Strokes and other bands led the \"garage rock revival,\" bringing indie rock into the mainstream again."
        ],
        listen_for: [
          { title: "Interlocking guitars", text: "The two guitars often play their own short phrases that lock together like gears, with a clean, jingling sound." },
          { title: "Crisp drums", text: "The drums are tight and neat, without many fancy fills." },
          { title: "A cool singer", text: "The singer usually doesn't push for high notes, singing in a lazy, careless tone instead." },
          { title: "Rough on purpose", text: "The recordings often keep a bit of roughness (lo-fi), as if recorded in a small room or garage, which gives them extra character." }
        ],
        story: [
          "In 2001, The Strokes released their first album, Is This It, and British magazine NME gave it a perfect 10. Their simple, stylish sound, with a hint of 1960s garage rock, influenced later bands such as Arctic Monkeys in Britain and The Killers in America.",
          "In 2006, Arctic Monkeys, a young band from Sheffield, England, released their first album. It sold about 360,000 copies in its first week, making it the fastest-selling debut album in British history at the time."
        ],
        descendants: "Indie rock later split into many smaller branches, such as dreamier dream pop and noisier noise rock, and it mixed with electronic music to make indietronica. Today, \"indie\" is often used for music that doesn't go through the big mainstream companies and has a more personal style.",
        bpm_range: [100, 160],
        vocals: true,
        lyrics: "Saturday night at the corner store\nSame old faces, same old floor\nYou said something, I forgot\nMaybe we're cool, maybe we're not",
        lyrics_zh: "",
        prompt: "2000s indie rock, garage rock revival, jangly interlocking guitars, tight punchy drums, melodic bass, cool laid-back male vocal, lo-fi charm, 150 bpm",
        prompt_zh: "This asks for 2000s indie rock in the garage-revival style: ringing guitars that weave together, tight punchy drums, a tuneful bass, a cool, relaxed male singer and a slightly rough recording, at 150 beats per minute.",
        takes: [
          { id: "b0f619f2-6b76-4925-8313-05a1eec9e912", duration: 30.76, bpm: 150, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] },
          { id: "7cd74770-d6ee-49b5-911a-fb3c7a20c3a8", duration: 25.96, bpm: 150.1, key: "B minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "pop"] }
        ]
      }
    ],
    pairs: [
      { a: "hard_rock", b: "punk_rock", difference: "Both have loud, distorted guitars. Listen to song length and skill: hard rock often has a high-pitched singer and flashy guitar solos, with longer, showier songs. Punk is fast and short, with almost no solos; the singer shouts, and the simpler the better." },
      { a: "punk_rock", b: "post_punk", difference: "Listen to the bass and the mood. Punk strums three chords nonstop and shouts with fiery energy. Post-punk is colder: the bass often plays the melody up front, the guitar is clean and sharp, the singer is cool and low, and sometimes there is a chilly synthesizer." },
      { a: "grunge", b: "hard_rock", difference: "Both have heavy guitars. Listen to how the volume changes: grunge often has a quiet verse and a chorus that suddenly explodes, with dirty, muddy guitars and a gloomy mood. Hard rock is full of drive from start to finish, with a high-pitched singer and often a flashy guitar solo." },
      { a: "psychedelic_rock", b: "progressive_rock", difference: "Both are very imaginative. Listen to the beat and the structure: psychedelic rock is about dreamy sound effects, like swirling organ, sitar and backwards sounds. Progressive rock is about complex structure, with bumpy beats (like 7/8), sections that keep changing and players taking turns showing off." },
      { a: "british_invasion", b: "indie_rock", difference: "Both have clean, jingling guitars. Listen to the vocals: the British Invasion often has several people singing harmonies, with happy, sweet melodies. In indie rock the singer is usually alone and sounds cool and lazy, and the recording keeps a bit of roughness on purpose." }
    ]
  }
;
