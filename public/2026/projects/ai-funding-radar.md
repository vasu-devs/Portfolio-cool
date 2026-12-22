# AI Funding Radar

Follow AI funding across 21 feeds and count repeat announcements once

Work · Local work · 2026

## What it is

AI Funding Radar turns news about AI startups into a searchable list of funding rounds. When several outlets report the same deal, it groups the stories by company and amount so the round counts once.

Each run produces a Markdown digest of new rounds. The investor rankings at the end draw on every run so far.

## What it does

- **Gather stories.** Thirteen regional Google News searches cover the past three days. Eight publication feeds include TechCrunch, VentureBeat AI and Inc42.
- **Select rounds.** Stories need an AI keyword and language indicating a raise. Qualifying rounds run from pre-seed to Series B, plus any round of $50M or more and unknown stages from $2M.
- **Read the headline.** Rules pick out the company, stage and amount. Phrases such as “led by X, with participation from Y” distinguish the lead investor from other backers.
- **Remove repeats.** The first pass checks article addresses and titles. The second matches the company and amount in millions, falling back to the article address.
- **Watch investors.** Names, aliases and partial matches identify backers from a list of 89 firms. A match puts the round on the watchlist if it reaches $50M or covers fields such as robotics, chips or foundation models.
- **Find public contacts.** For up to 25 companies per run, the tool follows or guesses the company domain and checks only the home and contact pages for email, LinkedIn and X. It pauses between requests.
- **Read the digest.** Each scan saves a dated copy and replaces `latest.md`.
- **Search locally.** Filter by stage, region, investor flag, frontier technology or contact availability. Start another scan in the background.

## How it is used

Install four Python packages. On Windows, the PowerShell script schedules a scan every 12 hours.

```
pip install -r requirements.txt
python run_radar.py  # write the digest
python run_radar.py --no-enrich  # skip site lookups
python serve.py  # http://127.0.0.1:8765
.\setup_schedule.ps1  # schedule scans
```

Adjust searches, keywords, stages, thresholds and lookup limits in the configuration. Add firms and aliases in JSON.

## Under the hood

Keywords and regular expressions handle selection and extraction without a language model.

- Feeds: requests and feedparser
- Storage: SQLite tables for rounds, companies and investors
- Site lookup: BeautifulSoup reads the original article after resolving Google News links, then parses company pages.
- Dashboard: Python’s `http.server` reads SQLite on each request and serves plain HTML, CSS and JavaScript.

## Where it stands

Local tool from June 2026. It produced 24 digests between 12 June and 2 July 2026. Unpackaged and unpublished, with no tests.

Coverage depends on free English-language press feeds. Reports go unverified, fixed exchange rates give approximate dollar amounts and the rules sometimes misread company names. Each row links back to the original headline.

## Availability

The source is not public.
