# Fly House

A design for testing how rewards change a virtual fly’s choices

Simulation · Documented experiment · 2026

## What it is

Fly House asks whether a virtual fly called Pip would keep choosing the same activities after losing some of its learned connections. The surviving README describes the experiment. The simulation and its tests are missing.

## The proposed comparison

1. Suggest an activity by picking a room. Reward or discourage Pip’s choice, then freeze learning and save the result.
2. Disconnect a chosen fraction of the saved connections. Run the intact and altered versions under matching conditions.
3. Compare their choices. Keeping learning frozen stops a new reward from changing the behaviour during the comparison.

## How it works

The design gives Pip needs and learned preferences. A reward is a number that changes those preferences. The later Fly District project uses measured fruit fly wiring instead.

Needs and room → Learned policy → Action → Reward update → Saved weights

## Where it stands

The September 2026 folder contains a short web server and its package file. The server expects a built application in `dist`. That directory is absent, so the comparison has no verified result.

## Links

- [Fly District, the later project](https://fly.siddhvasudev.com)
