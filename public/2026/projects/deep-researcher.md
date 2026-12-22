# Deep Researcher

Trace a research report’s citations back to checked quotes

AI · Local work · 2026

## What it is

Deep Researcher rejects a report if a citation points to an unknown source or one without a verified passage. First, a string check looks for the exact quote in the retrieved text. Then a model judges whether it supports the claim.

## What it does

- **Split the question.** Researchers work in parallel with separate contexts. The planner calls for primary data and evidence against the proposed answer.
- **Set a budget.** `quick`, `standard`, `deep` and `exhaustive` allow 2 to 12 researchers, 2 to 5 rounds and 16 to 140 sources.
- **Search widely.** Every run includes OpenAlex and Crossref alongside configured searches through Tavily, SearXNG, OpenAI or Codex.
- **Find passages.** The reader hashes each document, extracts PDFs page by page and ranks passages across the whole text.
- **Challenge the findings.** An auditor looks for contradictions, gaps and missing viewpoints. Gaps can trigger another round within budget. Rejected evidence stays on record.
- **Require coverage.** A run needs verified quotes, evidence for at least three quarters of the planned workstreams and results from at least two independent sites.
- **Resume a run.** Watch progress, cancel or resume from SQLite checkpoints. Successful runs save Markdown and a JSON bundle of searches, text, evidence and diagnostics.

## How it is used

Use Python 3.11 or later. Choose a provider and optionally a model per role. Codex uses its own CLI login. Start with `standard`.

```
pip install -e ".[dev]"

researcher serve          # http://127.0.0.1:8000
researcher research "What is the strongest evidence for and against a four-day workweek?" --depth deep
researcher list           # recent runs
researcher eval --cases evals/benchmark.json --depth standard
```

Filter domains and dates, require primary sources or specify an audience and format. Find reports in `reports` and REST API documentation at `/docs`.

## Under the hood

Models plan, extract, audit and write. Code enforces quote matching, coverage and citation checks.

- Orchestration: An asyncio loop uses `asyncio.gather` for parallel research.
- Models: httpx connects to OpenAI, Anthropic or compatible endpoints. `codex exec` runs in a temporary read-only sandbox.
- Extraction: trafilatura reads pages and pypdf reads PDFs. The fetcher refuses private and local addresses.
- Ranking: Source type, domain, author, date, completeness, TLS and relevance help prioritise reading. The score cannot establish truth.
- Interfaces: FastAPI streams server-sent events to a browser dashboard. Typer handles the command line.
- Page content: Prompts tell models to ignore instructions inside retrieved pages.
- Tests: pytest substitutes model, search and fetch adapters. One case checks that an invented quote fails the run.

Tools and techniques · Python, FastAPI, Pydantic, SQLite, HTTPX, pytest

## What would make me trust a citation?

I want to start with one sentence in the final report and walk backwards to the passage that supports it. A bibliography alone can’t show me whether the writer has confused two studies or attached the right number to the wrong year.

## Where it stands

Local version 0.1.0 dates to July 2026 and declares an MIT licence. No release. One saved run includes a report and raw data. The five benchmark cases have pass criteria but no recorded results or measured accuracy.

The task runner and SQLite store suit a single machine. The API lacks authentication. Add it before exposing the service online. Higher research levels can incur substantial API costs.

## Availability

The source is not public.
