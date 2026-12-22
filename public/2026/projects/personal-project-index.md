# Personal project index

Pick up a project where you left off using commits, chats and unfinished ideas

Tools · Local work · 2026

## What it is

My personal project index brings commits, coding-agent chats and unfinished ideas together on a local page to help me pick up a project again. Click a stranded idea to see when it first appeared and, where recorded, why work stopped.

## What it does

- **Scan the year.** Projects appear most recent first. Each row marks working days across 12 months. Active, Paused and Dormant change at 14 and 60 days.
- **Check the last 12 weeks.** See days since the last change and warnings for uncommitted work, unpushed commits, missing GitHub backups, open pull requests and unchecked tasks.
- **Read by phase.** Dated chapters group event counts, screenshots and the original events from that period.
- **Trace an idea.** A graph marks ideas built, in progress, pending, stranded or dropped. Open a node for its source and see how long pending plans have waited.
- **Compare chats.** Bars share a timeline. Open a chat to compare the first and last requests, the agent’s stopping point and changed files.
- **Look deeper.** Expand monthly activity, releases, issues, languages, frequently changed files, scripts, dependencies, notes and documents.
- **Filter credentials.** The scan skips suspected dotenv and key files, replaces common credential patterns with [redacted] and strips login details from remote addresses.

## How it is used

Run the script and open `index.html` directly from disk. No server is needed. Rerun to refresh.

```
python3 build.py
```

Each project gets a chronological history in `story-input/`. An agent saves chapters and an idea graph in `stories/` for the next build. Facts, charts and timelines work without a story.

## Under the hood

Python collects the history. The browser loads each project’s details only when you open it.

- Scan: `build.py` uses the standard library to scan six projects at a time, walking each folder once.
- History: `git` supplies commits, line counts, branches and tags. `gh` supplies pull requests, issues and releases.
- Chats: The script reads the agent’s SQLite store in read-only mode alongside project memory notes.
- Data: `data/index.js` lists projects and `data/<id>.js` holds each report.
- Page: Plain JavaScript uses the address hash for navigation and inline SVG and CSS for charts.
- Markdown: marked and DOMPurify render and clean text. If the CDN fails, the page shows escaped text.

## Where it stands

Personal tool from December 2026, unpublished and unpackaged. Fixed scan folders and local image and folder links tie it to the machine that built it. The script has no tests.

AI-generated chapters and graphs are summaries. Check them against the original commits and chats alongside them.

## Availability

The source is not public.
