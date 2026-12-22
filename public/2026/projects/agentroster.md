# AgentRoster

Poll job feeds and send only new postings as JSON

Work · Same codebase · 2026

## What it is

AgentRoster turns a job search into a feed that sends other tools only the postings they haven’t seen. It’s the local name for Job Scraping Agent, running the same code.

## What it does

- **Remember postings.** With `--db`, SQLite keeps one row per distinct job and preserves the date it first appeared. Search uses FTS5 with a `LIKE` fallback.
- **Watch for changes.** `--watch` prints each new job as a JSON line. Polls vary slightly in timing. After a hit the interval halves, down to 60 seconds. Failures stretch it up to eightfold.
- **Connect an agent.** MCP exposes `scrape_jobs`, `query_jobs` and `db_stats`. Claude can use separate tool schemas.
- **Query over HTTP.** FastAPI serves `/scrape`, `/jobs/query`, `/stats` and `/health`. Source credentials come only from the environment.

## How it is used

1. Select feeds and keywords. Keep the first search in the database as a baseline.
2. Repeat the query against the same database to see new postings.
3. In watch mode, check source errors too. A failed feed can look like a quiet day.

## Under the hood

- Entry points: `find_jobs.py`, `cli.py`, `watch.py`, `tool.py`, `mcp_server.py` and `api.py` share a Python pipeline.
- HTTP: `http.py` uses async `httpx` and `tenacity` for server errors. A 429 gets a single retry after `Retry-After`.
- Storage: `seams/sqlite_repository.py` runs SQLite in WAL mode and migrates version 1 to 2 in place.

## Where it stands

The score measures listing quality. With no applicant profile, the feed can’t judge whether someone qualifies.

## Availability

The source is not public.
