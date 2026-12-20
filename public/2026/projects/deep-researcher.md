# Deep Researcher

Check each citation against a passage in the source before a report passes

AI · Local work · 2026

## What it is

Deep Researcher takes an open question and returns a written report in which every citation must lead to a source that was fetched and to a quote that was checked against it; otherwise the run fails. It splits the question into parallel workstreams, searches the web and scholarly indexes, reads the pages, and keeps a ledger of claims with the exact quote that supports each one.

It is for research where the reader needs to audit the answer, not just read it. It runs from a command line, a REST API or a small browser dashboard, with OpenAI, Anthropic, a local OpenAI-compatible model or a signed-in Codex CLI doing the language work.

## What it does

- **Plans, then fans out.** A lead planner breaks the question into workstreams, including one that looks for disconfirming evidence and one that goes after primary data. Each is researched at the same time in its own context.
- **Four effort levels.** `quick`, `standard`, `deep` and `exhaustive` set the number of parallel researchers (2 to 12), the rounds of research and audit (2 to 5) and the source cap (16 to 140).
- **Searches several places.** Tavily, SearXNG, OpenAI's web search or Codex's web search, depending on what is configured, plus OpenAlex and Crossref for scholarly work on every run.
- **Reads the source, not the snippet.** Pages are fetched and reduced to text, PDFs are read page by page, and each document gets a content hash. The passages most relevant to the question are picked from anywhere in the document, not just its opening.
- **Checks every quote twice.** A claim is kept only if its quote is found in the fetched text by a plain string check, and a separate model pass then agrees that the quote supports the claim. Rejected evidence is kept on record.
- **Audits before it writes.** An adversarial auditor looks for unsupported claims, contradictions and missing viewpoints. If gaps remain and the budget allows, another research round runs.
- **Refuses to write on thin evidence.** A run fails instead of producing a report when no quote verified, fewer than three quarters of the workstreams have verified evidence, or fewer than two independent sites were retrieved. The finished report fails too if it cites an unknown source or one with no verified excerpt.
- **Restartable and watchable.** Runs are checkpointed in SQLite, stream progress as server-sent events, and can be cancelled or resumed. Each successful run saves a Markdown report and a raw JSON bundle of the search results, source text, evidence and diagnostics.

## How it is used

It needs Python 3.11 or newer. A settings file chooses the model provider and, optionally, a different model for each role: planner, scout, auditor, verifier, synthesis and judge. With the Codex provider no API key is stored in the project; it calls the Codex CLI, which uses its own login.

```
pip install -e ".[dev]"

researcher serve          # dashboard and API on http://127.0.0.1:8000
researcher research "What is the strongest evidence for and against a four-day workweek?" --depth deep
researcher list           # recent runs
researcher eval --cases evals/benchmark.json --depth standard
```

A request can also restrict or exclude domains, set a date range, name the audience, pick a format (report, brief, memo or literature review) and require primary sources. Finished reports are written to a `reports` folder; the API documents itself at `/docs`.

The README warns that API costs can be substantial at the higher levels and suggests starting with `standard`.

## Under the hood

Search, date and domain filtering, document parsing, hashing, quote matching and the final acceptance gates are ordinary code. The models plan, extract, audit and write, but they do not get to declare their own work correct.

- Orchestrator: one asyncio loop: plan, research rounds with `asyncio.gather`, audit, quality gate, synthesis, citation check
- Models: one client for OpenAI, Anthropic and OpenAI-compatible endpoints over httpx; the Codex provider runs `codex exec` in a temporary folder with a read-only sandbox
- Fetching: httpx with trafilatura for web pages and pypdf for PDFs; local and private addresses are refused
- Scoring: a rule-based triage score from source type, domain, author and date, completeness of the extract, TLS and query relevance; the README calls it a triage signal and never a truth score
- Store: SQLite for run state and evidence
- Interfaces: FastAPI with a server-sent events stream, a Typer command line, and a single-file HTML dashboard
- Untrusted input: the prompts tell each model to treat page content as data and ignore instructions inside it
- Tests: pytest with fake model, search and fetch adapters, so the whole pipeline runs without spending API credits; one test checks that an invented quote fails the run

Tools and techniques · Python, FastAPI, Pydantic, SQLite, HTTPX, pytest

## What would make me trust a citation?

I want to start with one sentence in the final report and walk backwards to the passage that supports it. A bibliography alone can’t show me whether the writer has confused two studies or attached the right number to the wrong year.

## Where it stands

Version 0.1.0, dated July 2026; its package file declares the MIT licence. It lives in a local folder and has no release. One run is saved with its report and raw bundle.

A benchmark runner and five cases are included, with pass marks enforced in code, but no benchmark results are on file, so there is no measured accuracy to report. The README says the same: it makes no state-of-the-art claim. It is built for one machine: SQLite, an in-process task runner and no authentication on the API, which the README says to add before exposing it to the internet.

## Availability

The source is not public.
