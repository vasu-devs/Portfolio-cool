# Agent Desk

Give an AI agent a hidden Linux desktop without surrendering your pointer

Tools · Local work · 2026

## What it is

Agent Desk gives an AI agent its own pointer and keyboard focus on Linux so it can use an app while you work. Hyprland has one seat, so a click on your desktop would take your pointer.

Instead, the agent works off-screen in gamescope. A pixel in a screenshot gives it the exact coordinates to click.

## What it does

- **Start a desk.** `agent-desk start` waits for the X display. It defaults to 1600 by 900 unless you give a width and height. Starting it again leaves the session alone.
- **Open an app.** `agent-desk run CMD` switches off Wayland for that command. A separate D-Bus session prevents apps from passing the request to your desktop over D-Bus.
- **Pick a point.** `agent-desk shot FILE.png` captures the front app. Use `move X Y` and `click [button]` at the chosen point. Check the pointer with `where`.
- **Type.** Send text with `type TEXT` or a single key with `key KEYSYM`.
- **Check both desktops.** `agent-desk selftest` clicks into a hidden terminal, types a command and presses Return. It checks that the command ran and your pointer stayed put.
- **Stop the session.** The gamescope session hangs on a normal exit. Before forcing it to quit, `agent-desk stop` checks that the saved process ID still belongs to gamescope in case a crash freed the number for reuse.

## How it is used

Run `agent-desk` without arguments for usage. This example opens a terminal on the hidden desk.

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

A 65-line POSIX shell script manages the session and records its process ID, X display name and log in the user’s runtime directory. A 36-line C helper sends input.

- Display: A child of `gamescope --backend headless` reports the display name and sleeps to keep the session alive.
- Apps: `dbus-run-session` wraps the command with the hidden `DISPLAY`, `QT_QPA_PLATFORM=xcb`, `GDK_BACKEND=x11` and an X11 hint for Electron. It runs without `WAYLAND_DISPLAY`.
- Input: Xlib and XTEST send events to the hidden display. The helper holds Shift as needed and waits 8 ms between keys.
- Screenshots: ImageMagick captures the X root window.
- Pointer check: The self-test compares `hyprctl cursorpos` before and after the command.

## Where it stands

An unpublished, unpackaged script for one machine, dated 5 December 2026. X11 apps only. Use it only for apps that aren’t already open. Single-instance apps, including browsers and most Electron apps, can still pass requests to a running copy on your screen.

There’s no live view. Only `shot` shows the desk. The helper can’t drag, scroll or send key combinations. `type` sends one key press per byte.

## Availability

The source is not public.
