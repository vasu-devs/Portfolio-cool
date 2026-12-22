# Ori no Michi

Turn a 3D origami fold around, play it backwards and follow along on paper

Learning · Source on file · 2026

## What it is

Ori no Michi teaches origami in the browser with a 3D sheet you can turn, pause and unfold while you work on real paper. Fold-along mode waits at the start of each step until you’re ready to continue.

The name 折りの道 means “the way of folding” here. Lessons range from a first valley fold to a crane and a 30-unit sculpture.

## What it does

- **Choose a lesson.** Thirteen core lessons span four stages. Ten traditional Japanese models include a fan, a samurai helmet and a two-piece ninja star. Each step explains the purpose of the fold.
- **Watch the flap.** Eighteen lessons animate the paper. A highlighted flap, curved arrow, crease guides and alignment target show what moves and where it lands.
- **Control playback.** Every full-screen tutorial has chapters, captions, device narration, three speeds and keyboard controls. Scrub backwards to reverse a fold.
- **Study complex models.** 41 hand-authored 3D diagrams cover the crane, masu box, Sonobe unit, sculpture and design study. Separate layers and rotate the view to inspect numbered pins. The crane takes 18 steps.
- **Preview a shape.** The engine calculates folded outlines for collection cards, step strips and chapters.
- **Watch a film.** Eight narrated MP4 studies use the interactive lessons’ fold coordinates and include WebVTT captions and clickable chapters.
- **Keep your place.** Search, filter or print guides. Progress stays in browser storage without an account, database or API key. The site supports reduced motion and phone layouts.

## How it is used

Use Node.js 22.13 or later, or 22.17 or later for tests. Only the embedded expert videos need an internet connection.

```
npm ci
npm run dev        # the site, locally
npm test           # geometry and curriculum tests
npm run typecheck
npm run build
```

The films ship with the site. A normal build needs neither Python nor FFmpeg. Regenerating narration and text requires a Windows voice and fonts.

## Under the hood

The sheet begins as a square. A crease splits each affected polygon and the moving piece rotates around the crease to its reflected position. Tests check that area stays constant and edges keep their lengths during motion.

- Geometry: `lib/folding.ts` tracks layers, turns the sheet over and can pick up only the top or rearmost layers.
- Lesson data: Two points define a crease. A side and a mountain or valley flag determine the fold.
- Theatre: `lib/theater.ts` sequences chapters and beats on a GSAP timeline.
- View: Three.js draws a procedural mulberry-paper texture.
- Diagrams: `lib/workshop-scenes.ts` defines surfaces, strokes and pins for the workshops and print previews.
- App: React 19 on Vinext, Tailwind and shadcn for a Cloudflare Worker.
- Films: Node, PowerShell and Python export scenes, synthesise speech and render with Pillow and FFmpeg.

Tools and techniques · TypeScript, React, Three.js, GSAP, Python, Computational Geometry

## Which layer moves?

Two folds can have the same crease and a different result. Fold just the top flap, then imagine folding the entire stack. Being able to orbit the model and replay the movement makes the difference visible at the moment the layers separate.

## The experiment

A square folded in half takes up half the space. Every scrap of the original sheet should still be there.

### A measurement you can’t see

Start with a square two units on each side. Its area is four. Fold it along the middle and its silhouette covers only two square units. A screenshot can’t tell you whether the hidden half exists.

### Keep a ledger of faces

The folding engine cuts polygons along the crease, separates the pieces that move and rotates the flap. To audit a fold I add the unsigned area of each resulting face, even when that face is completely covered. The first fold leaves two pieces of area two.

Measure the first fold

Silhouette — 2 square units

Width 1 × height 2

All faces — 4 square units

Top face 2 + hidden face 2

### Eighty-two opportunities to lose paper

I ran the calculation after 82 authored fold steps across 18 models. The largest absolute difference from four was about 1.78 × 10⁻¹⁵ square units. That is the scale of numerical rounding in this run.

### What could still go wrong?

Stretch a sheet twice as wide and squash it to half its height. Its area stays the same. A stronger check follows edge lengths during the movement. Even then, paper can pass through itself, so layer order deserves a test of its own.

## Where it stands

The private version of 8 September 2026 included 13 lessons, diagrams and films. Browser automation failed to start for two rounds of changes that day, leaving only tests and builds. The 12 October revision added the theatre, traditional models, turn-over and layer selection. The reported test count was 91 passing. Technique drills and the five classic bases have an approved design only. Neither is built.

The hosted copy is owner-only. Rigid faces sit slightly apart for clarity. The engine omits thickness, collisions and springiness. Workshop diagrams show separate checkpoints and the eight films still use the older flat renderer.

## Availability

The source is not public.
