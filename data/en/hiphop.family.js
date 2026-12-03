// Data for the genre listening guide: the Hip-Hop family (index.html renders whatever is in window.FAMILIES).
// Same shape as edm.family.js. `prompt` is the exact style string sent to Suno.
// Story text drafted and web-checked by a research agent on 2026-12-02, written for junior-high readers
// (no music background). Single-source claims are worded as "reportedly" / "the usual story is that".
// `takes`, `clips` and `note` hold __...__ placeholders; a script fills them in after the clips are generated.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat (longer "tssss"), . = rest.
(window.FAMILIES = window.FAMILIES || {}).hiphop =
  {
    id: "hiphop",
    name: "Hip-Hop",
    en: "Hip-Hop",
    tagline: "Music that grew out of New York neighborhood parties and tells stories over a beat",
    intro: [
      "Hip-hop is more than a kind of music. It is a whole street culture: DJs who play the records, MCs who hold the microphone and get the crowd going, breakdancers (b-boys and b-girls) who spin and flip on the floor, and graffiti artists who paint on walls. The best-known part of hip-hop music is rap: the MC follows the beat and half-sings, half-speaks lines that rhyme.",
      "The date often called hip-hop's birthday is August 11, 1973. That day, in the community room of an apartment building in the Bronx, New York (at the time, many Black and Latino families lived there), DJ Kool Herc threw a back-to-school party for his sister Cindy Campbell. He used two turntables to take turns playing the short part of a record where only the drums play, so people could keep dancing nonstop.",
      "In 1979, hip-hop reached the American pop charts for the first time. By the late 1980s, New York producers had switched to samplers: machines that cut pieces out of old records and turn them into heavy, hard-hitting drum beats. This is boom bap. Around the same time, some people sampled jazz records and made a more relaxed sound called jazz rap.",
      "In the 1990s, hip-hop grew new accents. On the West Coast, Los Angeles had lazy, sunny G-funk. In the American South, Memphis and Atlanta first grew loud crunk, and then trap, which is the most popular style today. Trap later spread to Chicago and London and turned into the colder, harder drill.",
      "Britain also went its own way: young people in London took UK garage dance music and made the fast, fierce sound of grime. The internet age brought lo-fi study music, which has no singing, and cloud rap, which sounds like it is floating on a cloud. The ten styles on this page are ten branches of the big hip-hop tree."
    ],
    terms: [
      { term: "rap", zh: "rhythmic rhyming speech", explain: "Half-singing, half-speaking lines that rhyme, in time with the beat. It is more like \"talking in rhythm\" than singing. What matters most is clear words, rhymes and telling a story." },
      { term: "MC", zh: "master of ceremonies", explain: "MC is short for master of ceremonies, the host of an event. Early MCs held the microphone at parties, got the crowd excited and told everyone to dance. Later, MC became another word for a rapper." },
      { term: "DJ", zh: "disc jockey", explain: "The person who plays the records. A hip-hop DJ does more than play songs: they use two turntables to switch between records and scratch out sounds, so the DJ is a performer too." },
      { term: "break", zh: "drums-only section", explain: "The few seconds in a song when every other instrument stops and only the drums keep playing. Dancers loved this part most, so early DJs found ways to keep repeating it." },
      { term: "turntable", zh: "record player", explain: "A machine that plays vinyl records. The record spins on top, and the needle running through its grooves makes the sound. Hip-hop DJs usually use two, switching between left and right." },
      { term: "scratch", zh: "rubbing a record back and forth", explain: "The DJ pushes and pulls a playing vinyl record back and forth by hand, making a rubbing \"wicka-wicka\" sound. It used to be the sound of \"messing up the record,\" but hip-hop DJs turned it into an instrument." },
      { term: "sample", zh: "a borrowed piece of sound", explain: "Cutting a small piece of sound out of someone else's record and reusing it in your own work. It is like making a scrapbook: you cut pictures out of old magazines and put them together into a new picture." },
      { term: "beat", zh: "the backing music", explain: "In hip-hop, the beat usually means the music under the rapper, including the drums, the bass and the melody. The person who makes beats is called a producer." },
      { term: "flow", zh: "how the words ride the beat", explain: "The way a rapper fits words into the beat: fast or slow, where to pause, which words rhyme. On the same beat, different rappers can have completely different flows." },
      { term: "hook", zh: "the catchy repeated part", explain: "The part of a song that keeps coming back and is the easiest to remember and sing along to. Like a fishhook, it \"hooks\" the listener." },
      { term: "808", zh: "a deep drum-machine kick", explain: "The Roland TR-808 is a drum machine released in 1980. Its bass drum can ring out long and low, a \"boooom\" you feel shaking your chest. In hip-hop it later became common to use it as the bass line itself, so people just call it \"the 808.\"" },
      { term: "Auto-Tune", zh: "pitch-fixing software", explain: "Software that corrects the pitch of a voice so it is in tune. When it is turned up very high, the voice becomes smooth like a robot's and jumps from note to note in steps. Trap and cloud rap often use this effect on purpose." }
    ],
    lanes: [
      { id: "funk_disco", label: "Funk / Disco", start: 1967, parent: null },
      { id: "old_school", label: "Old-School Hip Hop", start: 1973, parent: "funk_disco" },
      { id: "boom_bap", label: "Boom Bap", start: 1986, parent: "old_school" },
      { id: "jazz_rap", label: "Jazz Rap", start: 1988, parent: "boom_bap" },
      { id: "g_funk", label: "G-funk", start: 1992, parent: "old_school" },
      { id: "southern", label: "Southern Hip Hop", start: 1990, parent: "old_school" },
      { id: "crunk", label: "Crunk", start: 1996, parent: "southern" },
      { id: "trap", label: "Trap", start: 2003, parent: "southern" },
      { id: "uk_garage", label: "UK Garage", start: 1994, parent: null },
      { id: "grime", label: "Grime", start: 2002, parent: "uk_garage" },
      { id: "lofi_hiphop", label: "Lo-fi Hip Hop", start: 2004, parent: "jazz_rap" },
      { id: "cloud_rap", label: "Cloud Rap", start: 2008, parent: "trap" },
      { id: "drill", label: "Drill", start: 2012, parent: "trap" }
    ],
    timeline: [
      { year: 1973, lane: "old_school", title: "A back-to-school party in the Bronx", text: "On August 11, DJ Kool Herc played records in the community room of the apartment building at 1520 Sedgwick Avenue in the Bronx, New York. Using two copies of the same record, he switched back and forth between the drums-only parts to make them last longer and longer. Many people treat this night as hip-hop's birthday." },
      { year: 1979, lane: "old_school", title: "The first rap hit across America", text: "The Sugarhill Gang released \"Rapper's Delight.\" In January 1980 it climbed to No. 36 on the US Billboard Hot 100 singles chart, and it is often considered the first rap song to make the Top 40." },
      { year: 1982, lane: "old_school", title: "\"The Message\"", text: "Grandmaster Flash and the Furious Five released \"The Message.\" Instead of just telling people to dance, the lyrics described real life in poor neighborhoods. It showed that rap could also be used to talk about problems in society." },
      { year: 1986, lane: "old_school", title: "Rap meets rock", text: "Run-DMC teamed up with the rock band Aerosmith on a new version of \"Walk This Way.\" It reached No. 4 on the Billboard Hot 100 and is often called the first rap song to make the Top 5." },
      { year: 1991, lane: "jazz_rap", title: "A jazz bassist comes to the studio", text: "A Tribe Called Quest released the album The Low End Theory. Ron Carter, a jazz legend who plays the double bass, played on one of its songs himself." },
      { year: 1992, lane: "g_funk", title: "The Chronic", text: "Dr. Dre released the album The Chronic, which made West Coast G-funk famous. Its single \"Nuthin' but a 'G' Thang\" rose to No. 2 on the Hot 100 in 1993." },
      { year: 1993, lane: "boom_bap", title: "The name \"boom bap\" spreads", text: "KRS-One released the album Return of the Boom Bap. Because of this album, \"boom bap,\" a word that imitates the sound of drums, became much better known." },
      { year: 1994, lane: "jazz_rap", title: "Jazz rap wins a Grammy", text: "Digable Planets won the Grammy for Best Rap Performance by a Duo or Group with \"Rebirth of Slick (Cool Like Dat).\"" },
      { year: 2003, lane: "trap", title: "Trap Muzik", text: "Atlanta rapper T.I. released the album Trap Muzik. He says he is the one who came up with the name \"trap music\" (this is his own claim)." },
      { year: 2003, lane: "grime", title: "Grime wins the Mercury Prize", text: "London rapper Dizzee Rascal's album Boy in da Corner won Britain's Mercury Prize, a very important yearly award for the best album in the UK." },
      { year: 2004, lane: "crunk", title: "Crunk hits No. 1", text: "Usher's \"Yeah!\", produced by crunk leader Lil Jon, reached No. 1 on the Billboard Hot 100. The year before, Lil Jon's own \"Get Low\" had already reached No. 2." },
      { year: 2011, lane: "cloud_rap", title: "A misty sound gets noticed", text: "New York rapper A$AP Rocky released the single \"Peso\" and the mixtape Live. Love. A$AP, with some beats made by Clams Casino. This was the first time cloud rap got mainstream attention." },
      { year: 2012, lane: "drill", title: "Chicago drill blows up", text: "Chicago teenage rapper Chief Keef became famous with \"I Don't Like,\" and from then on drill got attention across the US." },
      { year: 2017, lane: "lofi_hiphop", title: "24-hour study music", text: "On February 25, the YouTube channel ChilledCow (later renamed Lofi Girl) started a nonstop, 24-hour lo-fi hip hop livestream, billed as music \"to relax and study to.\"" },
      { year: 2019, lane: "trap", title: "Country meets trap", text: "Lil Nas X's \"Old Town Road\" mixed country music with trap. Together with the remix featuring Billy Ray Cyrus, it stayed at No. 1 on the Billboard Hot 100 for 19 weeks, the longest run ever at that time." },
      { year: 2021, lane: "drill", title: "UK drill's first No. 1", text: "Tion Wayne and Russ Millions' \"Body\" took off thanks to a TikTok dance challenge and became the first drill song to reach No. 1 on the UK Singles Chart." }
    ],
    rhythms_heading: "First, meet 4 rhythms and sounds",
    rhythms_note: "The soul of hip-hop is the beat. The first three below are the most typical drum patterns of different eras, from 1990s New York boom bap to 2010s trap and drill. The last one is not drums at all, but the signature sound of the hip-hop DJ: scratching.",
    rhythms: [
      {
        id: "boom_bap_drums",
        term: "boom bap drums",
        zh: "a heavy kick-and-snare beat",
        meaning: "The name is the drum sound itself: \"boom\" is the deep bass drum, and \"bap\" is the sharp snare drum. It is not fast, around 90 beats per minute. The bass drum and snare are heavy and solid, like someone stomping hard and then clapping. The drums are often sampled from old records, so they have a slightly dusty, old feel.",
        pattern: { bpm: 90, swing: true, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "The snare in the middle row lands steadily on beats 2 and 4: that's the \"bap.\" The bass drum in the bottom row lands around beats 1 and 3: that's the \"boom.\" The hi-hat on top (a pair of cymbals that goes \"tss, tss\") has a little swing, so the rhythm rocks from side to side as it moves. This is a simplified example." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["5d940ba7-0b2a-4928-a396-55f43d019f8c", "56752502-0633-43d1-b12b-8c042b7d63b6"]
      },
      {
        id: "trap_hats",
        term: "trap hi-hats",
        zh: "rapid-fire hi-hats",
        meaning: "The easiest trap sound to recognize is the hi-hat firing like a machine gun, \"tss-tss-tss-tss.\" It often suddenly speeds up into even faster hits (a roll), or squeezes three hits into one beat (a triplet). Underneath is a long 808 bass drum that you feel in your chest. The snare hits only once per bar, on beat 3. So even though the tempo is marked at about 140 BPM, it feels as slow as 70 BPM.",
        pattern: { bpm: 140, rows: { hat: "xxxxxxxxxxxxxxxx", snare: "........x.......", kick: "x......x..x....." }, caption: "The hi-hat on top hits on every single step, so it is very busy. The snare in the middle hits only once in the whole bar, right in the center (beat 3), so the whole thing feels half as fast. Real trap also adds faster rolls and triplets, which this 16-step grid can't show. You have to hear them." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["6857317c-b806-48a9-8a9d-ee6451474562", "5439ec3b-e85b-42d3-aba0-99f52f45c27c"]
      },
      {
        id: "drill_drums",
        term: "UK drill drums",
        zh: "bouncy London drill beat",
        meaning: "UK drill runs at around 140 beats per minute, about the same as trap, but it sounds bouncier and more uneasy. Listen for three things. The hi-hat doesn't hit evenly; it is grouped \"three, three, two,\" so it hops along. The snare often comes in a little later than you expect. And the 808 bass glides up and down with a \"whoooo,\" like going down a slide. This is called a slide.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["ece2cfd5-965d-4fee-886f-efc6b7f42e6a", "5bef6bdc-4de9-4daa-bca6-eae36d1b9111"]
      },
      {
        id: "scratch",
        term: "scratch",
        zh: "rubbing a record back and forth",
        meaning: "This part has no drums, only the sound of a DJ scratching records. With one hand, the DJ pushes and pulls the vinyl record back and forth, making a rubbing \"wicka-wicka\" sound. With the other hand, they quickly switch the sound on and off on the mixer, chopping it into little pieces. Scratching was reportedly invented by Grand Wizard Theodore in the mid-1970s. You hear it most in old school and boom bap.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["170334a5-8ae8-4a60-a1dd-38a772b1dd39", "f723f5e5-96a1-48b4-8594-650104fe4056"]
      }
    ],
    genres: [
      {
        id: "old_school",
        name: "Old-School Hip Hop",
        zh: "",
        name_origin: "\"Old school\" means \"old-fashioned, from the early days.\" It refers to the very first era of hip-hop, from about the 1970s to the early 1980s.",
        one_liner: "Like a lively neighborhood party: the DJ plays funk records while the MC shouts into the mic, \"Everybody put your hands up!\"",
        born: [
          "Hip-hop was born in the Bronx, New York, in the 1970s. On August 11, 1973, at a party in an apartment building, DJ Kool Herc, who had moved to New York from Jamaica, used two turntables and two copies of the same record. He took turns playing the part of a song where \"only the drums play,\" so it kept going and going. Dancers loved this part, and later they were called b-boys and b-girls (break boys and break girls).",
          "After that, DJs like Grandmaster Flash and Afrika Bambaataa kept developing these skills. At first, the MC just stood to the side with a mic, getting the crowd excited and using simple rhyming lines to get people dancing. Little by little, these lines got longer and fancier, and they turned into rap."
        ],
        listen_for: [
          { title: "Funk and disco bass", text: "The bass plays a light, bouncy tune, and a lot of it is borrowed straight from 1970s funk and disco records." },
          { title: "Simple drums", text: "The drum beat is very plain, often played by a live band or an early drum machine, sometimes with handclaps added. The speed is medium and good for dancing." },
          { title: "Party chants", text: "The MC often shouts chants to get the crowd going, like \"Yes yes y'all\" or \"Put your hands up,\" and the audience shouts back." },
          { title: "Simple rhymes", text: "Compared with later rap, the lines are shorter and the rhymes are simpler. The lyrics are mostly about having fun, dancing and bragging about how good you are on the mic." }
        ],
        story: [
          "In 1979, the Sugarhill Gang released \"Rapper's Delight.\" For the backing music, a band replayed \"Good Times,\" the famous hit by the disco band Chic, while three members took turns rapping. The full version is more than ten minutes long. In January 1980 it climbed to No. 36 on the US Billboard Hot 100, and it is often considered the first rap song to make the Top 40. It let all of America hear what \"rap\" was for the first time.",
          "In 1982, Grandmaster Flash and the Furious Five released \"The Message,\" which described the stress and hopelessness of life in a poor neighborhood. From this song on, rap was not only for parties. It could also tell true stories about society."
        ],
        descendants: "Around 1983, Run-DMC brought a harder, leaner \"new school\" hip-hop. Then the \"golden age\" of the late 1980s and early 1990s grew boom bap and jazz rap. You could say every later hip-hop style started from here.",
        bpm_range: [100, 120],
        pattern: { bpm: 110, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.....x...x....." }, caption: "This is the most basic party beat: the snare lands on beats 2 and 4, the hi-hat goes \"tss, tss\" evenly, and the bass drum changes things up a little in the middle. It is simple and steady, easy to dance to and easy for the MC to rap along with. This is a simplified example." },
        vocals: true,
        lyrics: "Yes yes y'all, and you don't stop\nWe keep the party rocking till the needle drops\nI got the mic in my hand and the beat in my feet\nEverybody in the place, get up out your seat\nWave your hands up high, move 'em side to side\nWe got the funky sound and it's a real good ride",
        lyrics_zh: "",
        prompt: "old-school hip hop, 1980 New York block party, funky disco bassline, simple drum machine beat, handclaps, party rhymes with call and response, cheerful male rapper, 110 bpm",
        prompt_zh: "A cheerful male rapper at a 1980 New York street party, with a funky bass line, a simple drum machine, handclaps and party rhymes the crowd shouts back, at 110 beats per minute.",
        takes: [
          { id: "7292ca0f-7a29-4bea-bf40-cafcfd65e8f4", duration: 29.6, bpm: 108.1, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "funk"] },
          { id: "6ab8cc57-3954-4a1e-bc08-036e9226e682", duration: 29.48, bpm: 105.5, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "funk"] }
        ]
      },
      {
        id: "boom_bap",
        name: "Boom Bap",
        zh: "",
        name_origin: "Boom bap is a sound word that imitates drums: \"boom\" is the bass drum, and \"bap\" is the snare drum. The word reportedly first appeared in T La Rock's 1984 song \"It's Yours,\" and KRS-One's 1993 album Return of the Boom Bap made it spread.",
        one_liner: "A heavy, solid \"boom, bap, boom-boom, bap,\" with dusty old piano or jazz cut from old records.",
        born: [
          "Boom bap developed in New York in the late 1980s and early 1990s, the period known as hip-hop's \"golden age.\"",
          "At that time, producers began using samplers (such as the E-mu SP-1200 and the Akai MPC) to cut drum sounds and musical phrases out of old records. Then they tapped out the rhythm one hit at a time on the machine's pads. Because it was played with fingers, the rhythm had small human imperfections, and it sounded punchier than a drum machine. Key producers include DJ Premier and Pete Rock."
        ],
        listen_for: [
          { title: "Extra-heavy kick and snare", text: "The \"boom\" and the \"bap\" are made very loud and hard. They are the skeleton of the whole song." },
          { title: "Loops from old records", text: "A short piece of piano, jazz or soul music sampled from an old record repeats over and over as the backing music." },
          { title: "Vinyl crackle", text: "In the background you often hear the \"crackle and pop\" of a vinyl record, which gives it an old-time feel." },
          { title: "Scratching and serious lyrics", text: "The chorus often has DJ scratching. Rappers care a lot about lyrics and rhyming skills, as if telling a full story." }
        ],
        story: [
          "Boom bap producers were a lot like \"treasure hunters.\" They went from record store to record store, digging through old jazz and soul records that nobody paid attention to, just to find one or two seconds of useful sound.",
          "The row of finger pads on the sampler let them control how hard and how early or late each drum hit landed. So boom bap drums don't sound stiff like a machine. They have a bit of swing and a bit of roughness. This sound later became the trademark of 1990s New York hip-hop."
        ],
        descendants: "Boom bap and jazz rap often overlap, and boom bap later influenced the old-sounding drums of lo-fi hip hop. Since the 2010s, plenty of rappers have still gone back on purpose to make boom bap-style music, as a tribute to the golden age.",
        bpm_range: [80, 100],
        pattern: { bpm: 90, swing: true, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "The snare lands on beats 2 and 4 (bap), and the bass drum lands around beats 1 and 3 (boom), with an extra kick now and then in between. The hi-hat has a little swing. The grid looks simple, but the flavor of boom bap is in how heavy and solid every hit is. This is a simplified example." },
        vocals: true,
        lyrics: "Subway rumbling under cracked concrete\nNotebook full of rhymes, I'm nodding to the beat\nCorner store lights, hoodie on tight\nSharpen up my pen every single night\nKick, snare, the rhythm never lies\nWords paint pictures right before your eyes",
        lyrics_zh: "",
        prompt: "boom bap hip hop, 1990s New York, dusty sampled jazz piano loop, hard punchy kick and snare, vinyl crackle, DJ scratches, confident male rapper, 90 bpm",
        prompt_zh: "A confident male rapper over a 1990s New York beat: a dusty jazz piano loop from an old record, hard-hitting drums, record crackle and DJ scratching, at 90 beats per minute.",
        takes: [
          { id: "e1a3fae2-c83e-4ea8-92de-066008da4947", duration: 30.76, bpm: 91.7, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop"] },
          { id: "541766af-b9ed-4a8f-9b85-e77e746eda32", duration: 29.16, bpm: 90.8, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop", "1990s"] }
        ],
        compare: {
          label: "Compare: what if we only give the genre name?",
          prompt: "boom bap",
          note: "These two clips were given only the words \"boom bap,\" and one of them was tagged \"boom bap\" by the analysis model. The two very detailed clips above were only tagged \"hip hop.\" All four clips are between 88 and 95 beats per minute. This time, writing more detail did not help the machine \"recognize\" the style better. The tags are only a guide: listen for yourself whether the drums go a clear \"boom, bap\" and sound a bit rough.",
          takes: [
          { id: "186ebcb9-f60f-4dae-9a78-4bdfb92aa120", duration: 30.56, bpm: 94.9, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "boom bap", "1990s"] },
          { id: "5f99fc09-db93-4d88-929b-190eee61eabe", duration: 30.76, bpm: 87.5, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop", "boom bap", "1990s"] }
        ]
        }
      },
      {
        id: "g_funk",
        name: "G-funk",
        zh: "",
        name_origin: "G-funk is short for \"gangsta funk.\" Gangsta rap is a kind of rap whose lyrics often describe street gang life. Funk is a bouncy, very danceable style of Black music from the 1970s.",
        one_liner: "Like cruising slowly in an old car down a California boulevard at sunset, windows rolled down, with a high synth sound floating through the air.",
        born: [
          "G-funk developed in the early 1990s around Los Angeles on the US West Coast.",
          "It borrowed heavily from the sound of the 1970s funk band Parliament-Funkadelic (often called P-Funk), sometimes by sampling their records directly and sometimes by having musicians replay the parts. The most important figure was producer Dr. Dre, whose 1992 album The Chronic made this sound a huge hit overnight."
        ],
        listen_for: [
          { title: "A high, thin synth", text: "A very high synth melody that sounds like it is whining. It \"slides\" from one note to the next (this is called portamento, a glide between notes). It is the easiest G-funk sound to recognize." },
          { title: "Deep funk bass", text: "The bass is thick and bouncy, with the flavor of 1970s funk." },
          { title: "A lazy tempo", text: "The speed is about 90–100 beats per minute. It is in no hurry and makes you want to nod your head slowly along." },
          { title: "Instruments that talk", text: "Sometimes you hear a talkbox: the player holds a tube in their mouth and changes the instrument's sound by shaping their mouth, so it sounds like the instrument is \"talking.\"" }
        ],
        story: [
          "The first single from The Chronic, \"Nuthin' but a 'G' Thang,\" was performed by Dr. Dre and Snoop Doggy Dogg (later Snoop Dogg), who was still a newcomer at the time. In 1993 it reached No. 2 on the Billboard Hot 100, behind only Snow's \"Informer.\"",
          "Next, Snoop's first album, Doggystyle (1993), went straight to No. 1 on the US album chart, and in 1994 Warren G's \"Regulate\" also reached No. 2 on the singles chart. In just a few years, West Coast sunshine, classic cars and lazy rhythms became how the whole world pictured California hip-hop."
        ],
        descendants: "G-funk started to fade in the late 1990s, but West Coast rappers still often pay tribute to its high synths and lazy funk bass today.",
        bpm_range: [90, 100],
        pattern: { bpm: 92, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.....x...x....." }, caption: "The drum beat itself is simple: the snare lands on beats 2 and 4, and the hi-hat plays steadily. What makes G-funk special is not the drums but the slow tempo, the funk bass and the high synth on top. This is a simplified example." },
        vocals: true,
        lyrics: "Sun going down on the boulevard\nRolling real slow in my old-school car\nPalm trees swaying, got the windows low\nBass in the trunk, let the whole block know\nBarbecue smoke and the kids at play\nJust another laid-back sunny day",
        lyrics_zh: "",
        prompt: "G-funk, early 1990s West Coast hip hop, whining high-pitched synthesizer lead, deep funk bassline, slow laid-back groove, talkbox, relaxed male rapper, sunny, 92 bpm",
        prompt_zh: "A relaxed male rapper in early-1990s West Coast style: a high, whining synth melody, deep funky bass, a slow and lazy groove, a talkbox and a sunny mood, at 92 beats per minute.",
        takes: [
          { id: "6f8c433a-eaa2-4cc0-943a-fe016f4b8709", duration: 30.76, bpm: 91.8, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "808 bass", "g funk", "funk"] },
          { id: "5dd6d289-3133-4a6a-a09d-364fb3176b88", duration: 29.8, bpm: 92.3, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "808 bass", "g funk", "funk"] }
        ]
      },
      {
        id: "crunk",
        name: "Crunk",
        zh: "",
        name_origin: "Crunk is a word from African American English that means \"super excited, totally hyped.\" The usual story is that it is the past tense of \"crank\" (as in \"crank up the volume\") in Southern US slang.",
        one_liner: "Like a cheering section in a sports arena: the bass booms and the whole crowd yells together, \"Hey!\" \"To the left! To the right!\"",
        born: [
          "Crunk developed in the 1990s in Memphis and Atlanta in the American South. It was influenced by Miami bass (a bass-heavy Southern style of dance rap), and the Memphis group Three 6 Mafia was an important early force.",
          "The person who took crunk nationwide was Atlanta's Lil Jon. He and his group the East Side Boyz started releasing records in 1997, and he later became known as the \"King of Crunk.\""
        ],
        listen_for: [
          { title: "Booming 808 bass", text: "A big, low 808 bass and drum-machine claps make the speakers shake." },
          { title: "Simple, loud synths", text: "A short, very simple synth tune repeats again and again. It is catchy and noisy." },
          { title: "Shouted chants", text: "The vocals are mostly shouted, and often one person shouts while the whole crowd answers (call and response), like leading a cheer." },
          { title: "It's all about the energy", text: "Crunk cares more about getting everyone to jump and shout together than about what the lyrics say. The tempo varies a lot, from fast to slow." }
        ],
        story: [
          "In 2003, \"Get Low\" by Lil Jon & the East Side Boyz with the Ying Yang Twins reached No. 2 on the Billboard Hot 100.",
          "The next year, Lil Jon produced \"Yeah!\" for R&B singer Usher. It mixed crunk's loud beats with R&B singing, and people called this crunk&B. \"Yeah!\" and Ciara's \"Goodies\" both reached No. 1 on the Hot 100 in 2004, and crunk officially became the sound of parties across America."
        ],
        descendants: "By around 2009, crunk had faded from the mainstream, partly because new styles like trap were rising. But its \"everybody shout together\" energy was later borrowed by many party songs and by EDM.",
        bpm_range: [75, 105],
        vocals: true,
        lyrics: "Hey! (Hey!) Get loud! (Get loud!)\nEverybody in the club, jump around!\nTo the left! (Left!) To the right! (Right!)\nWe gon' shake this place all night!\nHands up! (Up!) Stomp your feet! (Feet!)\nWhole crowd bouncing to the beat!",
        lyrics_zh: "",
        prompt: "crunk, early 2000s Southern hip hop, Atlanta club, booming 808 bass, simple loud synth riff, shouted call-and-response chant hooks, high energy, 78 bpm",
        prompt_zh: "A high-energy early-2000s Atlanta club track with booming bass, a short loud synth tune and shouted chants the crowd yells back, at 78 beats per minute.",
        takes: [
          { id: "c4d00f5c-d827-4ba7-9b95-cf5f2b108f31", duration: 28.6, bpm: 76, key: "Ab minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop"] },
          { id: "26914b9e-274e-4e02-b849-cf46bfe7cf60", duration: 30.76, bpm: 75, key: "Eb minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop"] }
        ]
      },
      {
        id: "trap",
        name: "Trap",
        zh: "",
        name_origin: "The word comes from the Atlanta slang \"trap house,\" a place where illegal drugs are sold, because early trap lyrics often described this hard street life. Today's trap doesn't necessarily talk about these things anymore; the name mostly just refers to its sound.",
        one_liner: "The hi-hat fires like a machine gun, \"tss-tss-tss,\" and the 808 bass underneath rumbles like an earthquake, yet the whole thing moves along slowly and heavily.",
        born: [
          "Trap took shape in Atlanta in the American South, from the 1990s to the early 2000s. Rapper T.I. released the album Trap Muzik in 2003, and he says he came up with the name of the genre himself. Jeezy and Gucci Mane, from the same period, are also important figures.",
          "The producers behind the scenes were just as important, such as Shawty Redd, Zaytoven and DJ Toomp. In 2010, the beats producer Lex Luger made for Waka Flocka Flame's album Flockaveli are often seen as what set the trap sound people know today."
        ],
        listen_for: [
          { title: "An 808 that shakes", text: "The 808 bass drum rings out long, a \"boooom\" you feel in your chest, and it also plays the bass melody." },
          { title: "Rapid-fire hi-hats", text: "The hi-hat plays very fast and busy. It suddenly speeds up into rolls, or switches to triplets, three hits per beat." },
          { title: "It sounds half as fast", text: "The marked tempo is about 140 BPM, but the snare only hits once per bar, on beat 3, so it sounds like 70 BPM." },
          { title: "Dark melodies and ad-libs", text: "The melody is often a dark minor-key synth or strings. Between lines, the rapper throws in short shouts like \"yeah\" or \"skrrt.\" These are called ad-libs (made-up extra shouts)." }
        ],
        story: [
          "In the 2010s, trap went from an underground Southern scene to the most popular sound in the world. In 2014, Katy Perry's \"Dark Horse,\" with trap rapper Juicy J, reached No. 1 on the Billboard Hot 100. In 2017, \"Bad and Boujee\" by the Atlanta group Migos also shot to No. 1, helped by an internet meme.",
          "In 2019, Lil Nas X mixed cowboy-style country music with trap drums to make \"Old Town Road.\" Together with the remix featuring Billy Ray Cyrus, it stayed at No. 1 on the Hot 100 for 19 weeks, the longest run ever at that time. This showed that trap drums could now be paired with any genre."
        ],
        descendants: "Trap later grew into drill in Chicago and London and into cloud rap, which floats like it is up in the clouds. The electronic dance music world also borrowed it, creating \"EDM trap.\" Today many pop songs, even ones that aren't hip-hop, use trap-style hi-hats and 808s.",
        bpm_range: [130, 150],
        pattern: { bpm: 140, rows: { hat: "xxxxxxxxxxxxxxxx", snare: "........x.......", kick: "x......x..x....." }, caption: "The hi-hat on top hits on every step, busy and fast. The snare in the middle hits only once in the whole bar, on beat 3, so it sounds half as fast. On the bottom is the 808 bass drum, placed unevenly and ringing out long. Real trap also adds faster rolls and triplets, which this grid can't show." },
        vocals: true,
        lyrics: "Started in the basement, now we on the stage (yeah)\nCounting up my blessings, turning every page (page)\nLate nights working, never took a break\nMama, I'ma make it, whatever it takes (takes)\nLights so bright, I can barely see\nWhole team winning, it ain't just me",
        lyrics_zh: "",
        prompt: "trap, 2010s Atlanta, booming 808 sub bass, rapid hi-hat rolls and triplets, sharp snare on the third beat, dark minor-key synth melody, auto-tuned melodic male rapper with ad-libs, 140 bpm",
        prompt_zh: "A 2010s Atlanta beat with deep booming bass, very fast hi-hats, one sharp snare per bar and a dark synth tune, with a male rapper who half-sings through Auto-Tune and throws in short shouts, at 140 beats per minute.",
        takes: [
          { id: "2230d65c-12cd-403f-8322-bb851d7846fb", duration: 30.76, bpm: 69, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "trap"] },
          { id: "102e0e9a-842c-4f99-90b8-af1a40877a9e", duration: 30.76, bpm: 68.9, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "trap"] }
        ],
        compare: {
          label: "Compare: what if we only give the genre name?",
          prompt: "trap",
          note: "These two clips were given only the one word \"trap.\" All four clips (including the two very detailed ones above) were tagged \"trap\" by the analysis model, with tempos measured at 69 to 73 beats per minute. (Trap is often counted at half its speed; you could also call it about 140.) This shows Suno knows this name very well. One of the name-only clips came out with a female voice: anything you don't spell out, Suno decides on its own.",
          takes: [
          { id: "4972454a-3c01-47a9-9f24-026501ca1dc6", duration: 30.76, bpm: 72.6, key: "Gb minor", meter: "4/4", heard: ["song", "female vocals", "bass instrument", "trap"] },
          { id: "8ffec185-9cfe-40ff-b8bd-53429636a745", duration: 30.76, bpm: 71, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "trap"] }
        ]
        }
      },
      {
        id: "drill",
        name: "UK Drill",
        zh: "",
        name_origin: "Drill is street slang from Chicago with a sense of \"fighting, hitting back,\" and it was later used as the name for this local kind of rap. This entry is about the version that developed in London, England, so it is called UK drill.",
        one_liner: "Cold piano, bouncing hi-hats and bass that \"slides\" up and down, like walking home through a gray city at night with every nerve on edge.",
        born: [
          "Drill was born in Chicago in the early 2010s as a branch of trap. In 2012, teenage rapper Chief Keef became famous with \"I Don't Like,\" and the beats of producer Young Chop are considered the most typical of the style.",
          "From 2013, young people in Brixton, South London, mixed Chicago drill with the UK's own grime and UK garage and made the faster, bouncier UK drill. The groups 150 (later renamed GBG) and 67 are often seen as pioneers."
        ],
        listen_for: [
          { title: "An 808 that slides around", text: "The 808 bass glides up or down with a \"whoooo,\" like going down a slide. This is called a slide." },
          { title: "Three-three-two hi-hats", text: "The hi-hats are grouped \"three, three, two,\" so they hop along instead of firing evenly like in trap." },
          { title: "Dark melodies", text: "There is often a cold piano or string melody, and the mood is tense and uneasy." },
          { title: "A calm British accent", text: "Rappers often use a flat, cold tone, mixed with London slang. The tempo is around 140 beats per minute." }
        ],
        story: [
          "In 2021, Tion Wayne and Russ Millions' \"Body\" took off thanks to a TikTok dance challenge and became the first drill song to reach No. 1 on the UK Singles Chart. In 2023, \"Sprinter\" by Dave and Central Cee, which has a drill rhythm, stayed at No. 1 on the UK Singles Chart for 10 weeks, making it the rap song with the longest run at No. 1 in the UK.",
          "Drill has also always been controversial. Its lyrics often describe street fights, and British police and some politicians think it is linked to youth violence. In 2018, YouTube even took down a batch of drill videos at the request of the police. But many researchers argue that these songs \"reflect\" problems in society rather than \"cause\" them."
        ],
        descendants: "UK drill went on to influence the US: in the late 2010s, Pop Smoke and others in Brooklyn, New York, worked with British producers to create Brooklyn drill. Later, Ireland, the Netherlands, Australia, Spain, Ghana, France and other places all developed their own drill.",
        bpm_range: [138, 150],
        vocals: true,
        lyrics: "Cold wind blowing on the estate tonight\nHood up, head down, bus stop light\nMum says, son, keep your focus tight\nPen and the pad, that's how I fight\nCame from the bottom, now I'm aiming high\nGrey old city, but I own the sky",
        lyrics_zh: "",
        prompt: "UK drill, 2010s London, sliding 808 bass glides, syncopated skippy hi-hats, dark ominous piano melody, cold deadpan male rapper with British accent, 142 bpm",
        prompt_zh: "A 2010s London beat with bass that slides up and down, bouncy off-beat hi-hats and a dark, threatening piano tune, with a male rapper who has a British accent and sounds cold and flat, at 142 beats per minute.",
        takes: [
          { id: "846a8741-4a70-49af-bf50-603d4ddd687c", duration: 29, bpm: 70.5, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "drill"] },
          { id: "7a1781b9-e7b6-492b-bcc7-cd1b3f9187fa", duration: 30.76, bpm: 141.8, key: "Gb minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "piano", "drill"] }
        ]
      },
      {
        id: "grime",
        name: "Grime",
        zh: "",
        name_origin: "Grime means \"dirt, soot.\" Reportedly, journalists described its heavy, rough bass as \"grimy\" (dirty, rough), and the name spread from there.",
        one_liner: "Fast, cold and rough-edged, with an MC rapping in a rapid-fire burst, like fighting over the mic on an underground radio station.",
        born: [
          "Grime was born in East London in the early 2000s. It grew out of UK garage (a British style of dance music) and mixed in flavors of jungle, Jamaican dancehall and hip-hop.",
          "At first, grime spread mainly through pirate radio (unlicensed underground radio stations set up in secret), such as Rinse FM. Young MCs crowded into tiny studios and took turns on the mic. Wiley's \"Eskimo,\" released in 2002, is often seen as one of the earliest grime tracks. Back then, he called this sound \"eskibeat.\""
        ],
        listen_for: [
          { title: "About 140 beats per minute", text: "It is fast, about the same as dubstep and UK drill, but grime drums don't use the half-speed feel, so it sounds like it is charging straight ahead." },
          { title: "Rough electronic sounds", text: "The bass and synths sound rough and harsh, like sound effects from old video games." },
          { title: "Cold, empty drums", text: "The drum beat is sparse and off-beat, with lots of gaps in between, and the mood is icy." },
          { title: "Rapid-fire MCs", text: "The MC raps very fast in one breath, with a strong London accent and very high energy." }
        ],
        story: [
          "In 2003, East London's Dizzee Rascal won Britain's Mercury Prize with the album Boy in da Corner, and the mainstream took grime seriously for the first time.",
          "In the 2010s, grime reached another peak: Skepta's Konnichiwa won the 2016 Mercury Prize. In 2017, Stormzy's Gang Signs & Prayer became the first grime album to reach No. 1 on the UK Albums Chart. And in 2019, Stormzy became the first grime artist to headline Britain's Glastonbury Festival."
        ],
        descendants: "Grime influenced the later UK drill, and it also spread to places like Japan, where local versions grew.",
        bpm_range: [138, 142],
        vocals: true,
        lyrics: "Oi, listen, I'm quick on the riddim\nStep in the place with the bars, I deliver 'em\nEast side raised, yeah, the ends that I'm living in\nMic in my hand and the crowd, I'm a-spinning 'em\nFast with the flow, never slow, never stumbling\nRadio's on and the bassline's rumbling",
        lyrics_zh: "",
        prompt: "grime, early 2000s East London, harsh square-wave synth bass, icy sparse syncopated beat, rapid-fire energetic British MC, pirate radio energy, 140 bpm",
        prompt_zh: "An early-2000s East London beat with harsh bass that sounds like an old video game, a cold and sparse off-beat rhythm, and a British MC rapping fast with lots of energy, like on pirate radio, at 140 beats per minute.",
        takes: [
          { id: "602de686-af86-4a3a-b244-bf67c9ee5aa3", duration: 30.76, bpm: 139.1, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "techno"] },
          { id: "e9e75430-4802-4315-813c-c17f593b2089", duration: 29.84, bpm: 140, key: "G minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "techno"] }
        ]
      },
      {
        id: "jazz_rap",
        name: "Jazz Rap",
        zh: "",
        name_origin: "The name means just what it says: jazz and rap put together. Some people also call it jazz hip hop.",
        one_liner: "Like chatting on the front steps on a Sunday afternoon: the double bass strolls along, a trumpet plays softly, and the rapper talks about positive things in a conversational voice.",
        born: [
          "Jazz rap appeared around New York in the late 1980s and early 1990s. At the time, a group of like-minded acts formed a circle called the Native Tongues, including A Tribe Called Quest, De La Soul and the Jungle Brothers. They especially loved sampling jazz records.",
          "In 1989, Gang Starr's single \"Words I Manifest\" sampled \"A Night in Tunisia,\" a famous tune by jazz trumpeter Dizzy Gillespie. It is a classic early example."
        ],
        listen_for: [
          { title: "Double bass loops", text: "Often a double bass (upright bass, a big instrument shaped like a cello and taller than a person) walks along with a repeating \"dum, dum.\"" },
          { title: "Jazz instrument samples", text: "Bits of trumpet, saxophone and piano cut from old jazz records, with swinging boom bap-style drums." },
          { title: "Rap like a conversation", text: "The rapper sounds relaxed, as if talking to you, not shouting." },
          { title: "Positive lyrics", text: "The lyrics often talk about community, Black culture, social issues and positive ideas." }
        ],
        story: [
          "In 1991, A Tribe Called Quest released the album The Low End Theory. They brought in Ron Carter, a legendary jazz double bass player, to play on the song \"Verses from the Abstract.\" It is seen as a milestone of real collaboration between hip-hop and an older jazz master. Reportedly, Ron Carter agreed to record on the condition that the lyrics had no swear words.",
          "In 1994, Digable Planets won the Grammy for Best Rap Performance by a Duo or Group with \"Rebirth of Slick (Cool Like Dat),\" proving that this gentle, jazzy kind of rap could also win mainstream praise."
        ],
        descendants: "Starting in 1993, Guru's Jazzmatazz series brought in jazz musicians to play live. Later, producers such as Madlib in the US and Nujabes in Japan carried on this path, and Nujabes's music went on to directly influence lo-fi hip hop.",
        bpm_range: [85, 100],
        pattern: { bpm: 95, swing: true, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "The drum skeleton is the same as boom bap: snare on beats 2 and 4, bass drum around beats 1 and 3, and a hi-hat with swing. The difference is on top: jazz rap adds double bass and horns, so the whole thing feels more relaxed. This is a simplified example." },
        vocals: true,
        lyrics: "Sunday afternoon, got my feet up high\nUpright bass walking, trumpet in the sky\nTalk about peace, talk about the block\nGood vibes only, let the rhythm rock\nNeighbors on the stoop, kids jumping rope\nLittle bit of jazz and a whole lot of hope",
        lyrics_zh: "",
        prompt: "jazz rap, early 1990s, mellow upright bass loop, muted trumpet sample, jazz drum break with boom bap swing, laid-back conversational male rapper, positive vibes, 95 bpm",
        prompt_zh: "An early-1990s track with a soft double bass loop, a sampled trumpet played with a mute (which makes it sound soft and muffled) and swinging jazz drums, with a relaxed male rapper who sounds like he's chatting, in a positive mood, at 95 beats per minute.",
        takes: [
          { id: "4a01d736-f909-49ed-93d4-2a884053ba54", duration: 30, bpm: 96.1, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "bass instrument", "hip hop", "lo-fi"] },
          { id: "06c23cb6-3331-48fa-aac7-cb196c3c368f", duration: 30.24, bpm: 93.7, key: "Eb major", meter: "4/4", heard: ["song", "male vocals", "rap delivery", "keyboard", "hip hop", "jazz", "lo-fi"] }
        ]
      },
      {
        id: "lofi_hiphop",
        name: "Lo-fi Hip Hop",
        zh: "",
        name_origin: "Lo-fi is short for \"low fidelity,\" which means the sound is made to seem less clean on purpose, like an old cassette tape. Some people also call it chillhop.",
        one_liner: "Background music for doing homework at your desk on a rainy day: old-sounding piano chords, slow drums and the crackle of a vinyl record.",
        born: [
          "Lo-fi hip hop has its roots in the underground beat-making scene of the 2000s. At the time, some samplers (such as the Roland SP-303 and SP-404) had a built-in effect button that made sounds \"old,\" and many people loved using it.",
          "Forerunners who are often mentioned include Japanese producer Nujabes (he made music for the 2004 anime Samurai Champloo and is often called the godfather of lo-fi hip hop) and American producer J Dilla. Their loose, slightly jazzy drums became the model for this music."
        ],
        listen_for: [
          { title: "Noise on purpose", text: "The \"crackle and pop\" of vinyl and the \"hiss\" of cassette tape are added on purpose to give the sound a warm, old feel." },
          { title: "Jazzy chords", text: "An electric piano or guitar slowly plays jazzy chords, soft and a little lazy." },
          { title: "Slow, loose drums", text: "The drums are soft and very slow, like boom bap slowed down and turned down." },
          { title: "Usually no singing", text: "It is mostly instrumental, sometimes with background sounds like rain or pages turning, which makes it good to have on in the background." }
        ],
        story: [
          "On February 25, 2017, the YouTube channel ChilledCow started a nonstop, 24-hour lo-fi livestream, billed as music \"to relax and study to.\" At first the video showed a clip from the Studio Ghibli film Whisper of the Heart, where the main character is studying. It was taken down in 2017 because of copyright issues.",
          "After that, the channel switched to its own animation. The girl with headphones doing homework by the window, who appeared from 2018, was drawn by Colombian artist Juan Pablo Machado. She led the channel to rename itself Lofi Girl later and became the most famous image of lo-fi hip hop. During the COVID-19 pandemic, many people studying and working from home kept these livestreams on for company."
        ],
        descendants: "Lo-fi hip hop is itself a product of the internet age, and it later led to many similar \"study music\" and \"chill music\" playlists and livestream channels.",
        bpm_range: [70, 90],
        pattern: { bpm: 75, swing: true, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x....." }, caption: "Almost the same skeleton as boom bap, but much slower, and the drums are softer and blurrier. The hi-hat has swing, so it sounds lazy and very relaxed. This is a simplified example." },
        vocals: false,
        prompt: "lo-fi hip hop, chill study beats, mellow jazzy electric piano chords, dusty slow boom bap drums, vinyl crackle, tape hiss, rain sounds, relaxed, instrumental, 75 bpm",
        prompt_zh: "Calm music to study to, with soft jazzy electric piano, slow dusty drums, record crackle, tape hiss and rain, and no singing, at 75 beats per minute. (Note: we asked for instrumental music, but the analysis model heard a male voice in clip 2, which means Suno still added vocals on its own. Only clip 1 is instrumental with no vocals.)",
        takes: [
          { id: "93f7f1b6-6b30-40d4-b422-355631054243", duration: 30.76, bpm: 75, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "lo-fi"] },
          { id: "3d9dbad5-282b-4283-9755-15d8d0e88278", duration: 30.76, bpm: 75, key: "C major", meter: "4/4", heard: ["song", "male vocals", "piano", "lo-fi"] }
        ]
      },
      {
        id: "cloud_rap",
        name: "Cloud Rap",
        zh: "",
        name_origin: "\"Cloud\" means a cloud in the sky. The usual story is that the name was used in 2010 by a music blogger, Walker Chambliss, in something he wrote. He said the idea came from a computer picture of a \"castle on a cloud\" that rapper Lil B had shown him.",
        one_liner: "Like lying on a cloud and dreaming: the sound is misty with lots of echo, and the rapper's voice floats and mumbles.",
        born: [
          "Cloud rap appeared in American internet circles in the late 2000s. Rapper Lil B and producer Clams Casino began working together around 2008 and are considered pioneers of this sound.",
          "This music was often shared on blogs and online platforms like SoundCloud. Much of it was made at home by young people. It doesn't aim for a clean sound; it aims for a hazy, dreamlike feeling."
        ],
        listen_for: [
          { title: "A misty background", text: "Long, spread-out synth sounds (pads) are soaked in lots of reverb (the echo you hear when you talk in a very big space), so everything sounds hazy." },
          { title: "Dreamy samples", text: "It often samples soft, airy voices or melodies, then stretches them out and blurs them." },
          { title: "Slow trap drums", text: "The drums are borrowed from trap, with 808s and hi-hats, but the whole thing is slower and lighter." },
          { title: "Floating vocals", text: "The vocals often use Auto-Tune, and the words are slurred, like someone mumbling while half asleep." }
        ],
        story: [
          "In 2011, New York rapper A$AP Rocky released the single \"Peso\" and then the mixtape Live. Love. A$AP, with several beats made by Clams Casino. This was the first time cloud rap was noticed by a large audience.",
          "In 2013, Swedish teenage rapper Yung Lean went viral online with the music video for \"Ginseng Strip 2002.\" It proved that this sound didn't belong only to America: young people making music in their bedrooms all over the world could join in."
        ],
        descendants: "Cloud rap's hazy, sad sound influenced later emo rap (rap with emotional lyrics that often talk about loneliness and sadness), as well as newer online hip-hop branches like rage.",
        vocals: true,
        lyrics: "Floating on a cloud, I don't wanna come down\nCity looks small when I'm looking at the ground\nDrifting, drifting, lost inside a dream\nNothing in this world is ever what it seems\nStars in my pocket, moon on my chain\nSlow motion falling like the summer rain",
        lyrics_zh: "",
        prompt: "cloud rap, 2010s, hazy ethereal reverb-soaked synth pads, dreamy atmosphere, slow trap drums, spaced-out auto-tuned mumbling male vocal, floating, 65 bpm",
        prompt_zh: "A dreamy 2010s track with misty, echoing synth sounds and slow trap drums, and a spaced-out male voice mumbling through Auto-Tune, so it feels like floating, at 65 beats per minute.",
        takes: [
          { id: "d9b5ff63-aba3-4bc4-9457-bcae4b664ba2", duration: 30.76, bpm: 65.2, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "piano", "bass instrument", "trap"] },
          { id: "e867f688-bd5d-4ff1-9aed-4bd3ea93c9a4", duration: 30, bpm: 65.3, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "hip hop", "trap"] }
        ]
      }
    ],
    pairs: [
      { a: "boom_bap", b: "jazz_rap", difference: "The drums in both are almost the same: a heavy, swinging \"boom, bap.\" Listen to the sounds on top instead. Boom bap is harder and more street, samples all kinds of things and often has scratching. Jazz rap has jazz instruments you can hear right away, like double bass and trumpet, and the rapper sounds more relaxed, like chatting." },
      { a: "trap", b: "drill", difference: "Both have about the same tempo and both have 808s, so at first they sound alike. Listen to the hi-hats and the bass. In trap, the hi-hats fire evenly and suddenly speed up. In drill, the hi-hats hop along in \"three, three, two,\" the 808 bass slides up and down, and the whole thing is colder and tenser." },
      { a: "grime", b: "drill", difference: "Both come from London, and both run at about 140 beats per minute. Listen to the drums and the MC. Grime drums don't use the half-speed feel, the sound is rough like an old video game, and the MC raps fast and hard. Drill drums have trap's half-speed feel, the bass slides, and the rapper sounds colder and flatter." },
      { a: "crunk", b: "trap", difference: "Both come from the American South, and both have booming 808s. Listen to the vocals. Crunk is all about shouted chants: one person shouts and the whole crowd answers, like leading a party. Trap rap is more like telling a story or humming a tune, and the hi-hats are much busier." },
      { a: "lofi_hiphop", b: "jazz_rap", difference: "Both are jazzy, and both have swinging drums. The easiest way to tell them apart: is someone rapping? Jazz rap is the rapper's stage. Lo-fi hip hop is mostly instrumental, slower and blurrier, with crackle added on purpose, and it is made for listening in the background." }
    ]
  }
;
