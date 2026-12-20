# Engram

Bring relevant notes from earlier Claude Code sessions into a new one

AI · Source on file · 2026

## What it is

Engram is a plugin that gives Claude Code a memory across sessions. It records what happened in past sessions on your own machine and puts the relevant part back into context when the next session starts, so you do not have to ask for it.

It is the memory layer of my Forge plugin, taken out into its own plugin and rebuilt as version 2. It has two tiers: lessons about how to work in a repository, which need no dependencies, and an opt-in searchable memory of past sessions that uses a local embedding model.

## What it does

- **Recalls without being asked.** At session start a hook injects a short, relevance-ranked index of past-session knowledge for the current project, capped at 4,800 characters by default. Each line carries the `claude --resume <id>` command for the chat it came from, and the full text goes into a separate file read on demand.
- **Learns lessons from your work.** A hook logs each Edit, Write and Bash action. After 8 new actions a background model call extracts lessons as a trigger and an action, and drops any below a 0.6 confidence floor or caught by a platitude filter. Project lessons load only in that repository; anonymised global lessons load everywhere.
- **Merges instead of piling up.** A new memory is compared with its nearest neighbours and a model chooses one of four operations: add, update, delete or do nothing. If the model returns nothing usable the memory is added, so no candidate is silently lost.
- **Never hard-deletes.** A superseded memory is marked with the time it stopped being valid and the memory that replaced it. It stays in the store, so a change can be audited and undone.
- **Forgets gradually.** Each memory has a strength that decays from the last time it was used and is topped up when it is recalled. Higher importance means slower decay. A forgetting pass retires decayed memories, and when a project holds more than 300 live ones it retires the lowest-priority ones too.
- **Searches three ways at once.** `recall` blends embedding similarity, BM25 keyword match and overlap of code identifiers, weighted 0.6, 0.3 and 0.1 after each is normalised. Strength and importance only nudge the order.
- **Treats memory as untrusted.** Credentials are redacted before anything is written, text that looks like an injected instruction is dropped, project memories never surface in another project, and a memory you pin with `protect` cannot be overwritten by consolidation.

## How it is used

It installs as a Claude Code plugin with two skills, `engram:learn` and `engram:recall`. The lessons tier works straight away; the semantic tier needs one `npm install` in the `memory` folder for the local embedder. Everything can be switched off with `ENGRAM_AUTOLEARN=off`. From the plugin folder:

```
node memory/engram-mem.mjs index --all          # read finished transcripts into the store
node memory/engram-mem.mjs recall "<query>"       # search every project, with resume links
node memory/engram-mem.mjs chats "<query>"        # find a past chat to reopen
node memory/engram-mem.mjs protect "<text>"       # pin a memory
node memory/engram-mem.mjs forget "<text>"        # retire matching memories
node memory/engram-mem.mjs doctor                # health check
node scripts/engram-store.js list               # the lessons tier, no dependencies
```

Settings such as `ENGRAM_LEARN_EVERY`, `ENGRAM_MEM_BUDGET` and `ENGRAM_EMBED_MODEL` go under `env` in Claude Code's settings file.

## Under the hood

Four Claude Code hooks drive it, and the store is plain JSONL and Markdown in a local data folder. The README says the hooks send nothing off the machine except their own `claude -p` calls, and there is no telemetry.

- PostToolUse hook: `log-tool-use.js` writes one line per Edit, Write or Bash to an observations file
- Stop hook: `stop-autolearn.js`, throttled, may start the detached distiller in `distill.js`
- SessionStart hook: `inject.js` adds the profile, the recall index, global lessons and project lessons
- SessionEnd hook: `session-index.js` indexes and consolidates the finished session when the semantic tier is installed
- Store: `store.mjs`: the record schema with validity dates, the decay formula, a hand-written BM25 and the blended search
- Consolidation and eviction: `consolidate.mjs` and `evict.mjs`
- Embeddings: `bge-small-en-v1.5`, 384 dimensions, run locally through `@huggingface/transformers`, the only dependency
- Security: `security.mjs`: secret stripping, injection screening, path validation and the protected-memory gate

Tools and techniques · Node.js, AI Agent Development, Machine Learning, Vector Database, BM25, ONNX

## When a new memory contradicts an old one

Imagine telling an assistant that you’ve switched editors. Appending the new preference leaves two equally plausible answers to the next question. The consolidation step has to decide whether a note adds a fact, replaces one or repeats something already known.

## Where it stands

The first version is dated 25 June 2026, with the plugin at version 0.2.0 under the MIT licence. The repository is private, so there is nothing to install from here. The test suite runs the whole pipeline with a mock embedder and a stubbed model call, without downloading a model or spending tokens.

Work dated 12 December 2026 adds a nightly review that looks for the same correction or tool failure in two separate sessions, proposes a lesson with its source lines, and makes it available at session start only after I approve it, with a version history and undo. It runs on a local model by default; an optional mode sends short screened excerpts to a subscription model instead. The README warns that anonymising global lessons is best effort and should be reviewed before sharing.

## Links

- [Forge, the plugin it came from](https://github.com/vasu-devs/Forge)
