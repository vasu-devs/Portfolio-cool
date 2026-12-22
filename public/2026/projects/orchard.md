# Orchard

Compare App Store charts in four countries and trace each revenue figure to its source

Work · Source on file · 2026

## What it is

Orchard compares dated snapshots of the iPhone App Store across the US, UK, Canada and Australia. If a search fails, the report shows UNKNOWN. Otherwise a broken request could look like a market with no competition.

A Python collector records the catalogue. A web dashboard keeps daily chart readings separate from monthly figures you import. A high chart position alone says nothing about dollar revenue.

## What it does

- **Track apps.** Search each storefront by phrase and look up selected IDs. Each result includes seller, ratings, version, price, description, store link and fetch time.
- **Resume a scan.** Each response is saved as it arrives. Requests run in sequence at least 3.1 seconds apart, with at most two attempts per address. A shorter delay is refused.
- **Inspect failures.** Each failed request keeps its error and the run exits with code 1.
- **Compare markets.** Markdown tables put rating counts side by side and show each search in Apple’s response order. That order isn’t a measured live search rank.
- **Follow charts.** View 100 top grossing or top free apps by country and category. Opening a chart refreshes readings at least 24 hours old. Manual refresh is limited to once a minute. Only the latest reading per UTC day stays.
- **Import figures.** Signed-in users can paste or upload up to 2,000 monthly revenue, download or keyword records. Each needs a source and a reported or estimated label. Validation rejects incomplete months, data over 30 months old, negative values, duplicates and unsafe links.
- **Compare six months.** Growth compares the latest three-month mean with the previous three. A gap or change of country or source leaves the result blank.
- **Trace amounts.** Each monthly amount keeps its date, basis and source. Founder-reported annual run rates appear separately.

## How it is used

The collector needs only Python 3.10 or later, with no server or account. Set search phrases and tracked IDs in `research-config.json`.

```
python -X utf8 scripts/collect_app_store.py --output research/2026-09-23
python -X utf8 scripts/summarize.py research/2026-09-23/snapshot.json --output research/2026-09-23/CATALOG.md
```

Use a fresh directory for new evidence. Reusing a directory resumes cached requests without refreshing them. For a short run add `--countries us --max-queries 2`.

## Under the hood

Seven evidence labels distinguish financial disclosures from weaker signals such as ratings and complaints. Unknown amounts stay blank. Reviews, installs, funding and list prices never convert into revenue.

- Collector: `scripts/collect_app_store.py` calls `search` and `lookup` on Apple’s iTunes Search API. Responses use hashed addresses as names and pass through temporary files.
- Reports: `scripts/summarize.py` builds Markdown tables. `scripts/seed_dashboard.py` combines a retained snapshot with chart feeds.
- Dashboard: React 19 and TypeScript on Vinext, Vite and Tailwind CSS 4 for Cloudflare
- Routes: `/api/market` serves charts, `/api/search` accepts 2 to 100 characters and `/api/metrics` handles imports.
- Storage: Drizzle and Cloudflare D1 store charts by scope and day and metrics by account and month.
- Imports: `lib/validation.ts` checks records. The route checks sign-in, origin and upload size.
- Checks: `scripts/check-data.mjs` and `scripts/check-revenue.mjs` cover imports, growth and timeline order.

Tools and techniques · Next.js, React, TypeScript, Drizzle, PostgreSQL, Recharts

## Where it stands

Two private commits and one research run on 22 September 2026. Manual checks covered a 100-app live chart refresh and persistence, saved and displayed imports, anonymous rejection with 401, cross-origin rejection with 403 and layouts at desktop and 390 pixels.

Relevance, revenue checks and review reading remain manual. No scheduler collects charts while the dashboard is closed. Dollar revenue and keyword history require imports. Searches stop at 20 results. Apple’s API documentation is archived and continued availability is uncertain.

## Availability

The source is not public.
