# Svara

Dictate into a desktop app and raise your voice to capitalise a word

Voice · GitHub release · 2026

## What it is

Svara types speech into the active desktop app as you talk. Say a word louder than the rest and it lands in capitals. Speaking loudly throughout changes nothing because Svara compares each word with the median volume of the whole utterance.

After the first model download, dictation works offline without an account, subscription or telemetry. Audio stays on the device.

## What it does

- **Watch words appear.** Text follows your voice by about a second as you speak.
- **Dictate in a terminal.** Line-safe insertion avoids pressing Enter in terminals and coding agents. Cursor and VS Code use Shift+Insert. For administrator windows Svara warns you and leaves text on the clipboard.
- **Translate.** Dictate in 90+ languages, detect the language each time or write directly in English.
- **Correct yourself.** Say “scratch that” to retract words. Svara removes fillers and adds punctuation. Optional local polishing uses Ollama or an OpenAI-compatible server.
- **Teach names.** Add hotwords, replacements and snippets. Say “my email” to type the address.
- **Recover text.** Search local history or press Win+Alt+Z to paste the last dictation again. Svara recovers unfinished audio after a crash.
- **Take meeting notes.** Microphone and system audio become separate speakers. Local transcription feeds a local model for the closing summary.

## Run it

Windows 10 or 11 can use an NVIDIA GPU or a slower CPU.

1. Download Svara.exe from Releases.
2. Double-click to install. Svara starts with Windows in the tray.
3. Double-tap Right Alt to speak or hold for push-to-talk. Tap briefly to cancel.

From source

```
setup.bat            :: Python 3.11 and dependencies
run.bat --doctor     :: check mic, runtime and model
MyWhisper.bat        :: start in the tray
```

First launch downloads the model. Start the Linux build with `./run.sh`.

## Under the hood

A dummy transcription at launch gives GPU kernels time to compile. During speech, successive passes must agree on a word before Svara types it.

- Audio capture: sounddevice at 16 kHz mono, with a pre-roll buffer so the first syllable is not cut off
- Voice activity: Silero VAD trims silence
- Speech to text: faster-whisper on CTranslate2
- Streaming: Rolling re-transcription with agreement across successive passes
- Clean-up: an ordered chain: fillers, retractions, lists, optional LLM, typography, per-app rules, your dictionary
- Hotkey: polled with GetAsyncKeyState. No system-wide keyboard hook
- Typing: chosen per target app: SendInput, clipboard, Shift+Insert or line-safe terminal insertion
- Packaging: PyInstaller

Tools and techniques · Python, Speech Recognition, Machine Learning, Desktop Application, Whisper, CUDA

## Measured

- 36 ms: first word with base.en on GPU
- 487 ms: first word with base.en on CPU
- 242 ms: first word with distil-large-v3.5, exact on all three clips
- 8.33%: word error rate with base.en

`run.bat --bench` on one RTX 4060 laptop. The sample was small, just three synthetic clips totalling 59 seconds.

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

Three AGPL-3.0 releases in 2026. Windows v0.1.0 arrived on 2 July and v0.7.0 on 5 September. The 14 October preview, v0.8.0-linux, requires Hyprland and a CPU-only source build.

The GPU met the 300 ms first-word target. The CPU has never met it.

## Links

- [Website](https://vasu-devs.github.io/Svara/)
- [Download](https://github.com/vasu-devs/Svara/releases)
- [Source · Svara · AGPL-3.0](https://github.com/vasu-devs/Svara)
- [Reviewed revision · caa718d7](https://github.com/vasu-devs/Svara/commit/caa718d78c4bfeaf026a3c2e96574f22f9745052)
