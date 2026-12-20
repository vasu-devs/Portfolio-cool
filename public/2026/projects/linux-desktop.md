# Linux desktop

Hyprland desktop, dock and widgets

Tools · Source on file · 2026

## What it is

This is the configuration of my Linux desktop: a Hyprland session with a dynamic island menu bar, a dashboard, a dock with a genie minimise, a window overview, a lock screen and small desktop widgets, all drawn in one frosted-glass style.

It is built on three pieces written by other people: the Hyprland compositor, the Quickshell toolkit for writing shell surfaces in QML, and the Noctalia shell. The repository holds the Hyprland configuration, which starts from the distribution's default, the island, dashboard, launcher, dock, lock screen and start-up curtain written in QML for Quickshell, a widget plugin for Noctalia, and a set of helper scripts. It is generic interface and setup only, with no wallpapers, credentials or machine state.

## What it does

- **An island that hides.** Three pills sit at the top: the focused app and workspaces, the dynamic island, and status with the tray. They stay hidden and slide down together when the pointer touches the top edge, and open windows glide down to make room. A notification, a volume change or a power event drops the centre one alone.
- **A dashboard out of the island.** Clicking the island opens a panel with three tabs. Overview has the weather, a calendar, toggles, sliders and what is playing. Performance shows every CPU thread, the GPU, memory, drives, temperatures and battery health. Notifications holds the full history, and clicking one opens the app that sent it.
- **A dock with a genie.** The dock shows pinned and running apps with state dots. Clicking the focused app captures its last frame and bends that frame into the dock icon with a shader; clicking again plays it backwards and puts the real window back. Icons can be reordered by dragging, or dragged up off the dock to remove them.
- **A launcher that grows from the pill.** The app launcher opens out of the island into the middle of the screen. With an empty search it shows recent and most-used apps and then categories; typing searches name, keywords and id, and Enter with no match searches the web.
- **Switching that follows the fingers.** Alt+Tab lists windows most recently used first. A three-finger drag left or right moves a ring of windows exactly with the fingers and switches only when the hand leaves the touchpad. The script reads the touchpad directly because Hyprland's own gestures fire only after a swipe has ended.
- **A lock screen that unlocks as you type.** The lock screen opens as soon as the right password has been typed, with no Enter. PAM makes every unlock decision.
- **Widgets on the desktop.** A Noctalia plugin adds glanceable widgets for running coding agents, project focus, message activity and the GitHub contribution calendar, each opening a detail panel. A Node script supplies the data and opens the agent app's local database read-only.
- **A sky in the terminal.** A greeting script draws the southern sky for your location in Unicode block characters, with the sun and moon where they are at that moment and the moon's real phase, next to a quote and four meters. Its astronomy is written out in the script with no dependencies.

## How it is used

Every window floats, as on Windows, and is moved or resized with Super and a mouse drag. The folders are symlinked or copied into the usual config and local-bin locations, then the widget plugin and a colour palette are enabled through Noctalia. The main controls:

1. Pointer to the top edge: show the island. Click it, or press Super+G, for the dashboard.
2. Super+Space: the app launcher. Super+A: notifications.
3. Alt+Tab, or a three-finger drag left or right: switch windows.
4. Super+Tab, or a three-finger swipe up: the window overview.
5. A four-finger swipe sideways: change workspace.
6. Super+L: lock.

## Under the hood

The compositor is configured in Lua, the shell surfaces are QML run by Quickshell, the widgets are Luau scripts for Noctalia, and the helpers are Python, Node and shell scripts. Helper scripts stream state as one JSON line per change, so the interface does not poll the compositor.

- Hyprland: Lua configuration: key binds, window rules, animations, blur, workspaces, gestures, and the window switcher's logic, which runs inside the compositor and sends the panel custom events to draw
- Island shell: QML on Quickshell, using its Wayland, Hyprland, MPRIS, PipeWire, UPower and system-tray services; one motion for everything, a 340 ms deceleration with no overshoot
- Glass: one QML surface component over Hyprland's blur, painting a shadow, a tint, a sheen, a pointer glow and a rim, with fragment shaders for the liquid shape and the genie
- Feeds: `dock-feed` and `focus-feed` listen on Hyprland's event socket; `sys-feed` reads system statistics from `/proc` and `/sys` once a second, only while the dashboard is open
- Lock: QML with Quickshell's PAM service, a Python helper, and a script that holds a sleep inhibitor until the lock screen is up
- Window overview: a modified copy of the open-source qs-hyprview, which is GPL-3.0
- Themes: thirteen colour palettes for Noctalia, with templates that pass the colours to the island, the overview, the terminal and Qt apps

Tools and techniques · Linux, QML, Lua, Luau, GLSL, JavaScript

## Where it stands

One commit, an import dated 11 October 2026, with 138 files. It needs Hyprland 0.56 or later with the Lua configuration, Quickshell and Noctalia 5.2 or later. It is one person's setup kept as configuration files, not a packaged theme with an installer.

The desktop widgets show nothing without the agent app whose database they read. The three-finger switcher needs read access to the touchpad device, which takes a udev rule.

## Availability

The source is not public.
