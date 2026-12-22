# Work Map

Browse projects on a private canvas and review edits drawn from recent commits

Tools · Local work · 2026

## What it is

Work Map is a private canvas where I can find a project, read how it works and see how far it’s come. Zoom out and the cards shrink to tiles coloured by status. Open any tile to read the project without having to zoom back in.

The daily update treats new projects and hand-written cards differently. New projects join automatically. Edits to existing hand-written cards wait for my approval.

## What it does

- **Navigate.** Drag to pan and scroll or pinch to move between tiles, titles and full cards. Hover for names or use the minimap. Press `0` to fit everything or `1` to `9` to jump between sections.
- **Read a project.** The panel draws diagrams on demand. Arrow keys step through projects.
- **Update a card.** Right-click, long-press or press Shift+F10 to choose among six statuses and five stages from idea to live and used. Add a note, open the site or copy a link.
- **Find a project.** Search projects, technologies, sections and personal notes with `Ctrl K` or `/`. Filter the board by status.
- **Sync notes.** Edits, sticky notes and pen strokes appear immediately. Offline changes queue in the browser for later sync. Save a backup, restore it or clear the edits.
- **Group related work.** The updater matches local repositories, GitHub copies, clones, worktrees and folders opened in coding agents. It caches a single Claude placement per new project. Move or remove the card later, or review suggested edits from the week’s commits.
- **Lock the board.** Sign-in protects the deployed board, data and API. Without lock configuration the board returns 503 and serves nothing.
- **Exclude private folders.** The updater is designed to hide private repository names and redact commit messages before model calls. It drops suggestions containing private terms and stops without writing if a card contains one.

## How it is used

Open the static page from disk or sign in to the deployment. Right-click empty space for a sticky note. Use `P` for pen, `N` for note, `E` for eraser and `Esc` to close. The updater runs at 09:30 or by hand.

```
python update.py              # full run
python update.py --no-ai      # skip model calls
python update.py --no-deploy  # skip deployment
python update.py --dry-run    # show changes only
```

## Under the hood

Plain HTML, CSS and JavaScript run without a build step, external fonts or libraries. About 1,300 lines of JavaScript handle the board, with smaller scripts for diagrams and drawing.

- Access: Middleware checks signed session cookies in constant time. Only sign-in is reachable without a session. Return links must stay on the site.
- Sync: Private Vercel Blob storage holds one JSON document. Writes compare its ETag and retry up to four times if another device wrote first.
- Edits: The browser replays pending operations over the server copy. The server validates each operation.
- Updater: A systemd user timer runs about 1,100 lines of Python using git and `gh`. Logs contain step codes without content. After deployment the updater checks that the lock answers first.
- Diary: A nightly job combines focus and idle times with commits and agent sessions into a timeline. The collector takes no screenshots and reads neither keystrokes nor clipboard.

Tools and techniques · JavaScript, HTML, CSS, Python, Vercel, Claude

## What survives when you zoom out?

At desk level I need the title of a project and the notes beside it. At the scale of a whole year, the same labels fight for space. Colour can still tell me which work is active even after the text is too small to read.

## Where it stands

Built for one person in October 2026 with hand-written original cards. The updater showed log activity in mid-December 2026. The board is private, unpublished and unpackaged.

Reported Playwright interface checks and curl checks of the lock and API have no accompanying test scripts. No benchmark output verifies the reported 60 frames a second with about 1,800 DOM nodes.

## Availability

The source is not public.
