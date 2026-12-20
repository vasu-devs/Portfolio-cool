# F2F

Build a weekly fitness plan around meals, routines and progress

Tools · Local work · 2026

## What it is

F2F is a personal fitness companion built for one person: a phone-first web app that asks about your body, your day, your food, your health and where you live, writes a plan that fits that life, then tracks what you do and adjusts the plan each week.

A plan covers a daily routine, a training week, food built around what is cooked at home, a yoga and breathing sequence, a seasonal Ayurveda layer, habits, checkups and red flags. The README is plain that it is a guide, not a doctor: it recommends no supplements or products, and herbs and formulations are out of scope by design.

## What it does

- **Onboarding by conversation.** The first run is a chat with the coach. It saves what it learns through a `save_profile` tool, and the server checks every value against the question list: units converted, choices matched, ranges enforced, rejections sent back to the coach. Without a model connected, the same questions are asked from a set list.
- **A plan with a fixed shape.** Claude writes the plan under a strict JSON schema, so every plan has the same structure. With no model at all, a rule-based planner builds one from the knowledge base: the day fitted to your waking, working and sleeping times, training matched to your equipment and any pain, food to your diet. A test checks that both kinds of plan meet the same schema.
- **A knowledge base you can edit.** Eight Markdown files are the only source of numbers and recommendations the coach may use. They draw on the ICMR-NIN Dietary Guidelines for Indians 2024, the WHO 2020 physical activity guidelines and the Ministry of AYUSH Common Yoga Protocol, plus Ayurvedic daily and seasonal routine with evidence labels, sleep, stress, habits and exercise technique.
- **A day you tick off.** Today shows the routine by part of day. Tap or swipe a line to mark it done, with an undo. Movement and yoga ask how it felt: fine, easy, hard or pain. A quick log takes weight and waist, and progress is judged on a seven-day average.
- **A session player.** Start runs a session one exercise at a time with its drawing, a set counter, a rest countdown, a breath guide for pranayama, a tone, and the screen kept awake. Timing is worked out from timestamps, so a phone that sleeps mid-rest still keeps time.
- **A weekly review that changes the plan.** After at least five logged days the app reviews adherence, the weight trend and your ratings. A walk done every time gets five minutes longer. An exercise that hurt is swapped for an easier version, and the coach asks where it hurt. One that felt easy gains a set or two reps. A noted symptom such as chest pain puts a stop-and-see-a-doctor line in the review. These rules need no model.
- **Every movement is drawn.** A catalogue of 152 gym, home and yoga movements gives each one steps, cues, common mistakes and when to avoid it. Figures are drawn on a canvas, not photographed, and an exercise the catalogue does not know is drawn by a movement grammar on a jointed rig.
- **On the phone, with or without the server.** It installs from the browser as a PWA. When the server is out of reach, the last good copy opens and ticks and logs wait in an outbox to sync later. A thin Android shell adds real notifications for the day's lines, keep-awake in the player and the system back button.

## How it is used

1. Answer the coach's questions on first run, or fill in the profile form.
2. Tap “Build my plan”. With the model, a plan takes a few minutes to write.
3. Each day, work down Today: tick lines off, and press Start to be led through a session.
4. Rate movement and yoga as you finish them, and log weight when you weigh in.
5. Read the weekly review, and rebuild the plan when something changes: a move, an injury, a new schedule, a stall.

Run from source (Node 22.18 or newer; TypeScript runs directly, no build step)

```
npm install
npm start                                  # http://localhost:8787

F2F_DB=data/demo.sqlite npm run demo       # seed demo data; no API key needed
F2F_DB=data/demo.sqlite npm start

npm run check                              # type-check
npm test                                   # unit tests
node scripts/ui-check.mjs                  # drive the phone UI in headless Chromium
```

The coach needs an Anthropic API key in the environment. Without one, chat and plan writing can go through the Codex command line if it is installed, and failing that the rule-based planner still produces a plan.

## How it works

The server has one runtime dependency, the Anthropic SDK. Everything else is Node's standard library, and the app in the browser is plain JavaScript modules with no framework.

- Server: `src/server.ts`: Node's http module, serving the API and the static app; TypeScript executed directly by Node
- Database: SQLite through the built-in `node:sqlite` module, ten tables including profile, plans, logs, feedback, reviews and messages
- Coach: `src/coach.ts`: streamed Messages API calls with the knowledge base as a cached system prompt, the plan schema in `src/schema.ts`, and two tools for the first-run interview
- Fallbacks: `src/codex.ts` runs the Codex CLI in an empty read-only folder; `src/planner.ts` writes a plan from rules alone
- The loop: `src/loop.ts`: `summarize` turns a week of logs into counts and ratings, and `adjust` returns the changed plan with a list of changes and questions
- Offline: `public/sw.js` is network-first with a short timeout and a cached shell; writes are never cached and wait in a localStorage outbox in `public/api.js`
- Drawings: `poses.js` and `rig.js` hold joints, `movements.js` the grammar, `figures.js` the canvas renderer with sprite-strip caching, `details.js` and `objects.js` the clothing and furniture
- Android shell: Capacitor 8 with the local-notifications and keep-awake plugins; it loads the app from the server over a private network, so changes reach the phone without a new APK
- Tests: 12 files and 108 tests on Node's runner, 53 of them on the planner; `scripts/ui-check.mjs` visits every screen at 390 px in light and dark and fails on page errors or on “undefined” or “NaN” in the text

Tools and techniques · TypeScript, Node.js, SQLite, PWA, Capacitor, AI Agent Development

## Where it stands

Local work from 20 to 23 October 2026, version 0.1.0. Nothing has been pushed: both repositories are empty on GitHub, and only a README and an icon are committed locally. The first of the two folders never went past that starter; all the work is in the second.

It is built for one person, running on their own laptop and phone, with no accounts and no hosting. The README says live model availability and the advice the model writes are not verified by the tests. The Android shell schedules reminders with an exact-alarm permission that the README notes is fine for a sideloaded app but would be refused by Play Store policy, and its first launch needs the server to be reachable.

## Availability

The source is not public.
