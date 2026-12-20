# Agent Desk

A separate desktop for GUI automation

Tools · Local work · 2026

## What it is

Agent Desk is a command-line tool that gives AI agents a hidden desktop of their own on a Linux machine running Hyprland. Apps started on it open off-screen, and an agent clicks and types there with a separate pointer, so the pointer and keyboard focus on the real desktop stay where they are.

The script states the problem it solves: Hyprland has one seat, so anything that clicks on the real desktop takes the user's pointer. Agent Desk runs a headless gamescope session instead, and input reaches it as synthetic X events that exist only on that display.

## What it does

- **Starts a desktop nobody sees.** `agent-desk start` launches a headless gamescope session, 1600 by 900 unless a width and height are given, and waits until its X display is ready. Calling it again while one is running does nothing.
- **Runs an app on it.** `agent-desk run CMD` starts a program on the hidden display with Wayland switched off for that command, so Qt, GTK and Electron apps come up as X11 windows there. The app gets its own D-Bus session, so one that keeps a single instance through D-Bus cannot hand the request to a copy on the real desktop.
- **Moves, clicks and types.** `move X Y`, `click [button]`, `type TEXT` and `key KEYSYM` send pointer and keyboard events to the hidden display only. `where` prints the hidden pointer's position.
- **Screenshots that double as coordinates.** `agent-desk shot FILE.png` saves a picture of the app in front. Its pixels are the coordinates that `move` and `click` take, so an agent can look, pick a point and click it.
- **Tests itself.** `agent-desk selftest` opens a terminal on the hidden desk, clicks into it, types a command and presses Return, then checks two things: that the command really ran, and that the real pointer is exactly where it was before.
- **Stops cleanly.** `agent-desk stop` kills the whole gamescope session, because gamescope hangs on a polite exit. Before trusting its saved process ID, the script checks that the process is still gamescope, since the number can be reused after a crash.

## How it is used

An agent starts the desk, runs an app that is not already open on the real desktop, takes a screenshot to find its target, then clicks and types. Running the command with no arguments prints the usage.

```
agent-desk start
agent-desk run kitty &
agent-desk shot desk.png
agent-desk move 300 200
agent-desk click
agent-desk type "echo hello"
agent-desk key Return
agent-desk stop
```

## Under the hood

A POSIX shell script of 65 lines and a C helper of 36. The script keeps three small files in the user's runtime directory: the process ID, the name of the X display gamescope created, and a log.

- The desk: `gamescope --backend headless`, started in its own session with a child that reports the display name and then sleeps to keep it alive
- Running apps: the command gets the hidden `DISPLAY`, `QT_QPA_PLATFORM=xcb`, `GDK_BACKEND=x11` and an X11 hint for Electron, with `WAYLAND_DISPLAY` removed, all wrapped in `dbus-run-session`
- Input helper: C with Xlib and the XTEST extension: fake motion, button and key events on the display in `DISPLAY`. It holds Shift for characters that need it and pauses 8 ms between keys
- Screenshot: ImageMagick grabbing the X root window of the hidden display
- Self-test: reads the real pointer position from `hyprctl cursorpos` before and after, and fails if it changed or if the typed command left no trace

## Where it stands

A local script for one machine, dated 5 December 2026. It is not packaged or published.

It drives X11 apps only. The helper has no drags, scrolling or key combinations, and `type` sends each byte of the text as one key press. An app that keeps a single instance and is already open on the real desktop, such as a browser or most Electron apps, hands the request to its running copy, which then opens on the real screen; the script's own usage text says to use it only for apps that are not already open. There is no live view of the hidden desk: `shot` is the only way to see it.

## Availability

The source is not public.
