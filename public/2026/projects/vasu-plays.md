# Vasu Plays

Turn 4K HDR gameplay into SDR uploads and check every packet after joining

Creative · Production kit · 2026

## What it is

Vasu Plays prepares 4K console recordings for a YouTube gameplay channel and checks the result before and after upload. Long episodes render in sections so an interrupted job can resume. After joining, every packet has to match the original pieces in both hash and timing.

The first PS5 playthrough of Grand Theft Auto VI used game audio alone. Seventeen parts went public between 12 and 16 December 2026.

## What it does

- **Prepare the upload.** A local page pairs thumbnails and durations with copy buttons for titles, chapter descriptions, tags and first comments. If clipboard access fails, it selects the text for manual copying.
- **Grade the picture.** The renderer accepts 3840 × 2160 PQ / BT.2020 stereo captures and maps them to limited-range Rec.709 with BT.2390. A custom shader adjusts contrast and colour.
- **Measure twice.** The first scan sets up normalisation to −16 LUFS with a −2 dBTP ceiling. A second measures the encoded 320 kb/s stereo AAC because encoding can shift the peaks.
- **Catch overshoots.** If decoded peaks run high, only the audio is rendered again from source, with limiting at 192 kHz before resampling. Later episodes apply protection on the first pass.
- **Resume a render.** Each 24,000-frame section starts on a source keyframe. Frame counts and SHA-256 identify completed sections. Interrupted working files stay untouched.
- **Check the join.** Audio and video join without re-encoding. After the packet comparison, a separate check decodes every frame.
- **Detect changes.** Source size, modification time and SHA-256 travel with hashes of the scripts and shader. A change since measurement or the previous section stops the render.
- **Track publication.** JSON records cover local checks, private upload, 4K playback and signed-out viewing. Render scripts never publish or delete anything.

## How it is used

Copy the episode details into the upload form. For part 7, run these commands individually from the kit folder.

```
sha256sum --check Colour/Settings.sha256 Colour/Section-settings.sha256 Colour/Cut-settings.sha256
python3 verify-source.py 7
python3 Colour/render-section.py 7 plan
python3 Colour/render-one.py 7 <source.webm> <output folder> --measure-only
python3 Colour/render-section.py 7 1  # repeat per section
python3 Colour/render-section.py 7 audio
python3 Colour/audit-audio.py 7 --apply
python3 Colour/render-section.py 7 join
python3 Colour/check-join.py 7
python3 Colour/check-export.py 7
```

Upload privately and check the details and 2160p60 playback before releasing in sequence.

## How it works

The HTML page embeds episode text as JSON. Python runs FFmpeg and FFprobe at low CPU and disk priority. A lock allows only one section step at a time.

- Source: 10-bit VP9 WebM with a checksum inventory
- Colour: FFmpeg’s libplacebo runs on Vulkan. A GLSL shader lifts shadow detail, steepens midtones and eases saturation near the gamut edge.
- Video: NVENC encodes HEVC Main at 59.94 fps with preset P5, a 120-frame GOP, 35 Mb/s target and 50 Mb/s maximum.
- Sound: FFmpeg loudnorm in two passes, a limiter and 48 kHz stereo AAC. An audit checks packet timing before joining.
- Export: FFprobe checks packet hashes. A full decode checks frame count alongside loudness and true peak measurements.

## Recorded

- 17: parts confirmed public, in order, on 16 December 2026
- 2,506,378: frames decoded in the full local checks, about 11 h 37 min of video
- −16.9 to −15.7 LUFS: finished mixes, from sources between −34.0 and −21.1 LUFS
- 4 parts: where the audit found one audio timestamp jump of 47 to 87 ms, corrected before joining

Local checks cover the 16 graded episodes, parts 2 to 17. Part 1 went up in its original HDR format.

## Where it stands

Built and used from 12 to 16 December 2026 for one channel. The unpackaged scripts use fixed folders and require an NVIDIA GPU for encoding.

Chapter times are approximate. Picture checks combined sampled frames with a full decode. Checks didn’t include a full viewing or listening pass. Playback checks sampled devices and territories, with no HDR display test or guarantee of smooth playback everywhere.

## Availability

The source is not public.
