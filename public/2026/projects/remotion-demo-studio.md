# Remotion Demo Studio

Cut a recorded browser tour into landscape, vertical and square product demos

Creative · Local work · 2026

## What it is

Remotion Demo Studio turns a project folder or GitHub address into a first cut of a product video. It films the running app once, then uses chapter timings to cut the recording into captioned scenes for landscape, vertical and square videos.

## What it does

- **Draft a storyboard.** The analyser extracts a name, pitch and features, estimates the stack and ranks screenshots. It looks for a brand colour in Tailwind settings, CSS variables or the web manifest.
- **Film the app.** Playwright starts a tour at 1920×1080 after network activity settles, fonts load and spinners disappear. Capture can use a development server, static build or existing address.
- **Direct a tour.** Order navigation, waits, scrolling, clicks, hovers, typing and key presses. Mark chapters where a new scene should begin.
- **Edit in JSON.** Pass a storyboard with `--props` to change the theme, music and scenes. Choose hook, statement, screen, features, stats, code, quote or outro.
- **Build a palette.** A single colour seeds an OKLCH palette. Text lightness adjusts towards an APCA contrast target with a WCAG minimum.
- **Check the cut.** `npm run check` rejects placeholder products, introductions longer than 15 seconds and emoji icons. It flags missing captions, buzzwords and copy above 238 words a minute.
- **Score the music.** The scout ranks public-domain tracks by steadiness, speed and brightness and records how much intro to skip. Code synthesises whooshes, impacts, clicks and risers.
- **Review stills.** `npm run direct` asks Claude Code to plan, film, compose, check and render, then inspect stills. A separate workflow combines four agents’ reviews into ranked fixes.

## How it is used

Use Node 18 or later. The local web app runs the same npm pipeline and streams its log at `http://localhost:4600`.

```
npm run audio        # fetch music and make effects
npm run app          # local web app
npm run autodemo -- https://github.com/owner/repo
npm run autodemo -- <path> --type=walkthrough
npm run autodemo -- <path> --url=http://localhost:3000
npm run check -- briefs/queue/<name>.json
npm run daily        # render the queue
npm run dev          # preview in Remotion Studio
```

Each dated output folder gets `landscape.mp4`, `vertical.mp4`, `square.mp4`, a poster and a manifest. The storyboard moves from the queue to the done folder.

## Under the hood

The five stages of `autodemo` exchange plain JSON. You can edit an intermediate result and repeat a stage independently.

- Render: Remotion 4 and React 19 register twelve compositions, including storyboards in 16:9, 9:16 and 1:1.
- Templates: Product demo, brand intro, kinetic typography, D3 chart, three.js scene, Lottie, GSAP timeline and transparent overlay
- Storyboard schema: Zod schemas in `src/brief/schema.ts` account for overlapping transitions when calculating start frames and duration.
- Colour: `src/theme/color.ts` uses culori and apca-w3.
- Capture: `scripts/capture.mjs` uses Playwright with Chromium or ffmpeg for desktop windows.
- Scenes: `scripts/compose.mjs` sets chapter offsets, zoom and cursor movement.
- Captions: `scripts/transcribe.mjs` runs whisper.cpp locally on narration for word-level captions.

## Where it stands

Unpublished local project from June and July 2026. Two projects yielded two finished storyboards and two recorded tours. No rendered video is stored with the project.

Automatic copy comes from the project and needs editing. If the app won’t start, capture falls back to a screenshot, mock or placeholder. Desktop capture requires Windows for ffmpeg’s gdigrab. The director needs the Claude Code command line and disables permission prompts unless you pass `--safe`.

## Availability

The source is not public.
