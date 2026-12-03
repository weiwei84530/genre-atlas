// Data for the genre listening guide: the "Ambient & New Age" family (index.html renders whatever is in FAMILIES).
// `prompt` is the exact style string sent to Suno (instrumental). Story text drafted and web-checked by a
// research agent on 2026-12-02 for junior-high readers with no music background; this is the English edition.
// `takes`, rhythm `clips` and compare `note` are placeholders ("__...__") that a script fills in later
// from the generated Suno clips and their audio analysis.
// Most styles in this family have no drum-kit beat, so `pattern` and `bpm_range` are left out wherever
// they would not honestly apply.
(window.FAMILIES = window.FAMILIES || {}).ambient =
  {
    id: "ambient",
    name: "Ambient & New Age",
    en: "Ambient & New Age",
    tagline: "Music that doesn't push you to dance and doesn't even need your full attention. It surrounds you like air.",
    intro: [
      "The music in this family has one thing in common: it doesn't care much about a strong beat or a catchy chorus. It cares about the \"mood\" of the whole space. Many pieces have no drums and no tune you can hum. They sound like a cloud drifting slowly by.",
      "The story can start in 1917. The French composer Erik Satie came up with the idea of \"furniture music\": music could just sit in the room like furniture, and nobody had to sit still and listen closely. About 40 years later, starting in the late 1950s, the American composer La Monte Young began writing pieces with extremely long notes. This turned the drone (a note held without stopping) into a kind of music.",
      "The 1970s were this family's big boom. In West Berlin, Tangerine Dream used synthesizers to make \"space music\" that sounds like floating in outer space. In the mid-1970s, the British musician Brian Eno came up with the name ambient (music that creates a mood around you). And in the United States, new age appeared: relaxing music played on piano, guitar and flute.",
      "From the late 1980s into the 1990s, the party culture of electronic dance music took this family in new directions. Next to the dance floor, clubs opened \"chill-out rooms\" where people could rest, and the slowed-down beats there grew into downtempo. In Bristol, England, people slowed down hip-hop drums and added a dark mood, which became trip hop. Another group made electronic music more complex and better for sitting and listening. It was called IDM.",
      "Then came the internet age. In the early 2010s, people took background music from 1980s shopping malls, slowed it down and added echo. This became vaporwave. Of the nine styles on this page, some have no beat at all and some have slow drums, but they all care a lot about the \"space\" that the sound creates."
    ],
    terms: [
      { term: "ambient", zh: "of the surroundings", explain: "It originally means \"of the surroundings.\" Ambient music is music that surrounds you like air or lighting and sets a mood." },
      { term: "pad", zh: "long soft background chord", explain: "A very long, very soft chord played on a synthesizer or by strings. It is like a carpet spread on the floor, lying under all the other sounds. Ambient music often rests on a pad from start to finish." },
      { term: "drone", zh: "a held, unchanging note", explain: "One note that keeps going without stopping, like a humming fridge, or the low \"ooooh\" that never stops behind Scottish bagpipes. The word drone itself means a humming sound." },
      { term: "overtone", zh: "hidden higher tones", explain: "When an instrument plays one note, many higher, quieter notes are hidden inside it, just like the colors of the rainbow are hidden inside white light. Different mixes of overtones are why a piano and a violin sound different when they play the same note." },
      { term: "synthesizer", zh: "electronic sound-making instrument", explain: "An instrument that makes sounds \"out of nothing\" with electric circuits or a computer. It usually looks like a keyboard. It can copy a piano or strings, and it can also make sounds that don't exist in the real world." },
      { term: "sequencer", zh: "automatic note player", explain: "A machine that can play by itself. You enter a row of notes, and it repeats them in order again and again. It is as exact as a music box and never gets tired." },
      { term: "tape loop", zh: "tape joined into a circle", explain: "Cut a piece of recording tape, glue the ends together into a circle and put it in a tape player: it will repeat forever. Before computers were common, this was a good way to make sounds repeat." },
      { term: "reverb", zh: "the echo of a room", explain: "The \"tail\" of a sound bouncing around a space. If you clap in a bathroom or a big cathedral, the sound takes a long time to fade. That is long reverb. The longer the reverb, the bigger the space sounds." },
      { term: "field recording", zh: "recording real-world sounds", explain: "Taking a recorder out into the real world to record sounds like waves, rain, birdsong or echoes in a cave, and then putting them into music." },
      { term: "sample", zh: "a borrowed sound clip", explain: "Cutting a small piece of sound from someone else's record and reusing it in your own work. It is like making a scrapbook: you cut pictures out of magazines and put them together into a new picture." },
      { term: "breakbeat", zh: "a chopped-up drum solo", explain: "A few seconds of a drummer playing alone, cut from an old record, then chopped up and rearranged to use as a beat. Hip-hop and trip hop use it a lot." },
      { term: "BPM", zh: "beats per minute", explain: "BPM stands for beats per minute: how many beats there are in one minute. The bigger the number, the faster the music. Many pieces in this family have no steady beat at all, so they have no BPM to speak of." }
    ],
    lanes: [
      { id: "furniture", label: "Furniture Music (Satie's idea)", start: 1917, parent: null },
      { id: "drone", label: "Drone", start: 1962, parent: null },
      { id: "hip_hop", label: "Hip-hop", start: 1973, parent: null },
      { id: "space_music", label: "Space Music / Berlin School", start: 1970, parent: null },
      { id: "ambient", label: "Ambient", start: 1975, parent: "furniture" },
      { id: "new_age", label: "New Age", start: 1976, parent: null },
      { id: "industrial", label: "Industrial", start: 1976, parent: null },
      { id: "techno", label: "Techno", start: 1985, parent: null },
      { id: "dark_ambient", label: "Dark Ambient", start: 1985, parent: "industrial" },
      { id: "downtempo", label: "Downtempo / Chill-out", start: 1989, parent: "ambient" },
      { id: "trip_hop", label: "Trip Hop", start: 1991, parent: "hip_hop" },
      { id: "idm", label: "IDM", start: 1992, parent: "techno" },
      { id: "vaporwave", label: "Vaporwave", start: 2010, parent: null }
    ],
    timeline: [
      { year: 1917, lane: "furniture", title: "Satie comes up with \"furniture music\"", text: "The French composer Erik Satie came up with the term \"furniture music\" (musique d'ameublement): music could be in the background like furniture, and you wouldn't need to listen closely. In 1920 he tried it out at a gallery in Paris. It is said that he told the audience to keep chatting, but instead everyone went quiet and listened carefully." },
      { year: 1962, lane: "drone", title: "Theatre of Eternal Music", text: "The American composer La Monte Young formed the Theatre of Eternal Music in New York. It played pieces with notes held for an extremely long time, and it was an important starting point for modern drone music." },
      { year: 1974, lane: "space_music", title: "Tangerine Dream: Phaedra", text: "The West Berlin band Tangerine Dream released Phaedra, the band's first album built around the sound of a sequencer. It reached No. 15 on the UK albums chart. This sound of \"a machine playing by itself, going round and round\" became the trademark of the Berlin School's space music." },
      { year: 1975, lane: "ambient", title: "Eno: Discreet Music", text: "Brian Eno released Discreet Music, made on purpose to sound best when played quietly. He said the idea came after a car accident: lying in bed, he accidentally played a record too quietly. (The friend who brought him the record remembers it a bit differently, though.)" },
      { year: 1976, lane: "new_age", title: "Windham Hill Records is founded", text: "The American guitarist William Ackerman and Anne Robinson founded the record label Windham Hill. At first it released Ackerman's own guitar albums. Later, albums by the pianist George Winston sold very well, and the label became almost another name for new age music." },
      { year: 1978, lane: "ambient", title: "Music for Airports", text: "Eno's Ambient 1: Music for Airports came out. (The record says 1978; in some places it was only released in early 1979.) This album made the name ambient known to everyone." },
      { year: 1983, lane: "space_music", title: "Hearts of Space goes national", text: "\"Music from the Hearts of Space\" was a late-night show that started in 1973 on a radio station in Berkeley, California. From 1983 it was broadcast on public radio stations across the US, which spread the term \"space music.\"" },
      { year: 1987, lane: "new_age", title: "The Grammys add a new age award", text: "The Grammy Awards gave a new age music award for the first time. The winner was Down to the Moon, an album by the Swiss harpist Andreas Vollenweider." },
      { year: 1990, lane: "downtempo", title: "KLF: Chill Out", text: "In 1989, the London nightclub Heaven had a small room called The White Room. DJs there played slow ambient music so tired dancers could \"chill out\" (calm down and rest). In February 1990, The KLF, the group of one of those DJs, Jimmy Cauty, released the album Chill Out." },
      { year: 1990, lane: "dark_ambient", title: "Lustmord: Heresy", text: "Lustmord (real name Brian Williams), from Wales in the UK, released Heresy (some sources say 1989). It is seen as his breakthrough album and is often treated as a dark ambient classic." },
      { year: 1991, lane: "trip_hop", title: "Massive Attack: Blue Lines", text: "The Bristol group Massive Attack released its first album, Blue Lines. It reached No. 13 on the UK albums chart and is generally seen as the first trip hop album (even though the name didn't exist yet)." },
      { year: 1992, lane: "idm", title: "Warp: Artificial Intelligence", text: "The British record label Warp released the compilation Artificial Intelligence. The cover shows a robot sitting in an armchair, meaning \"this is electronic music for sitting and listening.\" This compilation is often seen as the birth of IDM, and the word \"intelligent\" is also often linked to it." },
      { year: 1995, lane: "trip_hop", title: "Portishead wins the Mercury Prize", text: "Dummy, the first album by the Bristol band Portishead, won the UK's Mercury Prize (a very important yearly award for the best British album)." },
      { year: 2011, lane: "vaporwave", title: "Floral Shoppe", text: "An American musician using the name Macintosh Plus released Floral Shoppe online. The cover shows the head of an ancient Greek statue. It is often treated as the first truly \"fully formed\" vaporwave album." },
      { year: 2017, lane: "downtempo", title: "Lofi Girl starts streaming", text: "The YouTube channel ChilledCow (later renamed Lofi Girl) began a 24-hour livestream of lo-fi hip hop, billed as \"music to study and relax to.\" From 2018, the picture changed to the girl in headphones doing homework that everyone knows today." },
      { year: 2023, lane: "new_age", title: "The Grammys put ambient in an award name", text: "The Grammy for Best New Age Album was renamed Best New Age, Ambient or Chant Album. It was the first time ambient was officially written into an award's name." }
    ],
    rhythms_heading: "First, meet 4 beats and sounds",
    rhythms_note: "Many styles in this family have no drums at all, so this section covers not only drum beats but also two \"sounds with no beat.\" Once you can hear these four sounds, the styles below are easier to tell apart.",
    rhythms: [
      {
        id: "pad",
        term: "pad",
        zh: "long soft background chord",
        meaning: "A soft, very long chord that keeps going and slowly changes, with no drums and no tune. It is like a carpet covering the whole space. Listen closely and the sound slowly gets brighter and darker, like clouds moving across the sky. Ambient, new age and space music all use it a lot.",
        clip_labels: ["Suno clip 1", "Suno clip 2"],
        clips: ["2e32e49a-6728-4d93-a0be-e573b9ab5883", "3b9f8005-a6a8-4506-9ef8-ce6094325833"]
      },
      {
        id: "trip_hop_break",
        term: "trip hop breakbeat",
        zh: "slow, heavy drum loop",
        meaning: "Drums like hip-hop's, but slower and heavier. The kick drum lands with a deep \"boom\" and the snare \"clap\" hits on beats 2 and 4. On top there is often the crackle of a vinyl record, so it sounds like an old record. This is the backbone of trip hop.",
        pattern: { bpm: 80, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x......x..x....." }, caption: "The snare lands steadily on beats 2 and 4. The kick doesn't hit on every beat; it is placed off the beat, like in hip-hop. Because the speed is very slow (about 80 BPM), every hit feels heavy. This is a simplified typical example; real songs often use drums sampled from old records." },
        clip_labels: ["Suno clip 1", "Suno clip 2"],
        clips: ["203fbb07-26e6-496e-a065-1399b9d73320", "ea9bcf47-9f13-4286-96bf-fcdbc32e7086"]
      },
      {
        id: "glitch_drums",
        term: "glitch drums",
        zh: "broken-sounding drums",
        meaning: "Glitch means \"a small fault.\" These drums sound like a skipping CD or a crashing computer: the drums suddenly hit several times in a row, suddenly stop, or suddenly move to a new spot, so it is hard to guess where the next hit will be. IDM loves to play like this, so there is no fixed drum chart here.",
        clip_labels: ["Suno clip 1", "Suno clip 2"],
        clips: ["763a2f15-1c91-4abe-854e-6eb8cd4cbee9", "15858afb-eb73-4644-a82e-48497ea6410c"]
      },
      {
        id: "drone_tone",
        term: "drone",
        zh: "a held, unchanging note",
        meaning: "One low note keeps going, with no rhythm at all. At first it seems like nothing changes. But listen closely and the higher notes hidden inside it (overtones) slowly rise and sink again, as if you could see the colors of light changing inside the sound.",
        clip_labels: ["Suno clip 1", "Suno clip 2"],
        clips: ["0d07a1f0-1877-411a-84ae-74ab35d8d577", "789d9cbb-a09e-48e6-9847-32173a99e903"]
      }
    ],
    genres: [
      {
        id: "ambient",
        name: "Ambient",
        zh: "",
        name_origin: "Ambient means \"of the surroundings.\" The British musician Brian Eno came up with this name in the mid-1970s.",
        one_liner: "Like the light and air in a room: you can ignore it completely, but if you listen closely you'll find lots of detail.",
        born: [
          "The idea of ambient goes back to the French composer Erik Satie's \"furniture music\" in 1917: music that sits in the room like furniture, so nobody has to sit still and listen closely.",
          "The person who really turned it into a style was the British musician Brian Eno. He released Discreet Music in 1975 and finished Ambient 1: Music for Airports in 1978. He wanted this music to be \"fine to ignore, but also interesting if you really listen.\""
        ],
        listen_for: [
          { title: "Almost no drums", text: "Most ambient music has no drums and no steady beat, so it is hard to tap along." },
          { title: "Long background notes", text: "Synthesizers play long, soft chords (pads) that drift and change slowly, like fog." },
          { title: "Scattered notes", text: "Now and then a few piano or electronic notes appear, with lots of empty space in between, like raindrops falling one by one." },
          { title: "No build-up or ending", text: "There is no chorus and no clear climax. You can start listening anywhere and stop anywhere." }
        ],
        story: [
          "It is said that Eno was once waiting for a flight at Köln/Bonn Airport in Germany and found the mood there very stressful. So he imagined: what would music sound like if it could calm people waiting for their flights? That was the starting point of Music for Airports.",
          "He recorded piano notes and single notes sung by singers onto tape loops of different lengths and let each one repeat on its own. Because every loop had a different length, the sounds lined up in a different way each time. The music could keep playing without ever repeating exactly."
        ],
        descendants: "In the early 1990s, The Orb, Aphex Twin and others mixed ambient with electronic dance music and made ambient house and ambient techno. The chill-out rooms next to the dance floor grew into downtempo. Since the 2010s, ambient videos on YouTube that play for hours, for studying or sleeping, have become very popular.",
        prompt: "ambient, 1970s, slow evolving soft synthesizer pads, sparse gentle piano notes, tape loops, no drums, calm, spacious, background music for a quiet room",
        prompt_zh: "Calm 1970s-style ambient music: soft, slowly changing synth chords and a few gentle piano notes, with no drums, meant to fill a quiet room.",
        vocals: false,
        takes: [
          { id: "567448a1-055a-4aab-8bcb-6a04805d39a6", duration: 29.92, bpm: 72.9, key: "Eb major", meter: "4/4", heard: ["solo instrument", "no voice", "piano", "meditation", "ambient", "calm peaceful", "dreamy ethereal", "reverb heavy", "minimal / sparse"] },
          { id: "e7875264-d144-401d-9bfe-db7b0089b42b", duration: 29.96, bpm: 63.3, key: "Bb major", meter: "4/4", heard: ["solo instrument", "no voice", "piano", "meditation", "ambient", "calm peaceful", "dreamy ethereal", "minimal / sparse", "reverb heavy"] }
        ]
      },
      {
        id: "new_age",
        name: "New Age",
        zh: "",
        name_origin: "The name comes from the New Age movement in 1970s America, a group of people seeking meditation and peace of mind and body. This music was often used at first to help with meditation and relaxation, so it borrowed the name. But many musicians who get put in this category actually dislike the label.",
        one_liner: "Like the music you hear at a spa or on a forest trail: gentle, clean, and it makes you want to take a deep breath.",
        born: [
          "New Age took shape in 1970s America. Steven Halpern's Spectrum Suite (1975) is often seen as the work that started the trend. Even earlier, in the 1960s, some jazz musicians had made records meant for meditation.",
          "In 1976, the guitarist William Ackerman founded Windham Hill Records. The pianist George Winston's albums Autumn (1980) and December (1982) on this label were huge hits, and they made this quiet, pleasant instrumental music popular in the 1980s."
        ],
        listen_for: [
          { title: "Gentle acoustic instruments", text: "You often hear piano, harp, flute and acoustic guitar, and often traditional instruments from places like Asia and India too." },
          { title: "A tune you can hum", text: "Unlike ambient, new age usually has a clear, pretty melody that is easy to remember." },
          { title: "Sounds of nature", text: "It often mixes in sounds like flowing water, birdsong and wind chimes, so you feel like you are out in nature." },
          { title: "Calm feelings", text: "It is slow, with few clashing or harsh sounds. The whole piece stays peaceful." }
        ],
        story: [
          "In 1987, the Grammy Awards added a new age music award. The first winner was the Swiss harpist Andreas Vollenweider, who played an electric harp he had modified himself.",
          "In 1988, the Irish singer Enya's \"Orinoco Flow\" hit No. 1 on the UK singles chart for three weeks in a row. In Asia, the Japanese musician Kitarō wrote the music for The Silk Road, an NHK documentary series that started in 1980, which also introduced many people to this music."
        ],
        descendants: "New age, ambient and space music often blend together and are hard to separate. Starting in 2023, the Grammys renamed the award \"Best New Age, Ambient or Chant Album,\" officially putting them in the same family. Today, a lot of music for meditation, yoga and relaxation carries a trace of new age.",
        prompt: "new age, 1980s, soothing, harp and bamboo flute, warm synthesizer pads, wind chimes, nature sounds of flowing water, peaceful, meditative, slow",
        prompt_zh: "Slow, soothing 1980s new age music with harp, bamboo flute, warm synth chords, wind chimes and the sound of flowing water, made for meditation.",
        vocals: false,
        takes: [
          { id: "2f619fb1-8f9f-4871-a0ab-8290309d1002", duration: 29.96, bpm: 87.8, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "flute", "meditation", "ambient", "calm peaceful"] },
          { id: "f7b3a769-c818-46e2-bc69-aa85aac7d9ac", duration: 29.96, bpm: 86.8, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "flute", "harp", "meditation", "ambient"] }
        ]
      },
      {
        id: "drone",
        name: "Drone Music",
        zh: "",
        name_origin: "The English word drone means a humming sound. It is also the word for a male bee, like a swarm of bees humming without stopping.",
        one_liner: "One note held for a very, very long time, as if time has stopped. All you can do is focus on the slow changes inside the sound.",
        born: [
          "\"Holding one note\" is actually a very old practice. The low note that keeps sounding behind Scottish bagpipes is a drone. So is the tanpura that keeps being plucked in Indian classical music (a string instrument whose only job is to make a held note).",
          "The most important person in turning drone into its own kind of music was the American composer La Monte Young. By his own account, his Trio for Strings, written in 1958, was the first piece made entirely of long notes and silence. In 1962 he formed the Theatre of Eternal Music in New York, where a single note could be played for a very long time."
        ],
        listen_for: [
          { title: "One note that never stops", text: "The whole piece is built around one (or a few) very long notes that barely stop from start to finish." },
          { title: "No rhythm or melody", text: "There is no beat to follow and no tune to hum." },
          { title: "Changing overtones", text: "Listen closely and you'll notice higher sounds (overtones) inside the note slowly appearing and fading, as if the note were \"glowing.\"" },
          { title: "Very long pieces", text: "A drone piece often lasts over ten minutes, or even several hours. The longer you listen, the more it feels like being hypnotized." }
        ],
        story: [
          "La Monte Young and the artist Marian Zazeela made a work called Dream House: a room where electronic machines play held notes nonstop, together with colored lights. Since 1993 it has been in a building on Church Street in New York.",
          "As you walk around a room like this, what you hear changes: the same set of held notes sounds a bit different from different spots in the room."
        ],
        descendants: "Drone influenced minimalist music, ambient and dark ambient. Starting in the early 1990s, the American band Earth (formed in 1989) and later Sunn O))) combined it with heavy metal. They used deafening, super-long electric guitar notes to make drone metal.",
        prompt: "drone music, a single sustained deep tone held for a long time, slowly shifting overtones, bowed strings and organ, minimal, no rhythm, no melody, hypnotic",
        prompt_zh: "One deep note from bowed strings and organ held for a long time, with no beat and no tune, only slow changes in its tone, so it feels hypnotic.",
        vocals: false,
        takes: [
          { id: "5cb3fd38-32db-4884-9e14-fbf94a19d03b", duration: 30, bpm: 63.9, key: "C minor", meter: "4/4", heard: ["solo instrument", "no voice", "keyboard", "meditation", "ambient", "techno", "dreamy ethereal", "calm peaceful", "minimal / sparse"] },
          { id: "53890571-e1d3-492b-a070-e8bdf2056ece", duration: 29.84, bpm: 59.8, key: "A minor", meter: "4/4", heard: ["solo instrument", "no voice", "synthesizer", "meditation", "ambient", "techno", "dreamy ethereal", "calm peaceful", "minimal / sparse"] }
        ]
      },
      {
        id: "dark_ambient",
        name: "Dark Ambient",
        zh: "",
        name_origin: "The name means exactly what it says: dark plus ambient (ambient music). It is said that the name was used in the early 1990s by Roger Karmanik, the boss of the Swedish record label Cold Meat Industry, to describe the musicians on his label.",
        one_liner: "Like walking alone into a deep, cold cave, with echoes coming from far away and no idea what is hiding in the dark.",
        born: [
          "Dark ambient grew out of industrial music in the 1980s. Industrial music was experimental music that appeared in the UK in the late 1970s. It liked to use \"unpleasant\" sounds such as machine noise and banging metal.",
          "In the 1980s, some people who had been making industrial music slowed the noise down and turned up the echo, making dark, quiet works. The name mentioned most often is Lustmord (real name Brian Williams), from Wales in the UK. Critics have called him the \"reluctant pioneer\" of dark ambient."
        ],
        listen_for: [
          { title: "Deep rumbling", text: "Underneath there is often a very low \"rumble,\" like distant thunder or shaking deep underground." },
          { title: "Huge echoes", text: "The sounds have very long reverb, so it sounds like you are in a cave, a basement or an empty factory." },
          { title: "Strange sounds from nowhere", text: "Distant metal noises, sounds like a machine or maybe the wind. These are often real sounds that were recorded and then processed." },
          { title: "Uneasy", text: "Most ambient music wants you to relax. This one does the opposite: it sets out to feel lonely, cold and mysterious." }
        ],
        story: [
          "Lustmord likes to record in places like crypts and caves. He says it is for the special \"acoustics\" of those spaces. His 1990 album Heresy is seen as his breakthrough.",
          "Because it is so good at creating scary, tense moods, dark ambient is often used in film and video game soundtracks. Lustmord worked with other composers on the music for the 1994 film The Crow, and he has also made sound for several video games."
        ],
        descendants: "Dark ambient, drone, horror film music and video game sound effects all influence one another. Since the 2010s, independent labels like Cryo Chamber have released this kind of music, and people online often use it as background for videos about themes like \"the deep sea\" or \"ruins.\"",
        prompt: "dark ambient, ominous low rumble, distant metallic echoes, cold cavernous reverb, unsettling, no drums, no melody, eerie, desolate",
        prompt_zh: "A creepy, lonely soundscape: a threatening low rumble and faraway metal echoes in a cold, cave-like space, with no drums and no tune.",
        vocals: false,
        takes: [
          { id: "f518868e-cba8-4249-bc9d-8de0fcf8cd22", duration: 29.6, bpm: 81.9, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "bass instrument", "techno", "ambient", "dark ominous", "minimal / sparse"] },
          { id: "93b88544-507f-4999-8eee-3bb59fae4699", duration: 29.6, bpm: 62.4, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "ambient", "techno"] }
        ]
      },
      {
        id: "space_music",
        name: "Space Music",
        zh: "",
        name_origin: "The name spread thanks to the American radio show \"Hearts of Space.\" The Berlin School mentioned here means a group of musicians, centered in West Berlin in the 1970s, who made long pieces of electronic music with synthesizers.",
        one_liner: "Like sitting by the window of a spaceship, watching the stars drift slowly past, while a string of electronic notes blinks steadily underneath.",
        born: [
          "In the early 1970s, a group of musicians in West Germany began using synthesizers to make long electronic music that sounds like drifting through the universe. Germans called it kosmische Musik (\"cosmic music\"). The branch centered in West Berlin was later called the Berlin School.",
          "The leading band was Tangerine Dream, formed in West Berlin in 1967. Its 1974 album Phaedra used a sequencer to play a string of notes that kept going round and round, and this became the trademark sound of the style. Klaus Schulze, who was briefly in the band, later became a major figure of the Berlin School too."
        ],
        listen_for: [
          { title: "Electronic notes going round and round", text: "A sequencer plays a fixed string of notes that repeats loop after loop, like lights blinking on a spaceship's control panel." },
          { title: "Shimmering pads", text: "Above it float wide, bright synthesizer chords with a bit of shimmer, like a starry sky." },
          { title: "A huge space", text: "Lots of reverb and echo make the sound seem endless." },
          { title: "Very long pieces", text: "One piece can last 10 to 20 minutes or more, changing slowly, like a long journey." }
        ],
        story: [
          "In 1973, a radio station in Berkeley, California, started a late-night show called \"Music from the Hearts of Space,\" hosted by Stephen Hill. It played only this kind of music that makes you feel like you are floating in space. From 1983 it was broadcast on public radio across the US, and the name \"space music\" spread with it.",
          "The Berlin School sound is still influential today. According to reports, the 2016 American TV series Stranger Things used music by Tangerine Dream, and the show's composers also said the band was an important inspiration for them."
        ],
        descendants: "Space music is often filed under ambient or new age. The Greek musician Vangelis's soundtrack for the film Blade Runner is often given as an example of space music. In the 1980s, Tangerine Dream also scored more than twenty films.",
        prompt: "space music, 1970s Berlin School, cosmic analog synthesizer, slowly pulsing sequencer arpeggio, shimmering pads, floating through outer space, vast, 100 bpm",
        prompt_zh: "1970s Berlin-style electronic music that feels like floating in outer space: old-style synthesizers, a machine-played pattern of notes pulsing slowly (an arpeggio, playing a chord's notes one at a time), and shimmering chords, at 100 beats per minute.",
        vocals: false,
        takes: [
          { id: "b72e8e48-6339-4d6a-a03d-c07d7cc3689f", duration: 27.16, bpm: 199.9, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "synthesizer", "electronic", "ambient"] },
          { id: "2685c05b-c928-4b94-9adc-cd6dfbfa4c45", duration: 29.6, bpm: 100.5, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "synthesizer", "piano", "ambient", "techno"] }
        ]
      },
      {
        id: "downtempo",
        name: "Downtempo",
        zh: "",
        name_origin: "Downtempo means \"slowing the tempo down.\" It is also called downbeat. Its other common name, chill-out, comes from the phrase \"chill out\" (calm down, relax for a bit).",
        one_liner: "Like sitting by the sea on a summer evening watching the sunset: light drums, warm bass, and everything takes its time.",
        born: [
          "In 1989, the London nightclub Heaven had a room called The White Room. The DJs Jimmy Cauty and Alex Paterson (who had formed The Orb together in 1988) played slow ambient music there so tired dancers could sit down and \"chill out.\" Rooms like this for resting were later called chill-out rooms.",
          "Around the same time, at the Café del Mar bar on the Spanish island of Ibiza (opened in 1980), the DJ José Padilla played slow music at sunset from 1991 on, and from 1994 the bar also put out a series of compilations. The slow hip-hop scene in Bristol, England, was another important source of downtempo."
        ],
        listen_for: [
          { title: "Drums, but slow", text: "Unlike ambient, downtempo has clear drums, but they are slow, around 90 beats per minute." },
          { title: "Warm bass", text: "The bass is round and soft. It won't make your heart thump." },
          { title: "Soft keyboards", text: "You often hear electric piano and soft synthesizers, sometimes with a touch of jazz." },
          { title: "Relaxed, not dark", text: "Overall it is relaxed and comfortable, not as dark and sad as trip hop." }
        ],
        story: [
          "In February 1990, The KLF, Jimmy Cauty's group, released an album called Chill Out. Alex Paterson also helped make it but was not credited. That is how the phrase chill-out got tied to this kind of music.",
          "In 1998, the Austrian duo Kruder & Dorfmeister released The K&D Sessions, a collection of their slow, jazzy remakes of other people's songs. It got great reviews and made downtempo even more popular."
        ],
        descendants: "Downtempo later grew into chillwave, and it also mixed with hip-hop to become lo-fi hip hop. Since 2017, the YouTube channel Lofi Girl (originally ChilledCow) has livestreamed lo-fi hip hop \"to study and relax to\" 24 hours a day, so lots of students have heard this sound.",
        bpm_range: [80, 100],
        prompt: "downtempo, chillout, 1990s, relaxed slow breakbeat, warm bass, mellow electric piano, soft synth pads, sunset lounge, 90 bpm",
        prompt_zh: "Relaxing 1990s chill-out music with slow, easygoing drums, warm bass, mellow electric piano and soft synth chords, like a bar at sunset, at 90 beats per minute. (Note: we asked for instrumental music, but the analysis model heard a female voice in clip 1, which means Suno added vocals anyway. Only clip 2 is purely instrumental.)",
        vocals: false,
        takes: [
          { id: "fa542f1a-6218-415b-a8a5-62d24ab70971", duration: 30, bpm: 90.8, key: "A minor", meter: "4/4", heard: ["song", "female vocals", "woodwind", "trip hop", "jazz", "ambient", "dreamy ethereal", "calm peaceful", "minimal / sparse"] },
          { id: "19d62469-4302-414c-8c1f-5868f26d7564", duration: 30.76, bpm: 91, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "ambient", "electronic", "dreamy ethereal", "calm peaceful", "minimal / sparse", "lo-fi"] }
        ]
      },
      {
        id: "trip_hop",
        name: "Trip Hop",
        zh: "",
        name_origin: "Trip hop joins trip (a dreamy, spaced-out feeling) and hip hop. It is said that Andy Pemberton, a journalist at the British magazine Mixmag, was the first to use the name in print, in June 1994.",
        one_liner: "Like an old movie on a rainy day: slow, heavy drums, deep bass and a touch of sad strings.",
        born: [
          "Trip hop was born in Bristol, England, between the late 1980s and the early 1990s. This port city had a strong sound system culture (setting up your own huge speakers to throw parties), brought by Jamaican immigrants, so people there were used to slow, heavy bass.",
          "Some members of a local DJ crew called The Wild Bunch later formed Massive Attack. They slowed down hip-hop drums and added flavors of dub (a kind of reggae with lots of echo and heavy bass), soul music and film soundtracks. The result was very dark music that paints pictures in your head."
        ],
        listen_for: [
          { title: "Slow, heavy drums", text: "The drums sound a lot like hip-hop, but slower and heavier, about 70 to 100 beats per minute." },
          { title: "Very deep bass", text: "The bass is low and round, with a dub reggae flavor." },
          { title: "Old-record texture", text: "It often uses samples, and sometimes you can hear the crackle of vinyl, like listening to an old record." },
          { title: "Movie-like sadness", text: "There are often strings and a sad female voice. The mood is like a black-and-white detective film: dark but fascinating." }
        ],
        story: [
          "In 1991, Massive Attack released its first album, Blue Lines. It is generally seen as the first trip hop album, even though the name didn't exist at all yet.",
          "In 1995, Dummy, the first album by another Bristol band, Portishead, won the UK's Mercury Prize. Funnily enough, Portishead's Geoff Barrow really disliked the trip hop label. He called it \"nonsense\" and a name made up by Londoners. Massive Attack, Portishead and Tricky are often listed as the pioneers of trip hop."
        ],
        descendants: "Trip hop influenced many later pop singers. Critics often say Lana Del Rey's 2012 album Born to Die has quite a few trip hop–style ballads, and FKA twigs's music has also been described as \"trip hop for a new era.\"",
        bpm_range: [70, 100],
        pattern: { bpm: 80, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x......x..x....." }, caption: "The snare lands on beats 2 and 4. The kick is placed off the beat, like in hip-hop, not on every beat. The speed is very slow, so every hit sounds heavy and dragging. This is a simplified typical example; real trip hop often uses drums sampled from old records." },
        prompt: "trip hop, 1990s Bristol, slow heavy breakbeat, deep dub bass, vinyl crackle, moody sampled strings, dark noir atmosphere, melancholic, 80 bpm",
        prompt_zh: "Dark, sad 1990s Bristol-style trip hop: slow, heavy drums, deep reggae-style bass, old-record crackle and gloomy borrowed strings, like a detective movie, at 80 beats per minute.",
        vocals: false,
        takes: [
          { id: "b9c478e9-c67b-4dfc-9594-7b503ae08489", duration: 30.76, bpm: 81.3, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "trip hop"] },
          { id: "266f64e9-27c8-4a79-abad-c5b7a902826b", duration: 30.76, bpm: 80, key: "F minor", meter: "4/4", heard: ["instrumental", "no voice", "bass instrument", "techno"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "trip hop",
          note: "These two clips were given only the words \"trip hop.\" Their measured speeds were about 88 and about 73 beats per minute, and one of them added vocals on its own. The analysis model did not tag any genre for them. The two detailed clips above had very steady speeds (80 and 81 beats per minute), had no vocals, and one was heard as techno. With a detailed prompt, the results were steadier and closer to what you asked for. But none of the four clips was tagged as trip hop by the machine.",
          takes: [
          { id: "f5351a1e-ee11-46b4-b876-a378c304b2cb", duration: 30, bpm: 88, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard"] },
          { id: "e8627076-c7c9-479a-b43d-316d71899b36", duration: 30.76, bpm: 72.5, key: "E minor", meter: "4/4", heard: ["song", "vocals", "keyboard", "ambient"] }
        ]
        }
      },
      {
        id: "idm",
        name: "IDM",
        zh: "",
        name_origin: "IDM is short for intelligent dance music. The name is controversial: it seems to say that other dance music is \"not intelligent.\" In 1997, Aphex Twin said the name was very disrespectful to other people's music. Rephlex, the record label he co-founded, called it braindance instead.",
        one_liner: "Like a precision machine that makes mistakes on purpose: drums too complex to dance along to, but with warm, lovely melodies.",
        born: [
          "In 1992, the British record label Warp released the compilation Artificial Intelligence, with tracks by Aphex Twin, Autechre and others. The cover shows a robot sitting in an armchair. One of Warp's founders said this was meant to tell people that this electronic music was for \"sitting and listening,\" not just for dancing.",
          "In August 1993, an email discussion group called the \"IDM list\" appeared online to talk about this kind of music, and that is how the name IDM spread."
        ],
        listen_for: [
          { title: "Very complex drums", text: "The drums are often chopped into tiny pieces and packed tightly together. Sometimes they sound like a glitch or a skipping record, so they are hard to predict." },
          { title: "Ever-changing rhythm", text: "The beat may suddenly speed up, slow down or change pattern, instead of a steady \"boom boom boom boom.\" The speed has no fixed range either." },
          { title: "Warm melodies", text: "The drums go wild, but on top there are often very gentle, even slightly nostalgic synthesizer melodies." },
          { title: "Best with headphones", text: "There are lots of little details in the sound. Rather than dancing to it, it is better to put on headphones, sit down and listen closely." }
        ],
        story: [
          "IDM's most famous figure is Aphex Twin (real name Richard D. James) from the UK. He grew up in Cornwall, in southwest England, and by his own account started recording at 13 or 14. In 1992 he released Selected Ambient Works 85–92, a collection of tracks he had made since his early teens. Many critics later named it a classic.",
          "Funnily enough, most of these musicians don't like the name IDM. The British musician Mike Paradinas (known as µ-Ziq), who is also filed under IDM, said the term is used mainly in North America, and that few people in the UK actually call it that."
        ],
        descendants: "IDM's restless, always-glitching drums influenced many later experimental electronic musicians, and the internet-era style glitchcore is often compared to it. Autechre, Squarepusher and Boards of Canada are other names often mentioned with IDM.",
        prompt: "IDM, intelligent dance music, 1990s, intricate glitchy drum programming, unpredictable shifting rhythms, warm melodic analog synths, cerebral, experimental, 130 bpm",
        prompt_zh: "Experimental 1990s electronic music that makes you think: detailed, glitchy machine drums with rhythms that keep changing in surprising ways, under warm, tuneful old-style synthesizers, at 130 beats per minute.",
        vocals: false,
        takes: [
          { id: "e117e165-7903-4c9d-8a06-cfcbaf0e319b", duration: 30.76, bpm: 131.4, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "plucked string", "ambient", "techno", "minimal / sparse"] },
          { id: "a03ace3b-a349-44c7-86dc-04f38a02a8ab", duration: 30.76, bpm: 131.3, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "plucked string", "techno", "ambient", "minimal / sparse"] }
        ],
        compare: {
          label: "Compare: what if you give only the genre name?",
          prompt: "IDM",
          note: "These two clips were given only the word \"IDM.\" All four clips (including the two detailed ones above) were tagged by the analysis model as electronic, ambient and techno, and none was tagged as IDM. Their speeds were all between 131 and 138 beats per minute. One of the name-only clips also added vocals on its own. IDM is a hard style to define, and even the machine could only say \"electronic music.\" Listen for yourself: are the drum rhythms irregular, and do they keep changing?",
          takes: [
          { id: "b37b1e75-f546-43f9-9b8b-67959ef33245", duration: 29.6, bpm: 133.5, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "loop", "techno", "ambient", "minimal / sparse"] },
          { id: "acb9b68d-f9c1-48d3-95d8-7e2aba6bef92", duration: 30.76, bpm: 138, key: "Bb major", meter: "4/4", heard: ["song", "male and female vocals", "piano", "ambient", "techno", "calm peaceful", "dreamy ethereal", "minimal / sparse"] }
        ]
        }
      },
      {
        id: "vaporwave",
        name: "Vaporwave",
        zh: "",
        name_origin: "The name comes from vaporware, which means \"software that was announced but never actually released,\" like a cloud of vapor you can see but can't touch. Reportedly, the word vaporwave first appeared in a blog post in October 2011.",
        one_liner: "Like standing in an empty 1980s department store, listening to slowed-down, blurry, echoing background music and missing an era you never even lived through.",
        born: [
          "Vaporwave was born online in the early 2010s. Its creators mostly used online nicknames and posted their work on sites like Bandcamp.",
          "In August 2010, the American musician Daniel Lopatin released Chuck Person's Eccojams Vol. 1, which took bits of 1980s pop songs, slowed them down, repeated them and added echo. In December 2011, another American musician, using the name Macintosh Plus, released Floral Shoppe, which is often treated as the first truly fully formed vaporwave album."
        ],
        listen_for: [
          { title: "Old music slowed down", text: "It samples 1980s and 1990s smooth jazz, elevator music, shopping mall announcements or Japanese city pop, then slows it down and lowers the pitch." },
          { title: "Lots of repeating", text: "A short bit is cut out and played over and over, like a stuck record." },
          { title: "Thick echo", text: "Lots of reverb makes the sound foggy and far away, like something heard in a dream." },
          { title: "Nostalgic but a bit strange", text: "It sounds comfortable and nostalgic, but also a little empty and unreal." }
        ],
        story: [
          "The second track on Floral Shoppe is actually the American singer Diana Ross's \"It's Your Move,\" slowed down, chopped up and repeated. The cover shows a bust of Helios, the ancient Greek sun god, with a checkered floor and a pink Japanese title.",
          "This visual style later became vaporwave's trademark: ancient Greek statues, old Windows 95 computer screens, palm trees, pink and purple, and Japanese text. One critic has said vaporwave was the first music genre to be born and \"die\" entirely online."
        ],
        descendants: "Vaporwave grew several branches: future funk (appearing around 2013), which is faster and happier and samples lots of Japanese city pop; mallsoft, which imitates the sound of empty shopping malls; and hardvapour, which is faster and harder. It also got many people to rediscover 1980s Japanese pop music.",
        prompt: "vaporwave, slowed-down 1980s smooth jazz and elevator music sample, pitched down, chopped and looped, heavy reverb, nostalgic shopping mall, dreamy, hazy, 80 bpm",
        prompt_zh: "Bits of 1980s smooth jazz and elevator music, slowed down, lowered in pitch, chopped and looped with lots of echo, so it sounds like a dreamy, hazy, nostalgic shopping mall, at 80 beats per minute. (Note: we asked for instrumental music, but the analysis model heard a female voice in both clips, which means Suno added vocals anyway.)",
        vocals: false,
        takes: [
          { id: "4aeafc95-329f-48f0-a9d8-871fd8a19403", duration: 30.76, bpm: 75.1, key: "Eb major", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "saxophone", "vaporwave", "synthwave", "dreamy ethereal", "calm peaceful", "lo-fi"] },
          { id: "6497e6c5-016a-4fa9-a3af-81630c3dce60", duration: 30.76, bpm: 75.4, key: "Eb major", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "electronic", "dreamy ethereal", "lo-fi"] }
        ]
      }
    ],
    pairs: [
      { a: "ambient", b: "new_age", difference: "Both are very relaxing and sound alike at first. Listen for a tune you can hum: new age usually has a clear, pretty melody and often uses acoustic instruments like piano, harp and flute. Ambient often has no clear melody, just slowly drifting sounds and lots of empty space. What matters is the mood of the whole space." },
      { a: "drone", b: "dark_ambient", difference: "Neither has a beat, and both can be very low and deep. Drone is about \"holding one note\" so you focus on the changing overtones inside it. Dark ambient is about a \"scary, uneasy mood,\" and it adds distant metal sounds, echoes and all kinds of strange sounds from nowhere." },
      { a: "ambient", b: "space_music", difference: "Both have long synthesizer sounds. Listen for a string of electronic notes going round and round steadily: Berlin School space music often has a repeating pattern played by a sequencer, like a spaceship's control panel blinking. Ambient is usually quieter and rarely has even that kind of steady pulse." },
      { a: "downtempo", b: "trip_hop", difference: "Both have slow drums. Listen to the mood: downtempo is brighter and more relaxed, like a beach bar at sunset. Trip hop is darker and sadder, with heavier drums, often with vinyl crackle and movie-like strings, like a detective film on a rainy day." },
      { a: "vaporwave", b: "downtempo", difference: "Both are slow and relaxed. Listen for whether the sound is \"old music slowed down\": vaporwave is almost entirely made of 1980s songs slowed down, lowered in pitch and repeated, so it sounds foggy and a little unreal. Downtempo is newly written music, and its sound is clear and warm." }
    ]
  }
;
