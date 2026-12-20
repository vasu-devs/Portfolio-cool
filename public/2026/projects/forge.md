# Forge

Trace code dependencies and plan changes with Claude Code

AI · Public source · 2026

## What it is

Forge is a plugin for Claude Code: 16 skills that cover the phases of software work, from understanding a codebase to shipping a change, plus hooks that learn from your sessions and keep a dependency map of the repository.

The README aims it at people who juggle several skill packs and want one set instead. The skills trigger by phase and hand off to each other: understand, brainstorm, architect, plan, tdd, debug, review, verify, ship. The ideas come from six open projects credited in `CREDITS.md`; that file states the wording and scripts are original.

## What it does

- **A skill for each phase.** understand, brainstorm, architect, plan, tdd, debug, review, verify and ship form the main chain. orchestrate, eval, design-ui, principles, learn, recall and graph sit beside it. Each appears as `forge:<name>`.
- **Rules you can check.** The skills are written as hard rules. tdd: no production code without a failing test first. debug: no fix before a root cause, and after three failed fixes stop and question the design. brainstorm: no implementation until you approve a written spec.
- **Learns from your sessions.** A hook logs each Edit, Write and Bash action. After 8 new actions, a background `claude -p` call reads the recent transcript and extracts lessons as pairs: a trigger and what to do.
- **Filters what it keeps.** A lesson is dropped if its confidence is under 0.6, if it is too short, if it matches a list of platitudes or, for global lessons, if it contains a path, a file name or a version number. At most four project and three global lessons survive a run.
- **Two tiers of memory.** Project instincts load only in the repository they came from. Global lessons are anonymised, load everywhere and are also written to a readable `LESSONS.md`. At session start the highest-confidence ones are injected: 12 project and 15 global by default.
- **Live code map.** `graph.js` builds an import graph of the repository and patches it after every turn, reparsing only files whose modified time or size changed. It reports the most-imported files, modules, import cycles, dead files and what a change to one file would reach.
- **Recall of past chats, opt-in.** After one `npm install` in the `memory` folder, each finished session is summarised by a `claude -p` call and stored with a local embedding, along with up to six memories. `forge:recall` searches them and gives a `claude --resume <id>` line for each hit. A short profile of how you work is rebuilt every three indexed sessions by default.
- **Three off switches.** `FORGE_AUTOLEARN=off` stops the distiller, `FORGE_GRAPH=off` stops the code map and `FORGE_AUTOINDEX=off` stops session indexing and its model calls. Every hook script exits cleanly on error, so a failure never blocks a tool call.

## Run it

Needs Claude Code 2.1 or newer, Node.js on your `PATH` and a signed-in `claude` CLI. The background learner calls `claude -p` on your own plan, and so does session indexing if you turn on recall.

1. In Claude Code, add the marketplace and install the plugin with the two commands below.
2. Run `/reload-plugins` or restart Claude Code, then check that `claude plugin list` shows forge.
3. Work as usual. Skills trigger by phase, or call one yourself, for example `/forge:debug`.

Install

```
/plugin marketplace add vasu-devs/Forge
/plugin install forge@forge
```

The README also offers cloning the repository into your Claude Code skills folder. The manual `forge-store` and `forge-mem` commands assume that layout.

To make the learner run less often, raise `FORGE_LEARN_EVERY`. `FORGE_LEARN_MODEL` picks the model; the default is Claude Haiku 4.5.

## Under the hood

Four Claude Code hooks call small Node scripts, and everything they write stays in a `forge-data` folder inside your Claude Code config folder. The core scripts have no dependencies. The recall add-on adds one, `@huggingface/transformers`, to run the embedding model `Xenova/all-MiniLM-L6-v2`.

Scripts do the plumbing and a code gate checks what the model returns. The distiller cannot trigger itself: its child process carries an environment flag, and the Stop hook exits when it sees that flag.

- PostToolUse: `log-tool-use.js` appends one JSON line per Edit, Write or Bash: the file path, or the command cut to 200 characters
- Stop: `stop-autolearn.js` starts `graph.js update` and, once enough actions have built up, `distill.js`; both run detached
- Distiller: `distill.js` sends the last 50 transcript messages to `claude -p`, parses the JSON reply and applies the gate in `lib.js`
- SessionStart: `inject-instincts.js` injects the profile, the code map snapshot, global lessons and project instincts
- SessionEnd: `session-index.js` indexes the finished session, only if the memory add-on is installed
- Code map: `graph.js`: import extraction by regular expression for JS and TS, Python, C and C++, Ruby and Rust; tsconfig path aliases; Tarjan's algorithm for cycles; atomic writes
- Memory add-on: `memory/forge-mem.mjs` and `lib-mem.mjs`: JSONL files, cosine similarity, and a score that mixes recency, importance and relevance
- Skills: 16 `SKILL.md` files under `skills/`

Languages in the public source · JavaScript

## What changed

- [2026-06-06 · Skills and memory](https://github.com/vasu-devs/Forge/commit/1be832cd5c89f7e95b0e1b41a4a4a7526a708fff)
- [2026-06-06 · Self-updating graph](https://github.com/vasu-devs/Forge/commit/47bb02c52fa1d8912c96ff4aab1f19c2d3bd00c2)
- [2026-06-07 · Safer graph writes](https://github.com/vasu-devs/Forge/commit/b14d4e27b3a59c61c4ec2aadd8800946aa2757c0)

## Where it stands

The plugin manifest says version 2.1.0; there are no tagged releases. MIT licensed. 28 commits, 27 on 6 June 2026 and one on 7 June.

Limits the README states: the code map follows static imports only, so dynamic dispatch and monorepo workspace imports are missed, and Go, Java, Kotlin, PHP, C# and Swift files appear as nodes with no edges. Anonymising global lessons is best effort, so read `LESSONS.md` before you share it. The observation log holds raw commands and paths. The project is not affiliated with Anthropic.

## Source

- [Source · Forge · MIT](https://github.com/vasu-devs/Forge)
- [Reviewed revision · b14d4e27](https://github.com/vasu-devs/Forge/commit/b14d4e27b3a59c61c4ec2aadd8800946aa2757c0)
