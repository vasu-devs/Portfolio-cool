# Forge

Map imports and carry lessons between Claude Code sessions

AI · Public source · 2026

## What it is

Forge gives Claude Code 16 skills for taking a change from the first look at unfamiliar code through review and release. It also watches for lessons worth carrying into the next session. A rule about a particular project stays with that project.

Six open projects inspired the skills. `CREDITS.md` lists them. The scripts and wording are original.

## What it does

- **Follow a change.** Skills hand off from understand through brainstorm, architect, plan, tdd, debug, review, verify and ship.
- **Set stopping points.** Brainstorm calls for an approved written spec. The testing skill requires a failing test first, and debugging calls for a root cause and a design review after three failed fixes.
- **Extract lessons.** After 8 new Edit, Write or Bash actions, `claude -p` looks for pairs of triggers and actions.
- **Filter suggestions.** Short, generic lessons and scores below 0.6 drop out. Global lessons also face checks for paths, filenames and versions. Each pass keeps up to four project and three global lessons.
- **Start a session.** By default Forge loads the 12 highest-confidence project lessons and 15 global ones.
- **Trace dependencies.** After each turn `graph.js` reparses imports where size or modification time changed. Explore cycles, unused files and the reach of a proposed edit.
- **Recall a chat.** Run `npm install` in `memory` to index summaries and up to six memories per session. `forge:recall` returns matches with `claude --resume <id>`. The profile refreshes every three indexed sessions by default.
- **Switch off hooks.** `FORGE_AUTOLEARN=off` stops lesson extraction, `FORGE_GRAPH=off` stops mapping and `FORGE_AUTOINDEX=off` stops indexing and its separate model calls.

## Run it

Use Claude Code 2.1 or newer, Node.js on your `PATH` and a signed-in `claude` CLI. Learning and optional indexing both use your plan.

1. Install the plugin in Claude Code.
2. Run `/reload-plugins` or restart. Check `claude plugin list`.
3. Let skills trigger by phase or call `/forge:debug` directly.

Install

```
/plugin marketplace add vasu-devs/Forge
/plugin install forge@forge
```

Manual `forge-store` and `forge-mem` commands assume a clone in the skills folder. Raise `FORGE_LEARN_EVERY` for fewer calls. `FORGE_LEARN_MODEL` defaults to Claude Haiku 4.5.

## Under the hood

Four Node hooks store data in `forge-data` and exit cleanly on error. An environment flag prevents the learner from triggering itself. Only recall needs a dependency, `@huggingface/transformers`, for local embeddings with `Xenova/all-MiniLM-L6-v2`.

- PostToolUse: `log-tool-use.js` appends one JSON line per Edit, Write or Bash: the file path, or the command cut to 200 characters
- Stop: `stop-autolearn.js` starts `graph.js update` and, once enough actions have built up, `distill.js`. Both run detached
- Distiller: `distill.js` sends the last 50 transcript messages to `claude -p`, parses the JSON reply and applies the gate in `lib.js`
- SessionStart: `inject-instincts.js` injects the profile, the code map snapshot, global lessons and project instincts
- SessionEnd: `session-index.js` indexes the finished session, only if the memory add-on is installed
- Code map: `graph.js` extracts imports by regular expression for JS, TS, Python, C, C++, Ruby and Rust. It resolves tsconfig aliases, detects cycles with Tarjan’s algorithm and writes updates atomically.
- Memory add-on: `memory/forge-mem.mjs` and `lib-mem.mjs`: JSONL files, cosine similarity, and a score that mixes recency, importance and relevance
- Skills: 16 `SKILL.md` files under `skills/`

Languages in the public source · JavaScript

## What changed

- [2026-06-06 · Skills and memory](https://github.com/vasu-devs/Forge/commit/1be832cd5c89f7e95b0e1b41a4a4a7526a708fff)
- [2026-06-06 · Self-updating graph](https://github.com/vasu-devs/Forge/commit/47bb02c52fa1d8912c96ff4aab1f19c2d3bd00c2)
- [2026-06-07 · Safer graph writes](https://github.com/vasu-devs/Forge/commit/b14d4e27b3a59c61c4ec2aadd8800946aa2757c0)

## Where it stands

Version 2.1.0, MIT licensed, with 27 commits on 6 June 2026 and one on 7 June. No tagged releases or affiliation with Anthropic.

The map follows static imports only. It misses dynamic dispatch and workspace imports in monorepos. Go, Java, Kotlin, PHP, C# and Swift appear without edges. The log contains raw commands and paths. Anonymisation can miss details, so check `LESSONS.md` before sharing.

## Source

- [Source · Forge · MIT](https://github.com/vasu-devs/Forge)
- [Reviewed revision · b14d4e27](https://github.com/vasu-devs/Forge/commit/b14d4e27b3a59c61c4ec2aadd8800946aa2757c0)
