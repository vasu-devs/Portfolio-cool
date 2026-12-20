# Paraglide

Voice commands, screen annotations and app control on Linux

Voice · GitHub release · 2026

## What it is

ParaGlide is an experimental assistant for the Linux desktop: you give it a goal by voice, by typing or by silently mouthing the words, and it works in your apps while you watch. It can look up a detail in one app, draft a reply in another and change course when you interrupt.

It is a GTK app inspired by the Skydive demo and is an independent implementation. Direct commands go through Linux accessibility, voice uses offline Whisper, and open-ended requests can use a local Ollama model. No account or API key is needed, and a change the model proposes for another app waits for an approval on screen.

## What it does

- **Goals across apps.** With a local model it reads from one accessible window and drafts into another, for example turning launch notes in Mousepad into a one-sentence reminder in GNOME Text Editor. You can revise the draft by voice during review, and after approval it reads the field back and reports what it verified.
- **Approval on screen.** A proposed change is applied only when you click Allow once, and only the step shown. A transcript that says “yes” cannot approve it. The one exception is an explicit request for a new note, which is saved as a private text file after a brief preview.
- **Voice with a wake phrase.** Say “Hey Glide” and an instruction, or “Hey Glide, stay with me” for a conversation that ends after 30 seconds of silence. Speech is transcribed on the machine, and `--phrase` replaces the wake name with your own.
- **Silent input.** An experimental English lip reader turns one short mouthed phrase, from a camera or a local clip of up to 16 seconds, into a draft that you check and edit before it is used. It works without a microphone.
- **Works inside apps.** Ask it to show a window's controls, circle one, click it, or set and read a field. A separate WebKit window handles one website you trust, and apps with unlabelled controls can run on a private X11 display where each click, paste, drag and shortcut is reviewed.
- **Draws and maps on screen.** It replies and annotates on a transparent overlay, draws an editable clock that exports as SVG, and turns a spoken discussion into a diagram that exports as an editable Excalidraw file.
- **Edits a video by voice.** Step through scenes, cut, zoom, change saturation and export a new MP4 without replacing an existing file. After an optional setup step it can find a shot from a description such as “a man wearing sunglasses on stage”.
- **Keeps score.** It referees rock, paper, scissors from a recording or a camera you approve, and after a separate approval can save one photo of a winning throw.

## Run it

Linux with a graphical session and a session bus, Python 3.10 or later and the system GTK bindings. The package line below is for Arch or CachyOS; the README lists the Ubuntu and Debian packages.

From a checkout

```
sudo pacman -S --needed python-gobject python-cairo gtk3 gtk-layer-shell at-spi2-core
git clone https://github.com/vasu-devs/paraglide.git
cd paraglide
./bin/paraglide doctor
./bin/paraglide
```

1. Click the field, type Draw a clock and press Enter.
2. Click the status pill and type Show ideas for a Swiss railway clock, then Apply those.
3. Export SVG saves the current frame to a ParaGlide folder in your Documents.

For open-ended goals, install Ollama and curl, run `./bin/setup-model --agent` and start `./bin/paraglide agent`. For voice, install uv and either `pw-record` or `arecord`, run `./bin/setup-wake` and start `./bin/paraglide wake`. `./bin/install-desktop` adds it to the application menu; it leaves your keybindings alone and starts nothing by default.

## Under the hood

The app is Python on GTK 3, run straight from the checkout by a small shell launcher. It draws on its own transparent surface and does no global keyboard or mouse injection: changes reach other apps through accessibility actions, a script inside its own WebKit window, or a private X server it started itself.

The optional features are set up by separate scripts. The local model, wake-word, lip-reading, gesture and scene-search downloads are checked against pinned SHA-256 hashes before use.

- Overlay: GTK 3 with gtk-layer-shell on Wayland compositors and composited X11; a compact window on other desktops
- App control: AT-SPI for labelled controls and fields; editable fields are read back after a change
- Speech: faster-whisper fed by `pw-record` or `arecord` at 16 kHz mono; `base.en` on the CPU by default, CUDA optional
- Wake word: a sherpa-onnx keyword spotter, with Whisper confirming the words
- Local model: Ollama, started with the session and stopped when it ends: Qwen3 4B Instruct for goals, Qwen3-VL 2B Instruct for vision
- Lip reading: an Auto-AVSR model on ONNX Runtime with MediaPipe face landmarks
- Private desktop: Xvfb and Openbox with their own session bus and clipboard; optional Tesseract to find text painted on a surface
- Web window: WebKit2GTK with a temporary profile
- Video: FFmpeg and ffprobe; CLIP encoders on ONNX Runtime for scene search
- Checks: unittest plus headless Sway, Xvfb and WebKit runs in a GitHub Actions workflow on Ubuntu 24.04

Languages in the public source · Python, JavaScript, C

## Measured

- 20 / 20: expected actions from three replayed excerpts of the reference demo with `base.en`, on both CPU and GPU, with no dropped utterances; the v0.3.0 notes record a later CPU replay that missed one instruction
- 37 ms: median decode time for short spoken directions, `base.en` on the GPU (inference only)
- 300 / 336: short spoken requests answered as expected across 24 synthetic voices with `large-v3-turbo` on CUDA; 1 of 384 clips with no wake phrase triggered it
- 206 / 294: the same kind of request on the default CPU setup with 21 other synthetic voices; 9 of 336 clips with no wake phrase triggered it
- 0: false wakes across 2,939 LibriSpeech audiobook clips, 5 hours 20 minutes, with the default wake phrases
- 3 / 9: silently mouthed phrases read exactly on the first attempt; on ordinary speech with the sound removed the lip reader's word error rate was 18.16%

From the repository's `docs/evidence.md` and its release notes, on one Linux laptop with an RTX 4060. Every test used recorded or synthetic input: no physical microphone, camera or personal voice was tested.

## What changed

- [2026-12-14 · Local discussion maps and editable exports](https://github.com/vasu-devs/paraglide/commit/4a1088b9b17fa68a749a01b350355098c9de1a69)
- [2026-12-16 · Voice wake and Linux app launching](https://github.com/vasu-devs/paraglide/commit/836adc7dc94b00889cd4613237856586ff22cbe4)

## Releases

- [v0.4.0 · 2026-12-15](https://github.com/vasu-devs/paraglide/releases/tag/v0.4.0)
- [v0.3.0 · 2026-12-15](https://github.com/vasu-devs/paraglide/releases/tag/v0.3.0)
- [v0.2.0 · 2026-12-15](https://github.com/vasu-devs/paraglide/releases/tag/v0.2.0)

## Where it stands

Four releases, v0.1.0 to v0.4.0, all published on 15 December 2026 as source archives with checksums. The main branch has one later commit, from 16 December. MIT licensed; downloaded models keep their own licences, and the lip-reading weights are for non-commercial research only.

It is an early release. The tests ran on isolated displays with synthetic or recorded input, so a physical microphone, a physical camera, your own voice, real email delivery and arbitrary apps are unverified. It can mishear speech and draft mistakes, another voice or a recording can trigger the wake phrase, and cancelling cannot undo an action already delivered to an app. The private desktop separates display and input only: apps started there keep your file and network access.

## Links

- [Releases](https://github.com/vasu-devs/paraglide/releases)
- [Source · paraglide · MIT](https://github.com/vasu-devs/paraglide)
- [Reviewed revision · 836adc7d](https://github.com/vasu-devs/paraglide/commit/836adc7dc94b00889cd4613237856586ff22cbe4)
