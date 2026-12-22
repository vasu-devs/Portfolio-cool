# What If character lab

Shortlist cartoon presenters from 200 concepts and compare their motion ideas

Creative · Local work · 2026

## What it is

The WHAT IF character lab lets you compare cartoon presenters for a video series and annotate how each might move. Its largest catalogue shows 200 concepts in 25 families. A separate five-minute rehearsal puts a rigged presenter in a Three.js room.

## What it does

- **Make a shortlist.** Mark cards Shortlist, Maybe or Pass and add notes. Search and filter by family or decision without losing choices.
- **Compare silhouettes.** Overview shows all matching designs together. Enlarge a single cell or open the full board.
- **Study movement.** Each card suggests a use and a motion, from a slight shimmer in a held drawing to paper pieces turning around hidden joints.
- **Collect references.** A separate picker groups 45 published examples into nine categories. Each credits its owner, links to the video and accepts Like, Maybe or Dislike with a note.
- **Keep rounds separate.** Each round retains its brief, prompts and generation and validation records. Votes stay in the browser until you copy or download them.
- **Watch the rehearsal.** The 5:09 cut has eight chapters, narration and subtitles at 1280×720. An earlier 4:18 cut relies on captions.
- **Review sketchbooks.** Four illustrated books contain 14 art pages across 28 PDF pages. The HTML reader lets you keep, pass or annotate each page.

## How it is used

Open a catalogue’s `index.html` beside its image folder. No installation, account or connection is needed.

1. Compare cards individually or in Overview and mark your choices.
2. Note what to keep or change about the silhouette, material or movement.
3. Copy or download the picks and paste them into the next generation chat.

Preview and re-render the film

```
python serve.py  # preview and scrub locally
python finish.py  # join picture, sound and chapters
```

Between commands, call `film.exportSegment` in the preview console to export 30-second segments.

## Under the hood

The catalogues use plain HTML without network requests. Each card shows a window onto a 4×2 board, leaving the original PNG intact.

- Build: `build_catalog.py` combines `catalog.json` and `template.html` into a page with an embedded font.
- Storage: Each round uses its own browser storage key.
- Assets: Asset records include dimensions, sizes and SHA-256 hashes.
- Scene: Three.js r160 draws the room and presenter. GSAP sequences standing, walking and returning.
- Export: WebCodecs renders segments. `finish.py` uses ffmpeg to assemble H.264, AAC, subtitles and chapters.
- Voice: Piper runs `en_US-joe-medium` locally. Audio loudness controls the mouth.
- Sound: `sound.py` synthesises movement sounds and a title cue with numpy.

## Recorded

- 200: concepts in the largest catalogue, from 25 boards of 1536×1024
- 19: browser checks passed on the 50-concept picker at 375 px wide
- 7,416: frames in the 5:09 cut, at 24 fps
- -16.1 LUFS: integrated loudness of the final mix, true peak -2.1 dBFS

Counts and media checks from 25 October 2026.

## Where it stands

Work dated 25 to 27 October 2026. The static sheets are image-generator proposals without hand drawing, rigs, separate layers or motion tests. Production would require redrawing a consistent model sheet, separating pieces and cleaning up pixel grids.

The unpublished film hasn’t been uploaded. Its simple joint animation has no lip sync. The synthetic guide voice is neither mine nor a clone. Copy and download paths received code review only, without headless browser tests.

## Availability

The source is not public.
