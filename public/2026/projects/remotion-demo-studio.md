# Remotion Demo Studio

Turn a project folder or GitHub repository into a product demo

Creative · Local work · 2026

## What it is

Remotion Demo Studio makes a short product demo video of a software project, rendered from React code with Remotion. Point it at a project folder or a GitHub address and it reads the project, films the running app in a browser, builds a storyboard and renders landscape, vertical and square cuts.

It is for developers who want a launch teaser or a walkthrough of their own project without a video editor. The scripts do the mechanical work; the project's own docs expect a coding agent to plan the shots and rewrite the copy on top of that first cut.

## What it does

- **Reads the project.** The analyser takes the name and pitch from the manifest and README, guesses the stack, looks for a brand colour in the Tailwind config, CSS variables or web manifest, picks the best screenshot it can find and lists the README's features. The result is a draft storyboard.
- **Films the running app.** It starts the project's dev server, serves its static build or attaches to an address you give, then records a 1920×1080 browser tour with Playwright. It waits for the network to go quiet, the web fonts to load and spinners to disappear before filming.
- **Scripted tours.** A tour file is an ordered list of steps: goto, chapter, wait, dwell, scrollTo, scrollBy, click, hover, type and press. Each chapter becomes a captioned scene, so the video can show a real flow instead of a scroll down the page.
- **A video is a JSON file.** A storyboard holds a theme, music and a list of scenes of eight kinds: hook, statement, screen, features, stats, code, quote and outro. One composition renders any storyboard passed in with `--props`, so a new video needs no code change.
- **A theme from one colour.** The palette is generated in OKLCH from a single brand colour, and text lightness is nudged until it meets an APCA contrast target with a WCAG floor behind it.
- **A linter before rendering.** `npm run check` fails a storyboard that shows the placeholder app in place of the product, takes more than 15 seconds to show it, or uses emoji as icons. It warns on missing captions, text too long to read at 238 words a minute, and a list of buzzwords.
- **Music chosen by measurement.** A scout script downloads candidate public-domain tracks, measures how steady, fast and bright each one is, keeps the best per tone and records how much intro to skip. Whoosh, impact, click and riser effects are synthesised in code.
- **An agent as director.** `npm run direct` hands the whole job to the Claude Code command line, following a written sequence: study, plan, film, compose, lint, render, then look at stills. A separate workflow sends rendered stills to four reviewer agents and merges their notes into ranked fixes.

## How it is used

A Node project (Node 18 or newer) driven by npm scripts, or by a small local web app that runs the same pipeline and streams its log.

```
npm run audio                                          # once: fetch the music, generate the sound effects
npm run app                                            # the local web app, at http://localhost:4600
npm run autodemo -- https://github.com/owner/repo      # analyse, film, compose, lint and render
npm run autodemo -- <path> --type=walkthrough          # a guided tour in place of the short teaser
npm run autodemo -- <path> --url=http://localhost:3000 # film an app that is already running
npm run check -- briefs/queue/<name>.json              # lint one storyboard
npm run daily                                          # render every queued storyboard
npm run dev                                            # Remotion Studio, to preview and edit
```

Each render lands in a dated folder with `landscape.mp4`, `vertical.mp4`, `square.mp4`, a poster image and a manifest, and the storyboard moves from the queue to a done folder.

## Under the hood

The pipeline is five scripts chained by `autodemo`: analyse, capture, compose, check and render. Each writes plain JSON that the next one reads, so any stage can be redone or edited by hand.

- Rendering: Remotion 4 with React 19; twelve registered compositions, three of them the storyboard engine in 16:9, 9:16 and 1:1
- Templates: eight standalone compositions: product demo, brand intro, kinetic typography, data chart (D3), 3D scene (three.js), Lottie, GSAP timeline and a transparent overlay
- Storyboard schema: Zod types in `src/brief/schema.ts`; they also work out scene start frames and total length, allowing for transition overlaps
- Colour: `src/theme/color.ts`, built on culori and apca-w3
- Capture: `scripts/capture.mjs`: Playwright with Chromium, and ffmpeg window capture for desktop apps
- Composing: `scripts/compose.mjs` slices the one long recording into scenes with a frame offset per chapter, adding zoom and cursor moves
- Components: browser and phone mockups, zoom and pan, an animated cursor, word-by-word captions and kinetic text
- Captions from speech: `scripts/transcribe.mjs` runs whisper.cpp locally on a narration file

## Where it stands

A local project from June and July 2026, not published. On file are two finished storyboards and two recorded browser tours from two projects it was pointed at. No rendered video is kept in the folder.

The project's own notes call the fully automatic result a first cut: the copy is extracted, and when the app cannot be started the video falls back to a screenshot, a mock or a placeholder. Desktop-window capture uses ffmpeg's gdigrab input, which exists only on Windows. The director command needs the Claude Code command line and, unless `--safe` is passed, runs it with permission prompts switched off.

## Availability

The source is not public.
