# Digital Twin

Build a shareable HTML skills profile from local development activity

AI · Local work · 2026

## What it is

Digital Twin turns signs of day-to-day development work into a single HTML skills profile you can share. It tracks languages, libraries and tools in the background and gives each project a hash such as `project-3fa2c81d` in place of its name or path.

The Python package needs no dependencies. Data stays local in JSON by default. You can opt into a daily digest using local Ollama or Claude.

## What it does

- **Follow commits.** In folders you choose, the collector reads new commit subjects and the languages of changed files without reading source code.
- **Track adoption.** It counts recent edits by extension and adds new libraries from `requirements.txt`, `package.json` and `Cargo.toml` to the timeline.
- **Count tools.** Only the first word of a shell history line counts, and only if it matches one of 66 developer tools. Arguments aren’t stored.
- **Sample windows.** Every 20 seconds a keyword filter selects technical window titles. Titles containing private terms are discarded.
- **Filter before saving.** Known secret patterns become `[SECRET]`. The filter masks emails and IP addresses, strips the OS username and replaces listed private terms with `[REDACTED]`.
- **Remove a term.** `twin redact "Term"` adds a private term and rewrites the event log and context to remove it.
- **Read the profile.** The page combines skills, technical reading topics and tool use with a timeline of what you built, solved and learned.
- **Summarise a day.** The optional digest turns recent filtered events into a short first-person paragraph.

## How it is used

Use Python 3.9 or later on Windows, Linux or macOS. After installation, choose folders and private terms and enter a starting profile.

```
twin init                # set up the profile
twin start               # run for this session
twin install-service     # optional start at logon
twin status              # check activity
twin scan                # scan now
twin show                # render and open
twin log -n 50           # read filtered events
twin redact "TermHere"   # forget a term
twin stop
```

Share the HTML file on its own. The Claude option reads `ANTHROPIC_API_KEY` from the environment without storing it.

## Under the hood

Every 10 minutes the loop reloads settings, scans development activity and renders the page again. It produces at most one digest per calendar day.

- Filters: `privacy.py` checks nine secret patterns, including tokens, JWTs, private keys, password assignments and credentials in URLs.
- Collectors: `collectors/dev_activity.py` uses `git log`, `git show --name-only`, modification times, manifests and shell history.
- Windows in focus: `collectors/window_titles.py` uses Win32 through `ctypes`, Linux `xdotool` or `swaymsg`, and macOS `osascript` for the frontmost app name.
- Storage: Events append to `events.jsonl`. The aggregate `context.json` holds up to 2,000 timeline entries and 1,500 topics.
- Rendering: `render.py` turns the context into HTML.
- Service: Windows scheduled task, Linux systemd user unit or macOS launchd agent
- Digest: `llm.py` uses `urllib` for Ollama’s `/api/generate` or the Anthropic Messages API.

## Where it stands

Local version 0.1.0 from June 2026, with no repository. The only test is a smoke script covering filtering, storage, rendering and one scan.

Unusual secrets and unlisted private names can slip through. The counter skips filenames suggesting contracts, credentials, invoices and similar material. Linux window titles are available only on X11 and sway.

## Availability

The source is not public.
