# Genre Atlas

A listening guide to the world's music genres, written for readers with no music background: 13 families, 130 genres, each with short audio demos, a drum-pattern diagram, a plain-language history and landmark recordings.

Available in English (default) and Traditional Chinese.

**Read it online:** https://weiwei84530.github.io/genre-atlas/

## What each genre has

- **Audio demos**: two clips of about 30 seconds, with the prompt used to generate them and a plain-language explanation of it.
- **Drum grid**: one bar in 16 steps, showing where the kick, snare and hi-hat fall. Press the button to hear a synthesized example.
- **The story**: where the genre came from, what to listen for, where its name comes from, and what grew out of it.
- **Real recordings**: early classics and recent mainstream releases, side by side in a YouTube player.
- **Photos**: key people, instruments and places.

Each family also has a family-tree timeline, a tempo comparison, a mini glossary, side-by-side comparisons of genres that are easy to mix up, and a blind listening quiz.

## The 13 families

Blues & Soul, Jazz, Rock, Metal, Pop, Hip-Hop, Electronic Dance Music, Ambient & New Age, Classical & Film Score, Folk & Country, Latin & Caribbean, African, and Asian & Middle Eastern Traditions.

## How the content was made

This project was produced with the help of AI. Please read it with that in mind.

- **Text**: written by Claude in Traditional Chinese, then checked claim by claim against sources in a separate, independent pass and corrected. The English edition is a translation of the Chinese one. Claims that rest on a single source or on oral history are worded as "reportedly" or "the usual story is that". Mistakes may remain; issues are welcome.
- **Audio demos**: generated with [Suno](https://suno.com). They show roughly what a genre sounds like. They are **not the original songs and not human performances**. Nobody has checked each clip by ear for how closely it matches its genre, so treat the real recordings as the reference. Clips with vocals use short original lyrics.
- **Videos of real recordings**: embedded from YouTube, preferring the official channel of the artist or label. Every link was checked for playback.
- **Photos**: all from freely licensed files on Wikimedia Commons, linked from their original URLs, with author and license shown under each picture.
- **Tempo ranges and drum grids**: simplified, typical examples. They do not describe every song in a genre.

## Run it locally

This is a static site with no build step. The page loads its data files dynamically, so it needs a local web server; opening `index.html` directly by double-clicking will not work:

```
python -m http.server 8765
```

Then open http://localhost:8765/ .

## File layout

```
index.html                        the page: layout, interaction, drum synthesis, interface strings
data/index.js                     list of the 13 families
data/<lang>/<family>.family.js    genre content, timeline, drum grids, demo clip ids
data/<lang>/<family>.landmarks.js landmark recordings and YouTube video ids
data/<lang>/<family>.images.js    photo URLs, captions, authors and licenses
```

`<lang>` is `en` or `zh`. The two editions share the same structure, ids, clips and videos; only the prose differs. The page defaults to English; add `?lang=zh` or use the language link in the top bar for Chinese.

## Use and licensing

- This is a non-commercial learning resource.
- Photos remain the copyright of their authors. See each caption and its Wikimedia Commons page for the license terms.
- YouTube videos and Suno clips are served by those services. This project only embeds their players and contains no audio files. If those services change, the players may stop working.
- No open license has been chosen yet for the text and code of this project. To republish or adapt it, please open an issue first.
