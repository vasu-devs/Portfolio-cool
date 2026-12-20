# Bengaluru events

Follow Bengaluru events across Luma and individual host calendars

Tools · Local work · 2026

## What it is

Bengaluru events is one Python script that keeps a list of upcoming events in Bengaluru from Luma. It reads Luma's city feed and the calendar of every host it has seen there, writes a single Markdown table, and sends a desktop notification for each event it has not seen before.

It is for someone who wants one list of what is coming up in the city and a prompt when something new is added.

## What it does

- **Reads the city feed and the hosts behind it.** Each organiser calendar that appears in the city feed, personal ones aside, is remembered and read directly on that run and every later one, because a host's calendar lists an event before the city page features it. Events from those calendars are kept only when the name or address says Bengaluru or Bangalore.
- **Writes one table.** Each run rewrites a Markdown file with the start time in IST, the event, the host, a notes column and the link, sorted by date.
- **Shows how full an event is.** The notes column carries what Luma reports: how many are going, whether approval is needed, nearly full, sold out or waitlist.
- **Stars the likely tech events.** An event gets a star when its name contains a word from a short list such as AI, agents, hack, build, founders, research or mixer.
- **Hides by a deny list, not an allow list.** Only names matching a few words (dance, open mic, art walk, poker and similar) are dropped. Everything else stays, so an event with no obvious keyword in its name is not lost.
- **Notifies on new events only.** An event seen for the first time is marked NEW and raises a desktop notification with its time, host and link. At most five are sent per run, then one summary for the rest.
- **Fails where you can see it.** An empty city feed or any error raises an urgent notification. A single host calendar that fails is listed under the table and does not stop the others.

## How it is used

It needs Python 3 and nothing from pip. Notifications go through `notify-send`, so it expects a Linux desktop. On my machine a systemd user timer runs it every three hours.

```
python3 events.py              # fetch, rewrite events.md, notify about new events
python3 events.py --selftest   # check the filters and the time conversion without the network
```

Read `events.md` for the full table. The first run sends one notification with the number of events it is tracking.

## Under the hood

About 160 lines using only the standard library.

- Source: Luma's web API, which is unofficial and needs no key; pages of 50 are followed by cursor until the feed ends
- State: `state.json` holds every event id with the date it was first seen, and the host calendars found so far
- Output: `events.md`, rewritten on every run
- Notifications: `notify-send`, normal urgency for new events and critical for a failed run
- Schedule: a systemd user timer every three hours, set to catch up after a missed run
- Self-test: assertions on the deny list, the star list, the UTC to IST conversion and the city match

## Where it stands

A personal script for one city, dated December 2026. The city is fixed in the code, and it is not packaged or published.

It depends on an endpoint Luma does not document, so a change on their side stops it; the script is written to stop with a notification when that happens. The star is a word match on the event's name and nothing more.

## Availability

The source is not public.
