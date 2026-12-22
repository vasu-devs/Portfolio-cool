# F2F

See how a week of logged workouts changes your next fitness plan

Tools · Local work · 2026

## What it is

F2F builds a fitness plan around your schedule, equipment and home cooking, then adjusts it from what you log on your phone. After at least five logged days, a walk you always finish can grow by five minutes. An exercise that hurt prompts a question about where it hurt.

The weekly review needs no model. Even the first plan can come from rules alone, in the same JSON format Claude uses.

## What it does

- **Build a profile.** Talk to the coach or answer a fixed questionnaire. The server checks `save_profile` values against the questions, converts units, enforces ranges and returns rejected answers to the coach.
- **Plan the week.** Fit training to equipment and pain, meals to diet and daily routines to waking, work and sleep. Plans include yoga, breathing, seasonal Ayurveda, habits, checkups and warning signs.
- **Edit the guidance.** Eight Markdown files supply recommendations and numbers. They draw on ICMR-NIN Dietary Guidelines for Indians 2024, WHO 2020 activity guidance and the Ministry of AYUSH Common Yoga Protocol. Ayurvedic routines carry evidence labels.
- **Track a day.** Tap or swipe to complete a line in Today, or undo it. Log weight and waist and follow the seven-day average. Rate movement and yoga as fine, easy, hard or pain.
- **Play a session.** Follow drawings, sets, rest countdowns, tones and a breathing guide. The player keeps the screen awake and uses timestamps so a rest still ends on time if the phone sleeps.
- **Review the week.** The rules consider completion, weight trend and ratings. Repeatedly easy exercises gain a set or two reps. Pain can trigger an easier variation or fewer sets. A reported symptom such as chest pain adds a stop-and-see-a-doctor warning.
- **Check technique.** Each of 152 gym, home and yoga movements has steps, cues, common mistakes and reasons to avoid it. A jointed figure illustrates unfamiliar movements too.
- **Work offline.** Install the PWA from the browser. If the server drops out, the last good copy opens and logs queue for later.

## How it is used

1. Answer the coach or fill in the profile.
2. Tap “Build my plan”. Model generation takes a few minutes.
3. Follow Today and press Start for guided sessions.
4. Rate each session and log weigh-ins.
5. Review the week. Rebuild after an injury, move, schedule change or stall.

From source with Node 22.18 or newer, no build step

```
npm install
npm start  # http://localhost:8787

F2F_DB=data/demo.sqlite npm run demo  # seed demo
F2F_DB=data/demo.sqlite npm start

npm run check  # type-check
npm test  # unit tests
node scripts/ui-check.mjs  # check phone UI
```

The coach uses an Anthropic API key from the environment. Without it, chat and planning can use an installed Codex command line. Rules handle planning if neither is available.

## How it works

The browser runs plain JavaScript modules. The server’s only runtime dependency is the Anthropic SDK.

- Server: `src/server.ts` serves the app and API over Node http. Node runs TypeScript directly.
- Database: Ten tables through `node:sqlite` include profile, plans, logs, feedback, reviews and messages.
- Coach: `src/coach.ts` streams Messages API responses with cached guidance and two interview tools. `src/schema.ts` defines the plan.
- Fallbacks: `src/codex.ts` runs Codex in an empty read-only folder. `src/planner.ts` applies rules.
- Review: In `src/loop.ts`, `summarize` counts activity and ratings. `adjust` returns the revised plan, changes and questions.
- Offline: `public/sw.js` tries the network before the cached shell. `public/api.js` queues writes separately in localStorage.
- Drawing: `poses.js` and `rig.js` define joints, `movements.js` describes motion and `figures.js` caches canvas sprite strips.
- Android: Capacitor 8 adds local reminders, keep-awake and back button support. Updates arrive over a private network without a new APK.
- Checks: 108 Node tests across 12 files include 53 planner tests and a shared schema check. `scripts/ui-check.mjs` visits every screen at 390 px in light and dark, checking errors, “undefined” and “NaN”.

Tools and techniques · TypeScript, Node.js, SQLite, PWA, Capacitor, AI Agent Development

## Where it stands

Local version 0.1.0, 20 to 23 October 2026. Both remote copies are empty. Only starter text and icons were committed locally. Work continued only in the second folder. Built for one person’s laptop and phone without accounts or hosting.

Fitness guidance only. No medical care, supplements, products, herbs or formulations. Tests don’t verify live model availability or advice. Android needs the server on first launch. The exact-alarm permission suits sideloading but is expected to prevent Play Store approval.

## Availability

The source is not public.
