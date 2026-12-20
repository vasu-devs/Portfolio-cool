# AI Funding Radar

Find early AI funding rounds and merge repeat coverage

Work · Local work · 2026

## What it is

AI Funding Radar reads funding news feeds, picks out the articles that report an AI startup raising an early round, and stores each round once with its stage, amount and investors. Every run writes a Markdown digest, and a local dashboard lets you search and filter what it has collected.

It is for following who is funding which AI companies without reading the same announcement in ten outlets. What it shows is what the press reported, as parsed by rules; it does not check the reports.

## What it does

- **Pulls from 21 feeds.** Thirteen Google News searches spread across regions (the US, India, Europe, Asia-Pacific, the Middle East, Latin America and Africa), each limited to the last three days, plus eight publication feeds: TechCrunch's venture and AI sections, VentureBeat AI, FinSMEs, EU-Startups, Tech Funding News, Inc42 and e27.
- **Keeps only qualifying rounds.** An article must hit an AI keyword, read like a funding event, and be a pre-seed to Series B round, any round of $50M or more, or a round of unknown stage of at least $2M.
- **Reads the round out of the headline.** Rules extract the company name, the stage, the amount, the lead investor and the participants from phrases such as “led by X, with participation from Y”. Amounts in rupees, crore, euros, pounds, yen, won and other currencies are converted to dollars.
- **Counts a round once.** Articles are deduplicated by address and by title, and a round is keyed by company name and amount in millions, so the same raise covered by many outlets is stored as one row.
- **Flags the ones to watch.** A round is marked top-VC when an investor matches a hand-kept list of 89 firms, by name, alias or partial match, and frontier when the text mentions areas such as foundation models, robotics or chips. Rounds with both, or top-VC with $50M or more, go to a watchlist at the top of the digest.
- **Looks up the company's public site.** It finds the company's website from the article or by trying obvious domains, then records the contact details the company itself publishes there: a contact address, a LinkedIn page and an X account. It is limited to 25 companies per run with a pause between requests, and reads only the company's own home page and contact page.
- **A digest and a leaderboard.** Each run saves a timestamped digest of the new rounds and overwrites `latest.md`. The digest ends with the investors seen most often across everything collected so far.
- **A dashboard over the database.** A local page lists the rounds with search and filters for stage, region, top-VC, frontier and whether contacts were found, next to the investor leaderboard and the firm list. A button starts a new scan in the background.

## How it is used

It needs Python and four packages. One command does a full run; a second starts the dashboard. A PowerShell script registers a Windows scheduled task that repeats the run every 12 hours.

```
pip install -r requirements.txt
python run_radar.py              # fetch, qualify, look up sites, write the digest
python run_radar.py --no-enrich  # skip the company-site lookups
python serve.py                  # dashboard on http://127.0.0.1:8765
.\setup_schedule.ps1             # run it every 12 hours
```

Stages, keyword lists, the $50M threshold, the news searches and the lookup limits are all in one config file. The firm list is a JSON file you can add to, with aliases.

## Under the hood

A run is four steps in one function: fetch, qualify, look up, report. There is no language model in it; qualifying and extraction are keyword lists and regular expressions.

- Feeds: requests and feedparser
- Extraction: regular expressions for stage, amount, company and investors, with a fixed table of rough exchange rates
- Storage: SQLite with three tables: rounds, companies and investors
- Site lookup: BeautifulSoup over the article and the company's home and contact pages; Google News links are resolved to the original article first
- Dashboard server: Python's standard `http.server`, with no extra dependencies, reading the database on every request
- Dashboard page: plain HTML, CSS and JavaScript

## Where it stands

A local tool dated June 2026, not packaged or published, with no tests. The folder holds 24 digests from runs between 12 June and 2 July 2026.

Its README states the limits: coverage is whatever English-language press reports through free feeds, extraction is heuristic, and company names sometimes parse wrongly, which is why each row keeps the link to the original headline. The exchange rates are fixed numbers in the config, so converted amounts are approximate.

## Availability

The source is not public.
