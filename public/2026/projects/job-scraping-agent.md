# Job Scraping Agent

Collect job listings from several feeds and remove duplicates

Work · Source on file · 2026

## What it is

Job Scraping Agent is a Python library that collects job postings from many public sources in one call and returns them de-duplicated, scored and ranked as structured data. It can be called from Python, run from the command line or a scheduler, or handed to an AI model as a tool.

The sources are public job data: the listing endpoints of ten applicant-tracking platforms, remote job-board APIs, community hiring threads, national job APIs, any RSS feed and user-defined JSON endpoints. No language model is needed for any of those.

## What it does

- **One target string per source.** A source is written as a short descriptor such as `greenhouse:<company>`, `hn`, `reddit:<sub>` or `rss:<feed-url>`. The registry turns each string into an adapter, and a plain URL is matched to the right adapter by its host.
- **The same clean-up for every source.** Adapters only fetch and map raw fields. One shared pipeline then fills in tech stack, location, salary, remote flag and seniority from the text, so every source produces the same record.
- **Freshness tiers.** Each posting is classed by age as `realtime` (24 hours or less), `recent` (7 days), `aging` (30 days), `older` or `unknown`. By default nothing is dropped for age; old postings are kept and labelled.
- **Region tagging.** Each posting is tagged `us`, `remote`, `intl` or `unknown`. The command line keeps US and remote-friendly postings unless `--global` is passed.
- **A neutral quality score.** A 0 to 100 score for how complete a posting looks. Length, a named company, a location, a disclosed salary and a recognised tech stack add points; a stale date and phrases such as “unpaid” or “registration fee” take them away. It does not score fit to a candidate.
- **De-duplication across sources and runs.** Postings are keyed by a canonical URL with tracking parameters removed. With a SQLite store, a later run returns only postings it has not seen before.
- **Watch mode.** `--watch` polls on a loop and writes each new posting as one JSON line. The interval has random jitter, halves after a cycle that found new postings, never goes below 60 seconds, and backs off up to eight times when a cycle fails or every source errors.
- **Three ways in for other software.** An MCP server over stdio with `scrape_jobs`, `query_jobs` and `db_stats`; tool schemas for a model's tool-use loop; and a FastAPI service with `/scrape`, `/jobs/query`, `/stats` and `/health`.

## How it is used

1. Choose a job board and a feed that may list the same opening. Set a keyword and a freshness limit.
2. Check the counts from each source and the reasons for discarding postings. Compare the ranked results with the original URLs.
3. For a recurring feed, see AgentRoster. It uses this same code and keeps a record of previous runs.

## Under the hood

Everything sits behind one entry point. Sources are fetched concurrently under a cap, and a source that fails is recorded as an error without stopping the others. Each posting then goes through enrichment, freshness, filtering, quality scoring and de-duplication before the list is ranked by score and then by date.

- Sources: one adapter per source, each with a name and an async `fetch`; 35 adapter classes in `scraper/sources/`
- HTTP client: a shared `httpx` client with `tenacity` retries on timeouts, 429 and 5xx responses, and a capped wait when a source sends Retry-After
- Storage: SQLite in WAL mode, one row per canonical job, indexed on dates, company, source, seniority, score, freshness and region, with FTS5 full-text search and a LIKE fallback
- Schema: versioned (currently 2); opening an older database adds the newer columns in place
- Model surfaces: an MCP stdio server and JSON tool schemas that call the same functions as the command line
- HTTP service: FastAPI on uvicorn, with an optional API key checked on every route except `/health`
- Container: a Dockerfile that runs the service as an unprivileged user with the database on a mounted volume, and a Compose file with a health check and a smoke-test service

Tools and techniques · Python, API Integration, Web Scraping, FastAPI, Database Design, httpx

## Where should a broken source fail?

When one job board changes its markup, an empty result from that board looks a lot like a day with no openings. Keeping the source adapters separate lets me replay one response and check the parser before touching ranking or deduplication.

## Where it stands

The code was written in June 2026 in three commits: the library and command line, then the HTTP API and Dockerfile, then the Compose file and an end-to-end smoke test. The repository is private and has no release.

The web source, which reads arbitrary pages with a headless browser and a language model, ships with its extraction function left for the user to implement, and it stays off unless the browser option is turned on. The only test in the repository is the smoke-test script for the HTTP API; there are no unit tests.

## Availability

The source is not public.
