# Work Map

Find a project and check its stage on a private canvas

Tools · Local work · 2026

## What it is

Work Map is a private infinite canvas that lays out everything I have built as cards, grouped into sections, each card carrying a status and a stage. I open it to find a project in seconds, read what it is and how it works, and see where it stands.

The board is a static page with no build step that runs from disk or as a password-locked deployment. A daily job on my computer keeps it current: it reads my repositories and coding-agent sessions, adds cards for new projects and suggests changes to existing ones, and nothing it suggests is applied until I accept it.

## What it does

- **A canvas that changes with zoom.** Drag to move, scroll or pinch to zoom. The board has three levels of detail: zoomed out, cards become tiles coloured by status with the name on hover; closer in they show titles, then full cards. A minimap sits in the corner, `0` fits everything and `1` to `9` jump to sections.
- **Reading a project.** Clicking a card opens a reading panel, with the project's diagrams drawn on demand and arrow keys to step to the next project, so nothing has to be read by zooming.
- **Status and stage on every card.** Each card has one of six statuses and a five-step stage from idea to live and used. Right-click a card, long-press on touch or press Shift+F10 to change either, add a note, open its site or copy a link.
- **Search and filters.** `Ctrl K` or `/` opens a search over projects, technologies, sections and my own notes. Status filters in the top bar narrow the board.
- **A personal layer that syncs.** My edits, notes, sticky notes and pen strokes are applied at once, kept in the browser and sent to a private store so every device shows the same board. Edits made offline queue and go out later, and the layer can be saved to a backup file, restored or cleared.
- **A daily update.** The updater collects local git repositories, GitHub repositories and folders opened in coding agents, and merges the ones that are the same project: a repository, its GitHub copy, its worktrees and clones. A new project is placed in a section by one Claude call, the answer is cached, and the card joins the board on its own; I can move or remove it afterwards. Changes to the hand-written cards are different: they are drafted from the week's commits and wait under Review until I accept or dismiss each.
- **A lock in front of everything.** Every path, the data files and the API sit behind a sign-in. If the lock is not configured the board answers 503 and serves nothing.
- **Written to keep private folders out.** The updater is written so that repositories under folders marked private never appear by name. Their commit messages are redacted before the model sees them, a drafted suggestion that contains a private term is dropped, and a run stops without writing anything if a card contains one.

## How it is used

Open the board, wander or search, and right-click a card to act on it. Right-clicking empty canvas drops a sticky note; `P`, `N` and `E` pick the pen, a note and the eraser; `Esc` closes whatever is open. The daily update runs from a timer at 09:30, and by hand:

```
python update.py              # full run
python update.py --no-ai      # facts and new projects only, no model call
python update.py --no-deploy  # do not publish the result
python update.py --dry-run    # print what would change, write nothing
```

## Under the hood

The board is plain HTML, CSS and JavaScript with no framework, and the page loads no fonts or libraries. Project content lives in one data file; the canvas script is about 1,300 lines. The README gives about 1,800 DOM nodes on the canvas and 60 frames a second while zooming and dragging, though the measurement itself is not on file.

- Canvas: one script handles the camera, the three zoom levels, the panel, search, filters, review and the minimap; smaller ones draw diagrams and pen strokes
- Lock: middleware in front of every request; the session cookie is signed and compared in constant time
- Sign-in: handled by one function, the only endpoint reachable without a session; the page to return to is checked so it cannot redirect off the site
- Synced layer: one JSON file in a private Vercel Blob store; writes are compare-and-swap on the file's ETag, re-read and retried up to four times when another device wrote first
- Edit queue: edits are small operations, applied locally, stored in the browser and replayed on top of the server copy; the server validates every one
- Updater: about 1,100 lines of Python run by a systemd user timer; it reads git repositories and uses `gh` for GitHub, logs one line per step with stable codes and no content, and after deploying checks that the lock still answers first
- Activity diary: a small collector notes which window has focus and when the machine is idle, and a nightly job combines that with other local records of the day, such as commits and agent sessions, into a timeline on the board. The collector takes no screenshots and reads no keystrokes or clipboard

Tools and techniques · JavaScript, HTML, CSS, Python, Vercel, Claude

## What survives when you zoom out?

At desk level I need the title of a project and the notes beside it. At the scale of a whole year, the same labels fight for space. Colour can still tell me which work is active even after the text is too small to read.

## Where it stands

Built in October 2026; the daily update was still writing its logs in mid-December 2026. It is a private board, so there is nothing to open here, and it is not packaged or published.

It is made for one person, and the original cards are hand-written in the data file. The README says the interface was exercised with Playwright and the lock and API with curl, but the test scripts are not in the folder.

## Availability

The source is not public.
