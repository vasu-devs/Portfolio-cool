# Bengaluru events

Catch Bengaluru events on host calendars before Luma’s city page features them

Tools · Local work · 2026

## What it is

Bengaluru events can spot a Luma event on an organiser’s calendar before the city page features it. The Python script remembers every non-personal calendar it finds in the city feed and checks it on every run, starting with the first.

## What it does

- **Stay local.** Events from host calendars need Bengaluru or Bangalore in the name or address.
- **Scan upcoming dates.** A Markdown table lists upcoming events in date order with start times in IST, hosts and links.
- **Check availability.** Notes show attendance, approval requirements and whether places are nearly full, sold out or on a waitlist.
- **Spot tech events.** Words such as AI, agents, hack, build, founders, research and mixer earn a star.
- **Keep unfamiliar names.** Only a short list of matches such as dance, open mic, art walk and poker hides events. Unstarred events can still appear.
- **Get alerts.** New entries carry a NEW mark. Up to five desktop notifications show time, host and link, with one summary for the rest.
- **Catch failures.** A failed run or empty city feed triggers an urgent alert. A failed host appears below the table while other calendars continue.

## How it is used

Use Python 3 on a Linux desktop with `notify-send`. No pip packages are needed.

```
python3 events.py              # refresh and notify
python3 events.py --selftest   # check filters offline
```

The first notification gives the total tracked. Open `events.md` for the full table.

## Under the hood

About 160 lines of standard-library Python rewrite `events.md` on each run.

- Feed: Luma’s unofficial web API needs no key. A cursor fetches pages of 50 until the feed ends.
- History: `state.json` pairs each event ID with its first sighting and keeps the host calendars.
- Schedule: A systemd user timer runs every three hours and catches up after a missed run.
- Self-test: Checks cover exclusions, stars, city matching and UTC to IST conversion.

## Where it stands

Personal script from December 2026, unpublished and unpackaged. The city is hard-coded. Stars depend entirely on title keywords. A change to Luma’s undocumented endpoint could stop the script, which is designed to alert you on failure.

## Availability

The source is not public.
