# Fly House

A virtual fly learns to navigate six rooms

Simulation · Local work · 2026

## What it is

Fly House is a small browser experiment in which a virtual fly called Pip lives in a six-room house and learns which activities to prefer. Only its README, a package file and an eight-line static file server are on file; the built app the server points at and the tests the package file names are not in the folder, so this page reports what the README says and nothing more.

It came before Fly District and is a different thing. The README says it does not load the MaleCNS or FlyWire connectome, and that the house, the activities and the fly's needs are all authored so the learning and damage experiments are easy to see and repeat.

## What it does

- **Chooses by need and habit.** The README describes Pip picking activities from its current needs and its learned preferences.
- **Learns from reward.** By the README, rewarding or discouraging the latest choice gives a numeric teaching signal that updates a compact reinforcement-learning policy, and learning can be frozen and resumed.
- **Damage experiment.** The README describes saving a learned brain, disconnecting a deterministic fraction of its weights with a slider, and comparing the intact and damaged policies under matched trials.
- **Controls.** The controls the README lists: click a room to suggest an activity, and use the speed buttons or pause to watch the day unfold.

## How it works

The one piece of code on file is `server.mjs`: a Node `http` server with no dependencies that serves a `dist` folder on `127.0.0.1:4173`, refuses paths outside that folder and sends `Cache-Control: no-cache`. The README's run command is `npm start`, which starts it.

Needs and room → Learned policy → Action → Reward update → Saved weights

## Where it stands

The files are dated 15 September 2026. The simulation source, the built app and the tests are not in the folder, so none of the behaviour above could be checked against code.

The README is plain about scope: this is a small, inspectable artificial model, and its dopamine signal is a number, not a biochemical simulation. Fly District, which runs a measured connectome, is a separate project and does not use this one.

## Links

- [Fly District, the later project](https://fly.siddhvasudev.com)
