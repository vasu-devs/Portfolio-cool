# Me Report

Reconstruct time at the keyboard and pack the visual lab into a PNG

Creative · Local work · 2026

## What it is

Me Report turns weeks of my laptop activity into an offline report, a written profile, a scrolling story and a lab for exploring the same numbers. One version packs the entire lab into a PNG so a chat frame that accepts only local images can display it.

The activity log knows which window was in front, but only one at a time. A separate clock for media playback makes it possible to see what was in front while something played.

## What it does

- **Estimate keyboard time.** Idle marks divide focus records into active stretches. Each row contributes at most 65 seconds. Three hours in an unchanged window without an idle mark count as missed idle time. The report lists these cuts.
- **Group windows.** App class and window title determine each segment’s category.
- **Count agent activity.** One pass through Claude Code and Codex sessions counts tokens by day and model, tools by name, prompts by day and hour and phrases in my prompts.
- **Separate automation.** A prompt counts as typed only if I was active within 90 seconds. Long pasted briefs and prompts from timers or other agents are skipped.
- **Check estimates.** Compare a sample of fast scans with full JSON parsing and one day of segments with the nightly totals.
- **Switch views.** The story offers nine themes. The lab draws a spiral, ridgeline, orbit, playable day dial, river, constellation and city.
- **Unpack the picture.** A loader reads styles, markup and script back from lossless pixels and refuses to run them if the checksum differs.

## How it is used

Three scripts produce JSON inputs for the build. Run them in order.

```
python3 extract.py  # write data.json
python3 sessions.py  # write sessions.json
python3 sessions.py check  # compare with full JSON
python3 multi.py  # write multi.json
python3 build.py  # build pages and themes
python3 inline_pack.py  # pack the lab into a PNG
```

Open any page in a browser. Data, styles and scripts are embedded, with no network requests.

## Under the hood

Python’s standard library reads the sources without modifying them.

- segs.py: Shared timing and category rules
- extract.py: Joins Selflog SQLite activity with diary facts, copied browser history and shell history.
- sessions.py: Scans raw lines with regular expressions and fully parses prompt lines.
- multi.py: Matches each player’s 30-second samples to the front window.
- build.py: Calculates figures and draws inline SVG report charts. Story and lab charts render in the browser.
- inline_pack.py: Uses `zlib` and `struct` to encode a length, checksum and JSON payload as RGB pixels.

## Where it stands

One-off analysis from early December 2026. Hard-coded dates, categories and project labels tie it to my logs. The report closes with the sources and their blind spots.

All pages contain personal data and remain private and unpublished.

## Availability

The source is not public.
