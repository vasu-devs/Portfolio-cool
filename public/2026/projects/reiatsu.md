# Reiatsu

Move a Windows wallpaper with the cursor while a mask holds the character still

Creative · Local work · 2026

## What it is

Reiatsu turns a still frame from Bleach: Thousand-Year Blood War into a Windows wallpaper that responds to your cursor. A shader moves pixels from the original image without generating artwork or adding particles. On two frames, hand-drawn masks keep the character still while the surroundings move.

## What it does

- **Trace a frame.** All 230 stills come from official episode galleries. Each keeps the episode page, image address and original size.
- **Choose motion.** Static holds the frame, Live follows a camera path and Interactive follows the cursor.
- **Tune the effect.** Choose depth drift, heat shimmer, frost refraction, spirit light or rain glass. Adjust strength, depth, lighting and speed.
- **Keep icons usable.** Select one display or all displays. Clicks pass through to the desktop.
- **Rotate favourites.** Set a timer and run the library or just favourites in order or shuffled.
- **Loop a clip.** Mark 1 to 60 seconds of local video. The app links the original without copying or re-encoding it. Capture a frame as PNG.
- **Prepare a still.** Resize to 3840×2160 with Lanczos and light sharpening. Brightness, contrast and saturation changes are reversible. Originals stay untouched and the cache holds up to 60 frames.
- **Add images.** While open, the app checks the official latest gallery and RSS, Atom or JSON feeds every six hours. It scans a watched folder every 30 seconds.

## How it is used

The portable executable keeps preferences, imports and cache in a neighbouring `data` folder. Launching opens the wallpaper and picker. Closing the studio leaves the engine in the tray.

1. Ctrl+Alt+W toggles the picker. Select a thumbnail, use the heart for favourites or open the studio with the arrow.
2. Ctrl+Alt+Right advances. Ctrl+Alt+P pauses or resumes.
3. Fit full frame preserves the picture. Fill screen crops it.
4. Stop engine restores the Windows wallpaper. Quit from the tray to exit.

From source

```
npm install
npm start
npm run check  # syntax check
npm test  # unit tests
npm run smoke  # real app in an isolated profile
npm run build  # portable x64 executable
```

## Under the hood

Electron creates a frameless window per display. Each runs a WebGL fragment shader.

- Attachment: PowerShell and inline C# use user32 to attach the window to Explorer’s WorkerW behind the icons. A watcher restores it if the parent disappears.
- Motion: The shader samples the frame and mask using time, pointer position, strength, depth and light.
- Resizing: sharp with `lanczos3`
- Feeds: Node `https` and fast-xml-parser accept HTTPS on port 443 only. Downloads have size limits and at most three redirects. The parser rejects XML entities. After DNS lookup the app rejects private and local addresses.
- Power: Choose 15, 30 or 60 frames per second. Playback pauses on battery, fullscreen activity, lock and suspend.
- Tests: 15 `node --test` cases cover settings, rotation, parsing, network input and 4K export. A smoke test restores the previous desktop afterwards.

Tools and techniques · Electron, WebGL, Windows APIs, Shaders, Desktop Application

## Where it stands

Unsigned, unpublished personal Windows build 1.2.0 from September 2026. A smoke run recorded 18 checks including attachment, shader rendering, cursor response, loops and frame capture.

An update could change the undocumented Explorer surface. Only one Windows build and one display were exercised. Multi-display routing is untested on real monitors. Resizing 1200×675 stills to 4K adds no detail. H.264 MP4 and VP9 WebM are preferred. Stepping assumes 24 fps and audio stays muted.

## Availability

The source is not public.
