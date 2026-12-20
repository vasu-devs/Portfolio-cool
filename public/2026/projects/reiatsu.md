# Reiatsu

Animate a still image behind the icons on a Windows desktop

Creative · Local work · 2026

## What it is

Reiatsu is a desktop wallpaper engine for Windows that places stills from the anime Bleach: Thousand-Year Blood War behind the desktop icons and sets them in motion. The movement comes from a shader that shifts the pixels of the original frame; no artwork is generated and no particles are laid on top.

A small floating picker changes the wallpaper, and a studio window holds the library, framing, colour grading, video loops and feeds.

## What it does

- **230 stills with their sources.** The library comes from the official site's episode galleries. Every entry keeps its episode page, image address and original size, and a set is marked as favourites.
- **Static, live and interactive.** Static shows the frame as it is. Live moves it along an automatic camera path. Interactive follows the cursor.
- **Five motion styles.** Depth drift, heat shimmer, frost refraction, spirit light and rain glass, with sliders for strength, depth, lighting and speed. Two frames have hand-drawn masks that hold the character still while the surroundings move.
- **Sits behind the icons.** The wallpaper attaches to the Windows desktop on every display or a chosen one, and clicks pass through it to the desktop.
- **Rotates on its own.** Wallpapers change on a timer, in order or shuffled, optionally from favourites only.
- **Video loops and frame capture.** Open a local video, mark a range of 1 to 60 seconds and add it as a muted loop; the file is linked, not copied or re-encoded. A single frame can be captured as a PNG.
- **Prepares frames for 4K.** On demand, a still is resized to 3840×2160 with Lanczos resampling and light sharpening, with reversible brightness, contrast and saturation. The originals are never changed, and the cache keeps at most 60 prepared frames.
- **Feeds and folders.** New stills can come from the official latest-episode gallery, from RSS, Atom or JSON image feeds, or from a watched local folder. Feeds sync every six hours while the app is open; the folder is scanned every 30 seconds.

## How it is used

It is built as a portable Windows executable with a `data` folder beside it for preferences, imports and the cache. Starting it puts up the wallpaper and the floating picker; closing the studio leaves the engine running in the tray.

1. Ctrl+Alt+W shows or hides the picker. Click a thumbnail to apply it; the heart filters favourites and the arrow opens the studio.
2. Ctrl+Alt+Right moves to the next wallpaper and Ctrl+Alt+P pauses or resumes.
3. Fit full frame keeps the whole picture; Fill screen crops it to the display.
4. Stop engine brings back the normal Windows wallpaper. Quit in the tray menu exits completely.

From source

```
npm install
npm start
npm run check    # syntax check
npm test         # unit tests
npm run smoke    # drives the real app in an isolated profile
npm run build    # portable x64 executable
```

## Under the hood

An Electron app with one frameless window per display, parented into the Windows desktop by a native helper. Each wallpaper window draws the frame through a WebGL fragment shader.

- Desktop attachment: a PowerShell script with inline C# that calls user32 to find Explorer's WorkerW window behind the icons and re-parent the wallpaper into it; a watcher reapplies the wallpaper if that parent disappears
- Motion: one fragment shader that samples the frame texture and a protection-mask texture, with uniforms for time, cursor position, strength, depth and light
- Image preparation: sharp, with the `lanczos3` kernel
- Feeds: Node's `https` with fast-xml-parser; HTTPS on port 443 only, private and local addresses refused after DNS lookup, at most three redirects, size limits on every download, XML entities rejected
- Power: 15, 30 or 60 frames per second; pauses on battery, when a fullscreen app is in front, on lock and on suspend
- Tests: 15 unit tests under `node --test` for settings, rotation, feed parsing, network input checks and the 4K export; a smoke test that attaches a real wallpaper, checks rendering and video loops, then restores the previous desktop

Tools and techniques · Electron, WebGL, Windows APIs, Shaders, Desktop Application

## Where it stands

Version 1.2.0, dated September 2026. An unsigned personal build for Windows, not published. A smoke-test record on file from that month lists 18 checks, among them desktop attachment, shader rendering, cursor response, loop playback and frame capture.

The README sets out the limits. Attachment relies on an undocumented Explorer surface that a Windows update can change. It was exercised on one Windows build with one display; routing to several displays is written but was never tried on real monitors. The stills are 1200×675, so the 4K version is a resize and adds no detail. H.264 MP4 and VP9 WebM are the recommended video formats, frame stepping assumes 24 fps, and video audio stays muted.

## Availability

The source is not public.
