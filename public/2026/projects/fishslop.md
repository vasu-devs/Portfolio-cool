# FishSlop

Pilot a submarine, feed a reef and spend the coins your fish drop

Simulation · Public source · 2026

## What it is

Fishslop is a 3D browser game where you grow a reef by feeding fish from a submarine. Every third meal makes a fish bigger, and bigger fish drop more valuable coins.

About once a minute, an invisible fish called the Veilfin circles the basin. Ping it with sonar and you have a few seconds to drop food in its path for a pearl worth 250 coins.

## What it does

- **Follow the coins.** Hungry fish gather in front of the sub. A magnet catches nearby coins as they sink to the sand.
- **Miss a meal.** Starving fish stop dropping coins. They never die.
- **Stock the reef.** The dock sells eight species, from the Glimmer tetra to the 2,400-coin Slopfish. Each extra fish of the same species costs 16% more.
- **Unlock species.** As the reef gains value it climbs six tiers from Tide pool to Abyssal wonder.
- **Upgrade the sub.** Spend coins on the propeller, food hopper, coin magnet or sonar array.
- **Dive at night.** Press `N` to switch on the headlamps and see the corals fluoresce.
- **Take the controls.** Steer with `W` `A` `S` `D`, rise with `E` and dive with `Q`. Press `Space` to feed, `F` for sonar and `B` for the dock. Touch screens get a virtual stick and buttons.
- **Autosave.** The game writes progress to browser storage every five seconds, on purchases and when you leave.

## Run it

Play it in any browser with WebGL2. Running locally also needs Node 20.19 or newer.

From source

```
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check and build dist/
npm run preview      # serve dist/ on http://localhost:4173
```

Use `?quality=low` to disable shadows and post-processing or `?scale=0.5` to cap resolution. Run `npm test` for unit tests and `npm run test:e2e` for browser tests.

## Under the hood

The browser generates the fish, sub, reef, textures and sound at runtime. The renderer only reads the simulation, so the game logic runs in Node too. Events such as `coin` and `grow` drive sound and the interface.

- Simulation: `src/core/sim.ts` runs at 60 Hz and caps long frames at a quarter of a second.
- Flocking: A spatial hash groups neighbours by grid cell. Fish scan for food every sixth step.
- Rendering: Three.js renders the reef and fish.
- Picture: Resolution adapts to frame rate. Bloom and an underwater lens effect finish the picture.
- Audio: Web Audio builds sounds from noise buffers and oscillators.
- Settings: `src/core/config.ts` sets prices, tiers and simulation values.
- Tests: 36 Vitest simulation tests and 8 Playwright tests in Chromium
- Build: GitHub Actions checks types, runs both suites and publishes the Vite build to GitHub Pages.

Tools and techniques · TypeScript, Three.js, Game Development, Vite, Vitest, Playwright

## What changed

- [2026-09-22 · Browser reef simulation](https://github.com/vasu-devs/FishSlop_Opus5.5/commit/e7a7a2dd61b6da92f9512ccabafad13e1e9a3df4)
- [2026-09-22 · Return visits and visibility](https://github.com/vasu-devs/FishSlop_Opus5.5/commit/55de15091c789585a5d4ece952f841e6006af138)

## Where the reef comes from

The fish, coral, ruins, textures and sounds are generated from code at runtime. A missing texture sends me looking at the function that produced a surface. There’s no folder of coral photographs to replace.

## Where it stands

Inspired by Theo’s Fishslop demo, with new code, models, textures and sounds. Claude Opus 5.5 co-authored all three commits on 22 September 2026. No releases. MIT licence added on 22 December 2026.

## Links

- [Play it](https://vasu-devs.github.io/FishSlop_Opus5.5/)
- [Source · FishSlop_Opus5.5 · MIT](https://github.com/vasu-devs/FishSlop_Opus5.5)
- [Reviewed revision · 55de1509](https://github.com/vasu-devs/FishSlop_Opus5.5/commit/55de15091c789585a5d4ece952f841e6006af138)
