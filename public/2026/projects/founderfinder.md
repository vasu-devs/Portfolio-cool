# FounderFinder

Trace a startup’s score and founder names back to public sources

Work · Source on file · 2026

## What it is

FounderFinder combines public startup records into a searchable local index of companies and founders. A registry ID takes priority over a domain. A name alone counts as a match only when exactly one company has that normalised name.

## What it does

- **Gather records.** 22 collectors cover accelerator and venture portfolios, registries and gazettes in eight European countries, US securities filings, funding feeds and public launch and hiring posts.
- **Fill gaps.** New details fill empty fields. Only sources designated as authoritative can replace existing values.
- **Read company sites.** The crawler checks home, team, about, careers and contact pages for launch clues, pricing, social links and job boards. It lists openings from linked boards.
- **Check founder names.** An optional Claude step suggests founders. A name survives only if it appears in the page text, ignoring case.
- **Explain the score.** Stage, team size, hiring, launch window, topic fit and reachability contribute to a score out of 100. Companies outside the configured regions score 0.
- **Classify companies.** Rules assign funding tier, region, country and sector and distinguish AI-native, AI-enabled and other companies.
- **Explore the index.** Filters show live counts. Open a company to see evidence, roles, founders, scores, status and notes.
- **Export results.** Choose ranked CSVs, a CSV row per founder or an Excel workbook with a formula-based summary. If Excel has the workbook open, the exporter writes a timestamped copy.

## How it is used

1. Filter by sector and region, then inspect merged records.
2. Compare the details with the company site and check the score breakdown.
3. Review ambiguous matches before exporting a selection.

## Under the hood

Collection, enrichment, scoring and export can run separately. Python threads share network work while a single thread writes to SQLite.

- Collectors: Each implements `Collector`. A failure logs an error code and the run continues.
- Requests: `requests` limits time and size, retries failures and spaces requests per host.
- Storage: SQLite stores companies, founders, signals, jobs and a suppression list.
- Pages: BeautifulSoup and lxml parse pages. `dnspython` checks mail records before address inference.
- Claude: `claude -p` runs without tools under a JSON schema and a call budget. A reported error stops further calls.
- Second pass: Merge spelling variants of a person’s name and same-named companies sharing a country or domain core.
- Local site: FastAPI and uvicorn serve a static page and JSON API on 127.0.0.1.

Tools and techniques · Python, SQLite, FastAPI, Web Scraping, Data Pipelines, Data Extraction

## Where it stands

24 private commits on 26 and 27 September 2026. No release. Collected data stays separate. The 26 test files use saved examples offline.

Sites are revisited only after seven days. Two accelerator sources supply company names without founders. Some sources are deliberately excluded.

## Availability

The source is not public.
