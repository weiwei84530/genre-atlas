// Data for the genre listening guide: the jazz family (index.html renders whatever is in window.FAMILIES).
// Story text drafted and web-checked by a research agent on 2026-12-02, written for junior-high readers
// (no music background). Important claims were checked against at least two sources; single-source or
// disputed claims are worded as "reportedly" / "the usual story is that".
// `prompt` is the exact style string sent to Suno. `takes`, `clips` and `compare.note` hold placeholders
// (__TAKES__ / __LOOP__ / __NOTE__) that a script fills in later with clip ids and analysis results.
// Drum grids (`pattern`) are omitted for most genres on purpose: jazz timekeeping lives on the ride cymbal
// with a swung triplet feel, which the 16-step hat/snare/kick grid cannot show honestly.
// English edition, translated from data/zh/jazz.family.js.
(window.FAMILIES = window.FAMILIES || {}).jazz =
  {
    id: "jazz",
    name: "Jazz",
    en: "Jazz",
    tagline: "Music that gets \"arranged\" live while it's being played, with a beat that makes even your walk start to swing",
    intro: [
      "Jazz is a big family of music. Its members share two things. The first is improvisation: players often don't read from sheet music but make up new melodies on the spot. The second is swing: the rhythm feels long-short, long-short, bouncing along so you can't help nodding your head.",
      "The story starts around 1900 in New Orleans, a port city in the southern United States. Its African American community mixed together the blues (songs that sing about life's hardships), ragtime piano pieces, the marches of street brass bands, and church hymns. Slowly, the earliest jazz grew out of this mix.",
      "In the 1920s, jazz moved north with its musicians to Chicago and New York. In the 1930s, big bands of a dozen or more players made it the most popular dance music in America. That time is called the \"Swing Era.\" In the 1940s, a group of young musicians felt dance music wasn't exciting enough. They made jazz faster and harder, turning it into an art you sit down and listen to closely.",
      "After that, jazz branched out like a big tree. Some players made it calm (cool jazz). Some made it hotter, with more of a church feel (hard bop). Some cut the chords down to just one or two (modal jazz). Some threw out the steady beat and the set chords altogether (free jazz). Around 1970, jazz plugged in and joined up with rock and funk (a very rhythm-heavy Black dance music). Later still, soft and easy-listening smooth jazz grew out of it. The ten genres on this page are ten branches of this family tree."
    ],
    terms: [
      { term: "improvisation", zh: "making it up live", explain: "Playing a melody you think up on the spot, without reading music. It's like chatting with a friend: you don't write a speech first, you say what comes to mind, but it still has to fit what the other person said." },
      { term: "swing", zh: "a long-short bounce", explain: "The special rhythmic feel of jazz. Notes that would be even, \"da-da-da-da,\" are played long-short instead, \"daa-da, daa-da,\" like a cool walk with a little limp in it. Swing is also the name of a 1930s genre." },
      { term: "syncopation", zh: "accents off the beat", explain: "Putting the accent where it \"shouldn't\" be on purpose, for example between beats. It feels like missing a step: a little surprising, but fun." },
      { term: "chord", zh: "notes played together", explain: "Several notes played at the same time to make a \"color\" of sound. Some sound happy, some sound sad. A song moves from chord to chord, the way a story moves from scene to scene." },
      { term: "solo", zh: "one player's turn", explain: "One person in the band takes the spotlight while the others step back and accompany. Jazz players often take turns soloing, one after another, each improvising a section." },
      { term: "big band", zh: "a large jazz band", explain: "A jazz band of a dozen or more players, split into a trumpet section, a trombone section, a saxophone section and a rhythm section, like a sports team with several squads." },
      { term: "combo", zh: "a small jazz band", explain: "A small band of about three to six players. With fewer people, everyone gets lots of chances to solo, and improvising is easier." },
      { term: "rhythm section", zh: "the band's foundation", explain: "The players who lay the groundwork, usually piano, double bass and drums (early bands also had banjo or guitar). They are like the foundation of a house, so the horn players in front can perform with confidence." },
      { term: "double bass", zh: "the biggest string instrument", explain: "A giant violin-family instrument taller than a person. You play it standing up, with a bow or with your fingers. Jazz players mostly \"pluck\" it with their fingers, making a low \"thum, thum.\" It's also called the upright bass." },
      { term: "ride cymbal", zh: "the drummer's timekeeping cymbal", explain: "A large brass cymbal in the drum kit. When you hit it, it rings out a long \"ding.\" Jazz drummers mainly use it to play the swinging \"ding, ding-a-ding\" rhythm. It's like the band's clock." },
      { term: "mute", zh: "a cap for a horn", explain: "A small object placed in the bell (the open end) of a trumpet. It makes the sound quieter, more muffled, or almost like a whisper. Miles Davis often used one called a Harmon mute, which gives a thin, slightly lonely sound." },
      { term: "mode", zh: "a set of notes", explain: "A set of \"notes this song can use,\" like a box of crayons. Different modes are like crayon boxes with different color sets, so the picture comes out feeling different. Modal jazz means drawing with one box for a long time instead of switching boxes all the time." }
    ],
    lanes: [
      { id: "blues", label: "Blues (one of the ancestors)", start: 1900, parent: null },
      { id: "ragtime", label: "Ragtime", start: 1895, parent: null },
      { id: "dixieland", label: "New Orleans / Dixieland", start: 1910, parent: "ragtime" },
      { id: "swing", label: "Swing", start: 1930, parent: "dixieland" },
      { id: "bebop", label: "Bebop", start: 1941, parent: "swing" },
      { id: "cool_jazz", label: "Cool Jazz", start: 1949, parent: "bebop" },
      { id: "hard_bop", label: "Hard Bop", start: 1954, parent: "bebop" },
      { id: "modal_jazz", label: "Modal Jazz", start: 1958, parent: "hard_bop" },
      { id: "free_jazz", label: "Free Jazz", start: 1959, parent: "bebop" },
      { id: "jazz_fusion", label: "Jazz Fusion", start: 1969, parent: "modal_jazz" },
      { id: "smooth_jazz", label: "Smooth Jazz", start: 1975, parent: "jazz_fusion" }
    ],
    timeline: [
      { year: 1899, lane: "ragtime", title: "\"Maple Leaf Rag\" is published", text: "Scott Joplin publishes his piano piece \"Maple Leaf Rag.\" It is a big hit and influences many later ragtime composers." },
      { year: 1917, lane: "dixieland", title: "Often called the first jazz record", text: "The Original Dixieland Jass Band, a white band from New Orleans, records \"Livery Stable Blues\" in New York. It is generally seen as the first jazz record ever released. (People still argue about which record really counts as the first. Some also point out that the first musicians to put jazz on record were white, not the Black musicians who invented it.) Back then \"jazz\" was still spelled \"jass\"; it changed to \"jazz\" later that same year." },
      { year: 1925, lane: "dixieland", title: "Louis Armstrong's Hot Five", text: "Trumpeter Louis Armstrong starts recording in Chicago with his band, the Hot Five. His brilliant solos help move jazz away from \"everyone improvising together\" toward \"one person stepping forward to solo.\"" },
      { year: 1932, lane: "swing", title: "\"It don't mean a thing without swing\"", text: "Duke Ellington's orchestra records \"It Don't Mean a Thing (If It Ain't Got That Swing).\" The usual story is that this song made the word \"swing\" popular." },
      { year: 1935, lane: "swing", title: "The Swing Era kicks off", text: "Clarinetist Benny Goodman's big band plays at the Palomar Ballroom in Los Angeles, and young people dance like crazy. This event is often treated as the start of the \"Swing Era.\"" },
      { year: 1938, lane: "swing", title: "Jazz goes to Carnegie Hall", text: "On January 16, Benny Goodman's band gives a concert at Carnegie Hall, New York's famous home of classical music. Black and white musicians play together on stage, which was very rare at a time when racial segregation was still common." },
      { year: 1940, lane: "bebop", title: "Late-night jams at Minton's", text: "Minton's Playhouse in New York's Harlem neighborhood hires Teddy Hill as manager. Pianist Thelonious Monk, drummer Kenny Clarke and others become the house band. After their regular gigs, musicians often come here to improvise and test each other's skills, and bebop's new ideas slowly take shape at these sessions." },
      { year: 1945, lane: "bebop", title: "Parker and Gillespie record together", text: "Alto saxophonist Charlie Parker and trumpeter Dizzy Gillespie record tunes such as \"Salt Peanuts\" and \"Shaw 'Nuff.\" These are bebop's most famous early recordings." },
      { year: 1949, lane: "cool_jazz", title: "The calm sound of a nine-piece band", text: "Miles Davis leads a nine-piece band in three recording sessions between 1949 and 1950. They use instruments rarely heard in jazz, such as French horn and tuba. In 1957 these recordings are collected on the album Birth of the Cool." },
      { year: 1958, lane: "hard_bop", title: "\"Moanin'\"", text: "Drummer Art Blakey's Jazz Messengers record \"Moanin'.\" The tune works like a church service where the preacher calls out a line and the congregation answers. It becomes a signature hard bop piece." },
      { year: 1959, lane: "modal_jazz", title: "Kind of Blue", text: "Miles Davis releases the album Kind of Blue. In 2019 it was certified 5x platinum in the US (meaning 5 million copies), making it one of the best-selling jazz albums ever." },
      { year: 1959, lane: "free_jazz", title: "Ornette Coleman shakes up New York", text: "Alto saxophonist Ornette Coleman plays a long run of shows at the Five Spot club in New York. Some musicians say he is just playing nonsense, but the composer Leonard Bernstein praises him highly. The whole jazz world ends up in a big argument." },
      { year: 1970, lane: "jazz_fusion", title: "Bitches Brew", text: "Miles Davis releases Bitches Brew, an album recorded with electric instruments and rock rhythms. It later became Miles Davis's first gold record (in 1976, meaning 500,000 copies) and is a milestone of jazz fusion." },
      { year: 1976, lane: "smooth_jazz", title: "A jazz guitarist tops the chart", text: "Guitarist George Benson's album Breezin' reaches No. 1 on the US Billboard album chart. This easy, soft kind of jazz later grows into smooth jazz." },
      { year: 1976, lane: "ragtime", title: "Scott Joplin wins a Pulitzer Prize", text: "The 1973 movie The Sting used Scott Joplin's music as its soundtrack, making ragtime popular again. In 1976, the Pulitzer Prize gives Joplin, who had died 59 years earlier, a special award for his contribution to American music." },
      { year: 2023, lane: "swing", title: "A jazz singer wins Best New Artist", text: "Samara Joy, a 23-year-old jazz singer from the Bronx in New York, wins the Grammy for Best New Artist. She is the first jazz singer to win it since Esperanza Spalding in 2011. In college she fell in love with records by earlier jazz singers like Ella Fitzgerald and Sarah Vaughan, and she built up a lot of young listeners by posting singing videos on TikTok." }
    ],
    rhythms_heading: "First, get to know 4 rhythms and sounds",
    rhythms_note: "Jazz rhythm doesn't rely on a \"boom, boom, boom\" kick drum. It is held up by the ride cymbal, the double bass and the piano player's left hand together. Learn to hear these four sounds first, and the genres below will be easier to tell apart.",
    rhythms: [
      {
        id: "swing_ride",
        term: "swing ride pattern",
        zh: "the swinging cymbal beat",
        meaning: "The jazz drummer's signature sound. The right hand plays \"ding, ding-a-ding\" on the ride cymbal, and the \"ding-a\" in the middle has that long-short swing feel. At the same time, the left foot closes the hi-hat on beats 2 and 4, making a short \"chick.\" Unlike electronic dance music, where the kick drum leads the way, jazz uses this cymbal as the clock for the whole band.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["a0d69b5a-a490-4da5-9d93-8a36b815dd84", "49ea2348-1917-4e8e-8fa3-b8d5e68722a2"]
      },
      {
        id: "walking_bass",
        term: "walking bass",
        zh: "one bass note per beat",
        meaning: "The double bass plucks one note on every beat, \"thum, thum, thum, thum,\" stepping up or down one step at a time, like someone taking a steady stroll. As it walks, it links together the notes of the chords and tells everyone which chord the band has reached. Swing, bebop and hard bop all rest on it.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["6419898d-73c0-47eb-88f2-2f4a0f341d25", "f1a48cd1-8044-49a3-ba29-8a41ef7c49fc"]
      },
      {
        id: "brushes",
        term: "brushes",
        zh: "wire brushes for drums",
        meaning: "Instead of drumsticks, the drummer uses brushes made of thin wires. They draw circles and sweep back and forth on the snare drum's head, making a \"shhh, shhh\" sound like sweeping the floor or light rain. It is very light and soft. It is most common in slow songs (ballads), and cool jazz loves it too.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["4fd1f6cb-e854-47b2-9d30-215ecd555a6f", "d368e4dc-a5af-4ffb-a0fa-8dcdee64e166"]
      },
      {
        id: "stride_piano",
        term: "stride piano",
        zh: "a jumping left-hand style",
        meaning: "A signature move for the piano player's left hand. On beats 1 and 3 it plays a very low bass note, and on beats 2 and 4 it jumps up to the middle to play a chord, so it sounds like \"oom-pah, oom-pah.\" Because the left hand keeps taking big jumps across the keyboard, it's called stride (a long step). Ragtime uses this left hand, and in the 1920s New York's stride pianists played it in a freer, more improvised way.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["0eeee89a-69e8-4dae-88e1-407a5498d565", "4fc24079-eab7-470f-bf94-caf131f7188e"]
      }
    ],
    genres: [
      {
        id: "ragtime",
        name: "Ragtime",
        zh: "",
        name_origin: "The word first appears in written records in 1896. There are two ideas about where it comes from. One says it comes from dance parties that were called \"rags\" at the time. The other says it's because the rhythm of the right-hand melody is \"ragged,\" with its accents always out of step.",
        one_liner: "The left hand marches steadily like a parade band, while the right-hand melody keeps \"missing a step\" and jumping ahead of the beat. Playful and lively.",
        born: [
          "Ragtime was born in the 1890s in African American communities in the Midwest and South of the United States, with the St. Louis area of Missouri being especially important. It actually came a little before jazz and is often seen as jazz's \"older relative.\"",
          "Ragtime is mainly piano music. Most of it was written down by composers first and printed as sheet music for people to buy and play at home, so it doesn't focus on improvisation the way later jazz does. Its backbone came from the military marches that were popular at the time (such as the works of John Philip Sousa), plus syncopated rhythms from African musical traditions."
        ],
        listen_for: [
          { title: "Left hand: oom-pah, oom-pah", text: "The left hand plays a bass note on beats 1 and 3 and a chord on beats 2 and 4, a steady \"oom-pah, oom-pah\" like a march." },
          { title: "Right hand jumps the beat", text: "The accents in the right-hand melody often land between the beats. This is syncopation, and it makes the tune bounce in a playful way." },
          { title: "Just one piano", text: "The most typical ragtime is one person playing piano, with no drums and no band." },
          { title: "Even beats", text: "Compared with later jazz, ragtime's rhythm is more \"square.\" It doesn't have such an obvious long-short swing." }
        ],
        story: [
          "The most famous ragtime composer is Scott Joplin. His \"Maple Leaf Rag,\" published in 1899, was a big hit. He even wrote reminders on his sheet music: don't play ragtime too fast, because playing it fast is never right. He also wrote an opera, Treemonisha, and paid to publish a piano-vocal score of it himself in 1911. Sadly, in his lifetime it only got one bare-bones trial performance in 1915, with no sets and Joplin himself on piano, and the response was cool. The opera was forgotten for decades until it was rediscovered in 1970. His original orchestra arrangement has been lost.",
          "Joplin died in 1917. In 1973, the movie The Sting used his \"The Entertainer\" and other pieces as its soundtrack, and the music won an Oscar. Suddenly ragtime was popular again. In 1976, the Pulitzer Prize gave Joplin a special award for his contribution to American music."
        ],
        descendants: "In New York in the 1920s and '30s, ragtime piano skills turned into the freer, more improvised stride piano. A leading figure was James P. Johnson, whose \"Carolina Shout\" became the test piece pianists used to challenge each other. Ragtime's syncopated rhythms were also absorbed into early New Orleans jazz.",
        bpm_range: [80, 110],
        vocals: false,
        prompt: "ragtime, 1900s, solo upright piano, syncopated right-hand melody over steady oom-pah left hand, jaunty, saloon piano, 100 bpm",
        prompt_zh: "A cheerful old-time piano solo, like in a Wild West saloon: a jumpy right-hand tune over a steady \"oom-pah\" left hand, at 100 beats per minute.",
        takes: [
          { id: "a65619da-74c0-4d90-855b-8efcc287dafe", duration: 30, bpm: 200.1, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "Christmas / holiday", "jazz"] },
          { id: "55245772-ee3b-4338-ab0d-6c37abb3f438", duration: 30.52, bpm: 196.9, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] }
        ]
      },
      {
        id: "dixieland",
        name: "Dixieland",
        zh: "",
        name_origin: "\"Dixie\" is a nickname for the American South, so \"Dixieland\" means \"the land of the South.\" The name was actually only widely used for early jazz in the 1940s and '50s, by fans of old-style jazz. Because it reminds people of the era of racial segregation in the American South, some people prefer to say \"traditional jazz\" or \"New Orleans jazz.\"",
        one_liner: "Trumpet, clarinet and trombone all improvise at once, like three people talking over each other whose lines still fit together. As lively as a parade.",
        born: [
          "The earliest jazz was born around 1900 in New Orleans. This port city was home to people of African, French and Spanish descent and immigrants from many places, and brass bands often paraded through the streets. Many people believe the city's Congo Square was also one of its roots: during the time of slavery, enslaved Africans gathered there on Sundays to sing, drum and dance.",
          "Musicians mixed the blues, ragtime, brass-band marches and church hymns. Using trumpet (or cornet), clarinet and trombone, plus banjo, tuba or double bass, and drums, they made a new music that was lively and free. The early cornet player Buddy Bolden is often named as one of the first jazz musicians."
        ],
        listen_for: [
          { title: "Three instruments improvise together", text: "The trumpet plays the main melody, the clarinet weaves around high above it, and the trombone answers down low. Three lines go on at the same time. This is called collective improvisation." },
          { title: "Trombone slides", text: "The trombone often slides all the way up and down, \"wahhh,\" which sounds funny and full of energy." },
          { title: "Banjo and tuba", text: "The rhythm section often has a banjo strumming chords, \"chang, chang,\" and a tuba puffing out low notes, \"oom, oom.\"" },
          { title: "A two-beat march feel", text: "Many tunes have a \"one, two, one, two\" march feel, like a parade band playing as it walks." }
        ],
        story: [
          "In 1917, the Original Dixieland Jass Band, a white band from New Orleans, recorded \"Livery Stable Blues\" in New York. It is generally seen as the first jazz record ever released, and it turned out to be a surprise hit. But some people point out that Black musicians mostly invented this music, while the first band to put it on record was white.",
          "In the 1920s, trumpeter Louis Armstrong, who grew up in New Orleans, made a series of Hot Five records in Chicago. His solos were bright and full of feeling. They moved jazz from \"everyone improvising together\" toward \"one person stepping forward to solo,\" and they influenced every jazz musician who came after."
        ],
        descendants: "In the 1920s, New Orleans jazz spread to Chicago and New York. The bands grew bigger and bigger and became the swing of the 1930s. In the late 1940s, some people who didn't like the new bebop brought old-style Dixieland back, starting a \"revival\" craze. You can still hear this music on the streets of New Orleans today.",
        bpm_range: [110, 200],
        vocals: false,
        prompt: "Dixieland jazz, 1920s New Orleans, collective improvisation, trumpet lead, clarinet weaving above, trombone slides, banjo, tuba, lively two-beat feel, bright tempo",
        prompt_zh: "A fast, cheerful 1920s New Orleans street-band sound, with trumpet, clarinet and trombone all improvising at once over banjo and tuba.",
        takes: [
          { id: "f713dfbf-e487-4609-953d-417e07a88044", duration: 30.76, bpm: 191.5, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "brass", "jazz"] },
          { id: "e7328047-730f-43dd-89ed-8739e4411ec1", duration: 30.76, bpm: 191.5, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "brass", "jazz", "electronic"] }
        ]
      },
      {
        id: "swing",
        name: "Swing",
        zh: "",
        name_origin: "Swing means just what it says: the long-short jazz rhythm that makes your body want to sway. The usual story is that Duke Ellington's 1932 song \"It Don't Mean a Thing (If It Ain't Got That Swing)\" made the word popular. A few years later it became the name for the music of a whole era.",
        one_liner: "A big band of a dozen or more players blasts away, the brass and saxophones trading lines back and forth, and the whole dance hall jumps up to dance.",
        born: [
          "Swing took shape in the first half of the 1930s. From about 1935 to 1946 it was America's most mainstream pop music. On weekends, young people went to big dance halls to dance the Lindy Hop, a partner dance full of swings and spins, to the big bands.",
          "It grew out of 1920s jazz bands that slowly got bigger. In Kansas City, bands like Count Basie's liked to build up excitement with short repeated phrases (riffs) tossed back and forth. In New York, bands led by Duke Ellington, Chick Webb and others also became stars."
        ],
        listen_for: [
          { title: "Big band conversations", text: "The trumpet, trombone and saxophone sections take turns playing short phrases, as if calling out to each other (call and response)." },
          { title: "Walking bass", text: "The double bass plucks one note per beat, \"thum, thum, thum, thum,\" moving steadily forward. This is walking bass." },
          { title: "Long-short", text: "The rhythm is clearly long-short. The drummer plays a swinging \"ding, ding-a-ding\" on the ride cymbal or hi-hat." },
          { title: "Taking turns to solo", text: "After the full band plays a section, a clarinet, trumpet or saxophone player often stands up to improvise a solo." }
        ],
        story: [
          "In 1935, clarinetist Benny Goodman's band played at the Palomar Ballroom in Los Angeles, and the young crowd danced like crazy. That is how he got the name \"King of Swing.\" On January 16, 1938, he brought jazz into Carnegie Hall, New York's famous home of classical music, with Black musicians such as Teddy Wilson and Lionel Hampton on stage. At a time when Black and white people were often kept apart, this was a brave step.",
          "Why did the Swing Era cool off? There was more than one reason. World War II made it hard for bands to tour. In 1942 the American musicians' union started a recording strike, and for more than a year musicians couldn't go into the studio. In 1944 the government also put a 30% tax on nightclubs with dancing. Big bands became harder and harder to pay for, and people's attention slowly shifted to singers."
        ],
        descendants: "After the Swing Era ended, there were fewer big bands. Some musicians moved to small groups playing the fast, difficult bebop. Others formed smaller bands with a stronger beat (jump swing). Today's swing dance clubs still mostly dance to music from this era.",
        bpm_range: [120, 200],
        vocals: false,
        prompt: "1930s swing, big band, brass and saxophone sections trading riffs, walking bass, ride cymbal swing rhythm, dance hall, energetic, 150 bpm",
        prompt_zh: "An energetic 1930s dance-hall big band, with horn sections trading short repeated phrases over a swinging beat, at 150 beats per minute.",
        takes: [
          { id: "b947aca0-9b90-4663-bff1-a0acf0284e82", duration: 30.76, bpm: 147.3, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice"] },
          { id: "6f405df7-7162-48ef-b46e-e5c6f7a9caad", duration: 30.76, bpm: 150, key: "A minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz", "blues"] }
        ]
      },
      {
        id: "bebop",
        name: "Bebop",
        zh: "",
        name_origin: "Bebop is often shortened to \"bop.\" The word comes from the nonsense syllables jazz singers use when they improvise with their voice (scat, like \"doo-bee-doo-bah\"), copying that fast, jumpy kind of melody. Interestingly, bebop's most important figure, Charlie Parker, never used the word himself.",
        one_liner: "Melodies so fast they leave you breathless, as if jazz musicians were competing to see who has the fastest fingers and the quickest mind.",
        born: [
          "Bebop was born in the early-to-mid 1940s in New York's Harlem neighborhood. A group of young musicians often gathered at night in small clubs like Minton's Playhouse and Monroe's Uptown House to improvise until late.",
          "The main figures were alto saxophonist Charlie Parker, trumpeter Dizzy Gillespie, pianists Thelonious Monk and Bud Powell, and drummer Kenny Clarke. They sped up the tempo and made the chords more complex, turning improvisation into a very hard challenge."
        ],
        listen_for: [
          { title: "Super-fast tempos", text: "Many tunes are too fast to dance to. The saxophone and trumpet often play a fast, twisting main melody together." },
          { title: "Show-off solos", text: "After the main melody, everyone takes turns improvising, firing off long strings of notes in one breath, like walking a tightrope." },
          { title: "The cymbal keeps time", text: "The drummer hands the timekeeping job to the ride cymbal. The bass drum only drops an occasional \"boom!\" Musicians called this \"dropping bombs.\"" },
          { title: "Small bands", text: "Usually just four or five players. The pianist plays chords in short bursts, as if \"butting in\" on a conversation (comping)." }
        ],
        story: [
          "The biggest difference between bebop and swing: swing is for dancing, bebop is for sitting down and listening carefully. It is often called \"music for musicians.\" Because they didn't have to think about dancers, players could go as fast and show off as much as they liked.",
          "Unfortunately, the American musicians' union recording strike of 1942 to 1944 happened just as bebop was being born, so almost no recordings were made in its first few years. It wasn't until 1945 that Parker and Gillespie recorded classics such as \"Salt Peanuts,\" \"Shaw 'Nuff\" and \"Hot House.\""
        ],
        descendants: "Bebop is the starting point of \"modern jazz.\" Later styles like cool jazz and hard bop branched off from it. Its chords and ways of improvising are still basic skills that every jazz student has to learn today.",
        bpm_range: [180, 320],
        vocals: false,
        prompt: "bebop, 1940s, small combo, very fast alto saxophone and trumpet unison melody, virtuosic improvised solo, walking upright bass, ride cymbal, piano comping, 240 bpm",
        prompt_zh: "A very fast 1940s small jazz band: sax and trumpet play a tricky tune together, then show-off solos over bass, cymbal and piano, at 240 beats per minute.",
        takes: [
          { id: "60bd676b-cf7d-4872-9b5c-16ba76dd124d", duration: 30.6, bpm: 130.1, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz", "electronic"] },
          { id: "ab2e6112-63ed-48c6-bfa6-6e2712f1b4f2", duration: 30.76, bpm: 125.4, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "trumpet", "jazz", "electro swing"] }
        ],
        compare: {
          label: "Compare: what if you only give the genre name?",
          prompt: "bebop",
          note: "These two clips were given just one word, \"bebop,\" and measured at about 180 beats per minute. The detailed version above clearly asked for 240 beats, but measured only 125 to 130, and one of its clips was even heard as having an electro swing flavor. All four clips were tagged only as jazz. This time, the \"name only\" version came closer to bebop's fast tempo: writing a longer prompt doesn't guarantee every part of it will be followed.",
          takes: [
          { id: "e9ec8e84-3431-46df-933c-004dbe35bd7e", duration: 30.76, bpm: 179.3, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] },
          { id: "fc873d11-3ba4-4e74-9c6c-992eabcd820f", duration: 30.76, bpm: 180.5, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] }
        ]
        }
      },
      {
        id: "cool_jazz",
        name: "Cool Jazz",
        zh: "",
        name_origin: "\"Cool\" here doesn't mean cold. It means calm, not worked up, and stylish. Reportedly, the \"cool\" label caught on around 1953 because of a compilation album from Capitol Records called Cool and Quiet.",
        one_liner: "Like curling up in a cafe on a rainy afternoon: the musicians blow softly and play slowly, in no hurry at all.",
        born: [
          "Cool jazz grew out of bebop and big band music in the late 1940s and early 1950s. Some musicians felt bebop was too fast and too intense. They wanted to make jazz that was lighter, more relaxed and more carefully arranged.",
          "The most important starting point was the nine-piece band Miles Davis led in 1949 and 1950. They used unusual instruments like French horn, tuba and baritone saxophone, and their sound was soft and full. These recordings were later collected in 1957 on the album Birth of the Cool."
        ],
        listen_for: [
          { title: "Quiet, not worked up", text: "The players blow softly and rarely hit screaming high notes. Overall, it's like a quiet conversation." },
          { title: "Soft tones", text: "You often hear trumpet with a mute, or the deep, warm baritone saxophone." },
          { title: "The swish of brushes", text: "Drummers often sweep brushes on the snare drum, \"shhh, shhh,\" instead of using loud drumsticks." },
          { title: "Leaving space", text: "There are far fewer notes than in bebop. Players leave small gaps between phrases so the music has room to breathe." }
        ],
        story: [
          "Cool jazz was especially popular in California on the US West Coast, so it is also often called \"West Coast jazz.\" In 1952, baritone saxophonist Gerry Mulligan and trumpeter Chet Baker formed a quartet with no piano. Instead, the two horns wound around each other, and the sound was very clean and fresh.",
          "In 1959, the Dave Brubeck Quartet's album Time Out included \"Take Five,\" written by saxophonist Paul Desmond. It uses a very unusual \"five beats per bar.\" Time Out is often said to be the first jazz album to sell over a million copies."
        ],
        descendants: "Cool jazz's soft feel influenced bossa nova, which spread from Brazil to the whole world in the 1960s. For example, saxophonist Stan Getz recorded a lot of bossa nova. Its use of space and its calm also influenced the later modal jazz.",
        bpm_range: [90, 160],
        vocals: false,
        prompt: "cool jazz, 1950s West Coast, relaxed and soft, muted trumpet, baritone saxophone, brushed drums, gentle upright bass, understated, spacious, 110 bpm",
        prompt_zh: "Relaxed, quiet 1950s West Coast jazz with a soft muted trumpet, low saxophone, brushed drums and lots of open space, at 110 beats per minute.",
        takes: [
          { id: "b586f72c-9d6b-45e2-9de2-da1636cc39c7", duration: 30.76, bpm: 106.8, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] },
          { id: "cbef1e63-08ea-462d-9ebc-793abff4c187", duration: 30.76, bpm: 109.3, key: "D minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] }
        ],
        compare: {
          label: "Compare: what if you only give the genre name?",
          prompt: "cool jazz",
          note: "These two clips were given only the words \"cool jazz\" and measured at about 120 to 124 beats per minute. The detailed version above measured 107 to 109 beats, slower and more relaxed. The analysis model tagged all four clips only as jazz, with no finer category, so you'll have to judge how \"cool\" they are by ear: listen for whether the volume is softer and whether there is a lot of open space.",
          takes: [
          { id: "c7940ba2-09fb-40b8-bad2-5b388a835d64", duration: 30.76, bpm: 119.9, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] },
          { id: "9612590d-686e-46d4-b712-92f42e32c906", duration: 30.76, bpm: 123.6, key: "C major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "jazz"] }
        ]
        }
      },
      {
        id: "hard_bop",
        name: "Hard Bop",
        zh: "",
        name_origin: "The \"bop\" in the name is short for bebop. Journalists and record companies started using the name in the mid-1950s. \"Hard\" is meant in contrast to \"cool\": this music is more forceful and fiery, with more of a blues and church flavor.",
        one_liner: "Like a Sunday church service meeting a late-night jazz club: bluesy, passionate, and it makes you want to clap along.",
        born: [
          "Hard bop was born in the US in the mid-1950s as an extension of bebop. It added the flavors of the blues, Black church gospel music and rhythm and blues (R&B). Some critics see it as a response to the calm cool jazz of the West Coast.",
          "The source people mention most often is the Jazz Messengers, led together by drummer Art Blakey and pianist Horace Silver around 1954 and 1955. After Silver left in 1956, Blakey led the band for decades, training generation after generation of young musicians."
        ],
        listen_for: [
          { title: "Blues and church flavor", text: "The melodies often have the blues' \"crying\" sound, and sometimes sound like call-and-response singing in church." },
          { title: "Saxophone plus trumpet", text: "The front line is usually tenor saxophone and trumpet. They play the main melody together, then take turns soloing." },
          { title: "Short piano phrases", text: "The piano often repeats a short, groovy phrase (a riff) that makes you want to nod along." },
          { title: "Powerful drums", text: "The drummer plays much harder than in cool jazz, pushing everyone forward the whole way." }
        ],
        story: [
          "In 1958, the Jazz Messengers recorded \"Moanin',\" written by pianist Bobby Timmons. The main melody goes one line asking, one line answering, like a preacher calling out in church and the congregation replying \"Amen.\" It became the most popular tune of Art Blakey's life.",
          "In 1964, trumpeter Lee Morgan's album The Sidewinder reached No. 25 on the US Billboard album chart and became the best-selling record of the Blue Note label. The usual story is that this record helped Blue Note, which had been struggling for a while, get through hard times."
        ],
        descendants: "Hard bop later grew into soul jazz, which has an even stronger groove and often uses an electric organ. In the 1980s, trumpeter Wynton Marsalis led the way in bringing this traditional jazz back into the spotlight.",
        bpm_range: [110, 240],
        vocals: false,
        prompt: "hard bop, late 1950s, bluesy and gospel-tinged, tenor saxophone and trumpet front line, funky piano riff, driving swing drums, upright bass, soulful, 140 bpm",
        prompt_zh: "Late-1950s jazz with a bluesy, churchy feel: tenor sax and trumpet out front, a groovy piano phrase and hard-driving swing drums, at 140 beats per minute.",
        takes: [
          { id: "d6c37d79-91ed-4497-bb56-16ed31aa53c3", duration: 30.76, bpm: 137.1, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "piano", "saxophone", "jazz"] },
          { id: "68a9979c-bdf4-437e-adce-b933314bc514", duration: 30.76, bpm: 135.2, key: "F major", meter: "4/4", heard: ["instrumental", "no voice", "jazz"] }
        ]
      },
      {
        id: "modal_jazz",
        name: "Modal Jazz",
        zh: "",
        name_origin: "\"Modal\" is the adjective form of \"mode.\" This kind of jazz no longer keeps changing chords. Instead it stays in the same mode (the same box of \"notes you can use\") for a long time, giving players room to develop their ideas slowly.",
        one_liner: "The chords don't change for dozens of seconds. It's like rowing on a quiet lake and letting the melody drift along on its own.",
        born: [
          "Modal jazz appeared in the late 1950s. In bebop and hard bop, the chords change fast and often, so soloing is like dodging through an obstacle course. Some musicians began to wonder: if the chords changed only once in a long while, could they play something freer and more melodic?",
          "Miles Davis's 1958 tune \"Milestones\" and his 1959 album Kind of Blue are the most important starting points. The musicians on them included saxophonists John Coltrane and Cannonball Adderley and pianist Bill Evans."
        ],
        listen_for: [
          { title: "Chords rarely change", text: "One chord stays for many bars, so the background sounds like it's gently rocking in place." },
          { title: "Quiet, like meditation", text: "The tempo is often not fast. The mood is calm and mysterious, a bit like daydreaming or deep thought." },
          { title: "Long melody lines", text: "Because players don't have to keep dodging chords, a solo can unfold slowly, like telling a long story." },
          { title: "The bass speaks first", text: "In some tunes, the double bass plays the theme first, and the other instruments answer softly." }
        ],
        story: [
          "Kind of Blue was recorded in two days, in March and April 1959. Miles Davis gave the band almost no rehearsal, only simple sketches handed out beforehand. Many of the musicians walked into the studio without really knowing what they were going to record.",
          "The album's first track, \"So What,\" uses only two modes in the whole tune: 16 bars of the first, 8 bars of a mode a half step higher, then 8 bars back on the first. Interestingly, the first mode uses only the piano's white keys. The second moves the whole set up a half step, and five of its seven notes become black keys. In 2019 the album was certified 5x platinum in the US, making it one of the best-selling jazz albums ever."
        ],
        descendants: "In the 1960s, John Coltrane's quartet took modal jazz deeper and made it more intense. Pianists Herbie Hancock and McCoy Tyner and saxophonist Wayne Shorter also continued down this path. Its idea of \"fewer chord changes, more space\" later influenced jazz fusion too.",
        bpm_range: [90, 150],
        vocals: false,
        prompt: "modal jazz, 1959, slow and spacious, muted trumpet melody over a static two-chord vamp, piano, upright bass, soft ride cymbal, meditative, 100 bpm",
        prompt_zh: "Slow, calm 1959-style jazz where a soft muted trumpet plays over two chords that just keep repeating, like meditation, at 100 beats per minute.",
        takes: [
          { id: "12472a37-dc37-4709-b0f4-24f3f3f39704", duration: 30.76, bpm: 63.5, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "piano", "flugelhorn", "jazz", "smooth jazz", "pre 1950", "nostalgic"] },
          { id: "2304ccef-ae0a-4bb5-8b6c-867a80627a80", duration: 30.76, bpm: 120, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "piano", "flugelhorn", "jazz"] }
        ]
      },
      {
        id: "free_jazz",
        name: "Free Jazz",
        zh: "",
        name_origin: "The name means exactly what it says: free. It removes the rules of jazz one by one. There aren't necessarily set chords or a steady beat, and everyone improvises freely together. The name comes from Ornette Coleman's 1961 album Free Jazz.",
        one_liner: "Like a crowd of people all talking loudly, screaming and laughing at once. It's scary at first, but listen closely and you'll find they are actually responding to each other.",
        born: [
          "Free jazz appeared in the late 1950s and early 1960s. Some musicians felt that a set beat and set chord progressions tied their hands, so they decided to throw them out.",
          "The most important pioneer was alto saxophonist Ornette Coleman. His 1959 album The Shape of Jazz to Come and his shows that same year at the Five Spot club in New York set off a huge fight in the jazz world: some musicians said he was just playing nonsense, but the composer Leonard Bernstein praised him highly."
        ],
        listen_for: [
          { title: "No set beat", text: "It's hard to tap along. The drummer isn't \"counting beats\" but seems to be splashing sound around." },
          { title: "Screaming saxophones", text: "The saxophone often makes sharp, raspy, howling sounds that are deliberately not \"pretty.\"" },
          { title: "Everyone improvises together", text: "Many people improvise at the same time, with no one as the star, like a whirlpool of sound." },
          { title: "Bowed double bass", text: "Sometimes the double bass isn't plucked but played with a bow, making long, sobbing sounds." }
        ],
        story: [
          "In 1961, Ornette Coleman released the album Free Jazz: A Collective Improvisation. He brought in two quartets to play at the same time, one in the left speaker and one in the right, improvising together. The album's title later became the name of this kind of music.",
          "Reportedly, in his early years Coleman couldn't afford a metal saxophone and played a white plastic one. Many critics also link free jazz to the civil rights movement of the 1960s, when Black Americans fought for equal rights. They believe the \"freedom\" wasn't only musical freedom."
        ],
        descendants: "Pianist Cecil Taylor, saxophonist Albert Ayler, Sun Ra's band, and John Coltrane in his later years all pushed free jazz in different directions. It later influenced avant-garde music, experimental rock and noise music.",
        vocals: false,
        prompt: "free jazz, 1960s, no fixed chords and no steady beat, wild squealing saxophones, collective improvisation, frantic drums, bowed double bass, chaotic, intense",
        prompt_zh: "Wild, chaotic 1960s jazz with no set chords or steady beat: screaming saxophones, frantic drums and bowed bass, all improvising at once.",
        takes: [
          { id: "0a9c616a-cb9f-42f6-af8f-e4246ac27071", duration: 29.2, bpm: 146.9, key: "G minor", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "jazz"] },
          { id: "f79f5a38-7c69-41c6-8791-dc0ae8043f59", duration: 29.8, bpm: 146.5, key: "F minor", meter: "4/4", heard: ["instrumental", "no voice", "jazz"] }
        ]
      },
      {
        id: "jazz_fusion",
        name: "Jazz Fusion",
        zh: "",
        name_origin: "\"Fusion\" means blending together. Here it means jazz blended with rock, funk and rhythm and blues. It is also often called jazz-rock.",
        one_liner: "Jazz plugs in: electric guitars roar and electric pianos sparkle, and the drums hit like rock, but the spirit of improvisation is still there.",
        born: [
          "Jazz fusion appeared in the late 1960s. Rock and funk were hugely popular then, and some jazz musicians began bringing electric guitar, electric piano, electric bass and synthesizers (keyboards that make sounds with electronic circuits) into jazz.",
          "Once again, Miles Davis was a key figure. His 1969 album In a Silent Way is often seen as his first fusion album. Bitches Brew, recorded in August 1969 and released in March 1970, almost completely dropped the swing rhythm and used rock-style drums and electric bass grooves instead."
        ],
        listen_for: [
          { title: "Electric instruments", text: "The bright, chiming sound of electric piano, electric guitar with distortion (a fuzzy, gritty effect), and synthesizer solos." },
          { title: "Rock-style drums", text: "The drums no longer swing \"ding, ding-a-ding.\" Like rock, they hit the snare hard on beats 2 and 4, and they are often very complex." },
          { title: "Funky bass", text: "The electric bass plays bouncy, springy lines that jump around and make you want to move." },
          { title: "Amazing skills", text: "Players often show off, with fast, long solos, and sometimes use very unusual time signatures." }
        ],
        story: [
          "Bitches Brew went gold (500,000 copies) in 1976 and had sold a total of one million copies by 2003. It got many young rock fans listening to jazz. Musicians who had worked with Miles Davis back then went on to form important fusion bands: John McLaughlin's Mahavishnu Orchestra, Joe Zawinul and Wayne Shorter's Weather Report, and Chick Corea's Return to Forever.",
          "Pianist Herbie Hancock's 1973 album Head Hunters added lots of funk and reached No. 13 on the US Billboard album chart. For a time, it was the best-selling jazz album ever."
        ],
        descendants: "By the early 1980s, a lot of fusion had been absorbed into smooth jazz, which was softer and better suited to radio play. Fusion's skills and electronic sounds also influenced progressive rock and later jazz musicians.",
        bpm_range: [90, 140],
        vocals: false,
        prompt: "jazz fusion, 1970s, electric piano, distorted electric guitar, funky electric bass, complex rock drumming, synthesizer solo, virtuosic, 120 bpm",
        prompt_zh: "1970s electric jazz mixed with rock and funk: electric piano, fuzzy electric guitar, bouncy bass, busy rock drums and a showy synth solo, at 120 beats per minute.",
        takes: [
          { id: "93f93412-4c32-4774-8d0c-26c11934266e", duration: 30.76, bpm: 120, key: "E minor", meter: "4/4", heard: ["instrumental", "no voice", "funk"] },
          { id: "de520375-02af-49b6-9548-8cd4f569344e", duration: 30.76, bpm: 120, key: "C minor", meter: "4/4", heard: ["instrumental", "no voice", "keyboard", "jazz", "funk"] }
        ]
      },
      {
        id: "smooth_jazz",
        name: "Smooth Jazz",
        zh: "",
        name_origin: "\"Smooth\" means silky and gentle. Reportedly, the name was settled in the late 1980s, when American radio companies ran listener surveys.",
        one_liner: "Like background music in a department store or hotel lobby: a saxophone sings the melody gently, and everything feels comfortable and smooth.",
        born: [
          "Smooth jazz grew out of 1970s jazz fusion and was most popular in the 1980s and '90s. It added elements of rhythm and blues, funk and pop songs, and it focuses on catchy, pleasant melodies rather than daring improvisation.",
          "Early works people often mention include saxophonist Grover Washington Jr.'s 1975 \"Mister Magic,\" guitarist George Benson's 1976 album Breezin', and \"Just the Two of Us,\" a 1981 collaboration between Grover Washington Jr. and singer Bill Withers."
        ],
        listen_for: [
          { title: "The saxophone is the star", text: "You most often hear soprano or tenor saxophone playing a gentle melody, as if a person were singing. Guitar often takes the lead too." },
          { title: "Not fast", text: "Most of it is around 90 to 105 beats per minute: relaxed, never rushed." },
          { title: "Neat electronic beats", text: "The drums are often a drum machine or programmed on a computer. The rhythm is clean, neat and doesn't swing, with soft electric piano chords spread out behind it." },
          { title: "Polished recordings", text: "The sound is clean and shiny, without the roughness and clashes of free jazz. It sounds carefully polished." }
        ],
        story: [
          "In 1976, George Benson's Breezin' reached No. 1 on the US Billboard album chart and later sold 3x platinum in the US. Many people realized for the first time that a jazz musician could top the pop charts.",
          "The most famous smooth jazz musician is soprano saxophonist Kenny G. His 1992 album Breathless was certified 12x platinum in the US and is often said to be the best-selling instrumental album ever (an album with no singing). But many jazz critics feel smooth jazz is too safe and too much like background music, missing the spark jazz should have, so it has always been controversial."
        ],
        descendants: "From the 2000s on, many American smooth jazz radio stations switched to other kinds of music. But the sound didn't disappear: vaporwave, an internet genre of the 2010s, loves to slow down and chop up 1980s smooth jazz to make nostalgic, dreamy tracks.",
        bpm_range: [90, 105],
        pattern: { bpm: 90, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.....x...x....." }, caption: "This is a simplified typical example. The biggest difference from swing: here the hi-hat goes evenly, \"tss, tss, tss, tss,\" with no long-short swing. The snare lands steadily on beats 2 and 4, like the beat in pop and R&B songs, neat and relaxed." },
        vocals: false,
        prompt: "smooth jazz, 1980s, mellow soprano saxophone melody, polished production, electric piano, soft drum machine groove, slick bass, relaxing, 90 bpm",
        prompt_zh: "Relaxing, polished 1980s jazz where a soft soprano sax plays the tune over electric piano, a gentle drum machine and smooth bass, at 90 beats per minute.",
        takes: [
          { id: "744ff82f-2df1-49ec-92c5-6c289b96d0c9", duration: 30.76, bpm: 65.9, key: "Eb major", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "smooth jazz", "calm peaceful"] },
          { id: "9fc2db7a-0fe9-49cf-8739-c7424cc70006", duration: 30.76, bpm: 63.4, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "saxophone", "smooth jazz", "calm peaceful"] }
        ]
      }
    ],
    pairs: [
      { a: "swing", b: "bebop", difference: "Listen for the number of players and the speed. Swing is a big band of a dozen or more, with whole sections of brass and saxophones playing together at a tempo good for dancing. Bebop usually has just four or five players and is so fast it's hard to dance to. The point is one person after another showing off in solos." },
      { a: "cool_jazz", b: "hard_bop", difference: "Both branched off from bebop in the 1950s, but they have opposite personalities. Cool jazz is quiet and soft, often with muted trumpet and brushes, like a quiet chat. Hard bop is forceful and passionate, with a blues and church flavor and powerful drumming." },
      { a: "bebop", b: "modal_jazz", difference: "Listen for how fast the chords change. In bebop the chords change fast and often, so players keep dodging and play lots of notes. In modal jazz the chords change only every few bars, the tempo is usually slower, and the mood is quiet, like meditation." },
      { a: "jazz_fusion", b: "smooth_jazz", difference: "Both use electric instruments, but listen for how exciting they are. Jazz fusion has distorted electric guitar, complex rock drums and long show-off solos, so it sounds thrilling. Smooth jazz has a neat rhythm and gentle, catchy melodies, so it sounds like comfortable background music." },
      { a: "ragtime", b: "dixieland", difference: "Listen for how many people are playing. Ragtime is usually just one piano, mostly played from written-out sheet music. Dixieland is a whole small band, with trumpet, clarinet and trombone improvising at the same time, as lively as a parade." }
    ]
  }
;
