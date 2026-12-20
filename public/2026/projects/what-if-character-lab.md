# What If character lab

Character concepts, motion assets and a style picker

Creative · Local work · 2026

## What it is

What If character lab is the design work for a cartoon presenter and an animated rehearsal film, made for a video series called WHAT IF. It holds round after round of generated character concept sheets, each with a small web page for choosing between them, plus a five-minute animated cut built in the browser with Three.js.

None of the artwork is hand-drawn. The sheets are static images from an image generator, and the project's own notes describe them as proposals: not rigs, not layered puppets and not tested in motion.

## What it does

- **A catalogue you vote on.** The largest catalogue holds 200 concepts in 25 families, cut from 25 boards of eight. Each card takes Shortlist, Maybe or Pass and a written note, and search and the family and decision filters never lose a choice.
- **Overview and zoom.** An overview shows every matching card at once for comparing silhouettes. Clicking an image enlarges its cell, and the full board opens from there.
- **Choices stay in the browser.** Votes and notes are saved in local storage and nothing is sent anywhere. Picks leave the page only when you copy them or download them as text.
- **A motion note on every card.** Each concept carries a suggested way to animate it and a use in a video, such as held drawings with a slight line boil, or paper pieces rotating around hidden joints.
- **A picker for references.** A separate page lists 45 published animation references in nine groups, from drawn to stop-motion to pixel. Each links to its video and names its owner, and takes Like, Maybe or Dislike with a note.
- **Every round kept.** Each round sits in its own folder with its brief, prompts, generation record and validation notes. A new round uses a new storage key, so earlier votes stay separate.
- **An animated rehearsal film.** A 5:09 cut at 1280×720 with a rigged presenter in a Three.js room, synthetic narration, subtitles and eight chapters. An earlier 4:18 caption-led cut is kept beside it.
- **Illustrated sketchbooks.** Four short illustrated books, 14 art pages and 28 PDF pages in all, with an HTML reader where pages can be kept, passed or annotated.

## How it is used

Open a catalogue's `index.html` in a browser with its image folder beside it. It needs no installation, no connection and no account.

1. Page through the cards, or switch to the overview, and mark each one Shortlist, Maybe or Pass.
2. Add a note saying what to keep or change: the face, the silhouette, the material or the motion.
3. Copy or download the picks and paste them into the chat that generates the next round.

Preview and re-render the film

```
python serve.py      # serves the scene on a local port; play and scrub in the browser
python finish.py     # joins the exported segments with the mix, subtitles and chapters
```

Between the two commands, the picture is exported from the preview page's console in 30-second segments with `film.exportSegment`.

## Under the hood

The catalogues are plain HTML with no framework and no network requests. The film is a browser scene that is rendered to segments and finished with ffmpeg.

- Catalogue build: `build_catalog.py` fills `template.html` from `catalog.json` and writes one `index.html` with the font embedded
- Cards: each card is a CSS viewport over its cell of a 4×2 board, so the source PNGs are never cropped or edited
- State: browser local storage under a versioned key; export through the clipboard or a downloaded file
- Records: the prompts, a generation manifest, and an asset file with dimensions, sizes and SHA-256 hashes
- Film scene: Three.js r160 for the room and presenter; a GSAP timeline drives standing, walking and returning
- Picture export: WebCodecs in the browser, then `finish.py` assembles H.264 video, AAC audio, subtitles and chapters with ffmpeg
- Narration: Piper with the `en_US-joe-medium` voice, synthesised on the machine; the mouth follows the loudness of the audio
- Sound: `sound.py` generates the foley and a short title cue with numpy; no stock recordings

## Recorded

- 200: concepts in the largest catalogue, from 25 boards of 1536×1024
- 19: browser checks passed on the 50-concept picker at 375 px wide
- 7,416: frames in the 5:09 cut, at 24 fps
- -16.1 LUFS: integrated loudness of the final mix, true peak -2.1 dBFS

From the project's own validation files, dated 25 October 2026. These are counts and file checks, not performance measurements.

## Where it stands

The work is dated 25 to 27 October 2026. The film is not uploaded or published.

The concept sheets would need redrawing before production: a consistent model sheet, separated pieces, and a clean grid for the pixel styles. The film is a stylised rehearsal with simple joint animation and no lip sync, and its guide voice is synthetic, not mine and not a clone. The copy and download paths of the picker were reviewed in code but not tested in a headless browser.

## Availability

The source is not public.
