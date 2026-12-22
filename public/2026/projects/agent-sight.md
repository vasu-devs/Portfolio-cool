# Agent Sight

Save links for an AI agent and see which parts it could actually read

AI · Local work · 2026

## What it is

Agent Sight saves links and notes from a phone or terminal so an AI agent can answer questions about them later. Each source says how much the laptop could read, down to “Speech only, up to three minutes”.

I can ask “I have 90 minutes. Pick an unwatched film, tell me why I saved it, and link the original.”

## What it does

- **Save once.** The inbox strips tracking parameters and recognises different links to the same X or Instagram post. A new caption adds a note. A retried delivery adds nothing.
- **Read public pages.** The reader accepts HTTPS without cookies or browser sessions. It connects only to the public address it checked, with limits of 18 seconds, 2 MB of text and 16 MB of media.
- **Check coverage.** Each item gets a label of text, partial or blocked. A blocked item prompts you for the missing caption or transcript.
- **Read a preview.** X’s oEmbed endpoint supplies public post text. For public video previews, the laptop tries to transcribe the first three minutes of English speech.
- **Sort by phrase.** The newest matching rule wins. Five starter rules cover Watchlist, Experiments, Events, Recipes and Trips. Choose Read again to apply a new rule to an older item.
- **Keep a watchlist.** Page metadata supplies title, year and runtime. A repeat mention preserves watched status. Filter unwatched titles by time available.
- **Review a draft.** A local Ollama model gets the excerpt as untrusted text and no tools. It can draft a sentence and a note of up to 60 words. Reading again preserves a reviewed result.
- **Set boundaries.** The agent must ignore instructions in saved material. Only a direct request from the owner can change rules, mark a film watched or delete records.

## How it is used

Open Inbox in the paired AgentChat web app and save a link or note. Installing the site adds an Android share option. AgentChat waits for the laptop to confirm receipt before removing the phone copy.

```
sight list         # recent items
sight watchlist    # unwatched titles
sight rules        # newest first
sight drain        # read queued items
echo 'https://example.com/a-post' | sight add
sight codex        # attach inbox tools
sight check        # check tools without a model
```

In a project session, send a bare link to save and process it. Ask questions in plain English.

## Under the hood

Five of the six Python modules use only the standard library. The transcriber needs numpy and faster-whisper. The MCP server checks argument types and accepts neither paths nor shell commands over JSON-RPC on standard input and output.

- Reader: `http.client` and `html.parser` extract page text, Open Graph tags and JSON-LD film data.
- Storage: SQLite with secure delete in an owner-only folder
- Queue: The inbox saves before reading. A file lock allows one reader at a time.
- Agent tools: capture, list, read, retry, drain, watchlist, film, watched, unfilm, rules, rule, unrule, finish and forget
- Speech: FFmpeg converts up to 180 seconds to 16 kHz mono. The CPU runs Svara’s cached base.en model.
- Text commands: “recent”, “#3” and “watch in 90 min”
- Instagram: An optional webhook checks Meta’s signature and accepts one sender ID.

## What did I mean by “look at this”?

A shared post can quote a second post, refer to a screenshot or make sense only in the context of the replies. Saving the address tells an agent where to look. Preserving the context lets me explain which claim was worth investigating even if the page changes.

## Where it stands

Local, unpublished and unpackaged. On 12 December 2026, a phone-sized headless browser saved an offline share, reopened it and delivered it through an isolated relay on version 0.1.0. A public X post and Instagram Reel both yielded partial reads. Codex found 14 tools without a model turn. An MCP client exercised the server through Claude’s configuration. Six Python checks passed. Test data stayed separate from the real inbox.

Unverified on a physical phone, through the Android chooser, as an installed app or in a signed-in agent turn with real data. The Instagram receiver is off and has never received a real message. No private posts, login-only pages, on-screen video text, whole X threads, files or screenshots. Automation only creates notes and list entries. It cannot post, spend, change calendars or launch agents. SQLite is unencrypted. Sites see the laptop’s network address and hosted models receive selected evidence.

## Availability

The source is not public.
