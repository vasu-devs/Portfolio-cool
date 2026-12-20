# Room planner

Draw a floor plan to scale and check the furniture layout in 3D

Simulation · Local work · 2026

## What it is

Room planner is a single web page for drawing a room to scale and then looking at it in 3D. The floor plan is drawn from above with rooms, doors, windows and furniture, and the page builds the walls and the furniture from that plan.

A small local server keeps the plan in one file, so the page and anything else that edits the file work on the same copy.

## What it does

- **Draw the plan from above.** A palette adds rooms, a balcony, walls, doors, windows and furniture, 25 kinds in all. Items drag and resize on a 5 cm grid, `R` rotates, the arrow keys nudge, and a side panel takes exact sizes.
- **Doors and windows find the wall.** A door or window dropped anywhere snaps onto the nearest wall line and turns to match it.
- **Walls build themselves.** Every room edge on the same line is merged into one wall, and holes are cut in it for doors, windows and gaps. A balcony gets a railing only on its open edges.
- **Things sit on things.** A monitor or a microwave rests at the height of whatever is under its centre, such as a desk or a counter.
- **Look around or walk inside.** One mode orbits the room, and walls between the camera and the room fade out instead of blocking the view. The other walks through it at eye height: drag to look, `WASD` or the arrow keys to move.
- **Edit in 3D.** Click furniture, a door or a window in the 3D view to select it, then drag it across the floor.
- **One saved copy.** Every edit is sent to the local server, which keeps the previous version beside the new one. The page re-reads the file every two seconds and, if it changed elsewhere, merges item by item instead of overwriting.
- **Hand the plan to a chat.** One button copies the plan as text to paste into a conversation with an AI assistant. If the clipboard is blocked it saves a file instead, and a plan file can be opened again.

## How it is used

```
python3 server.py   # then open the local address it prints
```

1. Draw or correct the room in the plan view, then add furniture from the palette.
2. Switch to the 3D room and choose Look around or Walk inside.
3. Move things in either view. The plan saves itself after each edit.

## Under the hood

The page is one HTML file with an inline module script. The plan is a flat list of items, each with a type, a position, a width, a depth and a rotation, and both views are redrawn from that list.

- Plan view: an SVG editor with pan, zoom, selection handles and a size inspector
- 3D view: Three.js 0.160 with OrbitControls, loaded from a CDN through an import map; standard materials, soft shadows and filmic tone mapping
- Walls: built from merged room edges with openings cut out; ceilings face down, so they vanish from above and show while walking
- server.py: Python's standard `http.server` bound to 127.0.0.1; a PUT must be a list of items with a type and finite numbers, and is written to a temporary file and then swapped in
- Sync: a three-way merge of the last synced plan, this tab's edits and the file's current contents

## Where it stands

A local tool dated November 2026, built around one room: the starting layout in the page is my own. It is not packaged or published.

Three.js is loaded from a CDN, so the 3D view needs a network connection. The server listens only on the local machine and has no accounts.

## Availability

The source is not public.
