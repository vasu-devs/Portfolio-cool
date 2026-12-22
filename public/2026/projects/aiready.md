# AIReady

Score an AI project against both the organisation and its codebase

AI · Local work · 2026

## What it is

AIReady helps founders and engineering leads choose which AI feature to build first. A codebase can score well and still miss the highest feasibility tier if even one part of the organisation scores red.

Answer 14 questions in the browser or let a local folder scan fill in the technical answers for review.

## What it does

- **Weigh both sides.** The organisation contributes 60% of the score and the codebase 40%. Each dimension gets a colour and a short explanation. High feasibility requires at least 70 out of 100 and no organisational reds.
- **Compare value and feasibility.** Business value and feasibility place the project in one of four categories, from flagship to deprioritise.
- **Rank six options.** Compare an assistant, predictive ML, document search, a coding copilot, code modernisation and agentic automation. Integration advice covers twelve stacks from modern .NET to COBOL.
- **Apply limits.** Document search gets “Not yet” if data is accessible only through the UI. Code translation tops out at “Consider” and agentic automation never gets “Recommended”.
- **Scan locally.** The scanner estimates stack, era, architecture, data access and line count with confidence levels. It makes no network requests.
- **Estimate effort.** Size, scope and score give illustrative ranges for person-weeks, team size and timeline.
- **Unlock a report.** Without a backend the full report is free. With payments enabled, the server confirms payment with Stripe before issuing an HMAC-signed token.
- **Plan the work.** A single-use credit buys a roadmap. The server sends selected fields to Claude and returns JSON with phases, exit criteria, risks, stack advice and next steps.

## How it is used

Open `index.html` or serve the folder. The optional payment and roadmap endpoints need the Vercel dev server and Stripe and Anthropic keys.

```
python -m http.server 8080  # http://localhost:8080
node --test test/  # engine, scanner and estimator
npx vercel dev  # include API endpoints
```

1. In Chrome or Edge, choose “Scan a repository” and select a folder. You can also answer by hand.
2. Review the suggested answers and complete the strategy, organisation and goals questions.
3. Check the red items, ranked options and phased playbook. Choose “Print / save PDF” to keep a copy.

## Under the hood

The scoring, scanning and estimation modules use plain JavaScript independent of the page, so Node can test them directly.

- src/engine.js: `assess(answers)` applies weights and rules and returns the report.
- src/scanner.js: Checks extensions, .NET targets, service layers, ORMs and inline SQL.
- src/pricing.js: Estimates effort and staffing.
- src/app.js: Reads up to 200 KB from each of up to 160 source files and renders the questionnaire and report.
- src/payments.js: Handles checkout and stores tokens in localStorage.
- api/: Five Vercel functions handle configuration, checkout, entitlement, Stripe webhook signature checks and roadmaps.
- Credits: Redis `SET … NX` via Upstash or Vercel KV prevents reuse.
- test/: 41 Node tests cover the engine, scanner and estimator.

Tools and techniques · JavaScript, HTML, CSS, Software Architecture, Web Design, Business Analysis

## Where it stands

Local version 1.0.0 from June 2026. Deployment and live payments are unconfirmed. There are no accounts or recurring payments. Only the buyer’s browser remembers purchases. Without Redis, credit use survives only in memory.

Review every scan result. Detection uses rules of thumb and integration advice beyond .NET hasn’t been independently checked.

## Availability

The source is not public.
