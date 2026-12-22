# Linux desktop

Drag three fingers to move through open windows and lift to switch

Tools · Source on file · 2026

## What it is

My Linux desktop lets you move through a ring of open windows with three fingers and switch when you lift them. Hyprland’s gestures fire only after a swipe ends, so a helper reads the touchpad directly to keep the ring moving with your hand.

The setup builds on other people’s work in Hyprland, Quickshell and Noctalia. The Lua configuration starts from the distribution defaults.

## What it does

- **Reveal the island.** Touch the top edge with the pointer and three panels slide down as windows make room. Notifications, volume changes and power events reveal only the centre panel.
- **Open the dashboard.** Overview combines weather, calendar, controls and playback. Performance shows CPU threads, GPU, memory, drives, temperatures and battery health. A notification opens its source app.
- **Minimise a window.** Click the focused app in the dock. A shader bends its last frame into the icon. Click again to reverse the animation and restore the window. Drag icons to reorder or lift them off to remove them.
- **Launch an app.** The island expands to show recent and frequent apps and categories. Search by name, keyword or ID. Enter searches the web if nothing matches.
- **Switch windows.** Alt+Tab puts the most recently used window first.
- **Unlock.** Type the correct password without pressing Enter. PAM decides whether to unlock.
- **Check activity.** Noctalia widgets show coding agents, project focus, messages and GitHub contributions. A Node helper opens the agent database read-only.
- **Read the sky.** A terminal greeting draws the southern sky in Unicode with current sun and moon positions and the moon’s phase. The astronomy needs no dependencies.

## How it is used

Copy or link the configuration and helpers, then enable the widget plugin and a Noctalia palette. All windows float. Hold Super and drag to move or resize.

1. Click the island or press Super+G for the dashboard.
2. Use Super+Space for the launcher and Super+A for notifications.
3. Switch with Alt+Tab or drag three fingers sideways.
4. Press Super+Tab or swipe three fingers up for the overview.
5. Swipe four fingers sideways to change workspace.
6. Press Super+L to lock.

## Under the hood

Quickshell draws the QML panels. Noctalia runs Luau widgets. Python, Node and shell helpers send one JSON line per change so the interface can avoid polling Hyprland.

- Window switcher: Lua inside Hyprland sends drawing events to the panel.
- Motion: The island slows over 340 ms without overshooting.
- Glass: A shared QML component layers tint, sheen, shadow, pointer glow and a rim over Hyprland blur.
- Feeds: `dock-feed` and `focus-feed` listen to compositor events. `sys-feed` samples statistics once a second only while the dashboard is open.
- Lock: Quickshell’s PAM service works with a Python helper. A script delays sleep until the lock appears.
- Overview: A modified copy of qs-hyprview under GPL-3.0.
- Themes: Thirteen palettes supply colours to the island, overview, terminal and Qt apps.

Tools and techniques · Linux, QML, Lua, Luau, GLSL, JavaScript

## Where it stands

One import on 11 October 2026 with 138 files. This personal setup has no installer, wallpapers, credentials or machine state. It requires Hyprland 0.56 or later with Lua, Quickshell and Noctalia 5.2 or later.

Widgets stay empty without the agent app. Three-finger switching requires a udev rule granting touchpad read access.

## Availability

The source is not public.
