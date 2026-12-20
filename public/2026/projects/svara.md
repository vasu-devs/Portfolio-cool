# Svara

Private voice dictation with local speech recognition

Voice · GitHub release · 2026

## What it is

Svara is a dictation app for the whole desktop. Hold or double-tap Right Alt, speak, and your words are typed at the cursor in whatever app is in front: Slack, VS Code, a browser, a terminal.

Every stage runs on your own machine with faster-whisper, so the audio is never uploaded. There is no account, no subscription and no telemetry, and it works offline once the speech model has downloaded. It runs on Windows 10 and 11, with a preview for Linux on Hyprland.

## What it does

- **Types while you talk.** Words appear at the cursor about a second behind your voice, not only after you stop.
- **Safe in terminals and editors.** Terminals and coding agents get line-safe insertion, so a dictated paragraph can never press Enter for you. Cursor and VS Code get Shift+Insert. If the target runs as administrator, Svara tells you Windows will drop the keystrokes and leaves the text on the clipboard.
- **90+ languages, or straight to English.** Dictate in any language Whisper understands, let it detect the language each time, or speak any language and have English written.
- **Cleans up as it goes.** Automatic punctuation, filler removal and spoken self-corrections such as “scratch that”. A local LLM can polish the text through Ollama or any OpenAI-compatible server, still offline.
- **Shout to capitalise.** A word spoken louder than the rest lands in capitals. Loudness is measured against the median of the whole utterance, so speaking loudly throughout changes nothing.
- **Your own dictionary.** Hotwords for names and jargon, exact replacements, and spoken snippets: say “my email” and the address is typed.
- **Never loses a dictation.** Unfinished audio is recovered after a crash, every dictation is kept in a searchable local history, and Win+Alt+Z pastes the last one again.
- **Meeting notes from both sides.** Meeting mode records your microphone and the system's audio as two separate speakers, transcribes them locally and summarises with your local LLM when the meeting ends.

## Run it

Windows 10 or 11. An NVIDIA GPU gives the fast path; without one it falls back to the CPU and is slower.

1. Download Svara.exe from the releases page.
2. Double-click it. It installs itself once, starts with Windows and sits in the tray.
3. Double-tap Right Alt and speak. Hold the key instead for push-to-talk; a quick tap cancels.

From source

```
setup.bat            :: Python 3.11 venv and dependencies
run.bat --doctor     :: checks the microphone, the runtime and the cached model
MyWhisper.bat        :: start it; look for the mic icon in the tray
```

The first launch downloads the speech model once. On Linux it is a CPU-only source build started with ./run.sh.

## Under the hood

Audio goes through a fixed chain, all on the device. The model is warmed up at launch with one dummy transcription, so the first real dictation does not wait for the GPU kernels to compile.

- Audio capture: sounddevice at 16 kHz mono, with a pre-roll buffer so the first syllable is not cut off
- Voice activity: Silero VAD trims silence
- Speech to text: faster-whisper on CTranslate2
- Streaming: rolling re-transcription; a word is committed once successive passes agree on it
- Clean-up: an ordered chain: fillers, retractions, lists, optional LLM, typography, per-app rules, your dictionary
- Hotkey: polled with GetAsyncKeyState; no system-wide keyboard hook
- Typing: chosen per target app: SendInput, clipboard, Shift+Insert or line-safe terminal insertion
- Packaging: PyInstaller

Tools and techniques · Python, Speech Recognition, Machine Learning, Desktop Application, Whisper, CUDA

## Measured

- 36 ms: to the first word, base.en on the GPU
- 487 ms: the same model on the CPU
- 242 ms: to the first word with distil-large-v3.5, which transcribed all three clips exactly
- 8.33%: word error rate for base.en on those clips

Measured with the app's own benchmark (`run.bat --bench`) on one laptop with an RTX 4060, over three clips and 59 seconds of synthetic speech. Three clips is a small test.

## What changed

- [2026-07-19 · Windows startup repair](https://github.com/vasu-devs/Svara/commit/393ddb03af30eb7c5c9e6b4983e5ebf3451be9c3)
- [2026-10-14 · Live Linux dictation and in-place editing](https://github.com/vasu-devs/Svara/commit/068b255665565bf846b8ff386049e922492992f6)
- [2026-10-14 · Duplicate insertion guard](https://github.com/vasu-devs/Svara/commit/9a10b592c26d8a756e333e9f4b6d6cf2f8773b82)
- [2026-10-14 · Quiet microphone fix](https://github.com/vasu-devs/Svara/commit/6e4f3ebb538b838223868cefd8b9d8f2bc52145c)

## What happens before the first syllable?

Try saying “stop” as you press the shortcut. By the time the microphone pipeline starts, you might already be halfway through the word. The Windows version keeps a short buffer of recent audio so it can include the beginning of the utterance.

That gives me two places to investigate a missing word. If the sound never made it into the clip, changing the recogniser won’t bring it back. If the clip is intact, I can replay it through the recogniser before looking at the edit that reached the cursor.

## The experiment

Say “Meet at five, no, four.” You probably want four. Now quote somebody saying exactly the same thing.

### Two jobs in one sentence

Speech recognition can be perfectly faithful and still leave the wrong material on the page. A correction refers back to something the speaker wants to replace. A quotation describes the words somebody actually said. The strings can be almost identical.

### A test without a microphone

I passed text straight to Svara’s correction resolver. This isolates the edit from everything the microphone and speech recogniser might do. Try the three inputs below. The quote marks came from the input, so the experiment doesn’t establish whether spoken quotation marks would be detected.

Change the sentence

Correction — Meet at 4.

Input · Meet at 5, no, 4.

Quotation — She said, "Meet at 5, no, 4."

Input · She said, "Meet at 5, no, 4."

Longer repair — Meet at 5, no, make that half past 4.

Input · Meet at 5, no, make that half past 4.

### The phrase that got through

The resolver handled the short repair. It kept the quoted phrase intact. Then I added “make that half past” and the full uncorrected sentence survived. That’s a useful failure because it narrows the problem to a particular way of expressing time.

### The next recording

I’d ask several people to move a meeting by half an hour without giving them a script. The phrases they use would make a better test set than another dozen sentences modelled on my first example.

## Releases

- [v0.8.0-linux · Preview · 2026-10-14](https://github.com/vasu-devs/Svara/releases/tag/v0.8.0-linux)
- [v0.7.0 · 2026-09-05](https://github.com/vasu-devs/Svara/releases/tag/v0.7.0)
- [v0.1.0 · 2026-07-02](https://github.com/vasu-devs/Svara/releases/tag/v0.1.0)

## Where it stands

Three public releases: v0.1.0 on 2 July 2026, v0.7.0 on 5 September and a Linux preview, v0.8.0-linux, on 14 October. Licensed AGPL-3.0.

The target of 300 ms to the first word is met on a GPU and has never been met on a CPU. The Linux version is a preview: CPU only, built from source, Hyprland only.

## Links

- [Website](https://vasu-devs.github.io/Svara/)
- [Download](https://github.com/vasu-devs/Svara/releases)
- [Source · Svara · AGPL-3.0](https://github.com/vasu-devs/Svara)
- [Reviewed revision · caa718d7](https://github.com/vasu-devs/Svara/commit/caa718d78c4bfeaf026a3c2e96574f22f9745052)
