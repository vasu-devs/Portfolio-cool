# Stream Buddy

Mask private text and bleep selected words in a recorded clip

Creative · Recorded prototype · 2026

## What it is

Stream Buddy is a prototype of a privacy buffer for livestreams: software that sits between what you capture and what viewers see, finds things you did not mean to show or say, covers that part of the picture and bleeps that part of the sound before it goes out.

What exists today works on recorded video, not on a live stream. It reads a short local clip with OCR and speech recognition on your own machine, and writes a protected copy with black masks over phone numbers, credentials, one-time codes and email addresses, and a tone over the words you have blocked. The README says it plainly: this is a rehearsal tool, not yet live protection.

## What it does

- **Finds private text on screen.** Every frame is read with OCR and the text is checked against rules for phone numbers, several API-key formats, labelled secrets such as `password: …`, one-time codes that appear next to words like OTP, email addresses and your own list of private terms.
- **Covers it with opaque masks.** Matched text is replaced with solid black pixels, not blurred. The processing function also accepts fixed rectangles, for a camera for example, that stay covered throughout.
- **Bleeps chosen words.** Speech is transcribed locally with word timestamps. Words on your blocked list are replaced by a faded 880 Hz tone; when the transcript contains spoken private details, the whole utterance is replaced.
- **Fails closed.** If the OCR result for a frame is unknown, the whole frame is covered and the audio is silenced. In the delay model, a segment whose analysis has not finished by its deadline is released fully covered and muted, never raw.
- **Releases in order after a delay.** A delay gate holds each segment for a set time, accepts a redaction plan only when every enabled analysis lane has reported, and releases segments in order even when the workers finish out of order.
- **Leaves an audit file.** Next to the protected MP4 it writes a file of timestamps and mask reasons, without the raw OCR text or the transcript. It will not overwrite an existing file, and a failed run publishes nothing.
- **Two ways to see it without real media.** `python -m stream_buddy demo` builds a self-contained HTML page that plays ten scripted scenarios, input beside delayed output, with a timeline to scrub. A small desktop window lets you pick a clip, edit the blocked words and start processing.

## How it is used

The rules, the delay gate and the scenario page need only Python 3.11 or later, with no packages and no network:

```
python -m unittest discover -s tests -v
python -m stream_buddy demo
```

Processing real video needs a separate Python environment with the pinned media packages, pointed to by `STREAM_BUDDY_PYTHON`. Then `./run.ps1 -Mode desktop` opens the window, and `./run.ps1 -Mode process -InputVideo input.mp4 -OutputVideo protected.mp4` runs it from the command line. The clip must be a local file of at most 120 seconds, 720p and 60 fps with one audio track. The first run downloads the `tiny.en` speech model.

## Under the hood

The core is ordinary Python with no dependencies: validated records for boxes, words and segments, the text rules, a planner that turns evidence into masks and audio spans, the delay gate, and editors that work directly on RGB bytes and PCM samples. The media pipeline is a separate module that feeds real OCR and speech results into that core.

Jev, a decision model from TypeSafe AI, is prepared for but not connected. The code builds a request asking whether an on-screen candidate is private, public or uncertain, and parses the reply so that anything malformed counts as uncertain. A comment sets the rule: a model's answer may add protection but never removes a mask that the fixed rules applied.

- Core: `stream_buddy/core.py`: `Segment`, `Policy`, `decide`, `DelayGate`, `redact_rgb`, `redact_pcm`
- Media pipeline: `stream_buddy/media.py`: PyAV to decode and encode, RapidOCR on ONNX Runtime for text, faster-whisper `tiny.en` on the CPU for speech, FFmpeg to join picture and sound
- OCR reuse: a frame that is byte-for-byte identical to the previous one reuses its OCR result; a merely similar frame does not
- Input safety: only local MP4, MOV and MKV files, opened with a file-only protocol allowance, with the length and size limits enforced on decoded frames as well as on the header
- Adapters: `stream_buddy/adapters.py`: Tesseract TSV lines and provider-style word timings
- Jev contract: `stream_buddy/jev.py`: request builder and reply parser only; it never calls an API
- Desktop window: `stream_buddy/desktop.py`, in Tkinter
- Verification scripts: `scripts/make_recording.py` builds a test video and processes it; `scripts/verify_recording.py` and `scripts/verify_fallback.py` decode the output again and check it

## Measured

- 40 of 40: frames masked in each of the phone, credential and one-time-code scenes
- 1 of 1: single-frame flash of a code found in the mask record
- 0.999735: correlation of the untouched speech with the source audio
- 20 of 20: frames fully covered, with silent audio, when OCR output was unknown
- 12.2 s: to process the 16-second video on a warmed run
- 8.3 s: of that spent on OCR, for only eight distinct images

From the project's verification files (the frame and audio checks) and its validation report (the two timings), both of 22 September 2026: one generated 16-second, 960×540, 10 fps test video with fictional details and synthesised speech, processed on a CPU. These are checks on one fixture, not an accuracy figure.

## Where it stands

A prototype dated 22 September 2026, in a private repository. Its validation report gives the verdict as a working recorded-media rehearsal that is not ready for live use. There is no live relay from OBS or any other capture tool, no automatic detection of exposure in the camera picture, and no installer. The desktop window was written and syntax-checked but, by the report's own account, not tried interactively.

On speed, the report says the test video was unusually easy because 152 of its 160 frames were exact repeats; at more than a second per OCR call, it calls the current approach not viable for checking every changing frame of a moving 30 fps picture. Speech recognition is English only, detection can miss things, and the rules are a starter set. The report also lists two bugs the first real run exposed and fixed: word tokens with leading spaces slipped past the blocked-word match, and two adjacent phone numbers could merge into a digit run too long for the phone rule.

## Availability

The source is not public.
