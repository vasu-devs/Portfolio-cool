# EstimateIO

Guess an object’s size, then compare it with the correct outline

Learning · Public source · 2026

## What it is

EstimateIO is a browser game for practising your sense of size. Each round puts an unknown object or length next to something familiar, such as a doorway, a sheet of A4 paper or a bank card, and you resize, stretch or place it until it looks right. Then it shows the correct size over your guess.

It has three modes, five rounds to a run, no timer and no account. It is a web app in React and TypeScript, and the only thing it stores is your best score, in the browser.

## What it does

- **Size it up.** Resize one object against another whose size you are told: a rhinoceros beside an elephant, a phone beside a sheet of A4, a city bus beside a basketball court.
- **Make a measure.** Stretch a bar to a stated length beside a reference. The six lengths are 1 centimetre, 6 inches, 60 inches, 1 metre, 10 metres and 100 feet.
- **Find its place.** Drop an object onto a logarithmic size line that runs from 1 cm to 100 m. Each equal section is ten times bigger than the one before.
- **Pinch, drag or use the keys.** Pinch the object with two fingers or drag it upward to grow it. Plus and minus buttons and the arrow keys do the same job without a pointer.
- **A reveal you can compare.** After you lock in a guess, the correct size is drawn as a green silhouette over an orange silhouette of your guess, on the same baseline. Beside it you get the accuracy, the points, how far off you were and in which direction, a comparison to remember and, where there is one, a link to the source of the measurement.
- **Scoring that treats double and half alike.** Accuracy is the smaller of guess ÷ actual and actual ÷ guess. Points are 1,000 × accuracy², rounded, so a guess twice too big and a guess half the size both score 250. A run is out of 5,000.
- **Units, hints, sound and a best score.** Switch between cm/m and in/ft at any time. A hint says whether the target is bigger or smaller than the reference. Sound is off by default and is three synthesised notes on each reveal. Guesses of 80% or better in a row count as a streak.
- **Tools for a browser agent.** If the browser offers the proposed `document.modelContext` API, the page registers two tools: `read_estimation_round`, which describes the current challenge without the answer, and `submit_size_estimate`, which locks in a guess in centimetres and returns the score.

## How it is used

1. Pick a mode with the tabs: Size it up, Make a measure or Find its place. Changing mode starts a new run.
2. Read the prompt and the note under the stage, which says exactly which dimension is being compared.
3. Pinch or drag the object, or use the buttons or arrow keys, then press “Lock in my guess”.
4. Look at the reveal, then go to the next challenge. After five you get a results list and “Play another five”, which moves on through the other challenges in that mode.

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

Every size is held in centimetres and converted only for display, at exactly 2.54 cm to the inch. The stage is one SVG with a fixed coordinate system, so a gesture means the same thing on a phone and on a wide screen. Nothing on screen is life-size: the object and its reference share one scale, and the game says so under every stage.

- Rules and content: `lib/game.ts`: 18 challenges, six per mode, with the scoring, the unit formatting, the log-line conversion and `makeDeck`, which deals five of the six each run and rotates so replays reach all of them
- Gesture: `lib/resize-gesture.ts`: a small class that tracks up to two pointers. Two fingers scale by the change in their separation, one pointer by drag distance, and the value is clamped to the round's range
- Stage: `components/interactive-stage.tsx`: the SVG stage with pointer capture, the size line, the nudge buttons and the two silhouettes
- Artwork: OpenMoji 15.1.0 illustrations under CC BY-SA 4.0, with each SVG viewBox cropped to remove empty margins; the two courts are drawn in code as dimension diagrams
- Agent tools: `lib/webmcp.ts`: feature-detects `document.modelContext` and registers the two tools with input schemas; manual play does not depend on it
- Framework: React 19 and TypeScript on Vinext with Vite, the Cloudflare Vite plugin, Tailwind CSS 4, shadcn-style components on Base UI and lucide icons
- Sound and storage: Web Audio oscillators for the tones; `localStorage` for the best score
- Checks: Node's built-in test runner. The tests cover equal scores for reciprocal errors, the 60 inches conversion, the log line being invertible, every answer lying inside its selectable range, decks with no repeats, and the gesture not jumping when a second finger lands or lifts

Tools and techniques · TypeScript, React, Game Development, Pointer Events, Web Audio, Accessibility

## Why put two objects side by side?

A guess in centimetres gives me a score. Moving the animal next to something familiar gives me a way to revise that guess. Showing the error at a common scale makes it clear whether I misjudged the size by a little or by a factor of two.

## Where it stands

Two commits, both on 7 September 2026: the first builds the game, the second replaces a size slider with direct pinch and drag. There is no release. The repository went public under the MIT licence on 22 December 2026.

It is small: 18 challenges in all. The animal sizes are chosen adult examples, not averages, and the doorway and the bus are stated examples of 2 m and 12 m. The README records that the two browser-agent tools were never checked in a browser that provides the API, because none was available when it was built.

## Source

- [Source · EstimateIO · MIT](https://github.com/vasu-devs/EstimateIO)
- [Reviewed revision · ce4d0144](https://github.com/vasu-devs/EstimateIO/commit/ce4d01442541d1f7b9e67456595a5228f7991cc3)
