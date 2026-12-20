# Fly District

Watch a simulated fruit fly look for food and water in a 3D world

Simulation · GitHub release · 2026

## What it is

Fly District is a browser experiment that runs a fruit fly's measured brain wiring, a simulated fly body and a small 3D world together in one tab, so you can watch the fly look for food and water, rest, lay eggs and die. It extends webgpu-fly by Ahmet Barış Günaydın, which supplies the WebGPU simulation of the FlyWire connectome and the anatomical flybody running in MuJoCo; that project's history, licence and notices are kept in the repository.

My part is the habitat built on top of it, in seven commits in September 2026: senses, bodily needs, two online learners, a lineage that hands learned weights from one lifetime to the next, the instrument dashboard, and a “district” of six sponsorable placements with a test auction. It is a simulation informed by measured data, not a digital copy of a living fly.

## What it does

- **A whole connectome, live.** All 139,255 neurons and 15,091,983 connections of the FlyWire v783 graph run as leaky integrate-and-fire cells on the GPU. Every neuron is drawn at its measured position and again as one pixel in a matrix, lit by its simulated firing rate.
- **A fly that has to survive.** Energy, hydration, rest, health and fertility drift over a lifetime of 240 habitat seconds. The fly has to reach food, water and shelter, carries pollen to a nursery and lays eggs; starvation, dehydration, exhaustion or old age end a life.
- **Two learners.** A steering policy learns which way to turn from left-right differences in neural activity. A goal readout learns which of six goals to pursue from the fly's needs and the firing rates of neuron populations.
- **Learning passed down.** At death both learners' weights, the journal and any lesions are archived and the next fly inherits them. The lineage panel compares early and late generations without calling it a controlled benchmark.
- **Experiments by hand.** Give reinforcement, freeze learning, scale synaptic strength, pulse a single neuron or disconnect it, and watch what changes.
- **Lifetime records.** Each life records its cause of death, attempted tasks, outcomes and inherited weight changes. Checkpoints autosave in the browser and export or import as JSON holding the latest 100 generations.
- **A sponsorable district.** Six placements around the habitat (food, water, sport, video, rest and a nursery) can carry a brand's artwork, or a muted video clip on the cinema screen, won in a test auction with credits that have no monetary value. Price decides who holds a placement and never enters what attracts the fly.

## Run it

Open the website in a current Chrome or Edge with WebGPU and hardware acceleration. The first load downloads several hundred megabytes of model data, and speed depends on your GPU. To run it locally you need Node.js 22.18 or later.

Locally

```
git clone https://github.com/vasu-devs/fly-habitat.git
cd fly-habitat
npm ci
node tools/fetch-release-assets.mjs
npm run dev
```

Then open `http://127.0.0.1:4173`. The fetch step downloads the model release and checks each file against the SHA-256 hashes in `release-assets.json`. No API key or remote inference service is involved.

## Under the hood

Each control cycle runs senses, brain, steering, goal choice, body and life rules in turn. The measured parts are the wiring, the neuron classes and positions, and the body's meshes, joints and actuator layout. The neuron dynamics, sensory encodings, gait, life rules, rewards and both learners are authored models.

- Brain: `src/sim.ts` and WGSL shaders on WebGPU: 5, 10 or 20 one-millisecond steps per cycle, with spike counts read back as rates
- Senses: `src/senses.ts`: odour plumes drive 2,276 olfactory receptor neurons split into left and right, and a 64 × 16 retina render drives the optic lobes
- Steering: `src/steer.ts`: a linear policy over seven bilateral features, trained with REINFORCE
- Goals and life: `src/life.ts`: a linear Q-learner over 16 features, plus physiology, death and hatching
- Body: flybody's 78 actuators in MuJoCo compiled to WebAssembly, run in a web worker with a tripod gait and velocity assistance
- Rendering: Three.js
- Marketplace: `src/market/`: an auction ledger in IndexedDB, kept in step across tabs with BroadcastChannel
- Model files: the brain (126 MB), the flybody bundle (140 MB) and the compiled habitat (78 MB) live in a GitHub release and are verified at build time
- Hosting: static files on Vercel; all computation happens in the visitor's browser

