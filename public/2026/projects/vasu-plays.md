# Vasu Plays

A recording and upload kit for gameplay videos

Creative · Production kit · 2026

## What it is

Vasu Plays is the working kit behind a no-commentary gameplay channel on YouTube. It holds the channel's banner, avatar and bio, the title, description, chapters, tags and thumbnail for every episode, and a set of scripts that turn 4K HDR console recordings into 4K SDR uploads and check each one before and after it goes out.

The series it was built for is a first playthrough of Grand Theft Auto VI recorded on a PS5, with game audio only. Seventeen parts went public between 12 and 16 December 2026.

## What it does

- **One page for upload text.** A local page with a tab per episode and one for channel setup. Each title, description with chapter times, tag list and first comment has its own copy button, next to the thumbnail and the episode's length. If the clipboard is blocked, the text is selected on the page so it can still be copied by hand.
- **Grades HDR to SDR.** The renderer accepts only a 3840 × 2160 PQ / BT.2020 recording with stereo sound. It tone-maps to limited-range Rec.709 with BT.2390, applies a small contrast and saturation lift and a custom output shader, and encodes HEVC at 59.94 fps with a 35 Mb/s target.
- **Sets the loudness.** It measures the whole source first, then normalises to −16 LUFS with a −2 dBTP ceiling and encodes stereo AAC at 320 kb/s. The finished file is measured again, because encoded levels can differ from the target.
- **Guards the peaks.** If the decoded AAC goes over the peak ceiling, a second script re-renders only the audio from the original, limiting at 192 kHz before resampling, and records the filter and the measured result. Later episodes apply this on the first pass.
- **Renders in sections it can resume.** A long episode is rendered in sections of 24,000 frames, each starting on a keyframe of the source. A finished section is recorded with its frame count and SHA-256, the same command recognises it next time, and an interrupted working file is never overwritten.
- **Proves the join.** The sections and the audio are joined without re-encoding. A check then compares every packet's hash and timestamp in the joined file with the separately encoded pieces, and another decodes every frame of the finished file.
- **Ties each render to its source.** Every record carries the source's size, modification time and SHA-256, plus hashes of the shader and the scripts. A render stops if any of them has changed since the loudness scan or the previous section.
- **Keeps a receipt per episode.** JSON records for the local checks, the private upload, 4K playback in the player and signed-out public playback. The render scripts never publish or delete anything.

## How it is used

Open the kit page, pick an episode and copy each field into the upload form. To make an episode's upload file, run one command at a time from the kit folder, here for part 7:

```
sha256sum --check Colour/Settings.sha256 Colour/Section-settings.sha256 Colour/Cut-settings.sha256
python3 verify-source.py 7
python3 Colour/render-section.py 7 plan
python3 Colour/render-one.py 7 <source.webm> <output folder> --measure-only
python3 Colour/render-section.py 7 1      # repeat for each section
python3 Colour/render-section.py 7 audio
python3 Colour/audit-audio.py 7 --apply
python3 Colour/render-section.py 7 join
python3 Colour/check-join.py 7
python3 Colour/check-export.py 7
```

Then the file is uploaded privately, played at 2160p60 in the player, and released in order once its details and playback are confirmed.

## How it works

The kit page is one HTML file with the episode text embedded as JSON. Everything else is Python scripts that build FFmpeg and FFprobe commands and write a JSON record of what they did. Renders run at low CPU and disk priority, and the section renderer takes a file lock so only one of its steps runs at a time.

- Sources: 10-bit VP9 WebM captures at 3840 × 2160 in PQ / BT.2020, with a checksum inventory
- Tone mapping: FFmpeg's libplacebo filter on Vulkan with BT.2390, followed by a GLSL hook shader that lifts dark detail, steepens the midtones and rolls off saturation near the gamut edge
- Video encode: HEVC Main with NVENC, preset P5, 35 Mb/s target and 50 Mb/s maximum, 120-frame GOP, constant 60000/1001 fps
- Audio: FFmpeg loudnorm in two passes, a limiter, 48 kHz stereo AAC; an audit script that looks for irregular packet timing before the join
- Verification: FFprobe packet hashes for the join check, a full decode with frame count, loudness and true peak for the export check
- Records: per-episode JSON files for the source, the loudness scan, the sections, the join check, the export check and the upload

## Recorded

- 17: parts confirmed public, in order, on 16 December 2026
- 2,506,378: frames decoded in the full local checks, about 11 h 37 min of video
- −16.9 to −15.7 LUFS: finished mixes, from sources between −34.0 and −21.1 LUFS
- 4 parts: where the audit found one audio timestamp jump of 47 to 87 ms, corrected before joining

Totals from the kit's own per-episode check records for the 16 graded episodes, parts 2 to 17. Part 1 was uploaded as the original HDR recording.

## Where it stands

A local kit for one channel and one recording setup, not packaged for anyone else: the folders are fixed in the scripts, and the video encode needs an NVIDIA GPU. It was built and used between 12 and 16 December 2026.

Limits recorded in the kit's own notes: HDR playback was not tested on an HDR display, playback was not tested in every territory, and chapter times are approximate. Picture checks are sampled frames plus a full decode, with no complete viewing or listening pass. Player tests are samples and do not promise smooth playback on every device.

## Availability

The source is not public.
