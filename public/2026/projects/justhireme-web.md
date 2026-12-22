# JustHireMe Web

Review job matches and tailor a résumé in a local browser tab

Work · Local work · 2026

## What it is

JustHireMe Web brings the desktop app’s job matches and résumé editor into a browser tab. The full React interface and FastAPI backend run locally without the Tauri shell. Even the backend token stays out of the browser.

## What it does

- **Start both services.** `npm run dev` starts Python on a free local port and passes the port and token to Vite. Its server-side proxy adds the token to requests.
- **Use browser controls.** Three adapters replace desktop calls with `window.open`, a page reload and browser notifications for high scores.
- **Start empty.** The first request creates a database and runs eight migrations. No CV, database or drafts came across. Set `JHM_APP_DATA_DIR` to reuse existing data.
- **Review activity.** The web report shows the funnel, confirmation rates by source, daily volume and recent activity.
- **Enforce boundaries.** Twelve tests enforce dependency rules. Routers can’t access storage directly or exceed 22 statements per handler. Business services can’t import the web framework. Only the API client can contain `/api/v1` in the interface.
- **Compare screen and API.** `npm run smoke:web-ui` uses Playwright with both services at 1440 and 390 pixels. It captures every screen and fails on error cards, console errors or report figures that disagree with the API.

## How it is used

Local use requires Node.js 20 or later, Python 3.13 or later and `uv`.

```
npm install  # frontend
cd backend && uv sync --dev  # backend
cd ..
npm run dev  # http://localhost:5273

JHM_APP_DATA_DIR=/path/to/your/data npm run dev

npx tsc --noEmit  # type-check
npx vitest run  # frontend tests
npm run smoke:web-ui  # screenshots
```

Run `pytest` in the backend virtual environment. To reuse a running backend, set `JHM_BACKEND_PORT` and `JHM_TOKEN` before `npm run dev`.

## Under the hood

The parent project shares the launcher, browser adapters, web report and architecture tests. This edition removes the desktop build, updater and PyInstaller packaging.

A screen calls an API module. A router parses the request and delegates to a service. One handler maps service errors to HTTP status codes so scripts can reuse the services. Background jobs report over a WebSocket.

- Frontend: React 19, TypeScript, Vite, Tailwind 4, Framer Motion and d3-force
- API: `src/api/` owns the URLs. FastAPI has sixteen feature routers under `/api/v1`.
- Services: Discovery, ranking, generation and reporting depend on interfaces in `backend/ports/`.
- Models: Anthropic, Gemini, Groq, Ollama and OpenAI-compatible providers
- Storage: SQLite stores listings, settings and events. Kùzu holds the profile graph and LanceDB stores embeddings.
- Access: The backend checks `Host` against 127.0.0.1 and requires a token except on `/health`. It checks supplied URLs for SSRF and rate-limits costly calls.
- Launcher: `scripts/web-dev.mjs` waits up to 90 seconds for a port.

## Where it stands

Local version 0.1.0 under AGPL-3.0-only, with no version history. Unsuitable for production. There’s no user authentication. The proxy token protects a local process. Anyone on a shared deployment could view and edit the same profile and listings.

One Uvicorn worker uses one SQLite database. The main list returns every listing without pagination. A tenant column and adapter identities are preliminary work only. The planned next step is Postgres with row-level security.

## Links

- [JustHireMe, the parent project](https://github.com/vasu-devs/JustHireMe)
