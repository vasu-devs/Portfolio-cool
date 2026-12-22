# MeetEffects

Snap your fingers to dissolve into dust while the rest of the room stays live

Creative · GitHub release · 2026

## What it is

MeetEffects is an experimental browser extension that makes you dissolve into dust on Google Meet. A photo of the empty room fills just the space behind you. You can keep moving as you disappear and the rest of the room stays live.

The effect runs in the browser without a separate account, API key, recording or frame upload. Meet still transmits the processed video and microphone audio.

## What it does

- **Disappear and return.** Snap once to scatter into grains and again to reappear. A button does the same thing.
- **Listen for a snap.** The detector uses Meet’s microphone. Claps and desk taps can trigger it too. You can turn listening off.
- **Prepare the room.** Take a photo immediately, use a five-second timer or choose a PNG, JPEG or WebP up to 5 MiB.
- **Add a reaction.** Choose from three bundled memes or supply a PNG, JPEG, WebP or animated GIF.
- **Add sound.** An optional percussion cue mixes into the outgoing microphone during reactions. It starts off.
- **Switch effects.** With Meet focused, use Alt+Shift+1 to 4 for effects and Alt+Shift+0 for ordinary video. Drag the button to reposition it.
- **Handle interruptions.** Lost tracking holds a processed frame. A rendering failure stops output. A camera interruption shows a black “Camera interrupted” frame. If processing can’t start, the extension is designed to warn you and pass through the original camera.

## Run it

The ZIP includes the model. Chrome, Chromium and Brave need no build step.

1. Download and extract `meeteffects-0.4.3.zip` somewhere permanent.
2. Open `chrome://extensions` or `brave://extensions`, enable Developer mode and choose Load unpacked. Select the extracted folder.
3. Reload Meet with your normal webcam selected and Meet’s backgrounds and effects off.
4. Open MeetEffects, choose the 5-second timer and step out of frame.
5. Return and snap or select Turn to dust.

Or try the studio from source, with Node.js 22 or later and Python 3

```
git clone https://github.com/vasu-devs/meeteffects.git
cd meeteffects
npm start        # then open http://localhost:8765
```

The studio previews effects without changing Meet’s camera. Check the outgoing result on a second device in a private call.

## Under the hood

At `document_start` a wrapper around `getUserMedia` draws camera frames to a canvas. Meet receives the canvas video track alongside the microphone. Screen sharing stays untouched.

- Camera: `bridge.js` captures a canvas up to 960 px wide at 30 fps.
- Effects: `engine.js` caps grains at 3,200 and targets 24 person masks per second.
- Detection: MediaPipe Tasks Vision 0.10.21 runs a 250 KB selfie segmenter on WebAssembly through an isolated relay.
- Audio: `snap.js` checks loudness, peak and high-frequency share with Web Audio.
- Controls: `panel.js` uses a closed shadow root.
- Package: Manifest V3 with no npm dependencies. Hash checks cover the bundled model, WASM and media.
- Tests: `node --test` and Chromium with synthetic media and a local WebRTC receiver.

Languages in the public source · JavaScript, Python, HTML

## Releases

- [v0.4.3 · 2026-10-30](https://github.com/vasu-devs/meeteffects/releases/tag/v0.4.3)

## Where it stands

One unpacked ZIP release, v0.4.3 on 30 October 2026. No Chrome Web Store submission. The public extension code has no open-source licence. MediaPipe and its model use Apache 2.0, the sounds are CC0 and redistribution rights for the three meme images remain unverified.

Live Meet calls, real microphone accuracy and long background runs remain unverified. Google offers no camera interception compatibility guarantee. The static photo needs matching camera position, framing and lighting.

## Links

- [Download](https://github.com/vasu-devs/meeteffects/releases/latest)
- [Source · meeteffects](https://github.com/vasu-devs/meeteffects)
- [Reviewed revision · c106fa1b](https://github.com/vasu-devs/meeteffects/commit/c106fa1b16b9af4df79403bf500233bcac48503f)
