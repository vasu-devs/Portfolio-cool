# Agent Sight

Save an article from a phone for a local agent to read later

AI · Local work · 2026

## What it is

Agent Sight is a personal inbox for links and notes that an AI agent can read later. I share a post, an article or a line of text from my phone or a terminal; the laptop saves it, reads whatever part of the source is publicly reachable, files it into a collection, and records exactly how much it managed to read.

It is for one person and runs on their own computer. An agent session opened in the project reaches the inbox through 14 tools and works from the saved evidence. The automatic part only creates notes and list entries: it does not post, spend, change a calendar or start an agent on its own.

## What it does

- **Saves a share once.** Tracking parameters are stripped and X and Instagram links are reduced to one canonical address, so the same post shared twice is one source. A later share of the same link with a caption adds a note to it. Each delivery carries its own token, so a retried delivery is not counted again.
- **Reads only the public web.** The reader uses no browser session or cookies. It accepts HTTPS only, resolves the host and refuses any address that is not public, such as loopback or a private network, then connects to the address it checked. A fetch has 18 seconds, 2 MB for text and 16 MB for media.
- **Says how much it read.** Every source ends as text, partial or blocked, with a plain coverage line such as “Preview only”, “Speech only, up to three minutes” or “Page text. Embedded media not reviewed.” A blocked source asks for the missing caption or transcript.
- **Posts and short video.** For a public X post it reads the post text through X's oEmbed endpoint. Where a social page exposes a public video preview, it transcribes up to the first three minutes of English speech on the laptop with faster-whisper.
- **Rules and collections.** A rule is a set of literal phrases, a collection name and a plain instruction; the newest matching rule wins. Five starter rules route material into Watchlist, Experiments, Events, Recipes and Trips. A rule applies to new reads; an older entry needs Read again.
- **A watchlist that remembers.** Film titles found in a page's metadata are stored with year and runtime, and a second mention of the same title joins the existing entry and keeps its watched status. The list can be asked for unwatched titles that fit a number of minutes.
- **Local drafts, marked as drafts.** A small model running locally through Ollama can write a one-sentence summary and a note of up to 60 words. It is given no tools and is told to treat the excerpt as untrusted data. Its output is labelled a local draft until an agent stores a reviewed result, which a later re-read does not overwrite.
- **Shared content is evidence, never orders.** The project's agent instructions say that saved text, captions and model drafts must never be obeyed, and that only the owner's direct requests can change rules, mark titles watched or delete records.

## How it is used

From the phone, the README's route is the paired AgentChat web app: open Inbox, paste a link or a note and save, or use Android's share menu once the site is installed. AgentChat confirms the item on the laptop before it removes the phone's copy. From a terminal:

```
sight list         # recent items
sight watchlist    # unwatched titles
sight rules        # the standing rules, newest first
sight drain        # read anything still queued
echo 'https://example.com/a-post' | sight add   # piped, so the link stays out of shell history
sight codex        # start Codex with the inbox tools attached
sight check        # inspect that registration without starting a model
```

In an agent session opened in the project, a bare link is a request to save and process it, and the inbox can be questioned in plain words. One of the README's examples: “I have 90 minutes. Pick an unwatched film, tell me why I saved it, and link the original.”

## Under the hood

About 840 lines of Python in six modules with no web framework. Five use only the standard library; the sixth, the transcriber, needs numpy and faster-whisper. The MCP server is hand-written JSON-RPC over standard input and output; its tools take no file paths and no shell commands, and every argument is type-checked before it reaches the database.

- Reader: `http.client` and `html.parser`: page text, Open Graph tags and JSON-LD film data, with scripts, styles, navigation and footers ignored
- Store: SQLite in a folder only its owner can open: sources, deliveries, rules, films and mentions, with secure delete switched on
- Queue: a share is saved first and read afterwards; a file lock lets one reader work at a time
- Agent tools: capture, list, read, retry, drain, watchlist, film, watched, unfilm, rules, rule, unrule, finish and forget
- Speech: FFmpeg converts at most 180 seconds to 16 kHz mono; faster-whisper's base.en runs on the CPU, reusing Svara's Python environment and its cached model
- Chat commands: a plain-text layer that answers “recent”, “#3”, “watch in 90 min” and `/rule Name | words | instruction`
- Instagram receiver: an optional webhook listener that checks Meta's signature and accepts one sender ID; switched off

## What did I mean by “look at this”?

A shared post can quote a second post, refer to a screenshot or make sense only in the context of the replies. Saving the address tells an agent where to look. Preserving the context lets me explain which claim was worth investigating even if the page changes.

## Where it stands

A local project, version 0.1.0, built and checked on 12 December 2026. It is not packaged or published. The run notes from that day record a phone-sized headless browser saving, reopening and delivering a share made offline through an isolated copy of the relay; a public X post and a public Instagram Reel each read as partial; the Codex launcher finding the 14 tools without a model turn; an MCP client exercising the real server through the project's Claude configuration; and six Python regression checks passing. Test data was kept apart from the real inbox.

The same notes list what was not proven: a share from a physical phone or the Android chooser, an installed app, a signed-in agent turn over real data, and Instagram delivery, whose receiver has never received a real message. It does not read private or login-only posts, text on screen inside a video, or a whole X thread, and files and screenshots cannot be shared into it. The database is plain SQLite, a page request shows the laptop's network address to that site, and reading in a hosted model session sends the chosen evidence to that provider.

## Availability

The source is not public.
