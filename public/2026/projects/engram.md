# Engram

Start Claude Code with relevant past notes and commands to reopen the chats

AI · Source on file · 2026

## What it is

Engram brings relevant work from earlier Claude Code sessions into a new chat, with a command to reopen each conversation. By default the index gets 4,800 characters. Full notes stay on disk until needed.

I took the memory layer out of my Forge plugin and rebuilt it for version 2. Project lessons need no dependencies. Searching past sessions adds an optional local embedding model.

## What it does

- **Learn a rule.** After 8 new Edit, Write or Bash actions, a background model extracts triggers and actions. A filter rejects platitudes and confidence scores below 0.6.
- **Scope the lesson.** Project lessons load only in their own project. Anonymised global lessons load everywhere. Each index entry includes `claude --resume <id>`.
- **Resolve overlaps.** A model compares a candidate with nearby memories and chooses to add, update, delete or do nothing. Unusable output defaults to adding it.
- **Keep the history.** Retiring a memory records when it stopped applying and what replaced it. The original stays available for review and undo.
- **Let memories fade.** Recall restores strength and importance slows decay. After retiring faded memories, Engram removes the lowest priorities from active use above 300 live entries per project.
- **Rank results.** `recall` normalises embedding similarity, BM25 keyword matches and shared code identifiers, then weights them 0.6, 0.3 and 0.1. Strength and importance adjust the order slightly.
- **Screen incoming text.** Engram strips recognised credentials before storage and drops suspected injected instructions. Consolidation can’t overwrite memories pinned with `protect`.

## How it is used

The Claude Code plugin adds `engram:learn` and `engram:recall`. Run `npm install` in `memory` for semantic search. Set `ENGRAM_AUTOLEARN=off` to disable it all. Run these commands from the plugin folder.

```
node memory/engram-mem.mjs index --all  # index chats
node memory/engram-mem.mjs recall "<query>"  # search all
node memory/engram-mem.mjs chats "<query>"  # find chats
node memory/engram-mem.mjs protect "<text>"  # pin
node memory/engram-mem.mjs forget "<text>"  # retire
node memory/engram-mem.mjs doctor  # check
node scripts/engram-store.js list  # list lessons
```

Set `ENGRAM_LEARN_EVERY`, `ENGRAM_MEM_BUDGET` and `ENGRAM_EMBED_MODEL` under `env` in Claude Code settings.

## Under the hood

Four hooks maintain a local JSONL and Markdown store. The hooks use `claude -p` for model calls and collect no telemetry.

- PostToolUse: `log-tool-use.js` records each matching action.
- Stop: `stop-autolearn.js` limits how often `distill.js` starts in the background.
- SessionStart: `inject.js` adds the profile, recall index and both kinds of lessons.
- SessionEnd: With semantic search installed, `session-index.js` indexes and consolidates the finished session.
- Storage: `store.mjs` handles validity dates, decay, BM25 and combined search. `consolidate.mjs` and `evict.mjs` manage updates and retirement.
- Embeddings: `@huggingface/transformers` runs `bge-small-en-v1.5` locally with 384 dimensions.
- Checks: `security.mjs` screens text, validates paths and protects pinned memories.

Tools and techniques · Node.js, AI Agent Development, Machine Learning, Vector Database, BM25, ONNX

## When a new memory contradicts an old one

Imagine telling an assistant that you’ve switched editors. Appending the new preference leaves two equally plausible answers to the next question. The consolidation step has to decide whether a note adds a fact, replaces one or repeats something already known.

## Where it stands

Private plugin under the MIT licence, version 0.2.0, first dated 25 June 2026. No public install. Pipeline tests use a mock embedder and stubbed model call, with no model download or token spend. Global anonymisation is imperfect. Review lessons before sharing.

Local work on 12 December 2026 added nightly review. A correction or tool failure repeated in two sessions prompts a proposed lesson with source lines. Only lessons I approve load at startup, with version history and undo. Review defaults to a local model. Optional subscription mode sends short screened excerpts that may still contain sensitive information.

## Links

- [Forge, the plugin it came from](https://github.com/vasu-devs/Forge)
