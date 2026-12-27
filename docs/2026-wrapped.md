# Vasu’s 2026 Wrapped

The 67.5-second story lives at `/2026-wrapped`. The project map stays at `/2026`. Both `/2026/wrapped` and `/2026wrapped` redirect to the story. Publishing the portfolio is a separate step.

## Playing and exploring

Play the year with sound, jump to any month or step through 19 scenes. Tap the artwork during playback to pause. Use the arrows, swipe or press the left and right keys to move between scenes. Home goes to the cover, End opens the share card and Escape closes a panel. The date above the scene opens context, sources and project links. The story respects reduced motion.

The words change the scenes. Each headline breaks out of its page and does a job of its own: WRAPPED falls and drags the wall down, SHIP breaks off INTERNSHIP and sails away, a sentence curls into a clock, letters grow wings and lift the page. No two of the 18 changes work the same way. Moving one scene at a time uses the same handover in either direction. Jumping across months slides. The next scene’s buttons work as soon as it is chosen, and reduced motion changes scenes instantly. The picture fills the window behind the controls.

The computer on the cover ties the year together. In January, Vasu asks it for a screenshot through GhostSync. In December, the computer asks him to approve a command through AgentChat. In between, a job search becomes a public launch. Vasu joins a voice AI team, trains a speech model and builds a habitat for a simulated fruit fly.

- In February, step through the array in either direction.
- In May, pick a launch day or open the folder for releases, installers and download counts.
- In July, tap any word to hear the emphasis shift in “ship the release”. In August, select a version or try different stipends.
- In September, open a brief, send the simulated fruit fly home or drag a finger on PocketPad’s illustrated trackpad. Only the pointer inside the drawing moves.
- Compare Svara’s results and tap Snap in MeetEffects to dissolve the computer into dust. Bring it back, regenerate the November forest and answer the December prompt. The demos cannot record, submit applications or run commands.

**Recap** cycles through two charts and a final card. Select a month to compare GitHub contributions with projects first logged. The notes give the split across public repositories. Each coloured mark in the final ring represents one project. Select a field to browse the entries or use **Save charts** to keep both charts in one PNG. The final frame holds for 4.25 seconds and stays visible when the player stops. Download the same artwork in 16:9 (1920 × 1080) or 4:5 (1440 × 1800). The widescreen layout also supplies the 1200 × 630 social preview.

## Counting the year

| Measure | Scope |
| --- | --- |
| 109 projects | 95 personal entries and 14 others covering work and study. Includes plans and prototypes. Ten unused or reference entries from the map are excluded. |
| 94 dated entries | Month of the earliest recorded activity, which may differ from the launch date. Fifteen undated projects still count in their fields. September has 26 first records. |
| 5,152 contributions | The 2026 total on Vasu’s GitHub profile, read on 28 December. It counts commits, pull requests, reviews, issues and new repositories, public and private. GitHub reported 1,435 public commits across 38 repositories and 3,632 private contributions. The monthly bars add up to the same total. |
| Busiest hour | 2–3 am, from 784 default-branch commits across 27 public repositories through 22 December. This older sample is used for the hour only. |
| JustHireMe | The card shows all 2,298 stars, read on 28 December. The launch scene shows the stars still present on 27 December grouped by their original dates, 1,003 in three days. The first three days had 17 releases including a preview. The eight releases from July through December exclude a test preview. The 6,962 installer downloads across 94 releases include repeats. |
| Eight briefs | Time of first notes on 22 September, from 14:12 to 15:28. The interval measures when the ideas were written down. Building them took longer. |
| Svara | 35 training clips from one speaker. Mean word error rates compare the same 12 held-out clips. The July demo uses a separate synthetic benchmark clip. No personal recordings or private messages are included. |
| Open source | Four repositories made public with MIT licences and nine existing public repositories newly licensed on 22 December. Individual assets can have separate terms. |

All dates use India time. The seven fields come from the portfolio catalogue. The chart counts projects in each field, regardless of how much time each one took. Vasu began his voice AI internship in June. The story makes no claim that JustHireMe secured the role.

## Sound

Soft chords from an original Sound recording sit behind the project sounds. Clicks follow the array steps, the three launch dates, the phone trackpad and the December approval. The music pauses for the voice example and the two MeetEffects snaps. A shutter marks the share card. When playback is paused, manual actions play individual cues. Mute silences both the film and the controls.

The keyboard recordings come from the portfolio’s copy of Keyboard Soundpack #1 by unicaegames (CC0). The wood, soft impact and bell samples come from the Kenney Impact Sounds set bundled in MeetEffects (CC0). Interface sounds come from T3 Code (MIT, notice in the HTML). The exported videos carry the notice in their metadata.

In July, “Ship the release” plays once at its original pace. The last word lands as “release” lights up. The recording is the closing phrase of Svara’s public synthetic benchmark, `bench/corpus/sample-long.wav`. Tapping a word replays the phrase with extra emphasis on the selected word. The 93 waveform bars measure the sample, with 31 bars per word. The July scene is separate from the training and evaluation in October.

## Maintaining the page

The handovers live in `moves`, one entry per incoming scene, with its length and how long before the cut it starts. Chapter times and sound cues do not depend on them. `cast` paints a scene without its headline and returns the headline as separate letters, each at the exact spot where the scene prints it, so the words land without a jump. `pic` takes a snapshot of a scene, and `part` and `tri` cut or bend it. While a handover draws something itself, it names it in `baton` and the scene leaves it out. Snapshots are as large as the screen, so `keepPics` drops them when a handover ends. What the visitor picked is read with `chosen`, because on the way back it belongs to the scene being left. Draw all pieces of one snapshot before moving to the next one: switching between large canvases for every piece makes the graphics card stutter.

The static entry point is `public/2026-wrapped/index.html`. It contains the typefaces, GSAP easing functions, illustrations, public snapshot, chapter timings, interactive controls and share-card renderer. The soundtrack and social image are adjacent files. Update their ten-character SHA-256 URL suffixes whenever they change. Keep project URLs absolute so shared copies work offline and at the path without a trailing slash.

Run the Node test suites from `v3` with `node --experimental-strip-types --no-warnings --test --test-concurrency=1 src/lab/*.test.ts scripts/*.test.ts`. Verify the page in a browser from start to finish, on both narrow and wide screens. Check audio, the folder, demos, archive, both charts, mute during a manual cue and the three PNG downloads. After deployment, check the real route, redirects, social card and audio before sharing the URL.