Tools and techniques · TypeScript, WebGPU, Three.js, MuJoCo, Vite, Simulation

## Measured

- 358.5 ms: per control cycle with physics in 128-step batches, down from 528.0 ms with synchronous physics
- 488 ms: per cycle in a later run after the body moved into a worker (384 ms in another run); no main-thread task over 50 ms was recorded during it
- 13.25 ms: per neural step on a laptop CPU with two threads, from the Rust benchmark over 2,000 steps: brain only, 1% of neurons stimulated

From `PERFORMANCE.md`, all on one laptop. The first two are wall-clock times per control cycle in the browser on Intel integrated graphics at 1280 × 720, pace 3 and a 10 ms neural window; they are not frame rates. The third is a separate CPU benchmark of the brain alone. The file says none of these supports a real-time claim.

## What changed

- [2026-09-15 · Body simulation moved off the interface](https://github.com/vasu-devs/fly-habitat/commit/0d758b5b91741f35ccf89aeea0ee08339c8b2c28)
- [2026-09-15 · Neural views and survival records](https://github.com/vasu-devs/fly-habitat/commit/e5669d569aa26fe866a8f1e18d465ac2a2917381)
- [2026-09-22 · District work](https://github.com/vasu-devs/fly-habitat/commit/f8d1590187de7afebe1dfdddeecd1ce87e3c83fd)

## Where the measurements end

The wiring tells me which neurons connect. It can’t tell me exactly how hungry the simulated fly should feel. The dynamics and the rules that connect the body to its surroundings are modelling choices. Changing a synapse in the simulation tells me about this model of a fly.

## The experiment

Both flies had the same hunger and thirst. One chose food. The other went straight to water.

### Where the model ends

Fly District extends Ahmet Barış Günaydın’s webgpu-fly. The habitat adds its own decision policy. I can run that policy without drawing a fly, moving a body or simulating the circuit. That boundary is what makes this experiment easy to interpret.

### Eight drinks

In each run I forced the drink action eight times. Each drink in one run earned three reward units. In the other it earned zero. I supplied zero sensory inputs to both, ended each lifetime in the same way and started the next generation without an egg. I froze learning and exploration before asking for one choice.

Change the reward for drinking

Zero — First choice · Eat

Food 1.357 / Water 0.967

+3 per drink — First choice · Drink

Food 1.357 / Water 2.872

### A reset with a memory

The learned weights immediately before and after each reset matched exactly. The body state was fresh, while the values used to rank the available actions survived. The extra reward had made drinking valuable enough to outweigh the initial preference for food.

### What this tells us

The result is a property of my software. It says nothing about whether biological offspring inherit learned behaviour. To test a different kind of inheritance I’d need to change what gets copied at the boundary between generations.

## Releases

- [models-v1 · 2026-09-15](https://github.com/vasu-devs/fly-habitat/releases/tag/models-v1)

## Where it stands

One release, models-v1, on 15 September 2026. It holds the model files and is not a version of the app. The code is MIT; flybody and MuJoCo are Apache 2.0, and the FlyWire and MANC data and the walking policy keep their CC BY terms.

The coupling of brain, body and world has not been biologically validated, and more generations do not guarantee improvement. Each browser runs its own lineage and the simulation stops when the tab closes; a shared, always-running server is planned but not connected. The marketplace is a device-local test with no accounts, no payment provider and no real money.

## Links

- [Website](https://fly.siddhvasudev.com)
- [Test marketplace](https://fly.siddhvasudev.com/sponsor.html)
- [The original project](https://github.com/abgnydn/webgpu-fly)
- [Source · fly-habitat · MIT](https://github.com/vasu-devs/fly-habitat)
- [Reviewed revision · f8d15901](https://github.com/vasu-devs/fly-habitat/commit/f8d1590187de7afebe1dfdddeecd1ce87e3c83fd)
- [Original webgpu-fly by Ahmet Barış Günaydın](https://github.com/abgnydn/webgpu-fly)
- [Attribution and notices](https://github.com/vasu-devs/fly-habitat/blob/main/NOTICE)
