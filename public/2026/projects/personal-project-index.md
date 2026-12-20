# Personal project index

Local browser for project histories

Tools · Local work · 2026

## What it is

Personal project index is a local web page that lists my personal project folders and opens a full history for each one. A Python script scans the folders, git, GitHub and my saved coding-agent chats, and writes the data the page reads.

It is for picking a project back up: the report says where it stands, what was done last, what is still pending and which ideas were left behind.

## What it does

- **One list, most recent first.** Projects are grouped by when they were last touched: this week, this month, the last three months, earlier. Each row carries a 12-month line with a tick for every day of work, and a pill reading Active, Paused or Dormant at 14 and 60 days.
- **A status panel per project.** Days since the last work, a strip of the last 12 weeks, and warning chips for uncommitted files, unpushed commits, no GitHub backup, open pull requests and unchecked to-dos.
- **The story, phase by phase.** For each project the script writes one chronological text of every commit, chat, pull request, release and saved note. An AI agent turns that into dated chapters, and the page shows each chapter with its event counts, the screenshots from that period and the raw events underneath.
- **How the idea flowed.** A graph places each idea by the date it first appeared and marks it built, in progress, pending, stranded or dropped. Clicking a box shows what it was and where it is recorded. Pending plans show how many days they have been open; stranded ones show why they stopped, when that is on record.
- **Chats on one time axis.** Every agent chat is a bar on a shared timeline. Opening one shows the first ask, the last ask, where the agent left it and the files it changed.
- **Everything else, folded away.** Activity charts, a month-by-month timeline, pull requests, releases and issues, languages and folders by size, the most changed files, run scripts and dependencies from the manifests, notes about pending work and bugs, every commit, screenshots, the README and the project's other documents.
- **Keeps credentials out.** Files whose names look like dotenv or key files are never opened, text matching common key and token patterns is replaced with [redacted], and login details are stripped from remote addresses.

## How it is used

Run the build script, then open `index.html` in a browser. No server is needed: the data is written as script files, so the page works straight from disk. Run the script again at any time to refresh it.

```
python3 build.py
```

The script also writes one history file per project into `story-input/`. An agent reads that file and saves a story and an idea graph into `stories/`; the next build folds them into the page. A project with no story still gets its facts, charts and timeline.

## Under the hood

Two files do the work. The script collects and the page draws; nothing runs in between.

- `build.py`: about 420 lines of standard-library Python: one walk over each folder for sizes, languages, documents, tests, unfinished tasks and images, with six projects scanned at a time
- Git and GitHub: the `git` command for the log, line counts per commit, most changed files, branches, tags and unpushed commits; the `gh` command for pull requests, issues and releases
- Chats and notes: the coding-agent app's SQLite store, opened read-only, and the agent memory notes saved per project
- Data files: `data/index.js` for the list and one `data/<id>.js` per project, loaded only when that project is opened
- `index.html`: a single page routed by the address hash; charts are inline SVG and CSS built in plain JavaScript
- Markdown: rendered with marked and cleaned with DOMPurify from a CDN; if they fail to load the text is shown escaped

## Where it stands

A personal tool dated December 2026, not packaged or published. The folders it scans are fixed in the script, and the page links to local folders and images, so it only makes sense on the machine that built it.

The chapters and idea graphs are summaries written by an AI agent from the collected history, not records; the raw commits and chats sit beside them for checking. The script has no tests.

## Availability

The source is not public.
