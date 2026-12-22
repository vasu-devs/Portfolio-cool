# Fly District

Watch a simulated fruit fly inherit what the previous fly learnt

Simulation · GitHub release · 2026

## What it is

Fly District runs a fruit fly’s measured brain wiring and a simulated body in a 3D habitat in your browser. When a fly dies, its successor inherits what it learnt about steering and choosing goals, along with any lesions.

Ahmet Barış Günaydın’s webgpu-fly supplies the WebGPU brain simulation and the flybody model in MuJoCo. My seven commits in September 2026 added the habitat, senses, needs, learning, dashboard and test auction. The original history, licence and notices remain intact.

## What it does

- **Watch neurons fire.** The GPU simulates 139,255 neurons and 15,091,983 connections from FlyWire v783. Firing rates light up measured neuron positions and a matrix with one pixel per neuron.
- **Follow a life.** Over 240 habitat seconds the fly seeks food, water and shelter, carries pollen to a nursery and lays eggs. Hunger, thirst or exhaustion can cut life short.
- **Learn to turn.** Differences in neural activity between left and right guide steering. A second learner weighs needs and firing rates to choose among six goals.
- **Intervene.** Pulse or disconnect a neuron, change synaptic strength, give reinforcement or freeze learning.
- **Compare generations.** Each life leaves a journal of tasks, outcomes, weight changes and cause of death. Browser checkpoints import and export the latest 100 generations as JSON.
- **Bid for space.** Test credits buy six placements for artwork or muted cinema clips. Price decides whose artwork appears and has no bearing on what attracts the fly.

## Run it

Use current Chrome or Edge with WebGPU and hardware acceleration. Expect several hundred megabytes on first load. Speed depends on your GPU. Local setup needs Node.js 22.18 or later.

Locally

```
git clone https://github.com/vasu-devs/fly-habitat.git
cd fly-habitat
npm ci
node tools/fetch-release-assets.mjs
npm run dev
```

Open `http://127.0.0.1:4173`. The download step checks SHA-256 hashes against `release-assets.json`. No API key or remote inference required.

## Under the hood

Each cycle runs senses, brain, steering, goals, body and life rules in order. Measurements supply wiring, neuron classes and positions, meshes, joints and actuator layout. The dynamics, senses, gait, rewards, life rules and learners are models.

- Brain: `src/sim.ts` and WGSL run leaky integrate-and-fire cells for 5, 10 or 20 one-millisecond steps per cycle.
- Senses: `src/senses.ts` splits 2,276 odour receptors between left and right. A 64 × 16 retina drives the optic lobes.
- Steering: `src/steer.ts` trains a linear policy on seven bilateral features with REINFORCE.
- Goals: `src/life.ts` combines a linear Q-learner over 16 features with physiology, death and hatching.
- Body: MuJoCo runs as WebAssembly in a worker. A tripod gait and velocity assistance guide 78 actuators.
- Display: Three.js renders the habitat locally. Vercel serves static assets.
- Auction: IndexedDB stores bids and BroadcastChannel synchronises tabs.
- Assets: The build verifies the brain (126 MB), flybody (140 MB) and habitat (78 MB).

Tools and techniques · TypeScript, WebGPU, Three.js, MuJoCo, Vite, Simulation

## Measured

- 358.5 ms: per control cycle with physics in 128-step batches
- 488 ms: per cycle with a body worker, 384 ms in another run
- 13.25 ms: per neural step on the CPU, brain only

One laptop. Browser cycles used Intel integrated graphics at 1280 × 720, pace 3 and a 10 ms neural window. Synchronous physics took 528.0 ms. The worker run recorded no main-thread task over 50 ms. A separate Rust benchmark used two CPU threads for 2,000 steps with 1% of neurons stimulated.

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

The only release, models-v1 on 15 September 2026, contains model assets alone. The code uses MIT, flybody and MuJoCo use Apache 2.0, and FlyWire, MANC and the walking policy retain CC BY terms.

The connection between brain, body and world lacks biological validation. Improvement across generations isn’t guaranteed. The lineage comparison is uncontrolled. Each lineage runs in one browser and stops when the tab closes. A shared server is planned only. The auction stays on the device with no accounts, payment provider or real money. The timings don’t establish real-time performance.

## Links

- [Website](https://fly.siddhvasudev.com)
- [Test marketplace](https://fly.siddhvasudev.com/sponsor.html)
- [The original project](https://github.com/abgnydn/webgpu-fly)
- [Source · fly-habitat · MIT](https://github.com/vasu-devs/fly-habitat)
- [Reviewed revision · f8d15901](https://github.com/vasu-devs/fly-habitat/commit/f8d1590187de7afebe1dfdddeecd1ce87e3c83fd)
- [Original webgpu-fly by Ahmet Barış Günaydın](https://github.com/abgnydn/webgpu-fly)
- [Attribution and notices](https://github.com/vasu-devs/fly-habitat/blob/main/NOTICE)
