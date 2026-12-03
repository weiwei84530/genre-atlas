// Data for the genre listening guide (index.html renders whatever is in this array).
// One object per family. `prompt` is the exact style string sent to Suno (instrumental, 30 s, model v6).
// Each request returns two takes. bpm/key/meter/heard come from Suno's audio-analysis tool, i.e. what a
// tagging model measured in the audio, not what was asked for.
// Story text was drafted and web-checked by a research agent on 2026-12-02. Rewritten for junior-high readers
// (no music background) on 2026-12-02; facts added in the rewrite were checked against at least two sources.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
(window.FAMILIES = window.FAMILIES || {}).edm =
  {
    id: "edm",
    name: "Electronic Dance Music",
    en: "Electronic Dance Music",
    tagline: "Music made with machines to get people dancing",
    intro: [
      "Electronic dance music is a big family of styles. What they share: most of the sounds are made with machines and computers, and the music is built to keep people dancing all night.",
      "The story starts with disco (the dance music of the 1970s). In 1979, disco faded from the American mainstream. But it did not disappear. It went back to underground clubs and kept changing.",
      "At the Warehouse club in Chicago, DJ Frankie Knuckles re-edited disco records and added beats from a drum machine. By the early 1980s, this slowly grew into House. Around the same time in Detroit, three young men, Juan Atkins, Derrick May and Kevin Saunderson, used synthesizers to make Techno, a colder, more machine-like sound.",
      "In the late 1980s, these American records crossed the ocean to Britain. In 1988 and 1989, Britain went wild for huge outdoor dance parties (raves). People called it the \"Second Summer of Love,\" after the 1967 \"Summer of Love,\" when young American hippies gathered to celebrate. Germany joined in too: around the fall of the Berlin Wall, techno took root in Berlin, and the techno scene in Frankfurt, Germany, gave birth to Trance.",
      "In Britain, the music split into several paths. At raves the drums got faster and faster, becoming jungle and then Drum and Bass. Another path took New York garage house (a kind of house with soulful, church-style singing) and remade it as UK Garage, and a darker branch of UK Garage grew into Dubstep. House also slowed down in the chill-out rooms of rave parties and became Ambient House. Trance went in a more trippy direction to become Psytrance, and in a harder direction, mainly around the Netherlands, to become Hardstyle. The nine styles on this page are nine branches of this family tree."
    ],
    terms: [
      { term: "BPM", zh: "beats per minute", explain: "BPM stands for beats per minute: how many beats there are in one minute. The bigger the number, the faster the music. You walk at a little over 100 BPM, and when you run hard your heart can beat around 170 times a minute." },
      { term: "DJ", zh: "the person playing records", explain: "The person who plays the music at a party or club. A good DJ does more than press play. They blend one song smoothly into the next and pick what to play based on the mood of the crowd." },
      { term: "drum machine", zh: "", explain: "A machine that plays drums by itself. You set which steps get the big drum and which get the snare, and it repeats them exactly, forever. It never gets tired and never misses a beat." },
      { term: "synthesizer", zh: "electronic sound-making instrument", explain: "An instrument that makes sounds \"out of thin air\" with circuits or a computer. It usually looks like a keyboard. It can copy a piano or strings, or make strange sounds that don't exist in the real world, like the laser sounds in sci-fi movies." },
      { term: "sample", zh: "a borrowed bit of sound", explain: "A short piece of sound cut from someone else's record and reused in your own track. It's like making a scrapbook: you cut pictures out of magazines and put them together into a new picture." },
      { term: "loop", zh: "a repeating section", explain: "A short piece of sound that plays over and over. As soon as it ends, it starts again, like running laps around a track. A lot of electronic dance music is made by stacking several loops on top of each other." },
      { term: "remix", zh: "a reworked version", explain: "Taking a song that already exists and rearranging its drums, bass and vocals to make a new version. It's like cooking the same dish with new ingredients and a new method, so it ends up tasting different." },
      { term: "rave", zh: "all-night dance party", explain: "A huge dance party that became popular in Britain in the late 1980s. Raves were often held in warehouses or empty fields outside town, went on all night, and mostly played electronic dance music." },
      { term: "sub-bass", zh: "very deep bass", explain: "Bass so low that your ears can barely tell the note, but you can feel it shaking your chest. In front of the big speakers in a club, you don't so much hear it with your ears as \"feel\" it with your body." },
      { term: "hi-hat", zh: "a pair of cymbals", explain: "Two small metal cymbals stacked together in a drum kit. They make a \"chk, chk\" or \"ts, ts\" sound. When the two cymbals are pressed shut, the sound is short (closed hi-hat). When they are open, they ring out with a long \"tsssss\" (open hi-hat)." },
      { term: "kick", zh: "the bass drum", explain: "The biggest, lowest drum in a drum kit, the one that goes \"boom, boom.\" In electronic dance music it usually works like a heartbeat, and everyone steps along to it." },
      { term: "snare", zh: "the sharp, crisp drum", explain: "A drum with a sharp, crisp sound and a bit of a rattle: the \"crack\" or \"smack.\" It usually lands on beats 2 and 4, so together with the kick you get \"boom, crack, boom, crack.\" Electronic music often uses a handclap (clap) instead." }
    ],
    lanes: [
      { id: "disco", label: "Disco", start: 1972, parent: null },
      { id: "house", label: "House", start: 1981, parent: "disco" },
      { id: "techno", label: "Techno", start: 1984, parent: "disco" },
      { id: "hardcore", label: "Rave / Breakbeat Hardcore", start: 1989, parent: "house" },
      { id: "trance", label: "Trance", start: 1990, parent: "techno" },
      { id: "jungle", label: "Jungle", start: 1992, parent: "hardcore" },
      { id: "drum_and_bass", label: "Drum and Bass", start: 1993, parent: "jungle" },
      { id: "uk_garage", label: "UK Garage", start: 1994, parent: "house" },
      { id: "dubstep", label: "Dubstep", start: 2001, parent: "uk_garage" },
      { id: "ambient_house", label: "Ambient House", start: 1989, parent: "house" },
      { id: "psytrance", label: "Goa trance / Psytrance", start: 1993, parent: "trance" },
      { id: "hardstyle", label: "Hardstyle", start: 1999, parent: "trance" }
    ],
    timeline: [
      { year: 1977, lane: "disco", title: "The Warehouse opens", text: "The Warehouse club opens in Chicago, with DJ Frankie Knuckles playing the records. This is where house later grew up." },
      { year: 1979, lane: "disco", title: "Disco Demolition Night", text: "Disco Demolition Night is held at Comiskey Park, a baseball stadium in Chicago. It is often seen as the symbol of disco fading from the American mainstream." },
      { year: 1984, lane: "house", title: "An early house record", text: "Jesse Saunders releases \"On and On,\" often called one of the very first house records." },
      { year: 1985, lane: "techno", title: "Often called the first techno track", text: "Juan Atkins, under the name Model 500, releases \"No UFO's.\" It is generally seen as the first techno track (though people still argue about which one really came first)." },
      { year: 1988, lane: "techno", title: "Techno makes its name in Britain", text: "The British compilation album Techno! The New Dance Sound of Detroit introduces the name \"techno\" to British listeners and presents it as a different style from Chicago house. (In Detroit itself, the word had actually been used earlier.) The same year, Britain's acid house craze explodes. Acid house is house with squelchy, squeaky sounds made on the Roland TB-303 bass machine." },
      { year: 1989, lane: "techno", title: "The Love Parade begins", text: "The first Love Parade is held in West Berlin. It is a street party where people dance as they march. A few months later, the Berlin Wall falls." },
      { year: 1989, lane: "ambient_house", title: "A new sound in the chill-out room", text: "Next to the acid house night at Heaven, a London club, there is a chill-out room called the White Room. There, Alex Paterson and Jimmy Cauty play slow, gentle music. In October that year, The Orb, Paterson and Cauty's group, releases \"A Huge Ever Growing Pulsating Brain That Rules from the Centre of the Ultraworld,\" a key early ambient house track." },
      { year: 1990, lane: "trance", title: "An early trance classic", text: "Age of Love releases \"The Age of Love\" in Belgium. It is a key early trance track." },
      { year: 1994, lane: "drum_and_bass", title: "Goldie, \"Inner City Life\"", text: "Goldie releases \"Inner City Life\" in November 1994. At the time, the single only reached No. 49 on the UK chart. But the next year, the album it appeared on, Timeless, reached No. 7 on the UK album chart. This is often seen as the turning point when jungle and Drum and Bass started getting mainstream attention." },
      { year: 1994, lane: "psytrance", title: "Goa trance on British radio", text: "British DJ Paul Oakenfold strongly promotes Goa trance through his record label, Perfecto. In December 1994, he plays two hours of Goa trance on BBC Radio 1's Essential Mix show. This episode later became known as the \"Goa Mix,\" and it is often credited with introducing many more people to this music, which started at beach parties in Goa, India." },
      { year: 2001, lane: "dubstep", title: "FWD>> begins", text: "The FWD>> party starts in London. It later becomes the most important meeting place for dubstep." },
      { year: 2003, lane: "hardstyle", title: "The first Defqon.1", text: "Q-dance, a Dutch company, holds the first Defqon.1 festival on the beach in Almere, the Netherlands. It focuses on hardstyle and is later often called one of the biggest hard dance festivals in the world." },
      { year: 2010, lane: "techno", title: "The end of the Love Parade", text: "At the Love Parade in Duisburg, Germany, a crowd crush kills 21 people and injures hundreds. The organizers then announce that the event will never be held again." },
      { year: 2011, lane: "house", title: "EDM explodes in the U.S.", text: "EDM is short for electronic dance music. Swedish DJ group Swedish House Mafia plays a show at Madison Square Garden in New York (an arena that holds about 20,000 people), and tickets reportedly sell out within minutes. This is often seen as the symbol of electronic dance music becoming mainstream big business in America." },
      { year: 2012, lane: "dubstep", title: "Dubstep wins a Grammy", text: "American producer Skrillex wins the Grammy for Best Dance Recording with \"Scary Monsters and Nice Sprites,\" one of three Grammys he takes home that night. His style is a louder, more aggressive American dubstep." },
      { year: 2016, lane: "psytrance", title: "A trance star plays psytrance", text: "Dutch trance DJ Armin van Buuren teams up with Israeli duo Vini Vici on \"Great Spirit.\" It is reportedly Armin's first psytrance track. It later earns gold certifications in Germany, France, the Netherlands and other countries." },
      { year: 2021, lane: "drum_and_bass", title: "TikTok brings DnB back", text: "British singer PinkPantheress goes viral on TikTok. Her song \"Break It Off\" samples \"Circles,\" a famous 1990s drum and bass track. The usual story is that she helped many young people hear drum and bass again." },
      { year: 2022, lane: "uk_garage", title: "UK garage back at No. 1", text: "\"B.O.T.A. (Baddest Of Them All)\" by Eliza Rose and Interplanetary Criminal goes to No. 1 on the UK singles chart. Interplanetary Criminal is often seen as one of the leading figures of this UK garage revival." },
      { year: 2023, lane: "house", title: "Beyoncé honors house", text: "Beyoncé's album Renaissance, full of house influences, wins the Grammy for Best Dance/Electronic Album. In her speech, she thanks the queer community (gay, transgender and other LGBTQ+ people) for inventing this music." },
      { year: 2024, lane: "techno", title: "Berlin techno becomes heritage", text: "Berlin's techno culture is added to Germany's national list of \"intangible cultural heritage\" (culture you can't touch, like festivals, crafts and performances; this is Germany's own national list, set up under a UNESCO treaty, not UNESCO's world list). One of the people who pushed for it is Dr. Motte, the founder of the Love Parade." }
    ],
    rhythms: [
      {
        id: "four_on_the_floor",
        term: "four-on-the-floor",
        zh: "a kick on every beat",
        meaning: "The kick drum hits on every beat, \"boom, boom, boom, boom,\" nonstop from start to finish. It is like a steady heartbeat that makes it easy for the whole dance floor to follow. House, techno and trance are all built on it.",
        pattern: { bpm: 124, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "Look at the kick on the bottom row first: there is one hit on every beat, lined up neatly. Then look at the hi-hat on the top row: it lands exactly \"between\" two kicks, so you hear \"boom—tss—boom—tss.\"" },
        clips: ["73f5ff51-47e9-408b-8934-70371b7ba8cc", "96bbeaf8-b594-42ca-9091-adb9ed0d44c1"]
      },
      {
        id: "breakbeat",
        term: "breakbeat",
        zh: "a chopped-up drum break",
        meaning: "Take the few seconds where the drummer plays alone on an old funk or soul record, cut them out, chop them up and rearrange them into a beat. The most famous one is a drum part from the 1969 song \"Amen, Brother\" by The Winstons, called the Amen break. It is not as tidy as four-on-the-floor. It sounds messier and bouncier, and it is the heart of drum and bass.",
        pattern: { bpm: 136, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x..x.x..x..x", kick: "x.x.......xx...." }, caption: "Compare it with four-on-the-floor: the kick no longer hits on every beat. Instead, the hits bunch together and then leave a big gap. The snare doesn't only land on beats 2 and 4 either. Extra hits pop up in between, so it sounds like it's jumping around." },
        clips: ["c33ee84b-6998-49f2-8332-1f3e3771c5ca", "b9337dda-3e11-4b60-96b2-bb251e445bf7"]
      },
      {
        id: "half_time",
        term: "half-time",
        zh: "feels half as fast",
        meaning: "The gap between snare hits is doubled. For example, the snare hits only once per bar, on beat 3. The song's speed doesn't actually change, but your ears feel it as half as fast. So a 140 BPM track sounds slow and heavy, like 70 BPM.",
        pattern: { bpm: 140, rows: { hat: "..x...x...x...x.", snare: "........x.......", kick: "x.....x........." }, caption: "Look at the snare in the middle row: there is only one hit in the whole bar, right in the center (beat 3). Normally the snare hits twice per bar. Here it hits once, so it sounds like the speed has been cut in half." },
        clips: ["4e97e3cd-6549-4c25-85ad-944017a0a5bb", "8a9b445a-3a70-4fa1-bee9-3d7490705c80"]
      },
      {
        id: "two_step",
        term: "2-step",
        zh: "a skipping beat",
        meaning: "Take some kicks out of four-on-the-floor and move the remaining strong hits around, and the beat starts to skip and bounce, like taking little skipping steps on purpose while you walk. This is the signature beat of UK Garage.",
        pattern: { bpm: 132, swing: true, rows: { hat: "x.xx.xx.x.xx.xx.", snare: "....x.......x...", kick: "x.........x....." }, caption: "The kick has only two hits per bar, and the second one comes a little late on purpose, leaving an empty space in between. The hi-hat has lots of spots where \"two hits stick together.\" Add some swing (a bouncy, uneven feel), and it starts to hop." },
        clips: ["435a1c69-a5df-4b51-8f1e-2d8b41a70f1d", "ac53b8e7-9f5d-4802-8196-2f2a4033f5ce"]
      }
    ],
    genres: [
      {
        id: "house",
        name: "House",
        zh: "",
        name_origin: "The most common story is that the name comes from the short form of the Warehouse club in Chicago, meaning \"the kind of music you hear at the Warehouse.\" But there is more than one story. For example, Chicago musician Larry Heard believes the name comes from DJs making music at home (in the house). So all we can say is \"reportedly.\"",
        one_liner: "Like a steady, warm heartbeat with piano and church-style singing on top. You can't help nodding along.",
        born: [
          "House was born in the early 1980s in Chicago's underground clubs. The most important one was called the Warehouse. Most of its regulars were Black and Latino gay men, people who were often pushed out by mainstream society.",
          "The DJ there, Frankie Knuckles, cut and mixed disco together with European electronic music, then added handclaps and hi-hats with a drum machine. He \"rebuilt\" the original songs into longer versions that were better for dancing nonstop. Little by little, house took shape."
        ],
        listen_for: [
          { title: "A kick on every beat", text: "\"Boom, boom, boom, boom,\" steady from start to finish. This is four-on-the-floor." },
          { title: "A hiss between beats", text: "Between two kicks there is a \"tss\" from the hi-hat, and beats 2 and 4 often have a handclap." },
          { title: "Piano chords", text: "You often hear a piano playing short, punchy chords, \"dang, dang,\" plus warm vocals with a gospel or disco feel." },
          { title: "A gooey, weird bass", text: "If the bass sounds twisty and gooey, like it's \"talking\" with a \"wow-wow\" sound, that's acid house, a branch of house." }
        ],
        story: [
          "Early house producers had simple tools, often just a drum machine and a synthesizer. One drum machine people often mention is the Roland TR-808, released in 1980. Its kick and handclap sounds later showed up in countless songs.",
          "Because of this, house sounded a bit homemade: the drums were machines, and the melody was often just a few repeated notes, yet it hit really hard. This music, made with simple tools, later spread from Chicago all the way to Britain."
        ],
        descendants: "House later grew many branches, such as acid house, with its weird, gooey bass, and deep house, which is softer and more relaxed. When it reached Britain, it sparked rave culture. New York's garage house became the root of UK Garage.",
        bpm_range: [115, 130],
        pattern: { bpm: 124, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "The kick on the bottom row hits on every beat, like a steady heartbeat. The hi-hat sits between the kicks, making \"boom—tss—boom—tss.\" This is a simplified, typical example. Real songs add all kinds of changes." },
        prompt: "Chicago house, 1980s, four-on-the-floor drum machine, offbeat open hi-hat, piano stabs, warm bassline, soulful, 122 bpm",
        prompt_zh: "Asks for 1980s Chicago house: a drum machine kicking on every beat, an open hi-hat between the beats, short piano chords, a warm bass line and soulful feeling, at 122 beats per minute.",
        takes: [
          { id: "2b2956b1-5dcf-4d5d-893c-8579c78c1031", duration: 30.76, bpm: 123.4, key: "D minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "house"] },
          { id: "fdd46f2e-b648-43cc-807b-78321164a0c5", duration: 30.76, bpm: 124.2, key: "D minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "house"] }
        ],
        compare: {
          label: "Compare: what if you only give the genre name?",
          prompt: "house",
          note: "These two clips were given just one word: \"house.\" Besides house, the analysis model also heard techno and deep house in them, which means the result was less clear. The detailed version above was judged as house only. The clearer your prompt, the closer the result is to what you want.",
          takes: [
            { id: "b2501a50-fc35-48e8-bbdd-833ec694ff8a", duration: 30.76, bpm: 125.4, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "techno", "deep house"] },
            { id: "2f9cd22a-9c87-4b85-80f6-13a7b463e841", duration: 30, bpm: 123.2, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "house", "techno", "minimal / sparse"] }
          ]
        }
      },
      {
        id: "techno",
        name: "Techno",
        zh: "",
        name_origin: "Techno comes from the same root as \"technology.\" Juan Atkins reportedly got the idea from the phrase \"techno rebels\" in The Third Wave, a 1980 book by American writer Alvin Toffler.",
        one_liner: "Like walking into a factory still running at midnight. The machines repeat the same moves, and the longer you listen, the more hooked you get.",
        born: [
          "Techno was born in the first half of the 1980s in Detroit, in the United States. The city is famous for its car factories, full of machines and assembly lines.",
          "Techno was started by three young men: Juan Atkins, Derrick May and Kevin Saunderson. They had all gone to high school in Belleville, a small town near Detroit, so people call them the Belleville Three. Using synthesizers and drum machines, they made dance music that sounded like the future, like machines."
        ],
        listen_for: [
          { title: "A steady kick", text: "Like house, the kick hits on every beat, but it is usually faster, harder and more driving." },
          { title: "Cold machine sounds", text: "The sound is cold, like machines at work. There is rarely any singing, and rarely any warm piano." },
          { title: "A short loop that keeps turning", text: "A short synthesizer melody repeats for several minutes, almost like hypnosis." },
          { title: "Sounds that change slowly", text: "The track doesn't build to a big chorus. Instead, the sounds slowly get brighter or darker, as if someone were slowly turning a knob on a radio." }
        ],
        story: [
          "In 1988, a compilation album came out in Britain called Techno! The New Dance Sound of Detroit. This record got British listeners to start treating techno as a different kind of music from Chicago house.",
          "Interestingly, techno always stayed a niche sound in its home country, the U.S. Instead, it became the music that huge numbers of young people went crazy for in Britain and Germany. Later, Berlin even became techno's second home."
        ],
        descendants: "After the Berlin Wall fell, clubs like Tresor opened in Berlin (Tresor was in an old vault under a former department store; \"Tresor\" is German for \"safe\"), making Berlin techno's second major center. The techno scene in Frankfurt, Germany, gave birth to trance.",
        bpm_range: [125, 135],
        pattern: { bpm: 132, rows: { hat: "xxoxxxoxxxoxxxox", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "Like house, the kick hits on every beat. But the hi-hat on the top row hits on almost every step, like a machine going \"ts-ts-tsss-ts\" nonstop. This packed feeling makes techno sound tighter, as if it's in a hurry." },
        prompt: "Detroit techno, late 1980s, driving four-on-the-floor kick, hypnotic synth sequence, futuristic, mechanical, minimal, 130 bpm",
        prompt_zh: "Asks for late-1980s Detroit techno: a kick that pushes forward on every beat, a hypnotic repeating synth melody, and a futuristic, machine-like, stripped-down sound, at 130 beats per minute.",
        takes: [
          { id: "cd6d34c7-0004-48ec-93ff-535ccf85ee17", duration: 30, bpm: 132.9, key: "F minor", meter: "4/4", heard: ["instrumental", "no voice", "techno", "minimal / sparse"] },
          { id: "4d142dac-b649-4d86-975f-274c770b14d6", duration: 30.76, bpm: 130.8, key: "F minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "techno", "minimal / sparse"] }
        ]
      },
      {
        id: "trance",
        name: "Trance",
        zh: "",
        name_origin: "The English word \"trance\" means a dreamy, dazed state, when you feel like you're floating into another world. The name points to the feeling this music wants to give you.",
        one_liner: "Like a roller coaster: it slowly climbs to the top, goes quiet for a moment, then the whole song carries you racing down.",
        born: [
          "Trance grew out of the techno scene in Frankfurt, Germany, in the late 1980s and early 1990s, along with a scene around EBM (Electronic Body Music, a hard, heavy-beat kind of electronic music).",
          "German DJ Sven Väth helped found the record labels Eye Q (1991) and Harthouse (1992), which released many early trance classics."
        ],
        listen_for: [
          { title: "The drums suddenly vanish", text: "In the middle of the track, all the drums stop, and only chords and melody float along (the breakdown)." },
          { title: "Slowly building back up", text: "Then sounds stack up layer by layer, getting more and more tense (the build-up). Finally the kick comes back and the whole song bursts open." },
          { title: "Notes spinning fast", text: "A run of notes races up and down, like spinning water drops. This is called an arpeggio (playing the notes of a chord one by one, quickly)." },
          { title: "Thick, bright chords", text: "The synth chords sound like lots of violins playing together: thick, bright and full of feeling, often a little sad." }
        ],
        story: [
          "When \"The Age of Love\" came out in Belgium in 1990, it actually didn't sell well.",
          "The turning point came in 1992. German duo Jam & Spoon made a remix of it called \"Watch Out for Stella,\" and only then did it become a big hit. Many of the ideas in this version later became trademarks of trance, and it is often seen as the model for trance."
        ],
        descendants: "Trance later split into Goa trance (which came from beach parties in Goa, India, and later led to the more trippy psytrance), uplifting trance, which is more emotional and soaring, and hard trance, which is harder and faster. Hard trance in turn influenced hardstyle.",
        bpm_range: [128, 140],
        pattern: { bpm: 138, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x...", bass: ".xxx.xxx.xxx.xxx" }, caption: "The top three rows of drums are almost exactly the same as house. The difference is the bass at the bottom: it fills the gaps between kicks, rolling along \"boom-da-da-da, boom-da-da-da.\" Add melody and emotional ups and downs, and that's the sound of trance." },
        prompt: "1990s trance, euphoric supersaw lead, rolling arpeggio, build and breakdown, four-on-the-floor kick, 138 bpm",
        prompt_zh: "Asks for 1990s trance: an exciting, thick, bright synth melody (supersaw, a sound like many synths playing at once), a rolling arpeggio, parts that build up and parts where the drums drop out, and a kick on every beat, at 138 beats per minute.",
        takes: [
          { id: "f9558bf7-9500-4d00-9fff-6c0bb9e9d4e8", duration: 30.76, bpm: 138, key: "F minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "techno", "trance"] },
          { id: "42a7d941-259a-407d-9976-9edb611e8153", duration: 30.76, bpm: 138, key: "Ab minor", meter: "4/4", heard: ["song", "female vocals", "synthesizer", "techno", "trance"] }
        ]
      },
      {
        id: "drum_and_bass",
        name: "Drum and Bass",
        zh: "",
        name_origin: "The name means exactly what it says: drum and bass. The stars of this music are fast, chopped-up drums and low, heavy bass. Everything else plays a supporting role. It is often shortened to DnB or D&B.",
        one_liner: "The drums race like they're sprinting, while the bass underneath sways slowly and heavily. Fast and slow at the same time.",
        born: [
          "Drum and Bass was born in Britain in the early 1990s.",
          "Around 1990, a music called breakbeat hardcore was popular at British raves. It took chopped-up drum breaks and kept speeding them up. As it kept changing, it became jungle, and jungle grew into Drum and Bass."
        ],
        listen_for: [
          { title: "Very fast", text: "About 160–180 beats per minute, much faster than house." },
          { title: "Chopped-up drums", text: "The drums are not an even \"boom-boom-boom-boom.\" They are breakbeats, chopped up and rebuilt. The most common one is the Amen break." },
          { title: "Fast on top, slow below", text: "A very deep sub-bass moves slowly underneath, in contrast with the racing drums on top." },
          { title: "Two moods", text: "The liquid style is gentle, with warm chords and vocals. The neurofunk style is fierce, with bass that sounds like grinding metal." }
        ],
        story: [
          "In 1997, the album New Forms by Roni Size & Reprazent won Britain's Mercury Prize (an important British award for the best album of the year).",
          "Before this, drum and bass was seen as music you could only hear in clubs and on underground radio. The award made mainstream critics start taking it seriously."
        ],
        descendants: "Drum and Bass later split into liquid funk, with soft melodies, and neurofunk, which grew out of techstep and has a cold, hard sound. In the 2020s, young people discovered it again through platforms like TikTok.",
        bpm_range: [160, 180],
        pattern: { bpm: 174, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.........x....." }, caption: "The grid doesn't look busy, but remember the speed is 174 BPM, much faster than house. The kick hits only twice per bar, and the second hit is shifted out of place on purpose. The snare lands on beats 2 and 4. Overall it sounds fast and jumpy: \"boom—crack—boom-crack.\"" },
        prompt: "drum and bass, 1990s UK jungle roots, fast chopped breakbeat, deep sub bass, atmospheric pads, 174 bpm",
        prompt_zh: "Asks for drum and bass with roots in 1990s UK jungle: fast, chopped-up breakbeat drums, a very deep sub-bass and long, airy background chords (pads), at 174 beats per minute.",
        takes: [
          { id: "cfa30829-d316-4894-ae05-135ad5259a1e", duration: 30.76, bpm: 173.9, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "drum kit", "neurofunk", "liquid drum and bass"] },
          { id: "71324774-981d-433e-871a-73e0c5fbdfd2", duration: 30.76, bpm: 173.9, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "drum kit", "drum and bass", "neurofunk"] }
        ]
      },
      {
        id: "dubstep",
        name: "Dubstep",
        zh: "",
        name_origin: "Dubstep is two words joined together: \"dub\" means Jamaican dub reggae (reggae with lots of echo and heavy bass), and \"step\" comes from the 2-step beat of UK Garage. The name itself tells you its two ancestors.",
        one_liner: "Slow and heavy. The bass sounds like a giant monster breathing, with lots of empty space that makes you hold your breath.",
        born: [
          "Dubstep was born in South London in the early 2000s.",
          "It had a few important early homes: Big Apple Records, a record shop in Croydon; the FWD>> party, which started in 2001; and DMZ, a party run by the duo Digital Mystikz in Brixton. In these places, a small group of people swapped records and tested new tracks, slowly shaping this sound."
        ],
        listen_for: [
          { title: "Sounds half as fast", text: "The listed speed is about 140 BPM, but it sounds like 70 BPM. That's half-time. The measured BPM of the two clips below is exactly 70." },
          { title: "Lots of empty space", text: "The kick is on beat 1 and the snare on beat 3, with nothing in between, as if waiting for something." },
          { title: "Wobbling bass", text: "The heavy sub-bass opens and closes, \"wub—wub—wub.\" People call it wobble bass." },
          { title: "Dark echoes", text: "Early UK dubstep is dark and sparse, with the long echoes of dub reggae." }
        ],
        story: [
          "In January 2006, Mary Anne Hobbs, a DJ on BBC Radio 1 (Britain's national radio station), presented a special show called \"Dubstep Warz,\" inviting dubstep producers to take turns playing.",
          "A sound that had only circulated in a small South London scene was suddenly heard by listeners across the country and even abroad. Many people say this was the turning point when dubstep came out of the underground."
        ],
        descendants: "In the late 2000s and early 2010s, a louder, more aggressive style called brostep appeared in the U.S., with bass that sounds like a robot roaring. Its leading figure, Skrillex, won a Grammy in 2012, making dubstep huge in America.",
        bpm_range: [138, 142],
        pattern: { bpm: 140, rows: { hat: "..x...x...x...x.", snare: "........x.......", kick: "x.....x........." }, caption: "Look at the snare in the middle: it appears only once per bar, right in the center, so it sounds half as fast. The kick has only two hits too. Most of the grid is empty, and that empty space is left for the heavy bass." },
        prompt: "early UK dubstep, South London 2000s, half-time drums, heavy wobble sub bass, dark, sparse, 140 bpm",
        prompt_zh: "Asks for early UK dubstep from 2000s South London: half-time drums, a heavy wobbling sub-bass, and a dark, sparse sound with lots of empty space, at 140 beats per minute.",
        takes: [
          { id: "995de028-5239-4fab-8bf1-2b3bc8780c17", duration: 30.76, bpm: 70, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "bass instrument", "dubstep", "riddim"] },
          { id: "14290fbf-fa57-4ce4-b679-b9f7b63d521b", duration: 30.76, bpm: 70, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "bass instrument", "dubstep", "trap edm", "trap"] }
        ]
      },
      {
        id: "uk_garage",
        name: "UK Garage",
        zh: "",
        name_origin: "\"Garage\" literally means a garage, but here it has nothing to do with cars. The word comes from the Paradise Garage club in New York, where DJ Larry Levan was the resident DJ, and the music he played there came to be called garage. When the British reworked it, they added \"UK\" to tell it apart.",
        one_liner: "A bouncy beat like quick little skipping steps, with vocals chopped up and sped up. Cool and light on its feet.",
        born: [
          "UK Garage was born in London in the early to mid 1990s.",
          "London DJs mixed New York garage house with jungle, ragga (a fast-talking, rap-like style of Jamaican reggae) and R&B, making a beat that was bouncier and more jumpy."
        ],
        listen_for: [
          { title: "Medium-fast speed", text: "About 130–138 beats per minute, a little faster than house." },
          { title: "Gaps in the kick", text: "The kick no longer hits on every beat. It skips and leaves gaps. This is 2-step." },
          { title: "Swinging hi-hats", text: "The hi-hats aren't even. They go long-short, long-short with a swing that makes you want to move your shoulders." },
          { title: "Chopped-up vocals", text: "Vocals are often cut into little pieces, sped up or pitch-shifted, and used like an instrument. There are often R&B-style lead singers too." }
        ],
        story: [
          "Early garage parties were mostly held on Sunday nights. The usual story is that organizers at first could only rent venues on Sundays, because Friday and Saturday nights mostly went to jungle and drum and bass parties, which were faster and more popular at the time.",
          "That turned into a feature, and the scene came to be called the \"Sunday Scene.\" Many people who had danced all night at weekend parties still wanted to keep dancing on Sunday, so they came here."
        ],
        descendants: "In the early 2000s, the rough branch of UK Garage became grime (a very fast, fierce kind of British rap), and the dark branch gave birth to dubstep. It also grew smaller branches like bassline, UK funky and future garage. In the 2020s, a group of young producers made it popular again.",
        bpm_range: [130, 138],
        pattern: { bpm: 132, swing: true, rows: { hat: "x.xx.xx.x.xx.xx.", snare: "....x.......x...", kick: "x.........x....." }, caption: "Compare it with the house grid: the kick drops from four hits to just two, and the second one is moved later on purpose. The hi-hat has lots of spots where \"two hits stick together.\" Add swing, and you get the bouncy 2-step." },
        prompt: "UK garage, 2-step, late 1990s London, shuffled syncopated drums, skippy hi-hats, organ stabs, warm sub bass, 132 bpm",
        prompt_zh: "Asks for late-1990s London UK garage with a 2-step beat: swinging drums with off-the-beat accents, bouncy hi-hats, short organ chords and a warm sub-bass, at 132 beats per minute.",
        takes: [
          { id: "d55e1a95-e03d-44b4-87d2-912c072889c8", duration: 30.76, bpm: 133.4, key: "B minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "organ", "uk garage"] },
          { id: "8e40f549-fe3c-4646-87a4-ea3307c0c3e8", duration: 30.76, bpm: 133.6, key: "G minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "organ", "uk garage"] }
        ]
      },
      {
        id: "hardstyle",
        name: "Hardstyle",
        zh: "",
        name_origin: "It literally means \"hard style,\" referring to its hard, distorted kick drum.",
        one_liner: "The kick hits your chest like a hammer, while a soaring melody floats on top that makes you want to throw your hands up and shout.",
        born: [
          "Hardstyle appeared in the late 1990s. Its birthplaces are usually said to be the Netherlands, Belgium and Italy, with the Netherlands the most important. It is generally believed to have grown out of a mix of hard trance (a harder, faster trance), hardcore techno, gabber (a fast, fierce dance music from the Netherlands area) and other elements.",
          "Q-dance, a Dutch events company, pushed this music hard. In 2003, it held the first Defqon.1 festival on the beach in Almere, the Netherlands, playing mainly hardstyle. The festival was later often called one of the biggest \"hard dance\" festivals in the world. According to reports, in recent years it has drawn over 70,000 people a day, and more than 200,000 visits in total over several days."
        ],
        listen_for: [
          { title: "A distorted kick", text: "The kick has distortion added on purpose (pushing the sound until it breaks up and gets a gritty, ripping edge). It sounds like a \"BAM!\" crashing down, and it is the real star of the song." },
          { title: "Offbeat bass", text: "Right after each kick comes a low \"vwoom\" that lands between the beats. This is called reverse bass. The kick and bass go one after the other: \"BAM-vwoom, BAM-vwoom.\"" },
          { title: "Screaming synths", text: "Synths often make harsh, screaming sounds (screech). Another common approach is a big, soaring melody that gets the whole crowd raising their hands together." },
          { title: "About 150 BPM", text: "Early tracks were around 140-something beats per minute. Later most settled at around 150, a bit faster than trance but slower than drum and bass." }
        ],
        story: [
          "Big hardstyle festivals often make an official theme song (an anthem) for each year's event. For example, the anthem for Defqon.1 2006 was \"The Colour of the Harder Styles\" by Dutch duo Showtek.",
          "When these anthems play on the festival's last night, tens of thousands of people jump to the kick and raise their hands together. For many fans, it is \"the big event of the year.\" That's why many hardstyle classics are tied to festivals."
        ],
        descendants: "The usual story is that around 2010, hardstyle split into euphoric hardstyle, with more soaring melodies, and rawstyle, which is darker, has less melody and uses lots of screaming synths. Around the same time, some people mixed it with dubstep and called it dubstyle.",
        bpm_range: [140, 160],
        pattern: { bpm: 150, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x...", bass: "..x...x...x...x." }, caption: "This is a simplified diagram. The top three rows look a lot like house, with a kick on every beat. The key is the bass on the bottom row: it lands exactly halfway between each pair of kicks, making \"BAM-vwoom, BAM-vwoom.\" That's reverse bass. Add a kick that is hard and distorted, and it sounds completely different." },
        vocals: false,
        prompt: "hardstyle, 2000s Netherlands, hard distorted kick drum with reverse bass, euphoric screeching synth lead, four-on-the-floor, festival energy, instrumental, 150 bpm",
        prompt_zh: "Asks for 2000s Dutch hardstyle: a hard, distorted kick on every beat with reverse bass, an exciting, screaming synth melody and big-festival energy, with no vocals, at 150 beats per minute. (Note: we asked for no vocals, but the analysis model heard a male voice in both clips, which means Suno added vocals anyway.)",
        takes: [
          { id: "2bd18549-662e-44a5-9cb0-e702741396a0", duration: 30.64, bpm: 150.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "synthesizer", "hardstyle", "techno"] },
          { id: "bb34d50b-12a4-403b-bd21-1bebfee772ed", duration: 30.76, bpm: 150.1, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "techno", "hardstyle"] }
        ]
      },
      {
        id: "psytrance",
        name: "Psytrance",
        zh: "",
        name_origin: "The full name is psychedelic trance, often shortened to Psytrance or Psy. \"Psychedelic\" means trippy and mind-bending, and \"trance\" is the trance music introduced earlier.",
        one_liner: "The bass rolls on like the wheels of a train that won't stop, while strange sounds swirl around on top. It's almost hypnotic.",
        born: [
          "The story starts in Goa, on the west coast of India. From the mid-1960s, many Western hippies came to Goa's beaches and held parties there. In the 1970s, they mostly played psychedelic rock. By the 1980s, DJs started playing electronic music brought over from Europe instead.",
          "In the early 1990s, these beach parties developed a music called Goa trance. From 1993, Goa-style parties spread around the world. It is generally believed that later, as digital production tools became common, Goa trance turned into psytrance, with a tighter, more machine-like sound."
        ],
        listen_for: [
          { title: "Rolling bass", text: "The kick hits on every beat, and the gaps between kicks are packed with short bass notes: \"boom-da-da-da, boom-da-da-da.\" It rolls like train wheels on a track, almost without stopping from start to finish." },
          { title: "Squelchy, weird sounds", text: "There are often twisting, squelchy synth sounds like in acid house, plus all kinds of strange effects that sound like they come from outer space, flying back and forth between your left and right ears." },
          { title: "A new twist every eight bars", text: "About every eight bars (that's 32 beats), the sound changes a little, adding or removing a layer, so there's always something new to hear." },
          { title: "Long and fast", text: "The speed is around 140-something beats per minute, and a track is often 6 to 10 minutes long, perfect for dancing outdoors all night." }
        ],
        story: [
          "Israel is very important in the psytrance scene. British music critic Simon Reynolds points out that Israel, Australia, Sweden and other places all have leading psytrance figures. Well-known groups include Infected Mushroom, formed in Haifa, Israel, in 1996, and Astral Projection from Tel Aviv.",
          "Today, one of the most famous stages for psytrance is Boom Festival in Portugal, held every two years. It started as a psytrance festival and later added world music and other styles too."
        ],
        descendants: "Psytrance split into many branches: full-on, packed with energy (about 140–148 beats per minute); progressive psytrance; and dark psytrance, which is darker and faster (over 150 beats per minute). There is also psybient (psy plus ambient), which slows down and isn't really for dancing.",
        bpm_range: [130, 150],
        pattern: { bpm: 145, rows: { hat: "..o...o...o...o.", snare: "....x.......x...", kick: "x...x...x...x...", bass: ".xxx.xxx.xxx.xxx" }, caption: "This is a simplified diagram. Look at the bottom two rows: the kick hits once per beat, and the bass fills all three steps between kicks, making \"boom-da-da-da.\" Trance often uses this kind of bass too, but in psytrance it is tighter and stands out more. It is the engine of the whole track, with twisting, strange sounds stacked on top." },
        vocals: false,
        prompt: "psytrance, Goa trance roots, rolling sixteenth-note bassline, hypnotic squelchy acid synths, psychedelic layered effects, four-on-the-floor kick, instrumental, 145 bpm",
        prompt_zh: "Asks for psytrance with Goa trance roots: a bass line rolling in sixteenth notes (each beat split into four), hypnotic, squelchy acid synths, layers of trippy effects and a kick on every beat, with no vocals, at 145 beats per minute. (Note: we asked for no vocals, but the analysis model heard vocals in clip 1. Only clip 2 is purely instrumental.)",
        takes: [
          { id: "d4b322a6-5cc8-4807-899e-694662fa019c", duration: 29.96, bpm: 144.9, key: "G minor", meter: "4/4", heard: ["song", "male and female vocals", "bass instrument", "techno", "trance"] },
          { id: "3f924353-a7c3-4e9c-9bcf-f4e31536e026", duration: 29.92, bpm: 96.7, key: "A minor", meter: "3/4", heard: ["instrumental", "no voice", "synthesizer", "techno", "trance", "psytrance"] }
        ]
      },
      {
        id: "ambient_house",
        name: "Ambient House",
        zh: "",
        name_origin: "The name is simply ambient (music that doesn't focus on the beat and surrounds you like air) plus house.",
        one_liner: "Like lying on a cloud to rest after dancing: soft drums, with dreamy long notes and birdsong floating all around.",
        born: [
          "Ambient house appeared in Britain in the late 1980s. Acid house parties were wild back then, and some clubs set up a separate chill-out room where tired dancers could sit down and listen to slower, quieter music.",
          "In 1989, DJ Paul Oakenfold ran an acid house night at Heaven, a club in London. The chill-out room next door was called the White Room, and Alex Paterson, Jimmy Cauty and others played the music there. Paterson and Cauty formed The Orb together. A review on the music database AllMusic says The Orb \"all but\" invented ambient house."
        ],
        listen_for: [
          { title: "A soft four-beat", text: "Often there is still a kick on every beat, but it is soft and distant, and the speed is a bit slower than usual house. Some parts drop the drums completely." },
          { title: "Floating long notes", text: "Synthesizers spread out long, soft background chords (pads) that wrap around you like fog." },
          { title: "Nature and spoken voices", text: "Birdsong, water sounds, or bits of speech cut from movies, radio or relaxation tapes are often mixed in, drifting in and out, near and far." },
          { title: "Slowly changing arpeggios", text: "A run of synth notes repeats while its tone changes little by little. It's in no hurry to push you toward a big climax." }
        ],
        story: [
          "The Orb's \"Little Fluffy Clouds\" came out in 1990. The dreamy spoken voice at the start is sampled from an interview with American singer Rickie Lee Jones. When the song first came out, it only reached No. 87 on the UK singles chart. When it was re-released in 1993, it reached No. 10.",
          "Around the same time, The KLF, the group of Jimmy Cauty and Bill Drummond, released the album Chill Out in 1990. The music website Pitchfork called it one of the most influential ambient house records."
        ],
        descendants: "Few people use the name ambient house anymore, because it has been split into more specific styles. Its traces live on in chill-out (relaxing music), ambient techno and psybient in the psytrance scene.",
        pattern: { bpm: 110, rows: { hat: "..x...x...x...x.", snare: "....x.......x...", kick: "x...x...x...x..." }, caption: "This is a simplified diagram. The grid is almost the same as house, with a kick on every beat. The difference is something you can't see: the speed is slower, every hit is soft, and the hi-hat is just a light \"tss.\" Many parts of ambient house have no drums at all, only floating long notes." },
        vocals: false,
        prompt: "ambient house, early 1990s UK chill-out room, soft four-on-the-floor kick, dreamy floating pads, nature samples, gentle, spacey, instrumental, 110 bpm",
        prompt_zh: "Asks for ambient house like in an early-1990s UK club chill-out room: a soft kick on every beat, dreamy floating background chords (pads), sampled nature sounds, and a gentle, spacey feel, with no vocals, at 110 beats per minute.",
        takes: [
          { id: "d7f7b19e-b157-40be-8550-664159ca1b28", duration: 30.76, bpm: 108.8, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "ambient", "techno", "calm peaceful", "dreamy ethereal", "minimal / sparse"] },
          { id: "6ea8fd65-b5ac-4517-a37e-09855dbf8c46", duration: 30.76, bpm: 110.5, key: "B minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "ambient", "techno", "house", "calm peaceful", "dreamy ethereal", "minimal / sparse"] }
        ]
      }
    ],
    pairs: [
      { a: "house", b: "techno", difference: "Both have a kick on every beat, so at first they sound alike. Listen to what's on top: house is warmer, often with piano, handclaps and gospel-style vocals. Techno is colder, with almost no singing, just machine sounds repeating and slowly changing, and it is usually faster." },
      { a: "drum_and_bass", b: "dubstep", difference: "Both have very heavy bass, but listen to the drums. Drum and Bass drums really are fast (about 160–180 BPM), with chopped-up beats racing forward. Dubstep is listed at about 140 BPM, but the snare hits only once per bar, so it sounds slow and heavy. The focus is on the wobbling bass and the empty space." },
      { a: "uk_garage", b: "house", difference: "Listen to the kick. In house, the kick is on every beat, smooth and steady and easy to step to. UK Garage takes out some kicks and adds swinging hi-hats, so it bounces. Its vocals are also often chopped up, sped up or pitch-shifted." },
      { a: "trance", b: "techno", difference: "Listen for a melody you can hum. Trance has clear melodies and chords and big emotional ups and downs. In the middle, it drops the drums completely, then slowly builds back up to a climax. Techno focuses on rhythm and sound texture. It rarely has a melody you can hum, and rarely has this kind of dramatic pause." },
      { a: "psytrance", b: "trance", difference: "These two are relatives. Both have a kick on every beat and similar speeds. Listen to the melody and bass: trance focuses on big melodies you can hum and emotional ups and downs, and often drops the drums in the middle before building back to a climax. In psytrance, the bass is tighter and keeps rolling, and it is the engine of the track. On top are mostly twisting, strange effects, with few melodies that make you want to sing along. It feels more like being hypnotized than being moved." },
      { a: "ambient_house", b: "house", difference: "Ambient house started as a relaxed version of house, so the backbone is the same: a kick on every beat. Listen to the strength and the space: in house, the drums and handclaps are clear and punchy and make you want to dance. In ambient house, the drums are soft and distant and slower, and sometimes they disappear completely. Most of the space goes to floating long notes, birdsong and bits of speech. It's better for lying down and listening." }
    ]
  }
;
