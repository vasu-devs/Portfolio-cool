# Soul Frequencies

Play music from Bleach in a floating Windows player

Creative · Local work · 2026

## What it is

Soul Frequencies is a small floating music player for the Windows desktop, built around the music of the anime Bleach. It comes with a catalogue of 72 theme songs and soundtrack pieces that play as YouTube streams inside the widget, and it can also play your own audio files.

It stays above other windows, hides to the tray, and is shown or hidden with a global shortcut.

## What it does

- **A 72-track catalogue.** The original series' 15 openings and 30 endings, 13 songs from Thousand-Year Blood War and 14 soundtrack pieces. Each entry points to a recording on YouTube; no audio is bundled or downloaded.
- **The usual player controls.** Search by title, artist or alias, favourites, shuffle, repeat, seek and volume.
- **Shortcuts that find a free key.** Ctrl+Alt+M shows or hides the widget and Ctrl+Alt+Space plays or pauses. If another app holds a shortcut, it tries Ctrl+Shift+M and then Ctrl+Alt+Shift+M, and shows the one it got in the footer.
- **Your own music.** The + button imports MP3, FLAC, WAV, M4A, OGG or AAC files, which are copied into the app's data folder and play offline, or adds a YouTube video by link.
- **Moves on when a video will not play.** If YouTube refuses to embed a recording, the player tries the track's alternate recordings in turn. A source that worked is tried first next time, a blocked one is skipped for 24 hours, and other errors for five minutes.
- **Falls back to YouTube itself.** When every embed fails, one ordinary YouTube player opens in a separate floating window. A blocked autoplay asks for a click instead of switching source, and pausing, hiding or changing track cancels any recovery in progress.
- **Tray and pinning.** Closing the widget hides it in the tray, where a menu can show it, play or pause, or quit. A diamond in the top bar toggles always-on-top, and the packaged app can start with Windows.

## How it is used

The build script targets a portable x64 Windows executable. Preferences and imported music live in a `data` folder beside it. From the source folder:

```
npm install
npm start        # run the widget
npm run check    # syntax check
npm test         # catalogue and playback tests
npm run build    # portable x64 executable
```

1. Click a track to play it. Pick All to search the whole collection.
2. Drag the top bar to move the widget.
3. If a stream will not play inside the widget, use Pop out player or Open on YouTube.

## Under the hood

The interface is a web page inside Electron, kept apart from the system. The page is sandboxed with no Node access, and it reaches the main process through a short list of named calls that are accepted only from the widget's own window.

- Shell: Electron 44, a frameless 440-pixel-wide window, single instance, packaged with electron-builder
- Local server: the interface and imported audio are served on 127.0.0.1 only, on a random port, behind a random token in the address; audio supports byte-range requests so seeking works
- Streams: the YouTube IFrame Player API for catalogue tracks, an HTML audio element for local files
- Recovery logic: one small class in `playback.js` that orders the sources, counts failures and ignores stale player events; it has its own tests under `node --test`
- Catalogue: `assets/catalog.json`, one entry per track with its video, channel and duration; a test checks the counts and that every entry has a valid video id
- State: one JSON file for favourites, volume, imports and source health, written to a temporary file and renamed into place

## Where it stands

Version 1.2.0, dated September 2026. An unsigned personal app for Windows, not published.

YouTube's own controls, adverts, region rules and embedding restrictions still apply, and the app does not get round them; some videos need a click or a sign-in on YouTube. Catalogue tracks need an internet connection, and hiding the widget pauses YouTube playback. Only two tracks in the catalogue carry alternate recordings.

## Availability

The source is not public.
