# DOOM experiment

Play a browser shooter or press P to watch an agent take over

Simulation · Public source · 2026

## What it is

Descent Protocol is a first-person shooter in the style of the 1993 raycasters that runs in the browser, with an autoplay agent that can play the whole campaign without you. Press `P` and it takes over: it finds its way, fights, picks up what it needs and reaches the exit.

It has no build step and no npm dependencies, and it ships no image or audio files. The engine, the three maps, the textures, the creature sprites and the sound are all written in code. It is an original game and contains no assets, data or code from any commercial title.

## What it does

- **A software raycaster.** Textured walls, a perspective floor and ceiling, flickering torchlight, sprites clipped against a depth buffer, fog and sliding doors, all drawn pixel by pixel into a canvas.
- **Four weapons, four enemies.** A sidearm, a shotgun, a chaingun and a bolt weapon with splash damage, against four enemy types that telegraph their attacks. Enemy bolts can hit other enemies.
- **Three sectors, three difficulties.** Three hand-authored maps, Foundry Gate, Slag Cathedral and The Last Furnace, each playable on three difficulty levels.
- **An agent that plays fair.** The agent fills in the same input object the keyboard produces. It cannot see through walls, it does not snap its aim, and it plans its routes with A*.
- **A priority ladder.** Heal at 45 health or less, fight what can see it, detour for items it actually needs, otherwise head for the exit, and shake itself loose when stuck. It re-plans every 90 ms.
- **Adaptive resolution.** The picture fills the window, and an automatic setting moves the internal resolution between 300 and 1000 lines to hold the frame rate.
- **Sound made in code.** Weapon reports, enemy sounds, footsteps, doors and a score that gets busier under threat are synthesised with Web Audio.
- **Minimap and settings.** A fog-of-war minimap that also draws the agent's planned path, and a settings panel for sensitivity, resolution, difficulty and volumes that is remembered in the browser.

## Run it

Play it in the browser from the link below, or run it locally with Node 20 or newer. There is nothing to install.

From source

```
git clone https://github.com/vasu-devs/DOOM_Opus5.5.git
cd DOOM_Opus5.5
npm start            # → http://localhost:8123
```

Press `P` to hand the game to the agent. To play it yourself: `W` `A` `S` `D` to move, mouse to aim, click or `Space` to fire, `1` to `4` for weapons, `Shift` to run, `E` for doors, `Tab` for the map and `O` for settings.

`npm test` runs the 69 tests and `npm run bench:agent` plays full campaigns headlessly and prints the agent's results.

## Under the hood

Nothing below `main.js` touches the DOM, and the game receives its textures, audio and logger as arguments. The whole simulation therefore runs in Node with no canvas, which is how the tests and the benchmark play full campaigns headlessly.

- Renderer: `src/render`: one ray per screen column into an `ImageData` buffer, upscaled with smoothing off; floor and ceiling are filled in one pass per row; torchlight is sampled every 16 pixels and interpolated
- World: `src/world`: tile grid, collision, line of sight, doors, a level parser and A* over the tiles with a binary heap
- Game: `src/game`: player, enemies, combat and projectiles, pickups
- Agent: `src/agent/autoplay.js`: senses, scores and plans on a 90 ms tick, and steers, strafes and dodges projectiles every frame
- Randomness: a seeded mulberry32 generator, so a run with a given seed can be repeated
- Tests: 69 tests on Node's built-in test runner, including agent tests that clear the campaign, never walk through a wall and never hold a weapon the agent cannot feed
- CI and hosting: GitHub Actions runs the tests and a six-campaign benchmark on every push to `main`, then publishes the static site to GitHub Pages

Tools and techniques · JavaScript, Canvas API, Game Development, Algorithms, Web Audio, Pathfinding

## Measured

- 69 of 69: tests passing
- 6 of 6: campaigns won by the agent
- 75.8 s: average in-game time to clear the campaign
- 94.3%: average accuracy

From the GitHub Actions run on the last commit, 22 September 2026: the test suite, then the repository's headless benchmark playing six full campaigns on different seeds with no renderer attached. Six runs is a small sample.

## What changed

- [2026-09-22 · Browser raycaster](https://github.com/vasu-devs/DOOM_Opus5.5/commit/0c4149b5a2be19d10c9a5f14b97c47e6941f8ab1)
- [2026-09-22 · Viewport and resolution changes](https://github.com/vasu-devs/DOOM_Opus5.5/commit/1a9d256b654ec912ba5dbfbb2956b6029c533c1b)

## Where it stands

Three commits, all on 22 September 2026. All three are co-authored with Claude; the commit trailers name Claude Opus 5. MIT licensed. No releases.

The campaign is three levels long. The README also records an eight-campaign benchmark (eight won, 93.4% accuracy); only the six-campaign CI run above has a log behind it.

## Links

- [Play it](https://doomslopus5-5.siddhvasudev.com)
- [Source · DOOM_Opus5.5 · MIT](https://github.com/vasu-devs/DOOM_Opus5.5)
- [Reviewed revision · 005d7f79](https://github.com/vasu-devs/DOOM_Opus5.5/commit/005d7f791bda73e88ee4d5780be3df5c37d35401)
