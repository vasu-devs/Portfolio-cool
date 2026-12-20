# MovieHelper

Pause a video and look up its cast with a keyboard shortcut

Creative · Local work · 2026

## What it is

MovieHelper is a browser extension that tells you who is in what you are watching. Pause a video on any site, press Alt+M or click its button, and a panel lists the cast or characters of the title; open one for their role and background, with spoilers hidden until you ask for them.

It does not read the picture to work out the title. Protected streams hand any software a black rectangle, so the extension reads what the page itself exposes, mainly the title, and looks the cast up from public databases. Anime and TV shows work with no key or account.

## What it does

- **Works out the title.** Dedicated detectors read the title from Netflix, Prime Video, YouTube, Crunchyroll, the Hotstar, Disney+, Max, Hulu and JioCinema group, and fan anime sites. Everywhere else a generic fallback uses the page title with “Watch”, “Episode 3” and “Sub/Dub” noise stripped. A search box covers the misses.
- **Cast for films and TV.** A grid of photo, actor and character, and a person view with biography, birth details, role and filmography. TVmaze supplies TV shows with no key; adding a free TMDB key adds films and fuller data.
- **Characters for anime.** From AniList, with no key: portrait, name, voice actor, main or supporting role, and a character view with native name, aliases, age and the full description.
- **Spoiler-safe mode.** On by default. It cuts the sections the AniList community has tagged as spoilers out of character descriptions, and hides per-character episode counts, actor filmographies and a character's list of other appearances. Each stays hidden behind its own reveal button.
- **Who is this?.** Click a face on the paused video. The extension screenshots the tab, crops a square around the click and asks a vision model to pick one name from the title's cast list, then opens that profile. It needs your own Gemini or Anthropic key.
- **Knows when it cannot see.** If the crop comes back nearly black, as it does on protected streams, no model is called. The panel explains why and shows the cast grid so you can pick by hand. With no AI key the crop is shown beside the grid for the same manual match.
- **Stays out of the way.** The button appears only on pages with a real video player, pulses while the video is paused, follows the player into fullscreen and re-detects the title when a single-page site moves to another video.

## How it is used

It is a Manifest V3 extension for Chrome, Edge and Brave, loaded unpacked in developer mode. There is nothing to configure for anime and TV shows.

1. Open a page with a video and pause it.
2. Press Alt+M, or click the MovieHelper button, to open the panel. Switch between the “Movies & TV” and anime sources with its tabs.
3. Tap a face in the grid for that person or character, or press “Who is this?” and click a face on the video itself.
4. Optional keys go in the settings page behind the toolbar icon: a TMDB key for films, and a Gemini or Anthropic key for click-to-identify.

## Under the hood

Four files of plain JavaScript, about 1,300 lines in all, with no build step and no libraries. The page scripts never call an API themselves: every request goes through the background worker, which returns TVmaze results in the same shape as TMDB's so one set of interface code serves both.

- Title detection: `content/adapters.js`: one detector per site family, matched by hostname, plus the generic fallback and a helper that finds the largest visible `<video>`
- Panel: `content/overlay.js`: drawn inside a closed shadow root so the host site's CSS cannot reach it
- Background worker: `background.js`: TMDB, TVmaze and AniList (GraphQL) lookups, the tab screenshot and the vision call
- Capture: `chrome.tabs.captureVisibleTab`, then a canvas crop scaled to 448 × 448; a mean brightness under 10 out of 255 counts as a black frame
- Vision: the Anthropic Messages API when the key is an Anthropic one, otherwise Gemini, trying three Flash models in turn and skipping any that have been retired
- Permissions: `storage` and `activeTab`, plus network access to the five API hosts; keys and the spoiler setting are kept in the browser's synced extension storage

Tools and techniques · JavaScript, Chrome Extension, API Integration, Technical Research, DOM Manipulation

## A face is a tempting shortcut

Hovering over an actor seems like the natural way to look them up. But displaying a protected video in a browser doesn’t mean an extension can read its pixels. Starting from the title and cast list avoids depending on access to the frame.

## Where it stands

Version 0.4.0 by its manifest, with files dated 5 July 2026. It is loaded unpacked from its folder; there is no packaged build on file and there are no automated tests.

Spoiler-safe mode hides fixed categories of information. It does not know how far you have watched: limiting the cast to characters you have already met, by reading the playback position and episode, is on the roadmap and not built. Click-to-identify works only where the browser can capture the video, so not on protected services. TMDB's free tier is for non-commercial use, and the extension uses the TMDB API without being endorsed or certified by TMDB.

## Availability

The source is not public.
