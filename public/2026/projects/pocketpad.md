# PocketPad

Use a phone as a laptop trackpad

Tools · GitHub release · 2026

## What it is

PocketPad turns a phone into a trackpad for a Windows, macOS or Linux laptop. Nothing is installed on the phone: a small host program runs on the laptop, the phone opens a web page, and the gestures you know from a Windows touchpad work, using the settings the PC already has.

## What it does

- **One to four fingers.** Move, tap, double tap and drag with one finger; scroll and pinch to zoom with two; swipe with three or four for Task view, the app switcher and virtual desktops.
- **Follows your PC.** On connect the host reads your Windows Precision Touchpad preferences (speed, scroll direction, taps, swipes) and the phone mirrors them.
- **Three ways to connect.** Over Wi-Fi, over the laptop's own hotspot, or over a USB cable with an Android phone.
- **A keyboard too.** A button in the dock lets you type on the PC from the phone.
- **Smooth over patchy Wi-Fi.** The host spreads each touch sample evenly until the next one arrives, so bursts on the network do not become cursor stutter.
- **Paired and checked.** The address carries a six-digit pairing key that changes on every start. A wrong key is refused before anything reaches the mouse, every message is size-limited and type-checked, and a dropped connection releases every held button.
- **Yours to style.** Six themes, a free accent colour, four pad surfaces and three touch effects, all stored on the phone.

## Run it

Download the single file for your system (Windows, macOS or Linux) from the latest release.

1. Run the host. It prints an address and a QR code.
2. On the phone, on the same Wi-Fi, scan the QR code.
3. Tap once for full screen.

Or install it with Python 3.10 or newer

```
pipx install git+https://github.com/vasu-devs/PocketPad
pocketpad
```

`pocketpad --hotspot` uses the laptop's own hotspot and `pocketpad --usb` uses a cable to an Android phone.

## Under the hood

The phone owns the look and the gestures and sends what they mean; the host only checks each message and injects the input. Motion travels as a 9-byte binary frame per touch sample.

- Phone app: a web page: gestures.js, settings.js, app.js
- Channel: a WebSocket on an aiohttp server; JSON for events, 9-byte frames for motion
- Smoother: a high-rate thread that spreads each sample and carries sub-pixel remainders
- Injection: SendInput through ctypes on Windows: mouse, wheel, keys and Unicode text
- Build: PyInstaller, one file per system

Tools and techniques · Python, aiohttp, WebSockets, JavaScript, Desktop Application, PyInstaller

## Latency

- 5–30 ms: over Wi-Fi through a router
- 2–8 ms: over the laptop's hotspot
- <1 ms: over USB with an Android phone

Typical figures given in the project's README, not a benchmark.

## What changed

- [2026-09-26 · First Windows version](https://github.com/vasu-devs/PocketPad/commit/60accb6470ffc9eba3026ac3de0f746c7d78deaa)
- [2026-09-26 · Momentum scrolling](https://github.com/vasu-devs/PocketPad/commit/dde43de2939f6264db46ca2f441a056d8643a662)
- [2026-09-26 · Python package and executable](https://github.com/vasu-devs/PocketPad/commit/88e5188d31cf42fced1aaf4702d180b753ca5938)
- [2026-09-26 · macOS and Linux hosts](https://github.com/vasu-devs/PocketPad/commit/c6176cd32331067dfc555d5e14ee3e12056f373b)

## What happens when a finger lifts?

Lift your finger, move it to the other side of the phone and touch down again. The pointer should stay put. That first touch establishes a new starting position. Treating it as a continuation would send the cursor flying across the screen.

## The experiment

I replayed a two-finger movement on a phone trackpad. The fingers followed the same straight paths. One replay zoomed and the other scrolled.

### Two numbers describe the gesture

The midpoint tells the app how far the pair moved together. The gap tells it how far they moved apart. PocketPad’s gesture engine watches both and commits to a mode when movement crosses a threshold.

### An intermediate point

Both fingers start at horizontal positions 50 and 150. Both end at 30 and 210. One replay includes an extra reading at 43 and 171. At that moment the midpoint has moved 7 pixels and the gap has grown by exactly 28.

Follow the same two fingers

Fewer samples — Zoom

(50,150) → (40,180) → (30,210)

Extra sample — Scroll

(50,150) → (43,171) → (40,180) → (30,210)

### The strict comparison

Scrolling needs more than 6 pixels of midpoint movement. A pinch needs more than 28 pixels of separation change, and that change must dominate. Exactly 28 falls short. By the next reading at 40 and 180 the engine has already committed to scrolling. Without the extra reading, the change of 40 wins immediately.

### A limit of the replay

These are synthetic touches sent through the actual gesture code. No cursor was moved. The experiment proves sensitivity to sampling on this path. To estimate how often it happens, I’d replay traces from different phones at several sampling rates.

## Releases

- [v0.3.0 · 2026-09-26](https://github.com/vasu-devs/PocketPad/releases/tag/v0.3.0)
- [v0.2.0 · 2026-09-26](https://github.com/vasu-devs/PocketPad/releases/tag/v0.2.0)

## Where it stands

Two releases, v0.2.0 and v0.3.0, both on 26 September 2026. MIT licensed.

Traffic is plain HTTP on your own network, so anyone on it who has the key can move the mouse: do not run the host on public Wi-Fi. On Linux, X11 sessions get full control and Wayland reaches XWayland apps only. The Windows file is unsigned, so SmartScreen asks once.

## Links

- [Website and downloads](https://getpocketpad.vercel.app)
- [Latest release](https://github.com/vasu-devs/PocketPad/releases/latest)
- [Source · PocketPad · MIT](https://github.com/vasu-devs/PocketPad)
- [Reviewed revision · e25e6409](https://github.com/vasu-devs/PocketPad/commit/e25e6409cdd7db1be32db23feec10407d918a0f4)
