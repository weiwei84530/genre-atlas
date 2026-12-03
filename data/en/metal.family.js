// Data for the genre listening guide: the Metal family (rendered by index.html like edm.family.js).
// Drafted and web-checked by a research agent on 2026-12-02 for junior-high readers (no music background).
// `prompt` / `lyrics` are exact copies of the Suno request in lab/data/gen/manifest.*.json.
// `takes`, `clips` and `compare.note` hold __...__ placeholders that a script fills in later with clip ids,
// measured bpm/key/meter and analysis tags. Do not describe the clips here; they are not analysed yet.
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat.
// x = hit, o = open hi-hat, . = rest.
(window.FAMILIES = window.FAMILIES || {}).metal =
  {
    id: "metal",
    name: "Metal",
    en: "Metal",
    tagline: "Music with the electric guitar turned up as loud, rough and heavy as it goes",
    intro: [
      "Metal is the loudest, heaviest branch of the rock family. What all metal has in common: the electric guitar is made to sound thick and broken-up on purpose (distortion), the drums hit hard and fast, and the whole song feels like a wall of sound pushing toward you. When fans get excited, they nod hard to the beat and whip their hair around. This is called headbanging.",
      "The story starts in Britain and the US in the late 1960s. Blues rock and hard rock (rock that is louder and rougher than usual) kept getting heavier. In February 1970, Black Sabbath, a band from the English industrial city of Birmingham, released their first album. It is generally seen as the first true heavy metal album.",
      "In the late 1970s, Judas Priest made heavy metal faster and sharper, and also made leather and metal studs the classic metal look. From the late 1970s to the early 1980s, a big wave of new British bands appeared, such as Iron Maiden. People called it the \"New Wave of British Heavy Metal,\" and it made metal more melodic and more epic.",
      "After that, metal kept branching out like a big tree. Some bands wanted to go faster (thrash). Some wanted to be fiercer and darker (death, black). Some went the other way: super slow and super heavy (doom). Some went for flashy party fun (glam), some wrote fantasy epics (power), and some competed to play the most complex music (progressive). From the 1990s on, metal also mixed with hip hop and hardcore punk, growing into nu metal and metalcore.",
      "The ten styles on this page are ten branches of that tree. They are all loud, but each one is loud in a completely different way. As you listen, pay special attention to three things: how fast it is, how the singer uses their voice (singing, growling or screaming), and how the guitars and drums roar together."
    ],
    terms: [
      { term: "distortion", zh: "a rough, broken-up sound", explain: "Making the electric guitar sound \"broken\" on purpose, so it turns thick and gritty, like a roar. A clean guitar sound becomes that heavy metal sound when it goes through a distortion pedal or a very loud amp." },
      { term: "riff", zh: "a repeating guitar phrase", explain: "A short guitar phrase that repeats and sticks in your head right away. It is usually the backbone of the whole song. When metal fans say \"this song has a great riff,\" they mean the repeating guitar theme is really memorable." },
      { term: "power chord", zh: "a simple two- or three-note chord", explain: "A simple chord made of just two or three notes. It doesn't sound happy or sad, just powerful. It works especially well with distortion, and it is the chord metal guitarists use most." },
      { term: "palm mute", zh: "a muffled, choppy guitar sound", explain: "The guitarist rests the side of the picking hand lightly on the strings near the bridge, then picks. The notes get short and muffled, going \"chug, chug, chug,\" like an engine growling." },
      { term: "down-tuning", zh: "tuning the strings lower", explain: "Loosening the guitar strings so the whole guitar sounds lower than normal. It's like lowering someone's speaking voice: it sounds deeper and heavier. Many metal bands do this, and some even switch to a seven-string guitar, which has an extra low string." },
      { term: "tremolo picking", zh: "very fast picking", explain: "Picking the same note up and down very fast, so one note becomes a long \"da-da-da-da-da\" stream, like a dense storm. Death metal and black metal use it a lot." },
      { term: "guitar solo", zh: "", explain: "A part of the song where the guitarist \"steps forward\" to show off while the other instruments play backup. Metal guitar solos are often fast and flashy, as if players were racing to see whose fingers move fastest." },
      { term: "double bass", zh: "two kick drums", explain: "The drummer uses two bass drums (kick drums), or one bass drum with a double pedal, and kicks with the left and right feet in turn. This makes a nonstop \"boom-boom-boom-boom-boom-boom,\" like a machine gun." },
      { term: "blast beat", zh: "super-fast drumming", explain: "A very fast way of drumming: the bass drum and snare take turns (or hit together) so quickly that it sounds like a rainstorm. It is the trademark of death metal and black metal. The name was reportedly coined by Mick Harris, the drummer of the British band Napalm Death." },
      { term: "growl/scream", zh: "harsh singing styles", explain: "Instead of singing normally, the singer makes a rough sound with the throat. A growl is low and deep, like a monster roaring; a scream is high and sharp, like a shriek. Both take practice with special vocal techniques. They are not just random yelling." },
      { term: "breakdown", zh: "a slow, heavy section", explain: "A part of the song that suddenly gets slower and heavier, with palm-muted guitars hitting \"dun, dun, dun\" together with the bass drum. At concerts, as soon as the crowd hears it, they know it's time to start jumping and shoving hard (moshing)." },
      { term: "odd time signature", zh: "unusual beat counts", explain: "Most pop songs have 4 beats in each bar, so you can count \"1, 2, 3, 4\" over and over. An odd time signature uses a less common count, like 5 or 7 beats per bar. It feels like a step is missing or added, so it's hard to clap along." }
    ],
    lanes: [
      { id: "hard_rock", label: "Blues Rock/Hard Rock", start: 1967, parent: null },
      { id: "prog_rock", label: "Progressive Rock", start: 1969, parent: null },
      { id: "hardcore_punk", label: "Hardcore Punk", start: 1980, parent: null },
      { id: "heavy_metal", label: "Heavy Metal", start: 1970, parent: "hard_rock" },
      { id: "glam_metal", label: "Glam Metal", start: 1980, parent: "heavy_metal" },
      { id: "doom_metal", label: "Doom Metal", start: 1982, parent: "heavy_metal" },
      { id: "black_metal", label: "Black Metal", start: 1982, parent: "heavy_metal" },
      { id: "thrash_metal", label: "Thrash Metal", start: 1983, parent: "heavy_metal" },
      { id: "death_metal", label: "Death Metal", start: 1985, parent: "thrash_metal" },
      { id: "progressive_metal", label: "Progressive Metal", start: 1985, parent: "prog_rock" },
      { id: "power_metal", label: "Power Metal", start: 1987, parent: "heavy_metal" },
      { id: "metalcore", label: "Metalcore", start: 1990, parent: "hardcore_punk" },
      { id: "nu_metal", label: "Nu Metal", start: 1994, parent: "heavy_metal" }
    ],
    timeline: [
      { year: 1968, lane: "hard_rock", title: "\"Heavy metal\" in a song lyric", text: "The lyrics of \"Born to Be Wild\" by the American band Steppenwolf include the words \"heavy metal thunder.\" This is often said to be the first time the phrase appeared in rock lyrics. But the lyric is really about motorcycles, not a style of music. How \"heavy metal\" became the name of a genre is still debated." },
      { year: 1970, lane: "heavy_metal", title: "Black Sabbath's first album", text: "On February 13, 1970 (which happened to be a Friday), Black Sabbath released their self-titled album, Black Sabbath, in the UK. It is generally seen as the first true heavy metal album (though some people think earlier bands should count as first)." },
      { year: 1979, lane: "heavy_metal", title: "The \"New Wave of British Heavy Metal\" gets its name", text: "The British music weekly Sounds ran a concert review by journalist Geoff Barton. Editor Alan Lewis gave it the headline \"New Wave of British Heavy Metal\" (NWOBHM for short), and the name stuck. One of the bands at that show was Iron Maiden." },
      { year: 1982, lane: "black_metal", title: "The name \"black metal\" appears", text: "The British band Venom released the album Black Metal. People still argue about what style the music on it really is, but the genre name \"black metal\" comes from its title." },
      { year: 1983, lane: "thrash_metal", title: "Metallica's first album", text: "Metallica released their first album, Kill 'Em All, in July 1983. It is often seen as one of the earliest thrash metal albums." },
      { year: 1986, lane: "doom_metal", title: "Candlemass's epic doom", text: "The Swedish band Candlemass released Epicus Doomicus Metallicus (fake Latin for \"epic doom metal\"). It sold very poorly at the time but later became a doom metal classic. The name \"epic doom\" also comes from this album." },
      { year: 1987, lane: "power_metal", title: "Helloween sets the shape of power metal", text: "Helloween, a band from Hamburg, Germany, released Keeper of the Seven Keys: Part I. The music review website AllMusic called it possibly the most influential power metal album ever." },
      { year: 1987, lane: "death_metal", title: "Death's first album", text: "Death, a band from Florida, released Scream Bloody Gore. One newspaper called it \"the first true death metal record,\" but who really came first is still debated." },
      { year: 1989, lane: "thrash_metal", title: "The biggest upset in Grammy history", text: "The Grammy Awards created a \"Best Hard Rock/Metal Performance\" award for the first time. Everyone expected Metallica to win, but the award went to Jethro Tull, a British band known for its flute, and many people were outraged. The next year, the Grammys split the award and created \"Best Metal Performance,\" which Metallica won with \"One.\"" },
      { year: 1991, lane: "glam_metal", title: "The grunge era arrives", text: "Nirvana released the album Nevermind, and plain, rough grunge became hugely popular. The album is often seen as a symbol of the end of the glam metal era, though many people also point out that glam metal was already fading before then." },
      { year: 1992, lane: "progressive_metal", title: "A hit song over 8 minutes long", text: "Dream Theater released Images and Words. The song \"Pull Me Under\" is more than 8 minutes long, yet it was a big hit on the radio, and the music video the record label made for it got heavy play on MTV." },
      { year: 1994, lane: "nu_metal", title: "Korn's first album", text: "Korn, a band from Bakersfield, California, released the self-titled album Korn. It is generally seen as the first nu metal album." },
      { year: 2000, lane: "nu_metal", title: "Hybrid Theory", text: "Linkin Park released their first album, Hybrid Theory. It was the best-selling album in the US in 2001 and is often called the best-selling debut album of the 21st century." },
      { year: 2004, lane: "metalcore", title: "Metalcore hits the charts", text: "The American band Killswitch Engage's album The End of Heartache entered the US Billboard 200 album chart at No. 21 in its first week. It was their first time on that chart. In the 2000s, melodic metalcore began to enter the mainstream." },
      { year: 2007, lane: "black_metal", title: "A Taiwanese band plays Ozzfest", text: "The Taiwanese band ChthoniC joined the touring lineup of Ozzfest, a big American metal festival. It was reported as one of the first Asian bands ever to play the festival." },
      { year: 2024, lane: "heavy_metal", title: "Metal at the Olympics", text: "At the opening ceremony of the Paris Olympics, the French metal band Gojira performed on the outside walls and windows of the historic Conciergerie (a former prison in Paris). It was reported as the first metal band ever to perform at an Olympic opening ceremony. The next year (2025), the performance won the Grammy for \"Best Metal Performance.\"" }
    ],
    rhythms_heading: "First, meet 4 rhythms and sounds",
    rhythms_note: "Half of metal's \"heaviness\" comes from the drums and half from the guitars. First, listen to two drum patterns (double bass and blast beat) and two guitar sounds (the palm mute and the slow doom riff). Later, when you hear the different styles, you'll be able to tell which tricks each one uses.",
    rhythms: [
      {
        id: "double_bass",
        term: "double bass drumming",
        zh: "kicking with both feet",
        meaning: "The drummer kicks the bass drum with the left and right feet in turn, making a nonstop low \"boom-boom-boom-boom-boom-boom,\" while the snare lands steadily on beats 2 and 4. The song rolls forward like a tank. Thrash metal, power metal and metalcore all use it a lot.",
        pattern: { bpm: 180, rows: { hat: "x...x...x...x...", snare: "....x.......x...", kick: "xxxxxxxxxxxxxxxx" }, caption: "Look at the bass drum on the bottom row: all 16 boxes are filled, not a single one is empty. That's what kicking with both feet in turn gives you. The snare above still plays neatly on beats 2 and 4, so even though the bass drum is so busy, you can still count the beat." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["d6f20e6f-4883-4fc1-bdbe-a5f08e375e6d", "be33bfc3-b6eb-451d-b7dd-add3bf35caa2"]
      },
      {
        id: "blast_beat",
        term: "blast beat",
        zh: "super-fast drumming",
        meaning: "The bass drum and snare take turns at extreme speed, and the cymbal plays along. It no longer sounds like separate beats, but like a sheet of \"rat-a-tat-tat\" rain. It is the trademark of death metal and black metal, often played at 180 to 280 beats per minute.",
        pattern: { bpm: 220, rows: { hat: "x.x.x.x.x.x.x.x.", snare: ".x.x.x.x.x.x.x.x", kick: "x.x.x.x.x.x.x.x." }, caption: "Look at the bass drum and snare: one hits, then the other, never together, filling every box. The cymbal on top plays along with the bass drum. This is the most traditional kind of blast beat; in real songs there are several other variations." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["5f391a8b-7d87-4cfd-a59f-c190051cfe5a", "4c35a7ad-a1fa-4078-afe2-d602e830c3b6"]
      },
      {
        id: "palm_mute",
        term: "palm-muted riff",
        zh: "short, muffled guitar riff",
        meaning: "The guitarist rests the side of the hand lightly on the strings and then picks, so the distorted guitar makes short, muffled \"chug-chug-chug\" sounds, like an engine growling. This sound is often called chugging (like the \"chug-chug\" of a train). Thrash metal, nu metal and metalcore all use it to create drive. This clip is guitar only, so listen closely to how short and solid each note is.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["47f1d346-1230-48bf-8489-aa0240c657a1", "e357ea2d-1838-450d-9321-55b5e760fb8f"]
      },
      {
        id: "doom_riff",
        term: "doom riff",
        zh: "slow, heavy guitar riff",
        meaning: "The opposite of the short palm mute: the guitar is tuned very low with thick distortion, and each chord is left to ring for a long time, as slow as a giant boulder being dragged along the ground. This is the core sound of doom metal, and it goes all the way back to Black Sabbath. This clip is guitar only, so notice how long each note lasts before the next one comes.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["e141600b-655f-4dd1-a8fc-627f625cb727", "fffe9b0d-35ee-47ea-adb9-8e9c10e4e1a5"]
      }
    ],
    genres: [
      {
        id: "heavy_metal",
        name: "Heavy Metal",
        zh: "",
        name_origin: "\"Heavy metal\" was first a term from chemistry and metalworking. There are several stories about how it became the name of a music style: the American writer William S. Burroughs had a character called \"Heavy Metal Kid\" in a 1961 novel; Steppenwolf's 1968 lyrics include \"heavy metal thunder\"; and in the early 1970s, American critics such as Lester Bangs helped make the term popular. So the best we can say is that the name caught on gradually. This card is about the \"classic\" heavy metal of the 1970s and '80s.",
        one_liner: "Two guitars play the melody together like twins, the rhythm charges like cavalry, and the singer belts the song sky-high with a high, bright voice.",
        born: [
          "Heavy metal was born in Britain between the late 1960s and 1970. The starting point people mention most is Black Sabbath, a band from Birmingham. Their guitarist, Tony Iommi, was working in a metal factory at 17 when a machine cut off the tips of two fingers on his right hand. He made fake fingertips himself from a melted plastic bottle and switched to thinner strings that were easier to press down. Later the band also loosened their strings to tune them lower (the usual story is that this was to make playing hurt less, but Iommi himself says he mainly wanted a heavier sound). That created their deep, low, \"heavy\" sound.",
          "By the mid-1970s, Judas Priest had taken the blues flavor out of heavy metal, making it faster and sharper. Then bands from the \"New Wave of British Heavy Metal,\" such as Iron Maiden, took over and gave heavy metal the shape most people know today: fast, full of melody, and grand like an epic story."
        ],
        listen_for: [
          { title: "Twin guitars", text: "Two guitars play the melody at the same time, one higher and one lower, like two people singing together (twin lead guitar harmony)." },
          { title: "A galloping rhythm", text: "The guitar and bass play \"da—da-da, da—da-da\" like a running horse. This is called a gallop." },
          { title: "A soaring singer", text: "The singer's voice is high and bright and often hits very high notes, a bit like an opera singer." },
          { title: "Epic lyrics", text: "The songs are often about warriors, war, history and myths, and they paint strong pictures in your mind." }
        ],
        story: [
          "Twin lead guitars were not actually invented by Iron Maiden. Judas Priest, Thin Lizzy and Wishbone Ash did it earlier, but it later became Iron Maiden's trademark. Iron Maiden's song \"The Trooper\" is about a cavalry charge in a war, and the gallop rhythm played by bassist Steve Harris sounds just like hoofbeats.",
          "Heavy metal's look is famous too. From around 1978, Judas Priest singer Rob Halford went on stage in black leather and metal studs, and he sometimes even rode onto the stage on a big motorcycle. This leather-and-studs look later became the standard outfit for many metal bands."
        ],
        descendants: "Classic heavy metal is the ancestor of almost every style on this page: speed it up and you get thrash metal; slow it down and you get doom metal; turn up the melodies and fantasy stories and you get power metal; turn up the looks and the party feel and you get glam metal.",
        bpm_range: [100, 180],
        pattern: { bpm: 150, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x.x.....", bass: "x.xxx.xxx.xxx.xx" }, caption: "The top three rows are an ordinary rock beat: the snare hits on beats 2 and 4. The key is the bass on the bottom row: \"one long, two short, one long, two short.\" That's the gallop, and it sounds like hoofbeats: \"da—da-da.\" This is a simplified example; real songs add many more variations." },
        vocals: true,
        lyrics: "Steel and thunder, riding through the flame\nRaise your fist and shout the name\nOver mountains, through the night\nWarriors of the endless fight",
        lyrics_zh: "",
        prompt: "classic heavy metal, 1980, twin lead guitar harmonies, galloping riff, powerful operatic male vocal, driving drums, epic, 150 bpm",
        prompt_zh: "Asks for classic 1980-style metal: two lead guitars playing in harmony, a riff that sounds like a galloping horse, a big opera-like male voice and drums that keep pushing forward, at 150 beats per minute.",
        takes: [
          { id: "9a8c6468-503c-4640-8539-7e8e5dd3abc2", duration: 29.92, bpm: 153.4, key: "Eb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal", "power metal"] },
          { id: "37b77faf-7da4-4a13-b45c-885b604a3fa6", duration: 30.76, bpm: 150, key: "Eb minor", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock"] }
        ]
      },
      {
        id: "thrash_metal",
        name: "Thrash Metal",
        zh: "",
        name_origin: "To thrash means to beat or whip hard. The word was first used for very fast hardcore punk, as on the 1982 compilation New York Thrash. Around 1983, people started calling this \"metal with punk speed\" music thrash metal.",
        one_liner: "Like a machine at full sprint: palm-muted guitars go \"chug-chug-chug\" so fast they can't stop, the singer shouts, and the drums fire like a machine gun.",
        born: [
          "Thrash metal was born in the US in the early 1980s, with two main bases: Los Angeles and the San Francisco Bay Area. The Bay Area band Exodus formed in 1979; Metallica's core members first came together in Los Angeles; and Slayer formed in Los Angeles in 1981.",
          "These young musicians loved the \"New Wave of British Heavy Metal,\" and they also loved fast, in-your-face hardcore punk. They combined the two: heavy metal guitar skills plus punk speed and anger made thrash metal."
        ],
        listen_for: [
          { title: "Very fast", text: "The rhythm races along, much faster than classic heavy metal." },
          { title: "Palm-muted riffs", text: "The guitar uses palm muting to play a fast, tight \"chug-chug-chug-chug,\" like a machine running." },
          { title: "Shouted vocals", text: "The singer rarely goes for high notes and sounds more like he's shouting in anger." },
          { title: "Show-off solos", text: "In the middle there is often a fast, piercing guitar solo, with the double bass drums pounding away." }
        ],
        story: [
          "Metallica, Slayer, Megadeth and Anthrax were the four best-selling American thrash bands, and fans call them the \"Big Four\" of thrash metal.",
          "Metallica's 1986 album Master of Puppets was the first thrash metal album to be certified platinum in the US. In 2016, the US Library of Congress added it to the National Recording Registry (which preserves recordings of historical and cultural value). It was the first time a metal record had been chosen."
        ],
        descendants: "Thrash metal spread around the world: Germany had bands like Kreator, Sodom and Destruction, and Brazil had Sepultura. It is also the direct ancestor of death metal. In 1991, Metallica's self-titled album (nicknamed \"the Black Album\") went straight to No. 1 on the US album chart, putting a band with thrash roots on the mainstream stage.",
        bpm_range: [160, 240],
        vocals: true,
        lyrics: "Sirens howling, the city burns\nWheels of chaos, the tables turn\nFaster, louder, break the chain\nRun for cover, here comes the rain",
        lyrics_zh: "",
        prompt: "thrash metal, 1980s, extremely fast palm-muted riffs, aggressive shouted male vocal, double bass drums, shredding guitar solo, 200 bpm",
        prompt_zh: "Asks for 1980s thrash: super-fast muted guitar riffs, an angry shouting male voice, pounding double kick drums and a lightning-fast guitar solo, at 200 beats per minute.",
        takes: [
          { id: "c3076d4c-ea48-483e-9a1a-49ccfd6d231e", duration: 29.84, bpm: 108.5, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal", "funk"] },
          { id: "7bf2c556-0d0b-467a-ae26-a8d592a8b4f1", duration: 29.56, bpm: 218.7, key: "Eb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal"] }
        ],
        compare: {
          label: "Comparison: what if you give only the genre name?",
          prompt: "thrash metal",
          note: "These two clips were given only the two words \"thrash metal,\" and their measured speed was about 140 beats per minute. For the detailed version above, one clip measured about 219 beats and the other about 109 (probably the same speed, counted at half by the software). All four clips were labeled only rock or metal; none was labeled thrash. The analysis model can't tell metal's subgenres apart, so listen for yourself: how fast is the guitar strumming, and how busy are the drums?",
          takes: [
          { id: "051d8ec9-0e2a-4898-a143-e0f7ef2f5abe", duration: 30.76, bpm: 143.5, key: "Eb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal"] },
          { id: "29bd65cf-58ae-426c-80a0-46123220d2c4", duration: 30.76, bpm: 140.1, key: "F minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "metal"] }
        ]
        }
      },
      {
        id: "glam_metal",
        name: "Glam Metal",
        zh: "",
        name_origin: "Glam is short for glamorous (flashy and dazzling). The style is also called hair metal or pop metal. The name hair metal only caught on in the early 1990s, and it is a bit mocking: it makes fun of how these bands blow-dried their hair big and tall.",
        one_liner: "Big, tall hair, tight pants and heavy makeup, plus choruses you can sing along to right away: the liveliest party rock of the 1980s.",
        born: [
          "Glam metal was born between the late 1970s and early 1980s. Its home base was the Sunset Strip in Los Angeles (a street full of nightclubs and music venues).",
          "Its look came from 1970s glam rock singers such as David Bowie and T. Rex, while its sound and stage shows came from the heavier, more theatrical Kiss and Alice Cooper. Van Halen rose to fame on the Sunset Strip in 1978, and guitarist Eddie Van Halen's flashy playing influenced a whole generation of glam metal guitarists."
        ],
        listen_for: [
          { title: "Super-catchy choruses", text: "The choruses are simple and catchy. The first time you hear one, you want to sing along loudly." },
          { title: "Group shouts", text: "Often a whole group shouts the same line together (gang vocals), like getting a concert crowd going." },
          { title: "Dazzling solos", text: "The guitar solos are fast and showy. The point is to look cool." },
          { title: "Huge drums", text: "The drums have lots of echo, so they sound like they're being played in a stadium. There are often slow love songs too (power ballads)." }
        ],
        story: [
          "MTV, the TV channel made for music videos, launched just as glam metal was rising. These bands' looks were perfect for TV, and their videos got played a lot. In November 1983, Quiet Riot's album Metal Health reached No. 1 on the US Billboard album chart. It is often called the first heavy metal album to hit No. 1 (though some people think it is closer to hard rock).",
          "In 1986, Bon Jovi's album Slippery When Wet spent 8 weeks at No. 1 on the US album chart and sold over ten million copies, pulling in many listeners who didn't usually listen to metal."
        ],
        descendants: "In the early 1990s, plain, rough grunge and alternative rock became popular, and glam metal quickly faded. MTV's metal show Headbangers Ball went off the air at the end of 1994. But glam metal's power ballads and big sing-along choruses are still secret weapons for many rock bands today.",
        bpm_range: [100, 140],
        pattern: { bpm: 130, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.....x.x......." }, caption: "This is the most typical rock beat: the hi-hat plays steadily, the snare goes \"crack\" on beats 2 and 4, and the bass drum adds hits in between. It's neat and easy to follow, so everyone can clap and sing along." },
        vocals: true,
        lyrics: "Neon on the boulevard, engines start to roar\nTease your hair up higher, kick down the door\nWe are loud, we are wild, we are young tonight\nScream it from the rooftops till the morning light",
        lyrics_zh: "",
        prompt: "1980s glam metal, hair metal, big catchy sing-along chorus, flashy guitar solo, gang vocals, huge reverb drums, party anthem, high male vocal, 130 bpm",
        prompt_zh: "Asks for a 1980s hair-metal party anthem: a huge sing-along chorus, a showy guitar solo, group shouts, big echoing drums and a high male voice, at 130 beats per minute.",
        takes: [
          { id: "9b62b4ac-6af3-4865-9fb4-062f11e31a5e", duration: 30.32, bpm: 133, key: "Eb major", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock", "hard rock", "polished"] },
          { id: "a594177a-e82d-470e-a01f-e38b910399b3", duration: 30.76, bpm: 131.8, key: "Ab major", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "hard rock", "polished"] }
        ]
      },
      {
        id: "death_metal",
        name: "Death Metal",
        zh: "",
        name_origin: "It is said that Jeff Becerra, singer of the American band Possessed, came up with the name for a high school English assignment. His reason: the names \"speed metal\" and \"black metal\" were already taken. This is his own account, so we can only say \"it is said.\"",
        one_liner: "The singer growls like a monster, the guitars are tuned super low and played super fast, and the drums pour down like a rainstorm. It's one of the fiercest kinds of metal.",
        born: [
          "Death metal was born in the US in the mid-1980s, mainly in Florida and the San Francisco Bay Area. It came from pushing thrash metal in an even fiercer, heavier direction.",
          "In 1985, the Bay Area band Possessed released the album Seven Churches, which has a song called \"Death Metal.\" In Florida, Chuck Schuldiner formed a band called Mantas around Orlando in 1983. It changed its name to Death in 1984 and released its first album, Scream Bloody Gore, in 1987. These two bands are often seen as the pioneers of death metal."
        ],
        listen_for: [
          { title: "Monster growls", text: "The singer almost never sings in a normal way, and uses a very low, rough growl instead. The words are often hard to make out." },
          { title: "Super-low guitars", text: "The guitars are down-tuned very low and play fast, dense tremolo picking." },
          { title: "Blast beats", text: "The drums often play blast beats and double bass, so dense they're like a wall of drums." },
          { title: "Sudden speed changes", text: "The speed and rhythm suddenly switch back and forth: lightning fast one moment, crushingly heavy the next." }
        ],
        story: [
          "From the late 1980s to the early 1990s, Tampa, Florida became a center of death metal. The key was a recording studio: Morrisound Recording, opened by the Morris brothers in 1981. Producer Scott Burns recorded a huge number of death metal albums there, and bands such as Death, Morbid Angel, Obituary, Deicide and Cannibal Corpse all recorded there.",
          "So many death metal bands recorded there that some musicians described it as a \"holy land\" of death metal, and quite a few musicians moved to the area. That's why people later started saying \"Florida death metal\" to mean this group of bands and this sound."
        ],
        descendants: "When death metal reached Sweden, bands from Gothenburg such as In Flames, Dark Tranquillity and At the Gates added more melody, creating melodic death metal. Mixed with doom metal, it became the slow and brutal death-doom. Its techniques also influenced a lot of the extreme metal that came later.",
        bpm_range: [100, 250],
        pattern: { bpm: 210, rows: { hat: "x.x.x.x.x.x.x.x.", snare: ".x.x.x.x.x.x.x.x", kick: "x.x.x.x.x.x.x.x." }, caption: "This is a blast beat: the bass drum and snare take turns, one after the other, filling every box. At over 200 beats per minute, your ears can no longer pick out each hit; you just hear a nonstop pounding. In real songs, it takes turns with double bass and slow, heavy sections." },
        vocals: true,
        lyrics: "Beneath the frozen earth, the ancient giant sleeps\nRoots like iron chains, the mountain slowly weeps\nAwaken, rise, the ground begins to break\nThunder in the deep, the world begins to shake",
        lyrics_zh: "",
        prompt: "death metal, early 1990s Florida, deep guttural growled vocals, down-tuned tremolo-picked guitars, blast beat drums, double bass drums, brutal, 210 bpm",
        prompt_zh: "Asks for early-1990s Florida death metal: deep growls from the bottom of the throat, low-tuned guitars picked very fast, blast beats and double kick drums, all played brutally at 210 beats per minute.",
        takes: [
          { id: "327364fc-dfc4-475b-9475-beecc7725bd4", duration: 30.32, bpm: 126, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "rock", "deathcore"] },
          { id: "ccc43716-99a6-4ae2-ae3d-377f1a651c09", duration: 30.76, bpm: 117.6, key: "A minor", meter: "4/4", heard: ["song", "male vocals", "drum kit", "bass instrument", "rock", "deathcore"] }
        ]
      },
      {
        id: "black_metal",
        name: "Black Metal",
        zh: "",
        name_origin: "The name comes from the album Black Metal, released by the British band Venom in 1982. \"Black\" refers to the dark, cold mood this music creates on purpose.",
        one_liner: "Like standing in a Nordic forest on a winter night: thin shrieks, guitars like howling wind and rough recordings, cold to the bone.",
        born: [
          "The \"first wave\" of black metal appeared in the early 1980s. Key bands included Venom from England, Bathory from Sweden, and Hellhammer and Celtic Frost from Switzerland. Bathory's singer, Quorthon, popularized the thin, shrieking vocal style that later became black metal's trademark.",
          "In the early 1990s, a \"second wave\" of black metal appeared in Norway, with bands such as Mayhem, Darkthrone, Burzum, Immortal and Emperor. They created a colder, rawer, more atmospheric sound that soon influenced the whole world."
        ],
        listen_for: [
          { title: "Thin shrieks", text: "Instead of a low growl, the singer makes a high, sharp shriek, like an icy wind." },
          { title: "Guitars like howling wind", text: "The guitars use fast tremolo picking, so the notes blur into one sheet of sound, like a blizzard." },
          { title: "Rough recordings on purpose", text: "The recording sounds hissy, with very little bass, as if it were made on very old equipment. This is often deliberate." },
          { title: "Fast and cold", text: "Blast beats pound nonstop, but the overall feeling isn't fiery. It's cold and bleak." }
        ],
        story: [
          "Musicians in Norway's second wave often painted their faces black and white, a look called corpse paint, to set themselves apart from other metal bands. Their lyrics and album covers often show forests, mountains, winter and blizzards. Darkthrone's 1992 album A Blaze in the Northern Sky is famous for its deliberately primitive, raw recording, and many later bands set out to copy that sound.",
          "This scene also had a dark side in the early 1990s: a few members committed serious crimes, such as burning down churches, and were sent to prison. For a while, black metal was notorious in the news."
        ],
        descendants: "Black metal later grew into atmospheric black metal, which uses lots of synthesizers and is slower and dreamlike, and it also mixed with other styles to become post-black metal. The Taiwanese band ChthoniC (formed in Taipei in 1995) combines black metal and death metal with the erhu (a two-string Chinese fiddle) and with Taiwanese history and folklore. The band calls its style \"Orient Metal\" and won Best Band at Taiwan's Golden Melody Awards in 2003 and 2019.",
        bpm_range: [140, 250],
        vocals: true,
        lyrics: "Winter moon above the silent pines\nFrozen wind across the mountain lines\nDarkness falls where no light remains\nEndless night on the northern plains",
        lyrics_zh: "",
        prompt: "black metal, early 1990s Norway, raw lo-fi production, high-pitched shrieked vocals, fast tremolo-picked guitars, relentless blast beats, cold bleak atmosphere, 180 bpm",
        prompt_zh: "Asks for early-1990s Norwegian black metal: a rough, low-quality recording, high shrieking vocals, fast-picked guitars, nonstop blast beats and a cold, bleak mood, at 180 beats per minute.",
        takes: [
          { id: "0afb6e2f-d5f2-4f1e-ac11-365fc21c1023", duration: 30.76, bpm: 184.4, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] },
          { id: "7b9dd99b-d5db-430f-ab78-dda4d01c6d50", duration: 30.76, bpm: 200, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "drum kit", "rock"] }
        ]
      },
      {
        id: "doom_metal",
        name: "Doom Metal",
        zh: "",
        name_origin: "Doom means a terrible fate, ruin or the end of the world. The name tells you exactly how this music wants you to feel: heavy, hopeless, like the world is ending.",
        one_liner: "Slow as a giant boulder dragged along the ground. Every guitar chord comes crashing down, sad and grand.",
        born: [
          "The ancestor of doom metal is Black Sabbath. Their 1970 song \"Black Sabbath\" opens with rain, thunder and a distant bell, followed by a slow, eerie riff. The riff uses an uneasy-sounding interval (the gap between two notes) called the tritone, often called \"the devil in music.\" This song is often seen as the starting point of doom metal.",
          "In the early 1970s, the American band Pentagram was also making this kind of heavy, dark music. In the 1980s, bands such as Witchfinder General from England, Saint Vitus and Trouble from the US, and Candlemass from Sweden gave the style the name \"doom metal.\" Pentagram, Saint Vitus, Trouble and Candlemass are often called the \"Big Four\" of doom metal."
        ],
        listen_for: [
          { title: "Very, very slow", text: "The tempo is often only half that of ordinary rock, or even slower." },
          { title: "Low, thick guitars", text: "The guitars are tuned very low with thick distortion, and each chord rings for a long time." },
          { title: "A sorrowful singer", text: "In traditional doom metal, the singer uses a clean voice that sounds sad and pained." },
          { title: "A gloomy mood", text: "Bells, long notes and silences are often used to build a heavy, end-of-the-world feeling." }
        ],
        story: [
          "The rain, thunder and bell at the start of \"Black Sabbath\" were reportedly added by the producer and the sound engineer during mixing, and the usual story is that the band didn't know beforehand. Those thirty-odd seconds of sound effects became one of the most famous openings in metal history.",
          "In 1986, Candlemass released Epicus Doomicus Metallicus. When it first came out, almost nobody bought it, and the record label even dropped the band because of it. But it later became known as the textbook of doom metal, and \"epic doom,\" with its classical and epic feel, got its name from it."
        ],
        descendants: "Doom metal split into many branches: stoner doom, which adds psychedelic rock; death-doom, which adds death metal growls; and funeral doom, which is as slow as it gets, like a funeral lament.",
        bpm_range: [50, 80],
        pattern: { bpm: 60, rows: { hat: "x...x...x...x...", snare: "....x.......x...", kick: "x.......x......." }, caption: "The grid is almost empty: just one cymbal hit per beat, with the bass drum and snare taking slow turns. Remember that the tempo is only 60 beats per minute, about as slow as a clock ticking once a second, so the gaps between hits are long." },
        vocals: true,
        lyrics: "Slowly falls the evening grey\nHeavy stones upon the way\nBells are tolling, far and deep\nCarry me to endless sleep",
        lyrics_zh: "",
        prompt: "doom metal, very slow and heavy, down-tuned crushing guitar riffs, thick fuzz, mournful clean male vocal, tolling bell, dark, 60 bpm",
        prompt_zh: "Asks for very slow, very heavy doom metal: crushing low-tuned guitar riffs with thick, fuzzy distortion, a sad male voice singing cleanly, a tolling bell and a dark mood, at 60 beats per minute.",
        takes: [
          { id: "d8187559-6560-4c11-aaa8-da877750667a", duration: 30.76, bpm: 62.3, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock", "grunge"] },
          { id: "fd43c9d0-379c-4382-917e-2cd6647ea2bd", duration: 30.76, bpm: 124, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "alternative rock"] }
        ],
        compare: {
          label: "Comparison: what if you give only the genre name?",
          prompt: "doom metal",
          note: "These two clips were given only the two words \"doom metal,\" and their measured speed was about 120 beats per minute. The detailed version above asked for 60 beats and measured about 62 and about 124 (124 is probably the same slow tempo, counted as double by the software). All four clips were labeled only rock; none was labeled doom. To find out whether they're \"doomy\" enough, listen for yourself: are they slow, heavy and deep?",
          takes: [
          { id: "40e8ba8a-ae69-45b0-827e-e47eb9b95548", duration: 30.76, bpm: 122.9, key: "Bb minor", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock"] },
          { id: "ef219ac6-e47f-4ac3-bf89-468698eddc6e", duration: 30.76, bpm: 120.7, key: "Bb minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "rock"] }
        ]
        }
      },
      {
        id: "power_metal",
        name: "Power Metal",
        zh: "",
        name_origin: "Power means strength. The name describes how fast, mighty and full of positive energy this music feels. It came into use around the mid-1980s.",
        one_liner: "Like the theme song of a fantasy movie: a soaring tenor voice, fast double bass drums and big group choruses, singing about dragons, swords and heroes.",
        born: [
          "Power metal took shape in the mid-1980s. Its style of lyrics goes back to the fantasy lyrics Ronnie James Dio wrote for the band Rainbow in the late 1970s, and its high singing style came from Rob Halford of Judas Priest.",
          "In the late 1980s, Germany became the center of power metal. Helloween, formed in Hamburg in 1984, released Keeper of the Seven Keys: Part I in 1987, and the music review website AllMusic says it may be the most influential power metal album ever. Other bands of that time included Blind Guardian and Running Wild from Germany, and Stratovarius from Finland."
        ],
        listen_for: [
          { title: "High-flying vocals", text: "The singer uses a clean, bright tenor voice that often reaches very high notes, sometimes with several vocal layers stacked together." },
          { title: "Racing double bass", text: "The double bass drums rush forward, \"boom-boom-boom-boom.\" It's fast, but the melody stays clear." },
          { title: "Keyboards and choirs", text: "Keyboards that sound like an orchestra and big choirs are often added, making the music sound grand and bright." },
          { title: "Victory choruses", text: "The choruses often sound like a victory celebration and make you want to raise your fist." }
        ],
        story: [
          "Power metal especially loves fantasy stories. The German band Blind Guardian's 1998 album Nightfall in Middle-Earth tells stories from The Silmarillion by J. R. R. Tolkien, the author of The Lord of the Rings. Some bands sing about real history instead: Sabaton from Sweden, for example, writes about wars and battles.",
          "Many young people discover power metal through video games. \"Through the Fire and Flames\" by the British band DragonForce was included in the 2007 game Guitar Hero III as a bonus song you had to unlock. Its guitar part is unbelievably fast, and it is often called one of the hardest songs in any game of this kind."
        ],
        descendants: "In the late 1990s, bands such as Rhapsody from Italy (later renamed Rhapsody of Fire) and Nightwish from Finland tied power metal even more closely to orchestral music, creating symphonic power metal.",
        bpm_range: [150, 200],
        pattern: { bpm: 170, rows: { hat: "x...x...x...x...", snare: "....x.......x...", kick: "xxxxxxxxxxxxxxxx" }, caption: "All 16 boxes of the bass drum on the bottom row are filled: that's double bass. The snare above still hits beats 2 and 4, so even though it's fast, it sounds steady and driving, like cavalry charging forward." },
        vocals: true,
        lyrics: "Raise the banner, dragons in the sky\nOver kingdoms far, on wings of light we fly\nSword of glory, shining evermore\nWe are the heroes of the ancient lore",
        lyrics_zh: "",
        prompt: "power metal, fast and melodic, soaring high tenor male vocal, epic fantasy, speedy double bass drums, symphonic keyboards, triumphant chorus with choir, 170 bpm",
        prompt_zh: "Asks for fast, tuneful power metal that feels like a fantasy epic: a soaring high male voice, speedy double kick drums, orchestra-like keyboards and a victorious chorus with a choir, at 170 beats per minute.",
        takes: [
          { id: "719aa5eb-713b-4a8e-8df5-91dd62ac5fdd", duration: 29.8, bpm: 175.7, key: "Bb major", meter: "4/4", heard: ["song", "male and female vocals", "power metal", "rock"] },
          { id: "96272e8c-0f43-43ed-9d99-414081e673e1", duration: 29.84, bpm: 178.1, key: "Bb major", meter: "4/4", heard: ["song", "male and female vocals", "rock", "power metal"] }
        ]
      },
      {
        id: "progressive_metal",
        name: "Progressive Metal",
        zh: "",
        name_origin: "Often shortened to prog metal. Progressive literally means \"moving forward.\" In music it refers to progressive rock: rock with long songs and complex structures that likes to borrow from classical music and jazz. Progressive metal brings that spirit into metal.",
        one_liner: "Like a hard math problem: you can barely count the beat, the sections keep changing, and the players compete to show off the most amazing skills.",
        born: [
          "Progressive metal has its roots in 1970s progressive rock, such as the British band King Crimson, and Rush, a Canadian band that combined hard rock with progressive rock.",
          "In the 1980s, American bands such as Queensrÿche, Fates Warning and Watchtower brought this complex way of writing songs into metal. Queensrÿche's 1988 album Operation: Mindcrime is a \"concept album\" that tells one story across the whole record, and it is seen as one of the founding works of progressive metal."
        ],
        listen_for: [
          { title: "Beats you can't count", text: "Odd time signatures are common: a bar might have 5 or 7 beats, or the count might keep switching." },
          { title: "Seven-string guitars", text: "Seven-string guitars, with an extra low string, are common. The riffs are low and complex, and the strong beats often land in unexpected places on purpose." },
          { title: "Guitar and keyboard in unison", text: "The guitar and keyboard play the same super-fast line together, like two players testing how perfectly in sync they are." },
          { title: "Soft, then heavy", text: "Within one song, quiet piano can suddenly turn into fierce metal. The songs are often very long, too." }
        ],
        story: [
          "The American band Dream Theater was formed in 1985 by several students at the Berklee College of Music (a famous American college for popular music). At first they were called Majesty. On their 1992 album Images and Words, the song \"Pull Me Under\" ran over 8 minutes, yet it surprisingly became a radio hit, and its music video got heavy play on MTV.",
          "Dream Theater is also often seen as one of the first progressive metal bands to use seven-string guitars. Later, the Swedish band Meshuggah pushed low, off-beat palm-muted riffs to the extreme, influencing djent, a style that became popular in the late 2000s (the usual story is that the name imitates that muffled guitar sound)."
        ],
        descendants: "Progressive metal later blended with many styles: Tool and Mastodon have also been big commercial successes; Sweden's Opeth mixed death metal with progressive rock; and bands like Periphery and Animals as Leaders made djent popular.",
        vocals: false,
        prompt: "progressive metal, instrumental, odd time signatures, complex syncopated riffs on seven-string guitar, virtuosic keyboard and guitar unison solos, dynamic shifts, technical",
        prompt_zh: "Asks for instrumental prog metal with no singing: unusual beat counts, tricky off-beat riffs on a seven-string guitar, show-off solos with keyboard and guitar playing the same notes together, sudden changes between soft and loud, and lots of technical skill.",
        takes: [
          { id: "71f41f42-60cf-4a01-9b4e-9128e331214b", duration: 30.76, bpm: 104, key: "E minor", meter: "3/4", heard: ["solo instrument", "no voice", "guitar", "metal", "rock", "djent"] },
          { id: "a98ca2de-1ed7-4010-ae92-13f654b2481d", duration: 30, bpm: 130.7, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "guitar", "metal", "rock"] }
        ]
      },
      {
        id: "nu_metal",
        name: "Nu Metal",
        zh: "",
        name_origin: "Nu is a deliberate respelling of \"new.\" The usual story is that the name is linked to producer Ross Robinson, who has been called \"the Godfather of nu metal\"; some writers, however, think the first band to get the label was Coal Chamber.",
        one_liner: "Metal guitars mixed with hip hop beats: rapped verses, shouted choruses, and a DJ scratching records on the side.",
        born: [
          "Nu metal was born in California in the mid-1990s. It is a branch of alternative metal that mixes heavy metal, hip hop, funk and grunge.",
          "The most important starting point was Korn, formed in 1993 in Bakersfield, California. In 1994 they released a self-titled album, produced by Ross Robinson, which is generally seen as the first nu metal album."
        ],
        listen_for: [
          { title: "Bouncy low riffs", text: "The guitars are tuned very low (often seven-string guitars) and play bouncing riffs that make you want to jump up and down. There are fewer show-off solos." },
          { title: "Rapping plus screaming", text: "The verses are often rapped, then the chorus suddenly turns into shouting or high singing. The mood is very angry or very frustrated." },
          { title: "Turntable scratches", text: "Some bands have a DJ who uses turntables to make \"wicka-wicka\" scratching sounds." },
          { title: "Hip hop drums", text: "The drums aren't as fast as in traditional metal. Instead, they're bouncy and groovy, like hip hop." }
        ],
        story: [
          "Linkin Park's 2000 debut album, Hybrid Theory, was a huge seller. It was the best-selling album in the US in 2001 and was certified Diamond by the RIAA (the Recording Industry Association of America), which means 10 million copies sold in the US. Its song \"Crawling\" won the Grammy for \"Best Hard Rock Performance\" in 2002.",
          "By the mid-2000s, there were too many similar bands, and nu metal began to fade. Many bands broke up or changed style. But in the 2020s, a younger generation fell in love with it again through platforms like TikTok. Linkin Park also returned in 2024 with new members and released the album From Zero."
        ],
        descendants: "Nu metal made bands like Limp Bizkit, Slipknot and Deftones famous. Its bouncy low riffs and screams were also borrowed by later metalcore bands. For example, the British band Bring Me the Horizon borrowed nu metal elements on its 2015 album That's the Spirit.",
        bpm_range: [85, 115],
        pattern: { bpm: 100, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x......x..x....." }, caption: "The snare is on beats 2 and 4, which looks ordinary. But look at the bass drum: it isn't evenly spaced. It is placed between the beats on purpose, giving a hip hop-style \"hitch.\" The tempo is also much slower than traditional metal, so it sounds like heavy bouncing up and down rather than charging forward." },
        vocals: true,
        lyrics: "Walls are closing in, static in my brain\nSame old noise, driving me insane\nBack off! I need space to breathe\nBack off! Let me be me",
        lyrics_zh: "",
        prompt: "nu metal, late 1990s, down-tuned seven-string guitar bounce riff, rapped verses and screamed chorus, turntable scratches, hip hop groove drums, angsty male vocal, 100 bpm",
        prompt_zh: "Asks for late-1990s nu metal: a bouncy riff on a low-tuned seven-string guitar, rapped verses and a screamed chorus, DJ record scratches, hip hop-style drums and an angry, frustrated male voice, at 100 beats per minute.",
        takes: [
          { id: "ca3cfe61-0218-44e8-bf5f-342f72b191f0", duration: 30, bpm: 97.8, key: "Db minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "punk", "pop"] },
          { id: "7693cae6-270e-4dac-bcef-ca3b07e1559b", duration: 29.96, bpm: 99.3, key: "B minor", meter: "4/4", heard: ["song", "male vocals", "bass instrument", "nu metal", "rock"] }
        ]
      },
      {
        id: "metalcore",
        name: "Metalcore",
        zh: "",
        name_origin: "Metalcore joins the words metal and hardcore (as in hardcore punk). At first, the name was partly a joke.",
        one_liner: "Shouted verses, a chorus that suddenly turns beautiful, and in the middle a super-heavy \"breakdown\" that gets the whole crowd jumping.",
        born: [
          "Metalcore grew out of the hardcore punk scene (fast punk with short songs and a fierce attitude) in the US between the late 1980s and the early 1990s. Early key bands included Integrity, Earth Crisis and Converge, who brought the heavy riffs of thrash metal into hardcore punk.",
          "In the early 2000s, a group of \"melodic\" bands brought metalcore into the mainstream, such as Killswitch Engage, Trivium and As I Lay Dying from the US, Bullet for My Valentine from the UK, and Parkway Drive from Australia."
        ],
        listen_for: [
          { title: "Screaming and singing take turns", text: "The verses are screamed, then the chorus suddenly switches to a clean, pretty, catchy singing voice." },
          { title: "Super-heavy breakdowns", text: "In the middle of the song, the music suddenly gets slower and heavier, and the palm-muted guitars pound \"dun, dun, dun\" together with the bass drum. That's the breakdown." },
          { title: "Double bass sprints", text: "Fast sections often use double bass drums pounding nonstop, full of explosive energy." },
          { title: "A bright, tight sound", text: "The recording is usually very clean and very loud, and every hit is clear." }
        ],
        story: [
          "At concerts, the breakdown has a special job: it's a signal telling the crowd, \"Time to start moshing.\" Moshing means the audience jumping wildly and crashing into each other in front of the stage. So when bands write songs, they often add a breakdown on purpose to make the whole crowd explode.",
          "In 2004, Killswitch Engage's The End of Heartache entered the US Billboard 200 album chart at No. 21 in its first week. It is one of the key moments of metalcore entering the mainstream."
        ],
        descendants: "From the 2010s on, the British bands Bring Me the Horizon and Architects became the leaders of a new generation. Both have reached No. 1 on the UK album chart (in 2020 and 2021). Newer bands such as Spiritbox from Canada are also very popular.",
        bpm_range: [120, 180],
        vocals: true,
        lyrics: "[Screamed] Tear down the walls that hold me in\n[Screamed] I will not fall, I will begin\n[Clean chorus] And I will rise above the tide\nWith open eyes, nothing left to hide",
        lyrics_zh: "",
        prompt: "metalcore, 2000s, harsh screamed verses and clean sung melodic chorus, heavy breakdown with chugging guitars, double bass drums, intense, 160 bpm",
        prompt_zh: "Asks for 2000s metalcore: harsh screamed verses and a clean, tuneful sung chorus, a heavy breakdown with chugging guitars, double kick drums and lots of intensity, at 160 beats per minute.",
        takes: [
          { id: "41ab628e-d0c7-4600-9aa7-cfa51f8a7469", duration: 29.4, bpm: 160.3, key: "C minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "metal", "rock", "metalcore"] },
          { id: "0df923d1-a5fe-4d62-b295-8017939a22b3", duration: 30.6, bpm: 80.3, key: "Bb minor", meter: "4/4", heard: ["song", "male and female vocals", "guitar", "rock", "metalcore"] }
        ]
      }
    ],
    pairs: [
      { a: "thrash_metal", b: "death_metal", difference: "Both are fast and fierce, so pay attention to the singer and the guitars. In thrash metal, the singer shouts, and you can probably make out the words; the guitars play tight, fast palm-muted riffs. In death metal, the singer growls like a monster, and the words are almost impossible to understand; the guitars are tuned even lower, and the drums often turn into a nonstop pounding of blast beats." },
      { a: "death_metal", b: "black_metal", difference: "Both have blast beats and fast tremolo picking, so they're easy to mix up. Pay attention to the singer and the recording. Death metal has a low, rough growl and a thick recording with lots of bass, like a monster underground. Black metal has a high, sharp shriek, and the recording is often hissy with very little bass. It feels like icy wind: not fiery, but freezing." },
      { a: "heavy_metal", b: "power_metal", difference: "Both have soaring singers and an epic feel, because power metal grew out of classic heavy metal. Pay attention to the drums and the arrangement. Power metal is usually faster, with double bass drums pounding all the way, and often adds keyboards, orchestra sounds and big choirs, so it sounds like a fantasy movie soundtrack. Classic heavy metal is leaner, and the stars are the two guitars and the gallop rhythm." },
      { a: "nu_metal", b: "metalcore", difference: "Both have screaming and heavy, low guitars. Pay attention to the rhythm and the vocals. Nu metal is slower, the drums bounce like hip hop, the verses are often rapped, and sometimes a DJ scratches records. Metalcore is faster and often sprints with double bass drums; it has screamed verses, clean-sung choruses and a super-heavy breakdown in the middle." },
      { a: "doom_metal", b: "heavy_metal", difference: "Both come from Black Sabbath, and both have singers with clean voices. The difference is speed and mood. Doom metal is very slow, each chord rings for a long time, and the mood is sad and heavy. Classic heavy metal is much faster, with a gallop rhythm and twin guitars, and it feels fired up and charging forward." }
    ]
  }
;
