# Digital Twin

A local record of technical interests and work

AI · Local work · 2026

## What it is

Digital Twin is a background program that watches the technical side of your work (commits, edited files, dependencies, tools, and the titles of technical windows) and builds one self-contained HTML page describing what you know. The page is meant to be shared as it is: a profile of skills and recent work with no employer, client or project names in it.

It is a Python package with a `twin` command and no required dependencies. Everything is stored as plain JSON in one data folder in your home directory, and nothing is sent anywhere unless you switch on an optional language-model digest.

## What it does

- **Reads commits, not code.** In the folders you choose it finds git repositories and records each new commit's subject line and the languages of the files it touched. A repository is identified only by a hash such as `project-3fa2c81d`, never by name or path.
- **Counts what you edit and adopt.** Recently modified files are counted by extension to show language exposure. Dependency manifests (`requirements.txt`, `package.json`, `Cargo.toml`) are read for library names, and newly seen ones go on the timeline as adopted.
- **Tool use without arguments.** From shell history it takes only the first word of each line and counts it if it is one of 66 known developer tools. The rest of the line is never stored.
- **Technical window titles only.** The active window title is sampled every 20 seconds. A title is kept only if it matches a list of technical keywords (editors, documentation sites, languages, frameworks); anything else is dropped without being written.
- **Scrubs before it stores.** Commit subjects and window titles pass through a filter before they are written: API-key and token shapes, JWTs, private-key blocks, `password=` style pairs and credentials in URLs become `[SECRET]`, emails and IP addresses are masked, the OS username is stripped, and any private terms you list become `[REDACTED]`.
- **Forgets on request.** `twin redact "Term"` adds a term to the private list and rewrites the stored event log and context with it removed.
- **One shareable page.** The context renders to a single HTML file with a profile, skills and technologies, a built, solved and learned timeline, technical reading topics and tool fluency.
- **Optional daily digest.** Off by default. With Ollama (local) or Claude selected, the last day's already-scrubbed events are summarised once a day into a short first-person paragraph.

## How it is used

It needs Python 3.9 or later and is written for Windows, Linux and macOS. After installing the package, setup is interactive: it asks which folders to watch, which terms are private, and for a short profile to start from.

```
twin init                # folders to watch, private terms, starting profile
twin start               # run in the background for this session
twin install-service     # optional: start at every logon
twin status              # is it running, how much has it recorded
twin scan                # run a scan now
twin show                # render the page and open it
twin log -n 50           # read the scrubbed event log
twin redact "TermHere"   # forget a term
twin stop
```

To share the result you send the one HTML file. The Claude digest reads its key from the `ANTHROPIC_API_KEY` environment variable and never stores it.

## Under the hood

A single loop runs on three rhythms: a window-title sample every 20 seconds, a development scan every 10 minutes followed by a re-render of the page, and at most one digest per calendar day. Configuration is reloaded at each scan, so edits take effect without a restart.

- Privacy layer: `privacy.py`: nine secret patterns, email and IP masks, username stripping, private terms, and the keyword allowlist for window titles
- Collectors: `collectors/dev_activity.py` (git through `git log` and `git show --name-only`, file modification times, manifests, shell history) and `collectors/window_titles.py`
- Window titles: Win32 calls through `ctypes` on Windows, `xdotool` or `swaymsg` on Linux, and on macOS `osascript`, which returns the name of the frontmost application
- Store: an append-only `events.jsonl` and an aggregated `context.json`, capped at 2,000 timeline entries and 1,500 topics
- Renderer: `render.py` writes the HTML page from the context
- Background service: a scheduled task at logon on Windows, a systemd user unit on Linux, a launchd agent on macOS
- Digest: `llm.py` calls Ollama's `/api/generate` or the Anthropic Messages API with the standard library's `urllib`

## Where it stands

Version 0.1.0, with files dated June 2026. It is a local package with no repository. The only test is a smoke script that exercises the scrubber, the store, the renderer and one scan.

The filters are pattern lists, so they catch the shapes they know: a secret in an unusual format or a private name you did not list would pass. File names that suggest contracts, credentials, invoices or similar are skipped by the file counter. Window titles are read on X11 and sway only among Linux desktops.

## Availability

The source is not public.
