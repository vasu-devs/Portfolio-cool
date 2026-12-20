# AgentRoster

Running Job Scraping Agent as a recurring feed

Work · Same codebase · 2026

## What it is

AgentRoster is the local name for the same code as Job Scraping Agent. This entry covers a different question. Once a search has run, how can another tool ask for only the jobs it hasn’t seen?

## What it does

- **Only new jobs across runs.** With `--db` every job is stored in SQLite, one row per canonical job, and later runs emit only postings not seen before. The store has indexes on dates, company, source, seniority, score, freshness and region, and FTS5 full-text search with a `LIKE` fallback.
- **Watch mode.** `--watch` polls in a loop and prints each new posting as one JSON line. The interval has jitter, halves after a cycle that found something (never below 60 seconds) and backs off up to eight times while sources are failing.
- **Surfaces for agents and services.** An MCP server with three tools (`scrape_jobs`, `query_jobs`, `db_stats`), tool schemas for a Claude tool-use loop, and a small FastAPI service with `/scrape`, `/jobs/query`, `/stats` and `/health`. Credentials for keyed sources are read from the environment, never from a request or a model's input.

## How it is used

1. Select the feeds and keywords. Keep a database between runs so the first search becomes the baseline.
2. Run the same query again. The store compares the results with saved postings and emits only new ones.
3. Use watch mode to keep checking. A quiet run and a failed source can both produce no jobs, so inspect the source errors as well.

## Under the hood

- Entry points: `find_jobs.py` (Python), `cli.py`, `watch.py`, `tool.py` (model tool schemas), `mcp_server.py` and `api.py`, all running the same pipeline
- HTTP client: `http.py`: every API and feed request goes through one async `httpx` helper, with `tenacity` retries on server errors and a single wait-and-retry on a 429 that honours `Retry-After`
- Store: `seams/sqlite_repository.py`: SQLite in WAL mode, schema version 2 with in-place migration from version 1

## Where it stands

The feed scores the quality of a listing. It has no applicant profile and cannot decide whether a particular person qualifies.

## Availability

The source is not public.
