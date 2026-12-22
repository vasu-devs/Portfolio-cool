# Selflog

Trace pull requests back to coding sessions and chart Linux desktop activity

Tools · Local work · 2026

## What it is

Selflog turns my Linux laptop activity and GitHub pull requests into two local web pages. A branch name or link connects a coding session to a pull request, so I can look up the work behind a change alongside its review history.

SQLite keeps the records on the laptop. The only network request is a read-only GitHub query for my pull requests.

## What it does

- **Follow focus.** Each Hyprland focus change records the app class, window title, workspace and fullscreen state. A heartbeat every 30 seconds exposes gaps in collection.
- **Record context.** The collector lists visible windows per monitor, media playback, audio streams and microphone use. It checks only timestamps to spot Claude Code and Codex sessions active in the last minute.
- **Sample the machine.** Minute readings cover battery, power, CPU load and temperature, memory, GPU, wireless network, traffic, volume, brightness and Bluetooth. JSON holds extra sensors including disk activity and memory pressure.
- **Count input.** A separate service counts keys, Backspace, clicks and scroll ticks per minute without saving individual keys. It records click positions and daily movement on a 16-pixel grid. Virtual keyboards are skipped to exclude dictation.
- **Archive activity.** A nightly job removes query strings and fragments from Brave visits and keeps only program names from shell commands. It records package changes and selected files by time, folder, extension and size without filenames.
- **Explore work.** A searchable list sits below charts of pull request size, merge time, weekly output, review, effort and languages. Activity cards explain how each finding was measured.
- **Catch gaps.** Every ten minutes a check looks for stale logs. It sends a desktop warning at most once every six hours per check and another on recovery.
- **Compress sessions.** After 30 days untouched, sessions qualify for zstd compression. Removal requires an unchanged original and a matching SHA-256 after decompression.

## How it is used

The collector runs as a systemd user service. At 04:40 a nightly timer refreshes pull requests, indexes sessions, archives logs and rebuilds both pages.

```
python3 collector.py             # collect activity
python3 collector.py mark idle   # after 3 idle minutes
python3 worklog.py fetch         # last 14 days
python3 worklog.py fetch --all   # full history
python3 worklog.py sessions      # index by branch
python3 archive.py               # archive local logs
python3 workpage.py              # work page
python3 insights.py              # activity page
python3 selfcheck.py show        # latest checks
python3 inputd.py selftest       # synthetic input
```

## How it works

The collector saves focus first. If another reading fails, it records a stable error code and continues.

- collector.py: Hyprland’s event socket, `hyprctl`, `playerctl`, `pactl`, `nmcli` and `nvidia-smi`
- inputd.py: The root service has read-only input access and no network or home folder access.
- archive.py: Reads a temporary Brave history copy, fish and zsh history and pacman logs.
- worklog.py: GitHub GraphQL queries through `gh` cover a quarter at a time because search stops at 1,000 results. Regular expressions index compressed sessions too.
- workpage.py: Joins sessions to pull requests in a self-contained page.
- insights.py: Draws bar charts as inline SVG.
- selfcheck.py: Checks latest rows, page ages and timers, then writes JSON.
- compress_sessions.py: `zstd -10 --long=27` with `undo` for decompression

## Where it stands

Local, unpublished and unpackaged scripts from December 2026. Paths and my GitHub login are hard-coded for one machine with Hyprland, Brave and pacman. The input counter requires root installation.

Window, media and page titles remain in plain text in private databases. Browsing time measures how long a page stayed open, capped at one hour per visit. It can’t prove I was looking. Agents can resume compressed sessions only after decompression. A separate tool uses the collector log for a nightly diary.

## Availability

The source is not public.
