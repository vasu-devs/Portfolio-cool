# Stream Buddy

Mask private text and bleep blocked words in a recorded video

Creative · Recorded prototype · 2026

## What it is

Stream Buddy lets you rehearse a livestream by checking a short recording for private text and speech. It writes a local copy with black rectangles over sensitive text and a tone over blocked words.

The first recording exposed two bugs. Leading spaces let blocked words through, and adjacent phone numbers could merge into a string too long to match. Both were corrected.

## What it does

- **Read the screen.** OCR checks frames for phone numbers, API keys, labelled secrets, one-time codes near labels such as OTP, email addresses and terms you specify.
- **Cover pixels.** Matches become solid black. A fixed rectangle can cover a camera throughout the clip.
- **Replace speech.** Local transcription supplies word timings. A faded 880 Hz tone replaces blocked words. Detected spoken private details trigger replacement of the entire utterance.
- **Handle missing results.** An unknown OCR result covers the whole frame and silences the audio. In the delay model, missing a deadline also means full cover and silence.
- **Preserve order.** The delay gate waits for every enabled check before accepting a plan and releases segments in order even when workers finish out of sequence.
- **Check the result.** An audit beside the MP4 lists timestamps and reasons without raw text or transcripts. Existing files stay untouched and failed runs publish nothing.
- **Rehearse.** A self-contained HTML demo pairs input with delayed output across ten scripted scenarios. Scrub through the timeline to compare them.

## How it is used

The rules, delay gate and demo need Python 3.11 or later, without extra packages or network access.

```
python -m unittest discover -s tests -v
python -m stream_buddy demo

# With media packages installed
./run.ps1 -Mode process -InputVideo input.mp4 -OutputVideo protected.mp4
```

Point `STREAM_BUDDY_PYTHON` at a separate environment with the pinned media packages. Use `./run.ps1 -Mode desktop` to pick a clip and edit blocked words. The first media run downloads `tiny.en`.

## Under the hood

A dependency-free Python core turns boxes, words and segments into masks and audio intervals. Editors change RGB bytes and PCM samples directly. A separate media module supplies OCR and speech results.

- Core: `stream_buddy/core.py` defines `Policy`, `DelayGate`, `redact_rgb` and `redact_pcm`.
- Media: PyAV decodes and encodes. RapidOCR runs on ONNX Runtime, faster-whisper on the CPU and FFmpeg joins audio and video.
- Reuse: Only byte-identical consecutive frames share an OCR result.
- Input: Local MP4, MOV or MKV with one audio track, up to 120 seconds, 720p and 60 fps. Checks apply to headers and decoded frames.
- Adapters: Tesseract TSV lines and provider word timings feed the planner.
- Jev: The proposed TypeSafe AI integration treats malformed replies as uncertain. A decision could add protection but never remove a rule-based mask.
- Desktop: Tkinter supplies the clip picker.
- Verification: `scripts/make_recording.py` generates and processes a clip. `scripts/verify_recording.py` and `scripts/verify_fallback.py` decode the result for checks.

## Measured

- 40 of 40: frames masked in each of the phone, credential and one-time-code scenes
- 1 of 1: single-frame flash of a code found in the mask record
- 0.999735: correlation of the untouched speech with the source audio
- 20 of 20: frames fully covered, with silent audio, when OCR output was unknown
- 12.2 s: to process the 16-second video on a warmed run
- 8.3 s: of that spent on OCR, for only eight distinct images

CPU run on 22 September 2026 using a generated 16-second, 960×540 video at 10 fps with fictional details and synthesised speech. One example cannot establish accuracy.

## Where it stands

Private prototype dated 22 September 2026. Recorded rehearsals only. No live relay from OBS or other capture tools, automatic camera exposure detection or installer. The desktop window passed a syntax check only and hasn’t been tried interactively. Jev has a request builder and parser only, with no API connection.

The clip reused 152 of 160 frames. With OCR calls taking over a second in the slower cases, checking every changing frame at 30 fps is impractical. Speech recognition covers English only. The initial rules can miss sensitive material.

## Availability

The source is not public.
