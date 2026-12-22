# Digital Daftar

A Hindi comedy about the 28-page offline form for an online certificate

Creative · Local film · 2026

## What it is

Digital Daftar (डिजिटल दफ़्तर) is a Hindi animated comedy about a 28-page offline form you need to get an online certificate. The office is paperless, so you have to supply the paper.

The sketch lasts about 70 seconds. Python times the animation to the voices, so the same soundtrack works for both a sequence of illustrated stills and a cast of moving cut-outs.

## What it does

- **At the counter.** Chintu needs an OTP and has no signal. Babuji sends him to the window, where the server sits. By the time the session expires it’s lunch at eleven. The digital clock runs fast.
- **Four speakers.** Two Microsoft Edge Hindi voices cover the narrator, Chintu, Babuji and the computer. Pitch and speed distinguish the characters.
- **Comic timing.** The script measures each of the 13 lines and holds a longer pause after four of them. The pictures, captions and mix follow those timings.
- **Music.** A plucked pulse sounds every three quarters of a second over a two-note drone.
- **Hindi subtitles.** The speaker’s name appears in colour. An opening title and a closing “समाप्त” (The End) frame the dialogue.
- **Stills.** The camera drifts towards the speaker across three illustrated scenes. Signal bars pulse and the frame flashes red when the computer speaks.
- **Cut-outs.** Each character has three poses. Chintu bounces in, the ceiling fan turns and the monitor’s spinner turns into a red hourglass. Loose pages fly up when Chintu protests that it’s only eleven.

## How it is used

Both cuts render as 1280×720 MP4 at 24 frames a second. The scripts use Windows’ Nirmala UI font.

```
python build_video.py --tts   # one MP3 per line
python build_video.py         # mix, captions and stills
python animate_2d.py          # animate the cut-outs
```

For the browser version, open `index.html` and press play. Turn on dialogue to hear the browser’s Hindi voice.

## How it works

Pillow sends raw frames straight to ffmpeg, which encodes H.264 and burns in subtitles in the same pass.

- Voices: edge-tts generates each line separately.
- Timeline: Both cuts use the same JSON start and end times.
- Music: NumPy writes sine waves and decaying pulses to WAV.
- Mix: ffmpeg delays each line to its cue, mixes in quiet music and applies a limiter.
- Subtitles: ASS styles for dialogue, title and strap
- Stills: Pillow crops and zooms the illustrations and draws overlays per frame.
- Cut-outs: A mask puts the counter in front of Babuji. Easing and spring curves animate the sprites and props.
- Browser: A canvas draws the office and characters from shapes on a 72-second timeline with a seek bar.

## Where it stands

Finished locally in July 2026. I have no published copy to link to. Both film cuts share the same subtitles and mix.

Only Chintu’s first pose has a moving mouth. It cycles open and closed without lip-sync. Babuji speaks through body movement alone. The earlier browser version uses slightly different wording.

## Availability

The source is not public.
