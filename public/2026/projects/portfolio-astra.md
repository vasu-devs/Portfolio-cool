# Portfolio Astra

Follow a paper aeroplane through five chapters and open six project stories

Creative · Source on file · 2026

## What it is

Portfolio Astra turns a portfolio into five illustrated chapters you can explore by scrolling. A paper aeroplane follows the journey across charcoal landscapes threaded with red. Switch off motion and every chapter opens out for reading.

## What it does

- **Set the pace.** Scrolling moves, scales and tilts the artwork while passages crossfade. On small screens illustrations sit below the text.
- **Try four interactions.** Unfold the opening picture, check an answer against its excerpt, pick a project on the map or start two clocks to compare response times. None uses a microphone or calls an AI model.
- **Open a case study.** A side panel separates the story, decisions and tools. Previous and next cycle through six projects.
- **Print a résumé.** Choose “Print / save PDF” in the dialog. A print-only copy of the component has its own stylesheet.
- **Reduce motion.** Expanded reading mode starts automatically for reduced motion or windows up to 620 pixels tall.
- **Keep your place.** Navigation marks the current chapter and reading progress. Faded passages become `inert` and hidden from screen readers.

## How it is used

Scroll or jump using the chapter links. Development uses these commands.

```
npm install
npm run dev
npm run build
```

## Under the hood

One scroll listener schedules a single `requestAnimationFrame` pass to measure scenes and write progress into CSS custom properties. CSS handles the movement without an animation library.

- Scroll maths: `sceneProgress` maps position to a value from 0 to 1. `beatOpacity` fades the edges of each passage.
- Chapters: `app/scroll-story.tsx` tracks scenes and reads motion preferences through `useSyncExternalStore`.
- Timing: The clocks use `setInterval` and `performance.now()`.
- Overlays: `app/page.tsx` uses shadcn-style Sheet, Dialog and Tabs components.
- Artwork: Three AI-generated illustrations share a palette of warm paper, charcoal and vermilion. Two landscapes sit behind a transparent aeroplane.
- Type: Self-hosted Anton and Manrope in WOFF2.
- Framework: React 19 and TypeScript on Vinext with Vite, the Cloudflare Vite plugin and Tailwind CSS 4.
- Checks: `scripts/check-scroll.mjs` tests boundaries and 1,001 positions for readable text with at most two blocks active.

## Where it stands

Seven private commits on 5 September 2026 took the site from a 3D résumé through a WebGL studio and an editorial layout to this story. The illustrations are symbolic, with no project screenshots or photographs.

Checks covered types, lint, a production build and scroll maths. Browser interaction and screenshot tests were never run.

## Availability

The source is not public.
