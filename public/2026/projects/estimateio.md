# EstimateIO

Resize a rhino beside an elephant and see how far your guess missed

Learning · Public source · 2026

## What it is

EstimateIO tests your eye for size by asking you to fit a phone beside a sheet of A4 or a rhinoceros beside an elephant. Lock in a guess and the correct outline appears in green over your orange one.

Guess twice the size or half of it and you get the same 250 points. Five untimed rounds are worth up to 5,000. You need no account and the browser keeps only your best score.

## What it does

- **Size it up.** Resize an object beside a reference of known size, such as a city bus beside a basketball court.
- **Make a measure.** Stretch a bar to 1 centimetre, 6 inches, 60 inches, 1 metre, 10 metres or 100 feet.
- **Find its place.** Drop an object on a line from 1 cm to 100 m. Each equal interval multiplies the size by ten.
- **Adjust a guess.** Pinch with two fingers, drag upwards to grow, or use plus, minus and the arrow keys.
- **Read the reveal.** Both outlines share a baseline. See your error and its direction, a comparison and a measurement source where available.
- **Score a round.** Divide the smaller size by the larger for accuracy. Square it, multiply by 1,000 and round. Consecutive guesses of 80% or better form a streak.
- **Get a hint.** Ask which object is larger. Switch between cm/m and in/ft anytime. Optional sound plays three notes per reveal.
- **Let an agent play.** `read_estimation_round` describes the challenge without the answer. `submit_size_estimate` locks in centimetres and returns the score.

## How it is used

1. Pick a mode. Switching tabs starts a fresh run.
2. Check the dimension under the stage, resize or place the object and press “Lock in my guess”.
3. After five reveals, review the results and choose “Play another five” to reach more challenges.

For development, with Node 22.13 or later

```
npm install
npm run dev
npm run build
node --experimental-strip-types --test tests/game.test.mjs
npx tsc --noEmit
npm run lint
```

## Under the hood

The game stores centimetres and converts at 2.54 cm per inch for display. Objects share a scale on a fixed SVG stage, so gestures work across screen sizes. Nothing is life-size.

- Deck: `lib/game.ts` handles scoring, units and the logarithmic line. `makeDeck` rotates through six challenges per mode, dealing five without repeats.
- Gesture: `lib/resize-gesture.ts` uses finger separation or drag distance and clamps the guess to the round’s range.
- Stage: `components/interactive-stage.tsx` handles pointer capture, the line, buttons and outlines.
- Art: OpenMoji 15.1.0 under CC BY-SA 4.0, cropped to remove margins. Code draws both courts as diagrams.
- Agent tools: `lib/webmcp.ts` registers input schemas only when `document.modelContext` exists. Manual play works independently.
- Interface: React 19 and TypeScript on Vinext with Vite, Cloudflare Vite plugin, Tailwind CSS 4, shadcn-style Base UI components and lucide icons
- Sound and storage: Web Audio oscillators and `localStorage`
- Checks: Node tests cover reciprocal errors, 60 inches, reversible line positions, reachable answers, unique draws and changes in finger count.

Tools and techniques · TypeScript, React, Game Development, Pointer Events, Web Audio, Accessibility

## Why put two objects side by side?

A guess in centimetres gives me a score. Moving the animal next to something familiar gives me a way to revise that guess. Showing the error at a common scale makes it clear whether I misjudged the size by a little or by a factor of two.

## Where it stands

Two commits on 7 September 2026. The second replaced a slider with pinch and drag. Public under MIT since 22 December 2026. No release.

Only 18 challenges. Animals are individual adult examples, not averages. The example doorway measures 2 m and the bus 12 m. Neither agent tool was checked in a compatible browser because none was available during development.

## Source

- [Source · EstimateIO · MIT](https://github.com/vasu-devs/EstimateIO)
- [Reviewed revision · ce4d0144](https://github.com/vasu-devs/EstimateIO/commit/ce4d01442541d1f7b9e67456595a5228f7991cc3)
