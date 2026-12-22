# FishSlop

An underwater reef game in the browser

Simulation · Public source · 2026

## What it is

Fishslop is a 3D reef-keeping game that runs entirely in the browser. You pilot a small submarine through a sunken ruin, feed the fish, collect the coins they drop and spend them on new species and submarine parts.

It is an original take on the idea behind Theo's (t3.gg) one-shot “Fishslop” demo; the code, models, textures and sounds are new. No image, model or audio files ship with the game: the fish, the submarine, the reef, the textures and the audio are all generated in code at runtime.

## What it does

- **Feed, collect, grow.** Hungry fish gather in front of the sub. Fed fish drop bronze, silver, gold or pearl coins that sink to the sand, and a magnet pulls nearby coins in. Every third meal a fish grows, and bigger fish pay more.
- **Nothing dies.** A starving fish stops paying, but fish never die.
- **A dock with eight species.** Eight fish to buy, from the Glimmer tetra up to the legendary Slopfish at 2,400 coins, and four submarine upgrades: propeller, food hopper, coin magnet and sonar array. Each extra fish of the same species costs 16% more.
- **Six reef tiers.** The reef's value moves it from Tide pool up to Abyssal wonder, and each tier puts new species on sale.
- **The Veilfin.** About once a minute an invisible fish circles the basin. A sonar ping reveals it for a few seconds; drop food in its path while it shows and it leaves a pearl worth 250.
- **Day and night.** `N` switches between them. At night the corals fluoresce and the sub's headlamps take over.
- **Keyboard, mouse and touch.** `W` `A` `S` `D` to steer, `E` and `Q` to rise and dive, `Space` to feed, `F` to ping, `B` for the dock. Touch screens get a virtual stick and Rise, Dive, Boost, Ping and Feed buttons.
- **Saves itself.** Progress is written to the browser's local storage every five seconds, on every purchase and when you pause or leave. Save data is validated and clamped when it loads.

## Run it

Play it in the browser from the link below, or run it locally. It needs Node 20.19 or newer and a browser with WebGL2.

From source

```
npm install
npm run dev          # http://localhost:5173
npm run build        # typecheck + production build into dist/
npm run preview      # serve dist/ on http://localhost:4173
```

Add `?quality=low` to the address to turn off shadows and post-processing, or `?scale=0.5` to cap the render resolution. `npm test` runs the unit tests and `npm run test:e2e` runs the browser tests.

## Under the hood

The game logic contains no rendering code, so it runs in Node for the tests. The renderer reads the simulation and never changes it; sound and the interface react to typed events the simulation emits, such as `coin`, `grow`, `sonar` and `veilfin-fed`.

- Simulation: `src/core/sim.ts`: fixed 60 Hz steps, with long frames clamped to a quarter of a second
- Flocking: a uniform-grid spatial hash for neighbour lookups; each fish rescans for food every sixth step
- Rendering: Three.js, with the reef and each fish species drawn as instances; caustics, plant sway and swimming run in shaders patched onto Three's standard materials
- Picture: a bloom pass and an underwater lens pass; the render resolution moves up and down to hold the frame rate
- Audio: Web Audio synthesis from noise buffers and oscillators
- Tunables: `src/core/config.ts` holds every number: world, sub, food, fish, coins, sonar, prices and tiers
- Tests: 36 Vitest unit tests on the simulation and 8 Playwright tests that play the built game in Chromium
- Build and deploy: Vite and TypeScript; a GitHub Actions workflow type-checks, runs both test suites and publishes to GitHub Pages

Tools and techniques · TypeScript, Three.js, Game Development, Vite, Vitest, Playwright

## What changed

- [2026-09-22 · Browser reef simulation](https://github.com/vasu-devs/FishSlop_Opus5.5/commit/e7a7a2dd61b6da92f9512ccabafad13e1e9a3df4)
- [2026-09-22 · Return visits and visibility](https://github.com/vasu-devs/FishSlop_Opus5.5/commit/55de15091c789585a5d4ece952f841e6006af138)

## Where the reef comes from

The fish, coral, ruins, textures and sounds are generated from code at runtime. A missing texture sends me looking at the function that produced a surface. There’s no folder of coral photographs to replace.

## Where it stands

Three commits, all on 22 September 2026, each co-authored with Claude Opus 5.5 according to the commit trailers. No releases. An MIT licence followed on 22 December 2026.

On the last commit one of the eight browser tests failed in CI, the one that checks progress survives a reload, so GitHub Pages did not publish that commit. The linked demo is the build from the commit before it.

## Links

- [Play it](https://vasu-devs.github.io/FishSlop_Opus5.5/)
- [Source · FishSlop_Opus5.5 · MIT](https://github.com/vasu-devs/FishSlop_Opus5.5)
- [Reviewed revision · 55de1509](https://github.com/vasu-devs/FishSlop_Opus5.5/commit/55de15091c789585a5d4ece952f841e6006af138)
