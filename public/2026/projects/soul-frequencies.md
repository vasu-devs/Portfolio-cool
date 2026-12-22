# Soul Frequencies

Play 72 Bleach tracks and your own audio in a floating Windows widget

Creative · Local work · 2026

## What it is

Soul Frequencies puts 72 tracks from Bleach in a floating Windows player alongside your own music. If YouTube blocks an embedded recording, the player remembers the failure for 24 hours and tries an alternative where available.

## What it does

- **Browse the catalogue.** The original series contributes 15 openings and 30 endings. Another 13 songs come from Thousand-Year Blood War, alongside 14 soundtrack pieces. YouTube streams the catalogue without downloads or bundled audio.
- **Find a track.** Search titles, artists or aliases. Mark favourites, shuffle, repeat, seek or adjust volume.
- **Use shortcuts.** Ctrl+Alt+M toggles the widget and Ctrl+Alt+Space controls playback. If the visibility shortcut is taken, the widget tries Ctrl+Shift+M then Ctrl+Alt+Shift+M. The footer shows the assigned shortcut.
- **Add music.** The + button accepts YouTube links or copies MP3, FLAC, WAV, M4A, OGG and AAC files into local storage for offline listening.
- **Remember a source.** The last successful recording gets priority. Errors other than blocked embeds trigger a five-minute wait before retrying that source.
- **Recover playback.** If every embed fails, a separate floating YouTube player opens. Blocked autoplay prompts a click. Pausing, hiding or changing tracks cancels recovery.
- **Pin or hide.** The diamond toggles always-on-top. Closing hides the widget in the tray with controls to reopen, play, pause or quit. The packaged app can start with Windows.

## How it is used

The build targets a portable x64 Windows executable with preferences and imports in a neighbouring `data` folder.

```
npm install
npm start        # run the widget
npm run check    # syntax check
npm test         # catalogue and playback tests
npm run build    # portable x64 executable
```

1. Click a track to play. Choose All to search the full catalogue.
2. Drag the top bar to move the player.
3. For a failed stream, try Pop out player or Open on YouTube.

## Under the hood

Electron runs the interface in a sandbox with no Node access. The main process accepts only named calls from the widget’s own window.

- Window: Electron 44, a single frameless 440-pixel-wide window and electron-builder
- Local server: The page and imports use 127.0.0.1 with a random port and token. Byte ranges allow seeking.
- Audio: YouTube IFrame Player API for streams and HTML audio for imports
- Recovery: `playback.js` orders sources, tracks failures and ignores stale events. Tests use `node --test`.
- Catalogue: Tests check counts and each video ID in `assets/catalog.json`.
- Preferences: Favourites, volume, imports and source health go into temporary JSON before a rename.

## Where it stands

Version 1.2.0, September 2026. Unsigned personal Windows app, unpublished.

Catalogue playback needs internet and pauses when hidden. Only two tracks have alternate recordings. YouTube controls, adverts, regional limits and embedding rules still apply. Some videos require a click or sign-in on YouTube.

## Availability

The source is not public.
