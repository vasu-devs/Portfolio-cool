# Job Scraping Agent

Rank public job listings and catch duplicates across feeds and repeat runs

Work · Source on file · 2026

## What it is

Job Scraping Agent combines public job feeds in one Python call and recognises the same opening behind different tracking links. With SQLite it also remembers which openings appeared on earlier runs.

Ten applicant-tracking platforms, remote boards, community threads, national job APIs, RSS feeds and custom JSON endpoints work without a language model.

## What it does

- **Choose sources.** Use `greenhouse:<company>`, `hn`, `reddit:<sub>` or `rss:<feed-url>`. A plain URL selects an adapter by host.
- **Compare listings.** Adapters fetch and map fields. Shared rules extract technologies, location, pay, remote status and seniority from text.
- **Check age.** `realtime` covers 24 hours, `recent` 7 days and `aging` 30 days. Other listings get `older` or `unknown`. Age alone excludes nothing by default.
- **Choose regions.** Tags are `us`, `remote`, `intl` and `unknown`. The command line keeps US and remote-friendly listings unless you pass `--global`.
- **Score completeness.** The 0 to 100 score rewards detail, company, location, salary and recognised technologies. Stale dates, “unpaid” and “registration fee” cost points. Candidate fit isn’t scored.
- **Remove repeats.** Stripping tracking parameters gives each posting a canonical URL for comparisons across sources and runs.
- **Watch for changes.** `--watch` writes one JSON line per new posting. Polling adds random variation, halves the interval after new results and backs off up to eight times on failure. The minimum is 60 seconds.

## How it is used

1. Choose a board and feed that might overlap. Set a keyword and age limit.
2. Check source counts, rejection reasons and ranked results against the original links.
3. For recurring collections, AgentRoster uses the same code and records past runs.

## Under the hood

Concurrent fetches run under a cap. A failing source records an error while others continue. After filtering and deduplication, results sort by score then date.

- Sources: 35 adapter classes in `scraper/sources/` each provide a name and asynchronous `fetch`.
- HTTP: A shared `httpx` client uses `tenacity` for timeouts, 429 and 5xx responses and caps Retry-After waits.
- Storage: SQLite in WAL mode keeps one row per canonical job. FTS5 search falls back to LIKE. Schema version 2 adds missing columns in place.
- Agents: JSON tool schemas and an MCP stdio server use the same functions as the command line. MCP exposes `scrape_jobs`, `query_jobs` and `db_stats`.
- Service: FastAPI on uvicorn offers `/scrape`, `/jobs/query`, `/stats` and `/health`. An optional API key covers all except `/health`.
- Container: Docker runs unprivileged with a mounted database volume. Compose adds a health check and smoke service.

Tools and techniques · Python, API Integration, Web Scraping, FastAPI, Database Design, httpx

## Where should a broken source fail?

When one job board changes its markup, an empty result from that board looks a lot like a day with no openings. Keeping the source adapters separate lets me replay one response and check the parser before touching ranking or deduplication.

## Where it stands

Three private commits in June 2026. No release. The HTTP API smoke script is the only test. There are no unit tests.

Arbitrary web pages need a headless browser and language model. That source is off unless explicitly enabled and its extraction function still needs implementing.

## Availability

The source is not public.
