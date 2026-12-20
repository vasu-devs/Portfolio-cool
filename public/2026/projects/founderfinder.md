# FounderFinder

Merge public company records and trace each match to its source

Work · Source on file · 2026

## What it is

FounderFinder is a local Python pipeline that builds a database of early-stage startups and their founders from public sources. It collects company records, reads each company's own website for more detail, gives every company an explained score from 0 to 100, and serves the result as a searchable page on your own machine.

## What it does

- **22 collectors for public sources.** One collector per source or group of sources, covering accelerator and venture portfolio pages, national company registries and gazettes in eight European countries, US securities filings for small raises, funding news feeds, and public launch and hiring posts.
- **Merges records without overwriting.** A company arriving from several sources becomes one row. Records match on a registry id first, then the website domain, then an exact normalised name, and by name only when there is a single candidate. An existing value is kept unless the new one comes from a source the code treats as authoritative.
- **Reads the company's own site.** A crawler scans the homepage and a few linked about, team, careers and contact pages for pre-launch wording, a pricing page, social links and links to public job boards, then lists the open roles from those boards.
- **Founder names checked against the page.** An optional step asks Claude, through the local `claude` command with tools disabled and a JSON schema, to name the founders on a company's site. A name is kept only if it appears word for word in the page text.
- **A score with every point explained.** Six components: stage, team size, hiring, launch window, topic fit and reachability. Each stored score carries the list of reasons behind it, and companies outside the configured regions score 0.
- **Classifies every company.** A funding tier (backed, raised, launched or hiring, registered only), region and country, a sector, and whether the company is AI-native, AI-enabled or neither. The rules are keyword lists, so the same input always gets the same label.
- **A faceted local website.** Filters combine and each option shows a live count. Opening a company shows its founders, links, open roles, the evidence behind it, the score breakdown, a status and notes.
- **Exports.** Ranked CSV files, a flat CSV with one row per founder, and an Excel workbook with a summary sheet built from formulas. If the workbook is open in Excel, a time-stamped copy is written instead of failing.

## How it is used

1. Filter the company index by sector and region. Check which records were merged for a company.
2. Compare the extracted details with the original site and inspect the score breakdown.
3. Export a filtered selection for review. Check ambiguous matches before treating two names as the same company.

## Under the hood

The stages are collect, enrich, score and export, and each can be run alone. Network work runs on a thread pool while database writes stay on one thread. All SQL lives in one repository module.

- Collectors: `founderfinder/collectors/`: one class per source behind a shared `Collector` contract; a failing collector is logged with an error code and the run moves on
- HTTP client: `requests` with retries, a hard time limit and size cap per request, and a minimum gap between calls to the same host
- Storage: SQLite with tables for companies, founders, signals, jobs and a suppression list
- Enrichment: BeautifulSoup and lxml for pages, `dnspython` to check a domain has mail records before any address is inferred
- Claude step: `claude -p` run headless with a call budget per run; a reported error such as a usage limit stops further calls
- De-duplication: a second pass that merges the same person written differently and same-named companies in the same country or sharing a domain core
- Website: FastAPI and uvicorn bound to 127.0.0.1, serving a static page and a small JSON API
- Logging: stable error codes such as `FF-HTTP-001`; the logging module's stated rule is never to log payloads, secrets or bodies

Tools and techniques · Python, SQLite, FastAPI, Web Scraping, Data Pipelines, Data Extraction

## Where it stands

Written on 26 and 27 September 2026 in 24 commits. The repository is private, with no release. The collected data is deliberately kept out of it.

The test suite has 26 test files that run offline against saved fixtures; the README lists what they cover. Websites are re-read only when the last scan is more than seven days old. Two accelerator sources give company names but no founders, and the README lists the sources it deliberately does not use.

## Availability

The source is not public.
