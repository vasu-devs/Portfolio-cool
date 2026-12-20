# Ori no Michi

Learn origami through interactive paper folds

Learning · Source on file · 2026

## What it is

Ori no Michi (折りの道, used here to mean “the way of folding”) is a personal origami school that runs in the browser. It teaches from the first valley fold up to a crane and a 30-unit modular sculpture, and most lessons are animated on a small folding engine, so you watch the actual sheet fold in 3D and can stop, turn and replay it.

It is for a beginner folding along with real paper. It needs no account, no API key and no database; progress stays in the browser.

## What it does

- **23 lessons.** Thirteen core lessons across four stages, from foundations to advanced, plus ten traditional Japanese models: cat, fox and rabbit faces, a tulip, a folding fan, a paper plane, a samurai helmet, a cicada, a whale and a two-piece ninja star. Each model carries a line of cultural context and each of its steps a line on why the fold is there.
- **Folds you can see happen.** Eighteen lessons animate on the engine with crease guides that stay visible, the moving flap highlighted, a curved arrow for the movement and a target to align to. You can orbit, zoom, replay, change speed and scrub, and unfolding plays as real reverse motion.
- **A narrated theatre.** Every lesson has a full-screen tutorial built live in the browser: chapters, a scrubber, captions, spoken narration from the device's speech engine, three speeds and keyboard control. Fold-along mode pauses at the start of each step and waits for you to finish it on paper.
- **Workshops for the hard models.** The crane, the masu box, the Sonobe unit, the 30-unit sculpture and a design study are taught with 41 hand-authored 3D step diagrams with arrows, numbered pins, camera controls and layer separation. The crane has 18 steps.
- **Previews drawn from geometry.** Collection cards, step strips and theatre chapters show the folded outline computed by the engine, not drawn icons.
- **Eight original films.** The eight original fold studies also have narrated MP4 films with WebVTT captions and clickable chapters, generated from the same fold coordinates as the interactive lessons.
- **The practical parts.** A searchable collection with filters, printable guides, read-aloud instructions, completed lessons remembered in local storage, reduced-motion support and layouts for phones.

## How it is used

It needs Node.js 22.13 or later, and 22.17 or later for the tests. The expert video embeds need an internet connection; everything else is served with the site.

```
npm ci
npm run dev        # the site, locally
npm test           # geometry and curriculum tests
npm run typecheck
npm run build
```

The films are committed, so a normal build needs neither Python nor FFmpeg. Rebuilding them is a separate set of scripts that the README says depends on a Windows voice and Windows fonts.

## Under the hood

The centre is a rigid-polygon folding engine. The sheet starts as one square face; each fold clips every affected face along the crease line and reflects the moving part, and the animation rotates that part about the crease. The tests assert that every animated fold conserves the paper's area and keeps edge lengths during motion.

- Folding engine: `lib/folding.ts`, about 290 lines: polygon clipping, layer tracking, a turn-over step, and folds that move only the top or rearmost N layers; the crease segment decides which flap a fold picks up
- Lessons: `lib/lessons.ts` and `lib/models.ts`: each step is data, a crease given by two points, a side and a mountain or valley flag
- Theatre: `lib/theater.ts` builds a script of chapters and beats per lesson, sequenced by a GSAP timeline
- 3D view: Three.js, with a procedural mulberry-paper texture
- Workshop diagrams: `lib/workshop-scenes.ts`: authored surfaces, strokes and pins, also projected for the print previews
- App: React 19 on Vinext, Tailwind and shadcn components, built for a Cloudflare Worker
- Films: Node, PowerShell and Python scripts: export scenes, synthesise narration, render with Pillow and FFmpeg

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

The first version, built on 8 September 2026, had 13 lessons, the workshop diagrams and the films. A revision dated 12 October added the theatre, the ten traditional models and the engine's turn-over and layer-count folds; this page describes that version. The repository is private. The validation notes record 91 passing tests after it. A design for technique drills and the five classic bases is written and approved but not built.

The engine models rigid faces and separates stacked layers slightly for clarity. It does not simulate paper thickness, collisions or springiness. The workshop diagrams are schematic checkpoints, not a continuous fold, and the eight MP4 films still use the earlier flat renderer. The hosted copy is private to its owner, so there is no public link. Two rounds of changes on 8 September were checked by tests and build only, because browser automation would not start.

## Availability

The source is not public.
