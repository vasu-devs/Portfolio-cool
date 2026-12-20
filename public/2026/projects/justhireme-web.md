# JustHireMe Web

Browser version of the job search workbench

Work · Local work · 2026

## What it is

JustHireMe Web is JustHireMe, my open-source job-search workbench, running as an ordinary web app: the same React frontend and the same FastAPI backend, opened in a browser tab instead of a packaged desktop window. It was extracted from the desktop app so the web version can be developed on its own.

The product is the parent's: it scores job postings against the evidence in your CV and portfolio, then drafts a tailored résumé and cover letter per role for you to review and send yourself. This folder is the parent's web build cut loose from the desktop shell: the Tauri code and its packaging are gone, the web entry is the only one, and the README lists plainly what is missing before strangers could use it. The launcher, the browser shims, the report screen and the layer tests described below are shared with the parent's own web build.

## What it does

- **The whole app, in a tab.** The full frontend and the full backend are here, not a subset or a lookalike. The same screens (overview, pipeline, scout, tailor, knowledge, learn, profile) render in a plain browser.
- **One command starts both halves.** `npm run dev` starts the Python backend on a free loopback port, reads the port and the bearer token the backend prints at startup, and starts Vite with both. Vite's proxy attaches the token to every API request on the server side, so the browser never holds it.
- **Browser stand-ins for desktop calls.** A few components still import desktop plugins by name. Three small shims answer them: opening a link becomes `window.open`, relaunching becomes a page reload, and the high-score notification uses the browser's Notification API.
- **Starts empty.** No database, CV or generated draft was carried over. On the first request the backend creates a fresh database and runs its eight migrations, and every screen shows its empty state. Pointing `JHM_APP_DATA_DIR` at an existing data folder uses real data instead, and the ignore rules keep database files out of version control.
- **A report screen the desktop app lacks.** A web-only audit view: the lead funnel, the confirm rate per source, daily volume and recent activity.
- **Layer rules that fail the tests.** Twelve rules are written as tests, not just documented: dependencies point downward only, a route handler longer than 22 statements fails, no router may touch the data layer, business code may not import the web framework, and no `/api/v1` string may appear in the interface outside the API client folder.
- **A smoke test that looks at the screens.** `npm run smoke:web-ui` starts the real backend and web server and drives the interface with Playwright at 1440 and 390 pixels wide. It screenshots every screen and fails on an error card, a console error, or a report figure that differs from what the API returned.

## How it is used

It needs Node.js 20 or later, Python 3.13 or later and `uv`. Everything runs on your own machine.

```
npm install                      # frontend dependencies
cd backend && uv sync --dev      # backend dependencies into backend/.venv
cd ..
npm run dev                      # backend + web app; open http://localhost:5273

JHM_APP_DATA_DIR=/path/to/your/data npm run dev    # use an existing data folder

npx tsc --noEmit                 # type-check
npx vitest run                   # frontend unit tests
npm run smoke:web-ui             # end-to-end, with screenshots
```

Backend unit and regression tests run with `pytest` from the backend's virtual environment. To attach to a backend you started yourself, set `JHM_BACKEND_PORT` and `JHM_TOKEN` before `npm run dev` and it will be reused.

## Under the hood

A request passes through the same hops every time: screen, API client module, router, business service, data. Routers only parse, delegate and serialise; domain code raises its own error types and one handler maps them to HTTP status codes, so the same services can be called from a scheduler or a script. Long jobs run in the background and report over a WebSocket.

Most of the code is shared with the desktop app. The extraction dropped the Tauri shell, its build, release and updater scripts and the PyInstaller packaging, made the web Vite config and HTML entry the only ones, and merged the browser replacements for the WebSocket hook, the update prompt and the API client into the real files.

- Frontend: React 19, TypeScript, Vite, Tailwind 4, Framer Motion and d3-force
- API client: `src/api/`: one module per backend feature, owning every URL the interface calls
- Gateway: one FastAPI application under `/api/v1`, with sixteen router modules, one per feature
- Business: feature packages for discovery, ranking, generation, profile, automation, leads, learning and reporting, depending on interfaces in `backend/ports/`
- Model adapters: `backend/llm/`: Anthropic, Gemini, Groq, Ollama and OpenAI-compatible providers
- Storage: SQLite for leads, settings and events; a Kùzu graph for the candidate profile; LanceDB for embeddings
- Guards: the backend binds to 127.0.0.1 and rejects other `Host` headers, every route but `/health` needs the per-process token, user-supplied URLs pass an SSRF check, and the costly routes are rate-limited
- Dev launcher: `scripts/web-dev.mjs`, which stands in for the desktop shell and gives up if the backend reports no port within 90 seconds

## Where it stands

Version 0.1.0, AGPL-3.0-only like its parent. It is a local folder with no repository history. Its README has a section headed “Not production ready”, and the reasons are structural. The backend is single-tenant: one profile, one set of leads, one SQLite file, so every visitor to a shared deployment would see and edit the same data. There is no authentication; the token injected by the dev proxy suits one developer on one machine and is not a login system.

It also runs a single Uvicorn worker over SQLite, and the main list endpoint returns the whole lead set in one unpaginated response. Groundwork for separate tenants is in the code (a tenant column added by a migration, and tenant identity injected into data adapters at construction), but the README's order of work puts a move to Postgres with row-level security first.

## Links

- [JustHireMe, the parent project](https://github.com/vasu-devs/JustHireMe)
