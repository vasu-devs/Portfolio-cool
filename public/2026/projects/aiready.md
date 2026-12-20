# AIReady

Assess a codebase for AI features and cost

AI · Local work · 2026

## What it is

AIReady is a browser tool that scores how ready a company and its codebase are for AI features, and says which one to build first. A visitor answers 14 multiple-choice questions, or scans a repository folder to fill in the codebase half, and gets a feasibility score from 0 to 100 with a written report.

It is aimed at founders and engineering leads deciding whether an AI project is worth starting. The assessment runs entirely in the browser, with no account. An optional server layer adds a paid report unlock and a roadmap written by Claude.

## What it does

- **Two scores, blended 60/40.** Organisation readiness (data, use-case clarity, leadership, delivery maturity, talent, governance) and codebase readiness (integration surface, architecture, network egress, data access) are each scored out of 100, then blended 60% organisation to 40% codebase. Every dimension is marked green, yellow or red with a one-line note.
- **A verdict on two axes.** The overall score gives a tier: high feasibility needs 70 or more and no red organisation dimension. The same score is plotted against the stated business value to land in one of four boxes: flagship, quick win, strategic bet or deprioritise.
- **Six AI directions, ranked.** An in-product assistant, predictive ML, document search, a coding copilot for the team, code modernisation and agentic automation are each rated Recommended, Consider, Caution or Not yet, with an integration path worded for the chosen stack. Twelve stacks are covered, from modern .NET to COBOL.
- **Caution is built into the rules.** Agentic automation is never rated Recommended. Document search is Not yet while the data sits locked behind the UI, and code translation never rises above Consider.
- **Scans a repository in the browser.** A folder picker reads the files locally and detects the dominant stack, its era, the architecture, the data access style and an estimated line count, each with a confidence level. The answers are pre-filled for review; the scan code makes no network request.
- **An effort estimate.** From the size band, the chosen directions and the score, it works out a range of person-weeks, team size and timeline. The code labels the figures illustrative.
- **A paid layer that can be left off.** Stripe Checkout sells a report unlock and a single-use roadmap credit. The server re-checks with Stripe that the session is paid, then issues an HMAC-signed token the browser presents later. With no backend deployed, the whole report shows for free.
- **A roadmap written by Claude.** The roadmap endpoint trims the assessment to the fields the model needs, calls Claude through the Anthropic SDK and returns one JSON object: executive summary, phases with exit criteria, risks, stack recommendations and next steps.

## How it is used

It is a static site. Opening `index.html` or serving the folder gives the free assessment. The payment and roadmap endpoints only answer under the Vercel dev server, with Stripe and Anthropic keys set in the environment.

```
python -m http.server 8080   # the free assessment, at http://localhost:8080
node --test test/            # the engine, scanner and estimator tests
npx vercel dev               # the site plus the /api payment and roadmap endpoints
```

1. Click “Scan a repository” and pick the project folder, or skip it and answer the codebase questions by hand. Scanning needs Chrome or Edge.
2. Answer the questions on strategy, organisation, codebase and goals. Scanned answers show a confidence chip and can be changed.
3. Read the report: the score ring, the two sub-scores, the red items to clear first, the ranked catalogue and the phased playbook. “Print / save PDF” uses the browser's print dialog.

## Under the hood

The scoring engine, the scanner and the estimator are plain JavaScript modules that never touch the page, so the same files load in the browser and in Node's test runner.

- src/engine.js: the questions, the weights, the verdict rules and the catalogue; one `assess(answers)` call returns the whole report as data
- src/scanner.js: classifies files by extension, parses .NET target frameworks, looks for service layers, ORMs and inline SQL, and estimates lines of code from a bounded sample
- src/pricing.js: the effort and team-size estimator
- src/app.js: the question wizard, the folder reader (up to 160 source files, the first 200 KB of each) and the report renderer
- src/payments.js: the browser side of checkout: locks the paid part of the report and stores tokens in localStorage
- api/: five Vercel serverless functions: config, checkout, entitlement, Stripe webhook with raw-body signature check, and roadmap
- Single-use credits: a Redis `SET … NX` through the Upstash or Vercel KV REST API, with an in-memory fallback for local runs
- test/: 41 tests on Node's built-in runner, with no test dependencies: 19 for the engine, 13 for the scanner, 9 for the estimator

Tools and techniques · JavaScript, HTML, CSS, Software Architecture, Web Design, Business Analysis

## Where it stands

A local project from June 2026, at version 1.0.0 in its manifest. No deployment address is on file and the go-live checklist in its payment notes is unticked, so nothing here shows it was ever put online or took a payment.

There are no user accounts: a purchase is remembered only in the buyer's browser storage, and recurring billing was left out. Without a Redis store, the single-use rule for roadmap credits is held in memory only. The scanner is a set of heuristics and the README says to review every detection. The README also says the integration advice for stacks other than .NET was not independently checked.

## Availability

The source is not public.
