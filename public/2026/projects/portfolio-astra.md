# Portfolio Astra

Explore an illustrated portfolio in five chapters

Creative · Source on file · 2026

## What it is

Portfolio Astra is a personal portfolio site built as a scroll-driven illustrated story. Scrolling moves the visitor through five chapters over paper-and-charcoal landscapes, with a paper aeroplane and a red thread running through them, and four interactive pieces along the way ask the visitor to do something instead of only read.

This page is about how the site is made, not what it says about me. It is a React and TypeScript app, and the repository is private.

## What it does

- **Scenes driven by the scrollbar.** Each chapter is a tall scene. How far you have scrolled through it sets the position, scale and tilt of the artwork and the aeroplane, and crossfades the blocks of text one into the next.
- **Four things to do.** A slider that unfolds the opening artwork; a question-and-answer panel that shows the excerpt each answer came from; an illustrated map with clickable locations, one per project; and a clock that plays a slower and a faster response side by side when you press start. None of them calls an AI model or uses the microphone.
- **Case studies in a side sheet.** Selecting a project opens a sheet with three tabs (the story, the decisions, the tools) and previous and next buttons that cycle through all six.
- **A résumé that prints.** A dialog shows the résumé with a “Print / save PDF” button. A second copy of the same component is kept in the page for printing only, with its own print stylesheet.
- **A motion switch.** One switch turns the scroll animation off and shows every chapter fully expanded. Visitors who ask their system for reduced motion, or whose window is 620 pixels tall or less, start in that mode.
- **Navigation that follows you.** A navigation strip lists the chapters, marks the one you are in and shows reading progress. Text that has faded out is marked `inert` and hidden from screen readers.

## How it is used

A visitor scrolls, or jumps between chapters from the chapter links. For development the README gives three commands:

```
npm install
npm run dev
npm run build
```

## Under the hood

There is no animation library. One scroll listener schedules a single `requestAnimationFrame` pass, which measures each scene and writes its progress into CSS custom properties; the stylesheets do the rest. The arithmetic sits in its own small module, which a script checks without a browser.

- Scroll maths: `app/scroll-math.ts`: `sceneProgress` turns a scene's position into a value from 0 to 1, and `beatOpacity` gives each text block a short crossfade at its edges
- Story: `app/scroll-story.tsx`: the chapters, the scene tracking, the chapter links and the motion switch, which reads the media query through `useSyncExternalStore`
- Interactions: `app/story-interactions.tsx`: the artwork slider, the evidence panel, the project map and the timed comparison, which runs on `setInterval` and `performance.now()`
- Overlays: `app/page.tsx`: the case-study sheet and the résumé dialog, using shadcn-style Sheet, Dialog and Tabs components
- Artwork: three AI-generated illustrations (two landscapes and a transparent paper aeroplane), with the exact generation prompts kept beside them in `public/story/prompts.json`. The palette is fixed in the prompts: warm white paper, charcoal, and one vermilion thread
- Type: Anton and Manrope, self-hosted as WOFF2 with their licence files
- Framework: React 19 and TypeScript on Vinext with Vite, the Cloudflare Vite plugin and Tailwind CSS 4
- Check script: `scripts/check-scroll.mjs` asserts the boundary cases of the scroll maths and, at 1,001 scroll positions, that some text is always readable and no more than two blocks are active at once

## Where it stands

Seven commits, all on 5 September 2026. The commit messages show it was rebuilt several times that day: it began as an interactive 3D résumé, became a WebGL project studio, then a graphic editorial layout, and ended as this illustrated scroll story.

The README lists what was checked (types, lint, a production build, and the scroll script) and says plainly that browser interaction and screenshot testing were not run. On small screens the illustrations move below the text. The illustrations are visual metaphors, not photographs or screenshots of the projects.

## Availability

The source is not public.
