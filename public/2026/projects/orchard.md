# Orchard

Compare dated snapshots of the App Store across four countries

Work · Source on file · 2026

## What it is

Orchard is a research toolkit for studying the iPhone App Store. It has three parts: a Python collector that saves dated snapshots of Apple's public catalogue for the US, UK, Canada and Australia; a written set of rules for what each kind of evidence can and cannot prove; and a web dashboard that shows Apple's top charts, keeps a daily history of them and accepts imported monthly figures.

It is built to keep guesses out of the numbers. A rating count is never turned into revenue, a failed request is never read as an empty market, and a chart rank is shown as a rank, not as money.

## What it does

- **Snapshots the public catalogue.** For each search phrase in each storefront it saves what Apple returns, and it looks up a list of tracked apps by ID. Each app keeps its name, seller, rating count, average rating, version, download price, description, store address and the time it was fetched.
- **Resumes and stays under the limit.** Every response is written to its own file as it arrives, so an interrupted run picks up where it stopped. Requests go one at a time with at least 3.1 seconds between them, and the script refuses a shorter delay. Each address is tried at most twice.
- **Marks failures as unknown.** A request that fails is recorded with its error and shown as UNKNOWN in the report, and the run ends with exit code 1. Each snapshot carries its own list of limits, such as that result order is not a live search rank.
- **Writes a readable audit.** A second script turns a snapshot into one Markdown file: the tracked apps with their rating counts side by side for the four storefronts, then every search with its results in the order Apple returned them.
- **Live top charts with a daily history.** The dashboard reads Apple's top grossing and top free feeds, 100 apps each, by country and category. It refreshes a chart when you open it more than 24 hours after the last reading, or on request at most once a minute, and stores one reading per day.
- **Imports monthly figures under strict rules.** A signed-in user can paste or upload up to 2,000 monthly records of revenue, downloads or keyword popularity. Each must name its source and say whether it is reported or estimated. Unfinished months, months older than 30 months, negative values, duplicates and unsafe links are rejected.
- **A six-month signal that refuses gaps.** Growth is the mean of the last three months against the three before, and it is calculated only from six consecutive months of one comparable series. A missing month, or a mix of sources or countries, gives no answer.
- **A revenue timeline with dates.** Per app, every imported amount is listed with its month, source and basis. An annual run rate reported by a founder is kept as a separate dated entry and is never mixed into the monthly figures.

## How it is used

The collector needs Python 3.10 or later and nothing else: no packages, no server, no account. Search phrases and tracked app IDs go in `research-config.json`.

```
python -X utf8 scripts/collect_app_store.py --output research/2026-09-23
python -X utf8 scripts/summarize.py research/2026-09-23/snapshot.json --output research/2026-09-23/CATALOG.md
```

Use a new output folder for fresh evidence; pointing at an old one resumes its cached requests and does not refresh them. For a quick check add `--countries us --max-queries 2`.

## Under the hood

The method is written down in `SYSTEM.md` as an evidence ladder of seven labels, from a financial disclosure down to a rating count and a complaint. Each label states what it supports and what it does not. One rule sums it up: no arithmetic that turns reviews, installs, funding or list prices into revenue, and amounts stay empty when unknown.

- Collector: `scripts/collect_app_store.py`: standard library only, calling the `search` and `lookup` endpoints of Apple's iTunes Search API. Raw responses are named by a hash of the request address and written through a temporary file
- Audit: `scripts/summarize.py` renders the snapshot as Markdown tables
- Seed: `scripts/seed_dashboard.py` prepares the dashboard's starting data from a retained snapshot and Apple's chart feeds
- Dashboard: React 19 and TypeScript on Vinext with Vite and Tailwind CSS 4, built for Cloudflare. Its views include market, niches, revenue, history and data sources
- API routes: `/api/market` (charts, with the 24-hour and 60-second refresh rules), `/api/search` (catalogue search, 2 to 100 characters) and `/api/metrics` (imports)
- Storage: Cloudflare D1 through Drizzle, in two tables: chart readings by scope and day, and imported records by account and month
- Import guard: `lib/validation.ts`. The import route also requires sign-in, refuses requests from another origin and caps the upload size
- Checks: `scripts/check-data.mjs` and `scripts/check-revenue.mjs` assert the import rules, the six-month calculation and the ordering of the timeline

Tools and techniques · Next.js, React, TypeScript, Drizzle, PostgreSQL, Recharts

## Where it stands

Two commits, both on 22 September 2026, and one research run of that date on file. The delivery notes from the same day record what was checked by hand: a live chart of 100 apps refreshed and kept across requests, a signed-in import saved and shown, an anonymous import refused with 401 and a cross-origin one with 403, and the layout inspected on desktop and at 390 pixels wide. The repository is private.

The README is direct about the limits. The collector is automatic; judging relevance, checking revenue and reading reviews are manual. Nothing runs on a schedule, so charts are only collected when someone opens the dashboard. Dollar revenue and keyword history appear only if you import them from a source you have. Searches are capped at 20 results, which is a first screen and not a census. Apple's search API is documented only in its archive, with no promise it stays available.

## Availability

The source is not public.
