# Selflog

Personal activity archive and insights

Tools · Local work · 2026

## What it is

Selflog is a set of Python scripts and systemd services that keep a local record of how I use my Linux laptop and what I shipped, and turn that record into two web pages. It is written for one machine running Hyprland.

Everything is stored in SQLite files on the laptop. The only network call is a read-only GitHub query for my own pull requests.

## What it does

- **Records the window in front.** A collector listens to Hyprland's event socket and writes a row on every focus change: app class, window title, workspace and fullscreen. A heartbeat row every 30 seconds means a gap in the log shows the collector was not running.
- **Records what else is going on.** It also stores every window visible on each monitor, what `playerctl` reports as playing, which apps have a sound stream open or are using the microphone, and which Claude Code or Codex session files were written in the last minute. For the agent sessions only file timestamps are read.
- **Logs the machine once a minute.** Battery and power draw, CPU load and temperature, memory, GPU, wifi network, traffic, volume, brightness and Bluetooth devices, plus a JSON row of further sensors such as pressure stall figures, disk activity and the processes using most CPU and memory.
- **Counts input without logging keys.** A separate service counts key presses, Backspace presses, clicks and scroll ticks per minute, stores click positions and keeps a 16-pixel grid of where the cursor moved each day. It never stores which key was pressed, and it skips virtual keyboards so dictated text is not counted.
- **Archives logs that would disappear.** A nightly job copies Brave page visits with the query string and fragment removed, shell commands as the program name only, package installs and removals, and files in a few folders as time, folder, extension and size, never the name. A page of insight cards is built from this archive, each with a note on how it was measured.
- **Keeps a work ledger.** Every pull request I authored is fetched through `gh` with its size, files and review history. Agent sessions are indexed by git branch and linked to pull requests, so the work page can chart size, time to merge, weekly output, review, effort and languages, above a searchable list.
- **Checks itself.** Every ten minutes a health check asks whether each log is still being written. A failure raises a desktop notification, at most once every six hours per check, and another when it recovers.
- **Compresses old agent sessions.** Session files untouched for 30 days are compressed with zstd. The original is removed only after the compressed copy decompresses to the same SHA-256 and the original has not changed meanwhile.

## How it is used

It runs unattended. The collector is a systemd user service, the health check runs on a ten-minute timer, and a nightly timer at 04:40 refreshes the pull requests, indexes the sessions, archives the logs and rebuilds both pages. The scripts can also be run by hand:

```
python3 collector.py             # run the collector
python3 collector.py mark idle   # called by hypridle after 3 minutes without input
python3 worklog.py fetch         # pull requests updated in the last 14 days
python3 worklog.py fetch --all   # refetch everything
python3 worklog.py sessions      # index agent sessions by git branch
python3 archive.py               # archive browser, shell, package and file logs
python3 workpage.py              # rebuild the work page
python3 insights.py              # rebuild the insights page
python3 selfcheck.py show        # print the last health results
python3 inputd.py selftest       # feed synthetic events through the input counter
```

## How it works

Each script does one job and writes to its own SQLite file or HTML page. In the collector the focus row is written first, and every other reading is wrapped so that a failure is logged with a stable code and skipped instead of stopping the collector.

- collector.py: Hyprland's event socket and `hyprctl`, `playerctl`, `pactl`, `nmcli`, `nvidia-smi`, and files under /proc and /sys
- inputd.py: reads raw input events from /dev/input as root; its systemd unit has no network, no access to the home folder and read-only access to input devices
- archive.py: reads a temporary copy of Brave's history database, the fish and zsh history files and the pacman log
- worklog.py: GitHub GraphQL through `gh`, one quarter per query because search stops at 1,000 results; session files are scanned with regular expressions, including compressed ones
- workpage.py: joins pull requests to sessions by link or branch and writes one self-contained page from a template
- insights.py: computes one finding per card from the archive and draws the bar charts as inline SVG
- selfcheck.py: checks the newest row in each table, the age of each page and the timers, and writes the results to a JSON file
- compress_sessions.py: `zstd -10 --long=27`, with an `undo` command that decompresses everything again

## Where it stands

Local scripts for one machine, dated December 2026. They are not packaged or published, and the folder paths and my GitHub login are written into the code. They assume Hyprland, Brave and pacman. The input counter needs a root install.

The databases hold window, media and page titles as plain text, so they are private files. Browsing time is how long a page stayed open, capped at one hour per visit, not proof that I was looking at it. A compressed session cannot be resumed by its agent until it is decompressed. The collector's log also feeds a nightly diary written by a separate tool.

## Availability

The source is not public.
