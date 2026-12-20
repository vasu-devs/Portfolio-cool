# Me Report

Visual journal of project activity

Creative · Local work · 2026

## What it is

Me Report is a set of Python scripts that turn several weeks of my laptop's activity logs into self-contained web pages: a report of numbers, a written profile, a scrolling story and a lab of other ways to draw the same data.

It reads the log that Selflog's collector records, together with agent session files, the nightly diary's facts, and browser and shell history. The pages it writes load nothing from the network.

## What it does

- **Rebuilds time at the keyboard.** Focus rows become hands-on segments using the idle marks and a 65-second cap per row. A stretch where one window sat unchanged for three hours with no idle mark is treated as a missed idle detection and cut, and the cut is listed.
- **Sorts windows into categories.** Each segment is filed by app class and window title into a small set of categories.
- **Reads agent sessions in one pass.** A streaming scan of Claude Code and Codex session files tallies tokens per day and model, tool calls by name, prompts per day and hour, and word and phrase counts from my own prompts.
- **Tells typed prompts from automated ones.** A prompt counts as typed at this keyboard only if I was hands-on within 90 seconds of it. Long pasted briefs and prompts written by other agents or timers are skipped.
- **Finds two things at once.** The log holds one front window at a time, so overlap is measured from media playback, which is sampled on its own clock: what was in front while something was playing.
- **Checks its own shortcuts.** The fast regex scan of session files can be compared with a full JSON parse on a sample of files, and the segment logic is asserted against the nightly rollup's own figures for one day.
- **Four pages, nine looks.** One build writes the report with its charts, the profile, the story and the lab. The story is also written in nine visual themes with a bar to switch between them.
- **Fits a page inside a picture.** For a chat frame that only inlines local images, the lab's styles, markup and script are packed into the pixels of a lossless PNG. A small loader reads the pixels back and refuses to run them if the checksum differs.

## How it is used

The scripts run in order. Three of them each write a JSON file, and the build reads all three.

```
python3 extract.py          # activity log, diary facts, browser and shell history -> data.json
python3 sessions.py         # agent session files -> sessions.json
python3 sessions.py check   # compare the fast scan with a full JSON parse
python3 multi.py            # media playing behind another window -> multi.json
python3 build.py            # report, profile, story, nine looks and the lab
python3 inline_pack.py      # the lab as a PNG-packed copy for an inline frame
```

Open any of the written pages in a browser. They are single files with their data inside.

## Under the hood

Everything is Python's standard library. The sources are opened read-only, and the pages are written as single HTML files with their styles, script and data inline.

- segs.py: hands-on segments and the category rules, shared by the other scripts
- extract.py: SQLite queries on the activity log plus diary facts, a copy of the browser history and shell history, reduced to one JSON file
- sessions.py: regular expressions over raw session lines, with a full JSON parse only for prompt lines
- multi.py: joins media samples, one per player per 30 seconds, to the window that was in front
- build.py: computes every number in the text, draws the report's charts as inline SVG, and fills the story and lab templates, whose charts are drawn in the page
- The lab: the same data as a spiral, a ridgeline, an orbit, a day dial that plays, a river, a constellation and a city
- inline_pack.py: builds the PNG by hand with `zlib` and `struct`: a length, a checksum and the JSON payload as RGB pixels

## Where it stands

A one-off analysis dated early December 2026. The period, the category rules and the project labels are written into the scripts for my own logs, so it is not reusable as it stands.

The pages hold personal data and stay private; nothing is published. The report itself ends with a section on what it is built from and what the logs cannot see.

## Availability

The source is not public.
