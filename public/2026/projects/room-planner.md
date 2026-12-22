# Room planner

Draw a floor plan to scale and walk through it in 3D

Simulation · Local work · 2026

## What it is

Room planner turns a scale drawing into a 3D room you can walk through and rearrange. Drag a monitor over a desk and it rests on the desktop. The planner checks what sits under the centre of the monitor to work out its height.

## What it does

- **Draw to scale.** Choose among 25 items, drag and resize on a 5 cm grid or enter exact dimensions. Rotate with `R` and nudge with arrow keys.
- **Fit openings.** Doors and windows snap to the nearest wall and turn to match it.
- **Build walls.** Room edges on the same line merge into walls with openings for doors, windows and gaps. Only open balcony edges get railings.
- **Look around.** Orbit the room and watch intervening walls fade. Walk at eye height with `WASD` or the arrow keys and drag to look.
- **Edit in 3D.** Select furniture, doors or windows and drag them across the floor.
- **Keep edits.** Each save preserves the previous version. Every two seconds the page checks for outside edits and merges changes item by item.
- **Share a plan.** Copy the layout as text for an AI chat. If clipboard access fails, save a plan you can reopen.

## How it is used

```
python3 server.py   # then open the local address it prints
```

1. Draw the room and add furniture.
2. Choose Look around or Walk inside in the 3D room.
3. Move items in either view. Edits save automatically.

## Under the hood

Both views draw from the same flat list. Each item has a type, position, width, depth and rotation. A single HTML page holds the editor.

- Plan view: an SVG editor with pan, zoom, selection handles and a size inspector
- 3D view: Three.js 0.160 with OrbitControls, loaded from a CDN through an import map. Standard materials, soft shadows and filmic tone mapping
- Walls: built from merged room edges with openings cut out. Ceilings face down, so they vanish from above and show while walking
- server.py: Python’s `http.server` listens on 127.0.0.1. It checks each PUT for typed items with finite numbers before swapping a temporary file into place.
- Sync: a three-way merge of the last synced plan, this tab's edits and the file's current contents

## Where it stands

Unpublished, unpackaged local tool from November 2026. The starting layout is my own room. The server only accepts local connections and has no accounts. Three.js loads from a CDN, so 3D needs a network connection.

## Availability

The source is not public.
