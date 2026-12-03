// Data for the genre listening guide: the Folk & Country family (same shape as edm.family.js).
// Drafted 2026-12-02 by a research agent; facts were checked against web sources (Wikipedia, Britannica,
// Grammy.com, Smithsonian, NPR, UNESCO, Taiwanese news and others). Claims resting on one source or on
// oral history are worded "reportedly" / "the usual story is".
// `prompt` is the exact style string sent to Suno. The `__TAKES__…__`, `__LOOP__…__` and `__NOTE__`
// placeholders are filled in later by a script (clip ids, measured bpm/key and notes come from Suno's analysis).
// `pattern` rows are a simplified one-bar drum grid: 16 steps, 4 steps per beat. x = hit, o = open hi-hat, . = rest.
(window.FAMILIES = window.FAMILIES || {}).folk_country =
  {
    id: "folk_country",
    name: "Folk & Country",
    en: "Folk & Country",
    tagline: "Everyday people's stories, sung with acoustic guitar, fiddle and banjo",
    intro: [
      "Most music in this family is played on \"unplugged\" instruments: acoustic guitar, fiddle, banjo and mandolin. The songs are often about ordinary life: home, work, heartbreak and saying goodbye. Showing off matters less here than telling the story clearly.",
      "The story starts long ago. Immigrants who crossed the ocean from Britain and Ireland to America brought fiddle dance tunes and old ballads. Africans who were forced to come to the Americas, and their descendants, created the banjo and brought their own rhythms and ways of singing. These sounds mixed together in Appalachia (a large mountain region in the southeastern United States that runs north to south) and grew into old-time music.",
      "In the 1920s, records and radio spread across the country, and record companies found out that people would buy this rural music too. In 1923 a record by Fiddlin' John Carson sold very well, and in 1927 the Bristol Sessions made stars of the Carter Family and Jimmie Rodgers. From here, one road grew into country music: bluegrass, honky-tonk, country pop and outlaw country are all branches of it.",
      "The other road is folk. From the 1940s to the 1960s, young people in American cities picked up acoustic guitars again. They sang old songs and also wrote their own songs about society. This was the American folk revival. Later it grew into singer-songwriters, who write and sing their own songs, and into Americana, which mixes many kinds of roots music.",
      "This page also includes two \"relatives\": Irish traditional music from across the Atlantic, and sea shanties, which sailors on old sailing ships sang while pulling ropes. Both are closely related to American folk and country."
    ],
    terms: [
      { term: "acoustic guitar", zh: "a non-electric guitar", explain: "A guitar that needs no plug. Its sound comes from its wooden body vibrating. It sounds warm and natural, and it is the most common instrument in folk and country music." },
      { term: "fiddle", zh: "a violin, played folk-style", explain: "It is actually the same instrument as the classical violin, just played in a different way. When people play folk dance tunes on it, light and lively, they call it a fiddle." },
      { term: "banjo", zh: "a drum-bodied string instrument", explain: "Its body is like a small drum with a skin stretched over it, so its sound is extra bright and plucky, a sharp \"plink-plink-plink\". According to the Smithsonian, it was created by enslaved Africans and their descendants in the Caribbean and North America." },
      { term: "mandolin", zh: "a small, bright string instrument", explain: "A small string instrument with a body shaped like half a pear. It has 8 strings set in pairs, and its sound is bright and crisp. It can play the tune, or make a short \"chop\" sound to keep the rhythm." },
      { term: "upright bass", zh: "a big standing bass", explain: "A large instrument from the violin family, taller than a person, played standing up. In folk and country bands it is usually plucked with the fingers, making a deep \"boom, boom\" that holds up the bottom of the whole song." },
      { term: "pedal steel guitar", zh: "a sliding, crying steel guitar", explain: "An electric guitar that lies flat on a stand. The player slides a metal bar along the strings with the left hand and uses foot pedals to change the pitch, so the notes slide up and down and sound like sighing or crying. It is one of the most typical sounds of country music." },
      { term: "harmonica", zh: "a mouth organ", explain: "A small instrument you blow into and breathe in through, held in front of the mouth. Folk singers often put it in a holder that hangs around the neck, so both hands are free to play guitar." },
      { term: "twang", zh: "a nasal country accent", explain: "A way of singing with a little nasal sound and a flick up at the end of words. It is the trademark accent of many country singers. A guitar with a bright, slightly metallic \"twaaang\" is also often called twangy." },
      { term: "harmony", zh: "different notes sung together", explain: "Two or more people sing different notes at the same time, and the sounds stack into something fuller and nicer. It is like layering several colors to make a richer picture." },
      { term: "call and response", zh: "one leads, the group answers", explain: "One person sings a line (the call), then the others sing a line back (the response), like a conversation. Many work songs, church songs and sailor songs use it." },
      { term: "a cappella", zh: "voices only, no instruments", explain: "Singing with no instruments at all, only voices. Sometimes people stomp their feet or clap to keep the beat." },
      { term: "shuffle", zh: "a long-short bouncy rhythm", explain: "Each beat is split into \"long, short\", so it sounds like \"daa-da, daa-da\", like walking with a gentle swing of the shoulders. Compared with an even \"da-da-da-da\", it feels more relaxed and bouncy." }
    ],
    lanes: [
      { id: "isles_folk", label: "Folk music of Britain and Ireland", start: 1700, parent: null },
      { id: "irish_traditional", label: "Irish Traditional", start: 1800, parent: "isles_folk" },
      { id: "sea_shanty", label: "Sea Shanty", start: 1820, parent: "isles_folk" },
      { id: "old_time", label: "Old-time", start: 1923, parent: "isles_folk" },
      { id: "country", label: "Country", start: 1927, parent: "old_time" },
      { id: "folk_revival", label: "American Folk Revival", start: 1940, parent: "old_time" },
      { id: "honky_tonk", label: "Honky-tonk", start: 1941, parent: "country" },
      { id: "bluegrass", label: "Bluegrass", start: 1945, parent: "old_time" },
      { id: "country_pop", label: "Country Pop", start: 1957, parent: "country" },
      { id: "singer_songwriter", label: "Singer-songwriter", start: 1968, parent: "folk_revival" },
      { id: "outlaw_country", label: "Outlaw Country", start: 1972, parent: "honky_tonk" },
      { id: "americana", label: "Americana", start: 1990, parent: "country" }
    ],
    timeline: [
      { year: 1923, lane: "old_time", title: "Rural music's first big seller", text: "Fiddlin' John Carson recorded \"The Little Old Log Cabin in the Lane\" for Okeh Records in Atlanta. The record sold surprisingly well and is often called the first commercially successful country record. After that, record companies began recording a lot of this music." },
      { year: 1925, lane: "country", title: "The Grand Ole Opry begins", text: "On November 28, radio station WSM in Nashville started a country music show. In 1927 it was renamed the Grand Ole Opry. It is called the longest-running radio show in American history, and it slowly turned Nashville into the capital of country music." },
      { year: 1927, lane: "country", title: "Bristol Sessions", text: "Record producer Ralph Peer held recording sessions in the small city of Bristol. The Carter Family and Jimmie Rodgers both released their first records from these sessions. Some call it the \"Big Bang\" of country music, but some scholars have written articles that question this legend-like story." },
      { year: 1945, lane: "bluegrass", title: "Earl Scruggs joins", text: "In December, banjo player Earl Scruggs joined Bill Monroe's band, the Blue Grass Boys. His three-finger picking turned the banjo from a backing instrument into a star, and the classic bluegrass sound took shape." },
      { year: 1949, lane: "honky_tonk", title: "Hank Williams at the Opry", text: "On June 11, Hank Williams played \"Lovesick Blues\" at the Grand Ole Opry for the first time. The audience gave him a standing ovation and reportedly called him back for six encores in a row." },
      { year: 1952, lane: "honky_tonk", title: "The first woman at No. 1", text: "Kitty Wells's \"It Wasn't God Who Made Honky Tonk Angels\" reached No. 1 on the US Billboard country chart. It was the first song by a female solo singer to top that chart." },
      { year: 1958, lane: "folk_revival", title: "The folk boom takes off", text: "The Kingston Trio, a three-person group, took the old folk song \"Tom Dooley\" to No. 1 on the Billboard pop chart. It is often said to have sparked the folk boom of the late 1950s and the 1960s." },
      { year: 1965, lane: "folk_revival", title: "Dylan goes electric", text: "On July 25, Bob Dylan walked on stage at the Newport Folk Festival with an electric guitar, and there was booing in the crowd. This is often seen as the turning point when folk moved toward rock. Witnesses do not agree on what the crowd was booing; some think it was just the bad sound system." },
      { year: 1972, lane: "singer_songwriter", title: "Tapestry wins at the Grammys", text: "Carole King's 1971 album Tapestry won four major awards at the 1972 Grammys, including Album of the Year. She also became the first woman to win Song of the Year." },
      { year: 1976, lane: "outlaw_country", title: "The first platinum country album", text: "The compilation Wanted! The Outlaws, with songs by Waylon Jennings, Willie Nelson, Jessi Colter and Tompall Glaser, became the first country album to sell over a million copies and be certified platinum." },
      { year: 1994, lane: "irish_traditional", title: "Riverdance becomes a hit overnight", text: "On April 30, the Eurovision Song Contest was held in Dublin. A 7-minute Irish dance piece, \"Riverdance\", performed during the interval, amazed the audience. An estimated 300 million people around the world watched. It later grew into a big stage show that toured the world." },
      { year: 2002, lane: "bluegrass", title: "An old-time soundtrack wins Album of the Year", text: "The soundtrack of the film O Brother, Where Art Thou?, full of old-style country, bluegrass and gospel songs, won the Grammy for Album of the Year and helped many people rediscover these old sounds." },
      { year: 2010, lane: "country_pop", title: "Taylor Swift wins Album of the Year", text: "Taylor Swift won the Grammys for Album of the Year and Best Country Album with her country pop album Fearless." },
      { year: 2017, lane: "irish_traditional", title: "Irish pipes join the UNESCO list", text: "The tradition of playing the uilleann pipes (Irish bagpipes) was added to UNESCO's Representative List of the Intangible Cultural Heritage of Humanity. It was the first item from Ireland on the list." },
      { year: 2021, lane: "sea_shanty", title: "The TikTok sea shanty craze", text: "Scottish singer Nathan Evans sang \"Wellerman\" on TikTok and it went viral, with people around the world adding their own voices to sea songs. A remix of it later reached No. 1 on the UK singles chart. Strictly speaking, though, \"Wellerman\" is a ballad (a story song), not a shanty sung while working." },
      { year: 2025, lane: "country_pop", title: "Cowboy Carter wins Album of the Year", text: "Beyoncé's country album Cowboy Carter won the Grammys for Album of the Year and Best Country Album. She is the first Black artist to win Best Country Album." }
    ],
    rhythms_heading: "First, meet 4 rhythms and sounds",
    rhythms_note: "Much of this music has no drums at all. The rhythm is \"played\" by the banjo, guitar and fiddle themselves. Of the four examples below, only the last one uses drums. In the first three, listen to how the instruments themselves keep the beat.",
    rhythms: [
      {
        id: "banjo_roll",
        term: "three-finger banjo roll",
        zh: "fast rolling banjo picking",
        meaning: "The right thumb, index finger and middle finger wear picks and take turns plucking different strings. This makes a fast, nonstop stream of notes, like water drops rolling on and on. Earl Scruggs did not invent this style, but he mastered it so well that the banjo went from a backing instrument to a star that could step forward and solo. It is the easiest sound to recognize in bluegrass.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["1d750782-accb-4371-b857-fe30bf0443f4", "cf9212b8-5812-4a9f-890a-c5fbd6b4fabb"]
      },
      {
        id: "boom_chick",
        term: "boom-chick",
        zh: "bass note, then chord",
        meaning: "The guitar plays a low bass note (boom), then strums a chord (chick), then another bass note (boom), then another strum (chick), over and over. The bass notes usually fall on beats 1 and 3, and the strums on beats 2 and 4. This is the most basic and common accompaniment in country music. One guitar can cover both the bass and the rhythm at once.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["339839c0-4e85-4586-b1ce-1bc667ba2655", "6dd5c40f-dfbc-4602-bf17-39e8f0543715"]
      },
      {
        id: "fiddle_reel",
        term: "reel",
        zh: "a fast Irish dance tune",
        meaning: "The reel is the most common kind of dance tune in Irish traditional music. Each bar has two or four main beats, and the tune is a long string of fast, even notes, like a little stream that never stops. Fiddlers also add lots of tiny ornaments (quick extra notes) that make the tune sparkle.",
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["ff3b95e4-1bc3-4713-abfb-e9dd36032e9f", "6ae33c54-a55d-4b28-9121-6c07b66de136"]
      },
      {
        id: "train_beat",
        term: "train beat",
        zh: "a chugging brushed drumbeat",
        meaning: "The drummer keeps sweeping a brush (a bundle of thin metal wires) across the snare drum, making a busy \"shh-shh-shh-shh\", with extra-strong strokes on beats 2 and 4. It sounds like train wheels rolling over the rails, section after section, as the train keeps going. Many country songs use it to give a feeling of \"hitting the road\".",
        pattern: { bpm: 110, rows: { hat: "................", snare: "xxxxxxxxxxxxxxxx", kick: "x.......x......." }, caption: "The snare in the middle row is hit on every step: that is the nonstop \"shh-shh-shh-shh\". The kick drum plays only on beats 1 and 3. The grid cannot show how hard each hit is: in real playing, the snare is much stronger on beats 2 and 4 (steps 5 and 13), like a train's \"clack-clack\"." },
        clip_labels: ["Suno-generated clip 1", "Suno-generated clip 2"],
        clips: ["3b36d47d-1c31-41bc-a04a-48e7682c47c4", "3015e642-fb1f-4de8-9044-d213c686f013"]
      }
    ],
    genres: [
      {
        id: "old_time",
        name: "Old-time Music",
        zh: "",
        name_origin: "In the 1920s, the record business called this kind of rural music hillbilly music (\"hillbilly\" was a mocking word for country people from the mountains). Later the politer name old-time music (music of the old times) slowly became the name that players and listeners both liked to use.",
        one_liner: "Like a porch in front of an old house in the hills, where a fiddle and a banjo play the same dance tune and everyone stomps along on the wooden floor.",
        born: [
          "Old-time is rural music from the Appalachian region of the United States, mostly made for dancing. It mixes fiddle dance tunes and ballads brought by European immigrants from places like Britain and Ireland with African American rhythms, singing styles and the banjo.",
          "The classic lineup is a \"string band\": the fiddle plays the tune, the banjo plays along, and a guitar joins in, sometimes with a mandolin and a bass instrument too. Most of this music was never written down. People learned it by ear, generation after generation, at home and at gatherings."
        ],
        listen_for: [
          { title: "The fiddle leads", text: "The fiddle is the most important melody instrument. A dance tune is often played many times in a row, getting more and more lively." },
          { title: "Everyone plays the same tune", text: "The fiddle and banjo usually play the same melody at the same time, like two people singing in unison. It is rare for one player to step out and solo. This is the biggest difference from bluegrass." },
          { title: "A banjo that strikes down", text: "The banjo is mostly played clawhammer style: the hand is curled like a claw, the back of a fingernail strikes down on the strings, and then the thumb catches the shortest string. It makes a \"bum-ba-dum, bum-ba-dum\" sound." },
          { title: "Rough and full of drive", text: "The sound is not polished. It is rough and plain, but the rhythm keeps pushing forward and makes you want to stomp along." }
        ],
        story: [
          "In 1923, a record dealer in Atlanta arranged for Ralph Peer of Okeh Records to record Fiddlin' John Carson. Reportedly, Peer at first thought his singing was awful, and the record was only meant to be sold locally. But it sold out fast. Only then did record companies realize that many people wanted to buy rural Southern music.",
          "Decades later, young people in cities fell in love with these old records. In 1958, Mike Seeger, John Cohen and Tom Paley formed the New Lost City Ramblers in New York. They carefully recreated the string band sound of 1920s and 1930s records without making it \"prettier\", and started an old-time revival."
        ],
        descendants: "In the 1940s, bluegrass grew out of old-time, and the two share many tunes and instruments. Old-time is also one of the ancestors of country music, and it had a deep influence on the American folk revival.",
        prompt: "Appalachian old-time music, fiddle and clawhammer banjo duet, rhythmic driving dance tune, front porch, rustic, raw, instrumental, 110 bpm",
        prompt_zh: "A rough, homespun mountain dance tune for just fiddle and banjo, with no singing, that feels like music on a front porch.",
        vocals: false,
        takes: [
          { id: "3b635ed6-0995-4b5e-8a4e-642544b14acd", duration: 29.8, bpm: 106.2, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "guitar", "banjo", "country", "folk"] },
          { id: "f826a050-ca93-489b-a005-0ff0afbff8ae", duration: 29.96, bpm: 107.3, key: "Bb major", meter: "4/4", heard: ["instrumental", "no voice", "banjo", "bluegrass"] }
        ]
      },
      {
        id: "bluegrass",
        name: "Bluegrass",
        zh: "",
        name_origin: "The name comes from Bill Monroe's band, the Blue Grass Boys. Monroe came from Kentucky, whose nickname is the \"Bluegrass State\" because a kind of grass called bluegrass grows there. Later, people started calling the music this band created bluegrass.",
        one_liner: "A group of players standing in a row, no drums and nothing plugged in, while the banjo rolls like a machine gun and each player takes a turn to cut loose.",
        born: [
          "Bluegrass grew out of old-time music in the 1940s. The key figure was Bill Monroe (1911–1996), who played mandolin from a young age. In 1939 he brought his band, the Blue Grass Boys, onto Nashville's radio show the Grand Ole Opry. He is often called the \"Father of Bluegrass\".",
          "In December 1945, the young banjo player Earl Scruggs joined the band. Together with guitarist Lester Flatt, he made the band sound faster and brighter. Many people see this 1945–1948 lineup as the starting point of the classic bluegrass sound."
        ],
        listen_for: [
          { title: "A banjo that never stops rolling", text: "The banjo player plucks quickly with three fingers in turn, so the notes roll on without a break. This is the easiest bluegrass sound to recognize." },
          { title: "Taking turns to solo", text: "Players take turns stepping forward to play the melody and improvise, while the others back them up, like runners passing the baton in a relay race." },
          { title: "Rhythm without drums", text: "Traditional bluegrass uses no drums. The upright bass plucks a low \"boom, boom\", the guitar strums the rhythm, and the mandolin makes a short \"chop\" on the offbeat, as if it were standing in for the snare drum." },
          { title: "High harmonies", text: "When bluegrass has singing, it is often two to four voices in harmony. The top voice is very high and sharp, a sound known as the \"high lonesome sound\"." }
        ],
        story: [
          "In 1948, Flatt and Scruggs left Monroe and started their own band. In December 1949 they recorded the famous banjo tune \"Foggy Mountain Breakdown\".",
          "Almost twenty years later, the 1967 film Bonnie and Clyde used it in its car-chase scenes, and it became famous across America. They rode this wave by recording a new version that reached the pop chart, and in 1969 the tune won them a Grammy."
        ],
        descendants: "Bill Monroe's \"Blue Moon of Kentucky\" was covered by Elvis Presley in 1954 as the B-side of his first single on Sun Records. In 2002 the soundtrack of the film O Brother, Where Art Thou?, made up mostly of old-style country and bluegrass, won the Grammy for Album of the Year, and bluegrass singer Alison Krauss and her band won several awards that night as well.",
        prompt: "bluegrass, fast instrumental breakdown, three-finger banjo rolls, mandolin chop on the offbeat, flatpicked acoustic guitar, fiddle, upright bass, no drums, players taking turns soloing, 150 bpm",
        prompt_zh: "A fast, drum-free bluegrass showpiece (a \"breakdown\") where banjo, mandolin, guitar and fiddle take turns showing off.",
        vocals: false,
        takes: [
          { id: "faab7ef4-ca8c-482e-a3ef-152d2f301302", duration: 29.88, bpm: 150.1, key: "D major", meter: "4/4", heard: ["instrumental", "no voice", "banjo", "guitar", "country", "folk", "bluegrass"] },
          { id: "8d5a4e4c-c94c-4e9f-bf8c-aee037ee4f0e", duration: 30, bpm: 150, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "banjo", "bluegrass"] }
        ],
        compare: {
          label: "Comparison: what if you give only the genre name?",
          prompt: "bluegrass",
          note: "These two clips were given just one word, \"bluegrass\". The analysis model tagged them only as country and folk, at about 127 to 137 beats per minute. The detailed version above came out at exactly the requested 150 beats per minute, and one of its clips was tagged bluegrass. This time, the detailed version was faster and closer to how bluegrass should sound.",
          takes: [
          { id: "4416c2fa-8359-4445-b228-f69ee84d4fef", duration: 29.28, bpm: 136.8, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "guitar", "country", "folk"] },
          { id: "55bd6214-6208-475c-ab16-bc176a8edba9", duration: 28.76, bpm: 127.4, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "guitar", "banjo", "country", "folk"] }
        ]
        }
      },
      {
        id: "irish_traditional",
        name: "Irish Traditional Music",
        zh: "",
        name_origin: "The name simply describes the music: the traditional music of Ireland. Irish people often call it \"trad\" for short. It is sometimes loosely called Celtic music, but Celtic music is a wider label that also includes music from Scotland and other places.",
        one_liner: "Like walking into a busy pub where a group sits in a circle in the corner, and fiddles, whistles and pipes play one tune after another without stopping.",
        born: [
          "Irish traditional music is mostly dance tunes, plus old songs sung in Irish or English. For many tunes, nobody knows who wrote them; they were passed down from one generation to the next and learned by ear. In the early 20th century, Francis O'Neill (1848–1936), an Irish immigrant who was a police officer in Chicago, collected and published a huge number of tunes, which had a big influence later on.",
          "The most common place to play is a session (seisiún in Irish, an informal get-together). Musicians sit together casually and play one tune after another, often with nobody dancing at all. In the past, many pubs did not allow live music, so traditional music was mostly played at home and in dance halls. It is said that the modern pub session began in 1946 at a pub in London, started by a group of Irish immigrants, and only later became the familiar scene it is today."
        ],
        listen_for: [
          { title: "Dance-tune rhythms", text: "The most common type, the reel, is a stream of fast, even notes. The jig groups notes in threes, \"DA-da-da, DA-da-da\", like skipping and hopping." },
          { title: "Pipes and whistles", text: "The uilleann pipes (Irish bagpipes) have a soft sound that can keep going without a break. The tin whistle (a cheap little metal flute) is high and bright, like a bird." },
          { title: "The bodhrán hand drum", text: "The bodhrán is a hand drum made of a wooden frame covered with goatskin. It is played with a small stick and makes a low \"boom-ba-da\" rhythm." },
          { title: "Everyone plays the same tune", text: "In a session, everyone usually plays the same melody at the same time, each adding small ornaments of their own. It sounds lively and tight at once." }
        ],
        story: [
          "In 1951, a group of musicians founded Comhaltas Ceoltóirí Éireann (Society of the Musicians of Ireland) to save traditional music that was dying out. In the 1960s, the classically trained composer Seán Ó Riada brought traditional music onto the concert stage. Members of his band later formed the famous group The Chieftains.",
          "The bellows of the uilleann pipes are squeezed between the player's elbow and body. The player pumps air by pressing and releasing with the arm instead of blowing with the mouth. It is said that truly mastering the instrument takes 21 years. In 2017, this playing tradition was added to UNESCO's list of the Intangible Cultural Heritage of Humanity."
        ],
        descendants: "In 1994, the dance show Riverdance made Irish dance and music famous around the world. Irish music is also one of the important ancestors of American old-time and bluegrass: many fiddle tunes crossed the ocean along with the immigrants.",
        prompt: "Irish traditional music, lively pub session, reel, fiddle, tin whistle, uilleann pipes, bodhran frame drum, acoustic guitar, danceable, instrumental, 115 bpm",
        prompt_zh: "A lively Irish dance tune with no singing, played the way musicians jam together in a pub.",
        vocals: false,
        takes: [
          { id: "76af36ed-a0dc-4bf4-af4f-0577297d36c3", duration: 30.76, bpm: 116.7, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "bodhran", "folk", "country"] },
          { id: "d9a79284-2a08-4a6c-8d3b-4cca329f4447", duration: 30.76, bpm: 115.4, key: "G major", meter: "4/4", heard: ["instrumental", "no voice", "bodhran", "folk", "country"] }
        ]
      },
      {
        id: "folk_revival",
        name: "American Folk Revival",
        zh: "",
        name_origin: "\"Revival\" means coming back to life or becoming popular again. Old folk songs had been passed down by country people for generations. From the 1940s to the 1960s, young people in cities started singing them again, so it was called a revival.",
        one_liner: "One person, one acoustic guitar and one harmonica, singing their thoughts about the world in the simplest way possible.",
        born: [
          "In 1940s New York, singers such as Pete Seeger and Woody Guthrie began singing old rural folk songs in the city. In 1940, Guthrie was annoyed that the radio kept playing \"God Bless America\", so he wrote \"This Land Is Your Land\" as a reply.",
          "In 1950, Seeger's group The Weavers had a No. 1 hit with \"Goodnight, Irene\". But soon after, the \"Red Scare\", a wave of suspicion about communists, swept America. Seeger was blacklisted, the group was banned by radio stations and concert venues, and folk music retreated to small coffeehouses in New York's Greenwich Village and in college towns."
        ],
        listen_for: [
          { title: "One person, one guitar", text: "Often there is just one singer with a finger-picked acoustic guitar. The sound is plain and unpolished." },
          { title: "A harmonica at the neck", text: "Many singers wear a harmonica in a holder around the neck. They sing a bit, then play a bit, while both hands keep playing guitar." },
          { title: "The words matter most", text: "The lyrics often tell a story or speak up about society, for example against war or for equal rights. Songs like these are called protest songs." },
          { title: "Everyone sings along", text: "The choruses are simple and easy to remember, often written so the audience can sing along." }
        ],
        story: [
          "In 1958, the Kingston Trio's \"Tom Dooley\" reached No. 1 on the pop chart, and folk suddenly became the pop music of college students. The Newport Folk Festival started in 1959, and new singers like Joan Baez and Bob Dylan became famous one after another. At the 1963 March on Washington (a huge rally for Black civil rights), Baez, Dylan, Peter, Paul and Mary and others all performed, and Baez led the crowd in singing \"We Shall Overcome\".",
          "This wave reached Taiwan too. In the 1970s, it was popular among young Taiwanese to play guitar and sing English folk songs. In 1975, Yang Hsien performed songs set to poems by Yu Kwang-chung at Zhongshan Hall in Taipei, which is often seen as the start of Taiwan's \"modern folk song\" movement. In 1976, at a Western folk concert at Tamkang University, Lee Shuang-tze walked on stage holding a bottle of Coca-Cola and asked the audience why they did not sing their own songs. This sparked the campus folk song movement that followed."
        ],
        descendants: "In 1965 Bob Dylan started playing electric guitar, and many folk singers followed, giving rise to folk rock. Another road led to singer-songwriters, who write and sing their own songs. Today's Americana also carries on much of the folk spirit.",
        vocals: true,
        lyrics: "Walk with me down the dusty road, friend\nThere's a brand new day around the bend\nSing it loud in every town and hall\nA fair, fair share for one and all",
        lyrics_zh: "",
        prompt: "American folk revival, early 1960s, solo singer with fingerpicked acoustic guitar and harmonica, plain earnest male voice, protest song, simple, sing-along",
        prompt_zh: "A simple early-1960s protest song: one sincere male singer with guitar and harmonica, easy for a crowd to sing along to.",
        takes: [
          { id: "74c6da78-5d57-4b97-92a7-d339e11bea43", duration: 29.4, bpm: 101.3, key: "G major", meter: "4/4", heard: ["song", "male vocals", "guitar", "country", "acoustic"] },
          { id: "ccc34d6c-5f4c-4fe0-872a-7b21d355796d", duration: 29.6, bpm: 105.5, key: "C major", meter: "4/4", heard: ["song", "male vocals", "guitar", "country", "acoustic"] }
        ]
      },
      {
        id: "honky_tonk",
        name: "Honky-tonk",
        zh: "",
        name_origin: "A honky-tonk was originally a small bar in the American South that played country music, and later the music played there got the same name. Nobody is sure where the word comes from. The earliest printed use found so far is in an 1874 newspaper.",
        one_liner: "Like a little bar with flickering neon lights, where the steel guitar cries and the singer sings about heartbreak and loneliness in a nasal voice.",
        born: [
          "Honky-tonk music grew up in the late 1930s and 1940s in the oil towns and bars of Texas and Oklahoma. It later spread to California, and then became popular across the country through Nashville.",
          "Bars were noisy, and an acoustic guitar simply could not be heard, so musicians started using electric instruments early on. Ernest Tubb's 1941 \"Walking the Floor Over You\" is often credited with setting the style. Tubb is also reportedly the first person to play electric guitar on the Grand Ole Opry."
        ],
        listen_for: [
          { title: "A steel guitar that cries", text: "The pedal steel guitar slides up and down, as if sighing or crying. It is honky-tonk's trademark sound, often paired with the fiddle." },
          { title: "A nasal voice", text: "Early singers sang roughly, with a strong nasal sound. It sounds real and heartbroken." },
          { title: "A beat made for dancing", text: "The rhythm is simple and clear, with crisp accents on beats 2 and 4, sometimes with the long-short swing of a shuffle. It is perfect for couples dancing in a bar." },
          { title: "Heartbreak and loneliness", text: "The lyrics are mostly about working-class life: heartbreak, loneliness, drinking away sorrows and missing someone who left." }
        ],
        story: [
          "Honky-tonk's most famous singer is Hank Williams. On June 11, 1949, he appeared on the Grand Ole Opry for the first time and sang \"Lovesick Blues\". The audience kept calling him back, reportedly for six encores in a row. Sadly, he died young in 1953.",
          "In 1952, Hank Thompson had a hit with a song that blamed \"women in bars\". Singer Kitty Wells answered with a talk-back song, \"It Wasn't God Who Made Honky Tonk Angels\". It went to No. 1 on the Billboard country chart, the first song by a female solo singer to top that chart."
        ],
        descendants: "After Hank Williams died, Nashville record companies turned to the smoother Nashville sound (the forerunner of country pop). But honky-tonk's rough spirit did not disappear: singers in Bakersfield, California, kept singing it, and outlaw country brought it back in the 1970s.",
        vocals: true,
        lyrics: "Neon sign is flickering on the wall\nJukebox playing, I don't hear it at all\nSince you left, this old town's turned blue\nAnother lonesome night, just me missing you",
        lyrics_zh: "",
        prompt: "1950s honky-tonk country, crying pedal steel guitar, fiddle, twangy electric guitar, shuffle beat, nasal heartbroken male vocal, barroom, 105 bpm",
        prompt_zh: "A 1950s barroom country song with a crying steel guitar, a fiddle and a bouncy beat, sung by a heartbroken man with a nasal voice.",
        takes: [
          { id: "952c056e-6f92-4dc6-b6cc-c92d95f4764a", duration: 29.2, bpm: 104, key: "A major", meter: "4/4", heard: ["song", "male vocals", "plucked string", "country", "1960s"] },
          { id: "0aa59d11-95c2-466a-8850-d96e56b157ce", duration: 29.88, bpm: 207.6, key: "E major", meter: "4/4", heard: ["song", "male vocals", "steel guitar", "country", "rock", "1950s"] }
        ]
      },
      {
        id: "outlaw_country",
        name: "Outlaw Country",
        zh: "",
        name_origin: "An outlaw is someone who breaks the rules or lives outside the law. Here it means these singers would not do what the record companies told them. There are two stories about where the name comes from: one says it comes from \"Ladies Love Outlaws\" (written by Lee Clayton), which Waylon Jennings sang in 1972; the other says the record company publicist Hazel Smith started calling them that in 1973.",
        one_liner: "Like a long-haired cowboy driving a beat-up truck, singing in a rough voice: I decide how I live my life.",
        born: [
          "In 1960s Nashville, record companies controlled everything. Producers decided what songs a singer sang, which musicians played on the recording and how many strings were added. Waylon Jennings later compared that way of recording to a \"factory assembly line\".",
          "In the 1970s, Waylon Jennings and Willie Nelson won the right to choose their own producers and musicians, and that is why they were called \"outlaws\". Willie Nelson left Nashville in 1971 and went back to Texas. Together with musicians around Austin, he shaped this rougher kind of country music."
        ],
        listen_for: [
          { title: "A rough, low voice", text: "The singing does not try to be pretty. It is often hoarse and low, like someone telling you their own story." },
          { title: "No fancy wrapping", text: "No big string sections or backing choirs. It goes back to a simple band, and the sound is rawer and more direct." },
          { title: "A touch of rock", text: "The electric guitar is grittier and more powerful, mixed with the feel of rock and folk." },
          { title: "A boom-chick bass", text: "The bass and guitar often play a steady \"boom-chick, boom-chick\", like a truck rolling down the road." }
        ],
        story: [
          "In 1976, the record company RCA gathered songs by four artists, Waylon Jennings, Willie Nelson, Jessi Colter and Tompall Glaser, into a compilation album called Wanted! The Outlaws.",
          "It became the first country album ever to sell over a million copies and be certified platinum. The singers the record companies had called \"disobedient\" turned out to be the best sellers."
        ],
        descendants: "By 1978, \"outlaw\" had become an overused marketing label, and Waylon Jennings even sang a song joking that the trend had \"got out of hand\". In the 1980s, Johnny Cash, Willie Nelson, Waylon Jennings and Kris Kristofferson formed the supergroup The Highwaymen. Outlaw country's spirit of not following the mainstream also influenced the later alt-country and Americana.",
        vocals: true,
        lyrics: "Rolled out of town on a midnight wind\nDon't ask me, mister, where I've been\nGot an old guitar and a beat-up truck\nLiving my way and making my own luck",
        lyrics_zh: "",
        prompt: "1970s outlaw country, Texas, rough gravelly baritone male vocal, gritty electric guitar, steady boom-chick bass, harmonica, rebellious, stripped-down, 110 bpm",
        prompt_zh: "A rebellious, bare-bones 1970s Texas country song with a deep, rough male voice, gritty guitar and a steady bass.",
        takes: [
          { id: "c57aa7f0-b133-4d7a-917a-be5e05300c7f", duration: 29.32, bpm: 105.7, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "blues", "rock"] },
          { id: "157727e9-c989-4fa4-9dca-8ec98a7b5c21", duration: 30, bpm: 108.1, key: "E minor", meter: "4/4", heard: ["song", "male vocals", "guitar", "country", "blues", "rock"] }
        ]
      },
      {
        id: "americana",
        name: "Americana",
        zh: "",
        name_origin: "Americana originally means \"things that are very American\". In music, it means roots music (music that goes back to the roots of American traditional music) that mixes country, folk, blues, soul, bluegrass, gospel and rock.",
        one_liner: "Like sitting on a farmhouse porch at dusk, with acoustic guitar, mandolin and a soft steel guitar under the warm harmony of a man and a woman.",
        born: [
          "Americana is not one fixed sound but a big umbrella. In 2020, the Americana Music Association in the US described it like this: it weaves the threads of country, folk, blues, soul, bluegrass, gospel and rock into one cloth.",
          "One of its sources was alt-country (alternative country) around 1990, when young people who grew up on punk turned back to country music. The band Uncle Tupelo's 1990 album No Depression is often called the first alt-country album. The Americana Music Association was founded in 1999."
        ],
        listen_for: [
          { title: "Mostly wooden instruments", text: "Acoustic guitar, mandolin and upright bass take the lead. The sound is warm and natural, with a down-to-earth feel." },
          { title: "A gentle steel guitar", text: "There is often a pedal steel guitar, but it does not weep the way it does in honky-tonk. It lies softly in the background." },
          { title: "Drums played with brushes", text: "If there are drums, they are often played softly with brushes, so they never cover the singing." },
          { title: "Male and female harmony", text: "You often hear a man and a woman singing in close harmony. The lyrics are often about home, the land and memories." }
        ],
        story: [
          "Americana started as a radio category for songs that were \"too country for rock radio, and too rough for mainstream country radio\". Accounts differ on which station started it first.",
          "In 2010, the Grammys gave out the award for Best Americana Album for the first time. The winner was Electric Dirt by veteran musician Levon Helm. In the 2010s, bands like Mumford & Sons and The Lumineers brought this sound of acoustic guitars and banjos onto the mainstream charts."
        ],
        descendants: "Americana is itself a big river formed by many streams: it took in the folk revival, outlaw country, country rock and bluegrass. Many new singers still write music under this label today.",
        vocals: true,
        lyrics: "Porch light glowing at the end of the lane\nSmell of the fields after summer rain\nWherever I wander, wherever I roam\nThat little light keeps calling me home",
        lyrics_zh: "",
        prompt: "Americana, roots music, warm acoustic guitar, mandolin, soft pedal steel, upright bass, brushed drums, close male and female harmony vocals, heartfelt, earthy, 95 bpm",
        prompt_zh: "A warm, heartfelt song played on mostly wooden instruments with soft drums, sung by a man and a woman in close harmony.",
        takes: [
          { id: "8891828b-b697-4ee9-9400-6942d6e7e65c", duration: 30.76, bpm: 187.5, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "guitar", "folk", "country", "pop", "acoustic"] },
          { id: "4fd5acbb-6dd5-4feb-a24b-a566d48679b3", duration: 30.76, bpm: 93.1, key: "Bb major", meter: "4/4", heard: ["song", "male vocals", "guitar", "banjo", "country", "folk", "acoustic"] }
        ]
      },
      {
        id: "singer_songwriter",
        name: "Singer-songwriter",
        zh: "",
        name_origin: "It simply means a singer who writes and sings their own songs. As a style, it especially means the singers of the late 1960s and the 1970s who sang about their own feelings with a piano or an acoustic guitar. The English word singer-songwriter became common around the 1960s.",
        one_liner: "Like reading someone's diary: with just a guitar or a piano, the singer quietly tells you what is on their mind.",
        born: [
          "The folk revival of the 1960s brought attention to singers like Bob Dylan who wrote their own songs. By the late 1960s, a group of singers stopped writing songs that protested about society and turned to writing about their own feelings and lives.",
          "In the late 1960s, Leonard Cohen, Joni Mitchell and others released their first albums. The peak of this trend is often placed in the early 1970s. James Taylor's 1970 album Sweet Baby James and his song \"Fire and Rain\" are among the best examples of it."
        ],
        listen_for: [
          { title: "One voice, one instrument", text: "Often there is just one singer with a piano or acoustic guitar, and only now and then a few other instruments." },
          { title: "Like sharing secrets", text: "The lyrics are very personal, like a diary or a letter to someone. This way of writing is often called confessional." },
          { title: "Soft and close", text: "The singing is soft and close, as if the singer were sitting right next to you." },
          { title: "Warm old recordings", text: "In the 1970s, music was recorded on analog tape, so it sounds warm and soft, never too bright or harsh." }
        ],
        story: [
          "In 1971, Carole King released the album Tapestry. She had been a behind-the-scenes songwriter who wrote hits for other people. This time she played piano and sang herself.",
          "At the Grammys the next year, Tapestry won four major awards in one night, including Album of the Year, Record of the Year and Song of the Year. King became the first woman to win Song of the Year. Also in 1971, the same year as Tapestry, Joni Mitchell released the album Blue, which critics often treat as a classic of confessional songwriting."
        ],
        descendants: "Today, writing and singing your own songs is very common, and there are many singer-songwriters in folk, pop and indie music. In Taiwan, too, the Mandarin term for \"singer-songwriter\" is used for musicians like this who write and sing their own songs.",
        vocals: true,
        lyrics: "I kept your letter in my winter coat\nRead it on the train, every word you wrote\nFunny how the years just slip away\nI still have so much I meant to say",
        lyrics_zh: "",
        prompt: "1970s singer-songwriter, intimate and confessional, solo female voice with piano and gentle acoustic guitar, soft, personal, warm analog recording, 80 bpm",
        prompt_zh: "A quiet, personal 1970s-style song, like a woman sharing her secrets, with piano and soft guitar and a warm, old-fashioned recording sound.",
        takes: [
          { id: "2bbcc81d-adf5-4af0-9e0b-f5cfab9fb771", duration: 29.96, bpm: 65.2, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "piano"] },
          { id: "7103bf7e-432b-4764-b112-d7782e73bc51", duration: 29.8, bpm: 69.2, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "piano", "pop"] }
        ]
      },
      {
        id: "sea_shanty",
        name: "Sea Shanty",
        zh: "",
        name_origin: "Nobody is sure where the English word shanty comes from. The usual story is that it comes from the French chanter (to sing), but this has not been proven.",
        one_liner: "Like a crew of sailors hauling thick ropes on deck: the leader sings a line, everyone roars one back, and they all pull together!",
        born: [
          "Sea shanties were work songs that sailors sang while doing heavy jobs on large merchant ships in the old days. They took off on Atlantic trade routes in the early 19th century and thrived for about fifty years, with the 1870s considered their peak.",
          "They came from many places: the work calls of sailors from Britain and elsewhere, the work songs African Americans sang while loading cargo on the docks, and popular songs from on land."
        ],
        listen_for: [
          { title: "One leads, everyone answers", text: "The lead singer, called the shantyman, sings a line first and can make up words on the spot. Then the other sailors answer together. This is call and response." },
          { title: "No instruments at all", text: "It is usually sung a cappella (voices only), with at most foot stomps and handclaps to keep the beat." },
          { title: "Following the rhythm of work", text: "The beat is very steady and strong, because everyone has to pull the rope or push the capstan at the same moment." },
          { title: "Rough group singing", text: "The singers are not trying to sound pretty. They sing loud, together and with energy, to help everyone forget how hard the work is." }
        ],
        story: [
          "Different jobs had different shanties. One kind was sung while pulling ropes to raise the sails, and another while walking in circles pushing the capstan (a big turning wheel used to pull up the anchor). Shanties helped everyone put in their effort at the same moment, and made hard, boring work easier to get through.",
          "In the late 19th century, steamships and machines replaced human muscle. Sailors no longer needed to sing while pulling ropes, and shanties slowly disappeared. They survived because folklorists wrote them down. For example, Stan Hugill, called \"the last shantyman\", published an important collection of shanties in 1961."
        ],
        descendants: "In early 2021, Scottish singer Nathan Evans went viral on TikTok singing \"Wellerman\". People all over the world joined in, and a remix even reached No. 1 on the UK singles chart. Interestingly, strictly speaking \"Wellerman\" is a ballad from New Zealand about a whaling ship, not a real shanty sung while working.",
        vocals: true,
        lyrics: "[Solo] Oh, the gulls are crying and the tide runs fast\n[All] Pull, lads, pull together!\n[Solo] There's salt on my lips and a flag on the mast\n[All] Pull, lads, through the stormy weather!",
        lyrics_zh: "",
        prompt: "sea shanty, a cappella group of men singing, call and response between a solo shantyman and the crew chorus, foot stomps and handclaps, rowdy, work song on a sailing ship, 100 bpm",
        prompt_zh: "A rowdy sailors' work song with no instruments: one man leads, the crew shouts back, and everyone stomps and claps.",
        takes: [
          { id: "d3520205-1da7-4620-ad1e-db353d5d33f8", duration: 29.16, bpm: 102.8, key: "Bb major", meter: "4/4", heard: ["song", "male vocals"] },
          { id: "fa48c965-295b-4577-8599-7832c179b778", duration: 29.6, bpm: 100.8, key: "F major", meter: "4/4", heard: ["song", "male vocals", "percussion"] }
        ]
      },
      {
        id: "country_pop",
        name: "Country Pop",
        zh: "",
        name_origin: "The name means just what it says: country music plus pop music. The goal was to get country songs onto the pop charts too.",
        one_liner: "Like driving down a country road in summer with the windows down, the chorus sticks right away and you can't help singing along out loud.",
        born: [
          "Country pop goes back to the Nashville sound of the late 1950s. Back then, rock and roll was stealing many young listeners, and country records were selling worse and worse. Producers such as Chet Atkins at RCA Records and Owen Bradley at Decca Records came up with an idea: make country music smoother and more like pop songs.",
          "They took out the fiddle, the steel guitar and the heavy nasal twang, and put in big string sections, soft backing harmonies and a smooth singing style. Patsy Cline and Jim Reeves were big stars of this sound."
        ],
        listen_for: [
          { title: "Super catchy choruses", text: "The chorus is simple and the tune is catchy. After two listens you can sing along, just like a pop song." },
          { title: "Country touches", text: "Bright acoustic guitar strumming and a banjo popping up now and then remind you that this is country music." },
          { title: "Polished recording", text: "The drums are loud and tight, and the whole sound is clean and shiny, built for radio." },
          { title: "Just a little twang", text: "The singing leans toward pop, but the ends of words carry a little twang (a country accent). The lyrics are often about small towns, summer, trucks and first love." }
        ],
        story: [
          "In the 1970s, John Denver's \"Take Me Home, Country Roads\" reached No. 2 on the pop chart in 1971. In the 1990s, Garth Brooks and Shania Twain made country pop sell in amazing numbers. In 2006, Taylor Swift started her career as a country singer, and in 2010 she won the Grammy for Album of the Year with Fearless.",
          "People have always argued about what counts as \"country\". In 2019, Billboard removed Lil Nas X's \"Old Town Road\", which mixes rap and country, from the country chart, saying it did not have \"enough country elements\". This caused a big controversy, and the song went on to spend 19 weeks in a row at No. 1 on the pop chart. In 2025, Beyoncé's Cowboy Carter won the Grammy for Album of the Year, and she became the first Black artist to win Best Country Album."
        ],
        descendants: "The 2010s brought bro-country, a party style whose lyrics are often about trucks, parties and beer. More and more country pop songs also mix in hip-hop beats and rapping styles.",
        pattern: { bpm: 105, rows: { hat: "x.x.x.x.x.x.x.x.", snare: "....x.......x...", kick: "x.......x......." }, caption: "This is the most basic drumbeat in pop and rock: the hi-hat plays evenly, the kick drum is on beats 1 and 3, and the snare is on beats 2 and 4, making \"boom-clap-boom-clap\". Country pop drums are mostly this kind of steady, loud pop beat. The country flavor comes from the acoustic guitar, banjo and singing on top." },
        vocals: true,
        lyrics: "Back roads, windows down, summer in the air\nRadio's on, wind is in my hair\nWe were seventeen, singing out of tune\nChasing fireflies under a small-town moon",
        lyrics_zh: "",
        prompt: "contemporary country pop, 2010s Nashville, polished radio production, bright acoustic guitar strum, banjo accents, big drums, catchy sing-along chorus, sweet female vocal with slight twang, 105 bpm",
        prompt_zh: "A shiny, radio-ready modern country hit with a catchy chorus, bright guitar, a little banjo and a sweet female voice with a hint of country accent.",
        takes: [
          { id: "921001f7-8ec9-4831-b8e6-1a5b606b1f6d", duration: 29.44, bpm: 105.1, key: "Bb major", meter: "4/4", heard: ["song", "female vocals", "keyboard", "Christmas / holiday", "pop"] },
          { id: "76733430-4d6e-475e-9b69-391dc5dc639f", duration: 30.2, bpm: 105.8, key: "Bb major", meter: "4/4", heard: ["song", "vocals", "plucked string", "pop"] }
        ]
      }
    ],
    pairs: [
      { a: "old_time", b: "bluegrass", difference: "Both have fiddle and banjo, so they sound alike at first. Listen for whether anyone \"steps out to solo\". In old-time, everyone plays the same melody together, and the banjo uses the downward-striking clawhammer style, so the sound is rougher and plainer. In bluegrass, players take turns soloing and showing off, the banjo rolls fast with three fingers, and the music is usually faster and brighter." },
      { a: "old_time", b: "irish_traditional", difference: "Both are mainly fiddle dance tunes, and many of the tunes are even related. Listen to the other instruments: Irish traditional music often has whistles, uilleann pipes and the bodhrán hand drum, while old-time has the \"plink-plink\" of the banjo and the feel of the Southern mountains of the US." },
      { a: "folk_revival", b: "singer_songwriter", difference: "Both often have just one person with a guitar. Listen to who the lyrics are about. Folk revival songs are often about society and everyone, with simple choruses for the audience to sing along. Singer-songwriter songs are about the singer's own feelings, like a diary. They are sung more softly and personally, and often use piano instead." },
      { a: "honky_tonk", b: "outlaw_country", difference: "Both are rough and full of country flavor. Honky-tonk is the bar music of the 1940s and 1950s: the steel guitar cries clearly, and the singer sings about heartbreak with a strong nasal sound. Outlaw country is the 1970s \"rebel version\": the voice is hoarser and lower, the electric guitar has a rock edge, and the lyrics are often about freedom, hitting the road and refusing to obey." },
      { a: "country_pop", b: "americana", difference: "Listen for whether the sound is \"shiny\" or \"plain\". Country pop has big, tight drums, super catchy choruses and a clean, shiny recording, aiming for the charts. Americana is built on wooden instruments, with drums softly brushed and warm, natural male-female harmonies, and cares less about being popular." }
    ]
  }
;
