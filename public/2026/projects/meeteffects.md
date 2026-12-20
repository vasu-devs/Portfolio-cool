# MeetEffects

Live camera effects for Google Meet

Creative · GitHub release · 2026

## What it is

MeetEffects is an experimental Chrome, Chromium and Brave extension that changes your outgoing camera in Google Meet: snap your fingers and you dissolve into dust while the room behind you stays live, or put a meme over your video. It comes with a studio page for trying the effects without a call.

Everything is processed in the browser with a packaged person-detection model. There is no build step, API key, account, recording or upload. Meet still sends the processed camera and your normal microphone to the call.

## What it does

- **Turn to dust.** A packaged model tracks your outline, your image erodes into drifting grains, and a photo of the empty room fills the space where you were. The rest of the room keeps moving, and so do you while you dissolve. Snap again to come back.
- **Triggered by a snap.** The detector listens for a short, sharp sound on the microphone Meet already uses, so claps and desk taps can set it off too. A button does the same job, and the listening can be switched off.
- **Room photo in one click.** Take the empty-room photo immediately or after a five-second countdown that lets you step out of frame, or choose a PNG, JPEG or WebP of up to 5 MiB instead.
- **Meme reactions.** Three bundled reactions (Absolute cinema, I'm tired, boss and This is fine) or your own PNG, JPEG, WebP or animated GIF.
- **Optional sounds.** A short percussion cue can be mixed into the outgoing microphone while a reaction plays. It is off by default.
- **Shortcuts and a movable button.** Alt+Shift+1 to 4 switch effects and Alt+Shift+0 restores ordinary video while the Meet tab has focus. The MeetEffects button can be dragged anywhere on the page.
- **When something fails.** If person tracking is lost, the output holds a processed frame until tracking recovers; live video of you is not silently revealed. A camera interruption shows a black “Camera interrupted” frame. If processing cannot start at all, Meet gets the original camera with a visible message.

## Run it

Chrome, Chromium or Brave. The release ZIP includes the model, so there is nothing to build.

1. Download `meeteffects-0.4.3.zip` from the latest release and extract it to a folder you will keep.
2. Open `chrome://extensions` (or `brave://extensions`), enable Developer mode, click Load unpacked and select the extracted folder.
3. Reload the Meet tab, keep your normal webcam selected and turn off Meet's own backgrounds and effects.
4. Open the MeetEffects pill and click Take room photo, or 5-second timer and step out of frame.
5. Sit back down and snap once, or click Turn to dust.

Or try the studio from source, with Node.js 22 or later and Python 3

```
git clone https://github.com/vasu-devs/meeteffects.git
cd meeteffects
npm start        # then open http://localhost:8765
```

The studio alone does not change Meet's camera. Check the outgoing result from a second device in a private test call before using it in a meeting.

## Under the hood

Scripts injected into the Meet page at `document_start` wrap `getUserMedia`. The real camera is drawn to a canvas, the effect is applied, and the canvas's captured video track is handed to Meet in place of the camera track, alongside the unchanged microphone tracks. Screen sharing is untouched.

- Camera hook: `bridge.js` in the page's MAIN world; the canvas is at most 960 px wide and captured at 30 fps
- Effects: `engine.js`: erosion and drifting grains, at most 3,200 alive at once, with person masks targeted at 24 per second
- Person detection: MediaPipe Tasks Vision 0.10.21 with the selfie segmenter model (250 KB) on WebAssembly, run by the extension and reached from the page through an isolated-world relay
- Snap detector: `snap.js`: a Web Audio analyser on Meet's own microphone stream, gated on loudness, peak and high-frequency share
- Controls: `panel.js` in a closed shadow root in the isolated world
- Packaging: Manifest V3 with no npm dependencies; the model, WASM and media are bundled and checked against recorded hashes
- Tests: `node --test` unit tests, plus a Chromium run with synthetic media and a local WebRTC receiver

Languages in the public source · JavaScript, Python, HTML

## Releases

- [v0.4.3 · 2026-10-30](https://github.com/vasu-devs/meeteffects/releases/tag/v0.4.3)

## Where it stands

One release, v0.4.3, on 30 October 2026, as a ZIP you load unpacked. It has not been submitted to the Chrome Web Store. No licence has been chosen for the project's own code, so it is public but not open-source licensed; MediaPipe and its model are Apache 2.0, the sounds are CC0, and the three meme pictures have no verified redistribution licence.

A live Google Meet call, snap accuracy on a real microphone and long runs in a background tab are all unverified: the tests use local WebRTC and fixtures. Google gives no compatibility contract for intercepting the camera. The room photo behind you is static, so it needs the same camera position, framing and lighting to match.

## Links

- [Download](https://github.com/vasu-devs/meeteffects/releases/latest)
- [Source · meeteffects](https://github.com/vasu-devs/meeteffects)
- [Reviewed revision · c106fa1b](https://github.com/vasu-devs/meeteffects/commit/c106fa1b16b9af4df79403bf500233bcac48503f)
