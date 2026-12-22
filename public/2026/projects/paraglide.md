# Paraglide

Draft across Linux apps by voice and approve the exact change on screen

Voice · GitHub release · 2026

## What it is

ParaGlide is an experimental Linux assistant that can turn launch notes in Mousepad into a reminder in GNOME Text Editor. You can revise the draft aloud, but saying “yes” won’t approve it. Click Allow once to apply the step on screen.

This independent GTK implementation takes inspiration from the Skydive demo. It accepts typed, spoken and silently mouthed requests without an account or API key.

## What it does

- **Review changes.** A local model drafts across accessible windows. ParaGlide reads edited fields back. An explicit request for a new private note saves it after a brief preview without a click.
- **Wake by voice.** Say “Hey Glide” or set `--phrase`. “Hey Glide, stay with me” keeps the conversation open until 30 seconds of silence.
- **Mouth a phrase.** An experimental English lip reader drafts text from a camera or a local clip up to 16 seconds long. Check the words before use.
- **Control apps.** List, circle or click controls and edit fields. Use WebKit for a trusted site or review each click, paste, drag and shortcut on a private X11 display.
- **Draw.** Annotate a transparent overlay, export a clock as SVG or map a discussion into editable Excalidraw diagrams.
- **Edit footage.** Cut, zoom and adjust saturation by voice. Export a fresh MP4 without overwriting earlier work. Optional search finds shots by description.
- **Keep score.** Referee rock, paper, scissors from a recording or approved camera. Saving a photo of a winning throw needs separate approval.

## Run it

Use a graphical Linux session with a session bus, Python 3.10 or later and GTK bindings. The package command suits Arch or CachyOS.

From a checkout

```
sudo pacman -S --needed python-gobject python-cairo gtk3 gtk-layer-shell at-spi2-core
git clone https://github.com/vasu-devs/paraglide.git
cd paraglide
./bin/paraglide doctor
./bin/paraglide
```

1. Type “Draw a clock” and press Enter.
2. Click the status pill. Try “Show ideas for a Swiss railway clock”, then “Apply those”.
3. Choose Export SVG to save the frame.

For goals, install Ollama and curl, then run `./bin/setup-model --agent` and `./bin/paraglide agent`. For voice, install uv and `pw-record` or `arecord`, then run `./bin/setup-wake` and `./bin/paraglide wake`. `./bin/install-desktop` adds a menu entry without changing shortcuts or starting services.

## Under the hood

Python controls apps via accessibility, its own WebKit window or a private X server without global input injection. Setup checks pinned SHA-256 hashes for the local model, wake word, lip reading, gestures and scene search.

- Overlay: GTK 3 with gtk-layer-shell on Wayland, a transparent surface on composited X11 and a compact window elsewhere
- App control: AT-SPI for labelled controls and fields. Editable fields are read back after a change
- Speech: faster-whisper fed by `pw-record` or `arecord` at 16 kHz mono and `base.en` on the CPU by default, CUDA optional
- Wake word: a sherpa-onnx keyword spotter, with Whisper confirming the words
- Local model: Ollama, started with the session and stopped when it ends: Qwen3 4B Instruct for goals, Qwen3-VL 2B Instruct for vision
- Lip reading: an Auto-AVSR model on ONNX Runtime with MediaPipe face landmarks
- Private desktop: Xvfb and Openbox with their own session bus and clipboard. Optional Tesseract to find text painted on a surface
- Web window: WebKit2GTK with a temporary profile
- Video: FFmpeg, ffprobe and CLIP encoders on ONNX Runtime for scene search
- Checks: unittest plus headless Sway, Xvfb and WebKit runs in a GitHub Actions workflow on Ubuntu 24.04

Languages in the public source · Python, JavaScript, C

## Measured

- 20 / 20: actions across three demo excerpts with `base.en` on both CPU and GPU
- 37 ms: median GPU decode time for short directions with `base.en`, inference only
- 300 / 336: expected replies with `large-v3-turbo` on CUDA
- 206 / 294: expected replies on the default CPU setup
- 0: false wakes in 2,939 LibriSpeech clips spanning 5 hours 20 minutes
- 3 / 9: silently mouthed phrases read exactly on the first attempt

One Linux laptop with an RTX 4060. The CUDA request test used 24 synthetic voices and triggered on 1 of 384 clips without the wake phrase. The default CPU test used 21 other voices and triggered on 9 of 336 such clips. Muted ordinary speech gave a lip-reading word error rate of 18.16%.

## What changed

- [2026-12-14 · Local discussion maps and editable exports](https://github.com/vasu-devs/paraglide/commit/4a1088b9b17fa68a749a01b350355098c9de1a69)
- [2026-12-16 · Voice wake and Linux app launching](https://github.com/vasu-devs/paraglide/commit/836adc7dc94b00889cd4613237856586ff22cbe4)

## Releases

- [v0.4.0 · 2026-12-15](https://github.com/vasu-devs/paraglide/releases/tag/v0.4.0)
- [v0.3.0 · 2026-12-15](https://github.com/vasu-devs/paraglide/releases/tag/v0.3.0)
- [v0.2.0 · 2026-12-15](https://github.com/vasu-devs/paraglide/releases/tag/v0.2.0)

## Where it stands

Four MIT source releases with checksums, v0.1.0 to v0.4.0, on 15 December 2026. One later main branch commit on 16 December. Models retain their licences. Lip-reading weights permit non-commercial research only.

Early release tested on isolated displays with recorded or synthetic input. Physical microphones, cameras, personal voices, real email delivery and arbitrary apps remain unverified. A later v0.3.0 CPU replay missed one clock instruction. Speech and drafts can be wrong. Other voices or recordings can wake it. Cancelling can’t undo delivered actions. Private displays isolate input and display only. Apps retain file and network access.

## Links

- [Releases](https://github.com/vasu-devs/paraglide/releases)
- [Source · paraglide · MIT](https://github.com/vasu-devs/paraglide)
- [Reviewed revision · 836adc7d](https://github.com/vasu-devs/paraglide/commit/836adc7dc94b00889cd4613237856586ff22cbe4)
