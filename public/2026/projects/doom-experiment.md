# DOOM experiment

Press P in a browser shooter to watch an agent plan, fight and dodge

Simulation · Public source · 2026

## What it is

Descent Protocol is a browser shooter you can hand over to an agent mid-game. Press `P` and watch its route appear on the minimap. It uses the same controls you do, can’t see through walls and has to turn to aim.

The game draws on the raycasters of 1993. Code generates every texture, creature sprite and sound. No commercial game supplied assets, data or code.

## What it does

- **Choose a sector.** Foundry Gate, Slag Cathedral and The Last Furnace are hand-built maps with three difficulty settings.
- **Watch for crossfire.** Four enemy types signal their attacks and can hit each other. Choose a sidearm, shotgun, chaingun or bolt weapon with splash damage.
- **Follow a decision.** At 45 health or less, healing comes first. Otherwise the agent fights visible threats, detours for supplies it needs or heads for the exit. It can work itself free when stuck.
- **Trace a route.** The fog-of-war minimap shows the agent’s A* path. It reconsiders the plan every 90 ms and dodges projectiles every frame.
- **Draw the scene.** A software raycaster paints textured walls, floors, ceilings, fog, torchlight and sliding doors on a canvas. A depth buffer clips sprites.
- **Adjust resolution.** Automatic mode varies the internal resolution from 300 to 1000 lines to maintain frame rate. The browser remembers settings including sensitivity, difficulty and volumes.
- **Hear danger.** Web Audio synthesises weapons, enemies, footsteps and doors. The score gets busier under threat.

## Run it

Play below or run locally with Node 20 or newer. No build step or npm dependencies.

From source

```
git clone https://github.com/vasu-devs/DOOM_Opus5.5.git
cd DOOM_Opus5.5
npm start            # → http://localhost:8123
```

Move with `W` `A` `S` `D`, aim with the mouse and fire with a click or `Space`. Use `1` to `4` for weapons, `Shift` to run, `E` for doors, `Tab` for the map and `O` for settings.

Run `npm test` for the suite or `npm run bench:agent` for headless campaigns.

## Under the hood

Only `main.js` needs the DOM. Passing textures, audio and logging into the game lets Node run whole campaigns without a canvas.

- Renderer: `src/render` casts a ray per column into `ImageData`, fills floors and ceilings by row and interpolates torchlight every 16 pixels. Upscaling leaves smoothing off.
- World: `src/world` handles tiles, collisions, doors, sight lines and A* with a binary heap.
- Combat: `src/game` handles players, enemies, projectiles and pickups.
- Agent: `src/agent/autoplay.js` separates planning from steering and strafing.
- Replay: A seeded mulberry32 generator makes runs repeatable.
- Tests: Node tests check campaign completion, wall collisions and ammunition use.
- Hosting: GitHub Actions runs tests and six campaigns on pushes to `main`. GitHub Pages hosts a static build.

Tools and techniques · JavaScript, Canvas API, Game Development, Algorithms, Web Audio, Pathfinding

## Measured

- 69 of 69: tests passing
- 6 of 6: campaigns won by the agent
- 75.8 s: average in-game time to clear the campaign
- 94.3%: average accuracy

GitHub Actions ran the tests and six campaigns with different seeds on 22 September 2026. The sample is small and excludes rendering.

## What changed

- [2026-09-22 · Browser raycaster](https://github.com/vasu-devs/DOOM_Opus5.5/commit/0c4149b5a2be19d10c9a5f14b97c47e6941f8ab1)
- [2026-09-22 · Viewport and resolution changes](https://github.com/vasu-devs/DOOM_Opus5.5/commit/1a9d256b654ec912ba5dbfbb2956b6029c533c1b)

## Where it stands

Three commits on 22 September 2026, all co-authored with Claude Opus 5. MIT licence. No releases.

The campaign lasts three levels. A separate claim of eight wins in eight campaigns at 93.4% accuracy has no recorded run to verify it.

## Links

- [Play it](https://doomslopus5-5.siddhvasudev.com)
- [Source · DOOM_Opus5.5 · MIT](https://github.com/vasu-devs/DOOM_Opus5.5)
- [Reviewed revision · 005d7f79](https://github.com/vasu-devs/DOOM_Opus5.5/commit/005d7f791bda73e88ee4d5780be3df5c37d35401)
