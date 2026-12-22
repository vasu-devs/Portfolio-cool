# MovieHelper

Look up a paused video’s cast without revealing tagged spoilers

Creative · Local work · 2026

## What it is

MovieHelper puts the cast of a film, series or anime beside a paused video, with spoilers hidden by default. It reads the title from the page, so you can still look up the cast when a protected stream gives the browser a black picture.

## What it does

- **Detect the title.** Title detectors cover Netflix, Prime Video, YouTube, Crunchyroll, Hotstar, Disney+, Max, Hulu, JioCinema and fan anime sites. Elsewhere the extension strips words like “Watch” and “Sub/Dub” from the page title. Search manually if it misses.
- **Browse the cast.** TVmaze supplies TV credits without a key. A free TMDB key adds films and fuller profiles with photos, roles, biographies, birth details and filmographies.
- **Find a voice actor.** AniList supplies portraits, voice actors and main or supporting roles without a key. Character profiles include native names, aliases, ages and descriptions.
- **Choose what to reveal.** Spoiler-safe mode removes passages tagged by the AniList community. Separate controls hide episode counts, filmographies and other appearances.
- **Who is this?.** Click a face on a paused frame. The extension crops a square from a tab screenshot and asks Gemini or Anthropic to pick from the cast or return no match.
- **Match by hand.** A nearly black crop skips the model call and opens the cast grid with an explanation. Without an AI key, compare a visible crop with the grid yourself.
- **Follow the player.** The button appears only with a video player, pulses on pause and follows fullscreen playback. The extension checks the title again when a single-page site changes videos.

## How it is used

Load the unpacked Manifest V3 extension in developer mode in Chrome, Edge or Brave. TV and anime need no account or key.

1. Pause a video and press Alt+M or click the MovieHelper button.
2. Choose Movies & TV or Anime. Open a profile from the grid or choose “Who is this?” and click a face.
3. Use the toolbar settings for an optional TMDB key for films or a Gemini or Anthropic key for identification.

## Under the hood

About 1,300 lines of plain JavaScript run without libraries or a build step. The background worker handles every API request and converts TVmaze results to TMDB’s format so both share a panel.

- Detection: `content/adapters.js` matches hostnames and finds the largest visible `<video>`.
- Panel: `content/overlay.js` isolates the panel from page styles in a closed shadow root.
- Worker: `background.js` handles TMDB, TVmaze, AniList GraphQL, screenshots and vision requests.
- Capture: `chrome.tabs.captureVisibleTab` supplies a canvas crop scaled to 448 × 448. Mean brightness below 10 out of 255 counts as black.
- Vision: Anthropic keys use the Messages API. Gemini tries three Flash models in turn, skipping retired ones.
- Permissions: `storage`, `activeTab` and five API hosts. The browser syncs keys and the spoiler setting.

Tools and techniques · JavaScript, Chrome Extension, API Integration, Technical Research, DOM Manipulation

## A face is a tempting shortcut

Hovering over an actor seems like the natural way to look them up. But displaying a protected video in a browser doesn’t mean an extension can read its pixels. Starting from the title and cast list avoids depending on access to the frame.

## Where it stands

Version 0.4.0, dated 5 July 2026. No packaged build or automated tests.

Spoiler controls hide fixed categories. Filtering characters by episode and playback position is planned only. Protected streams prevent face identification. TMDB’s free tier covers non-commercial use. TMDB neither endorses nor certifies the extension.

## Availability

The source is not public.
