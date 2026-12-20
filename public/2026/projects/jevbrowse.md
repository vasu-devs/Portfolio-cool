# JevBrowse

Let an agent act on a browser page and hand control back to you

AI · Source on file · 2026

## What it is

JevBrowse is a Python library that lets an agent or a script drive a real browser by saying what it wants, such as “fill the login form with these values and sign in” or “is the order confirmation visible?”. It takes one indexed snapshot of the live page, asks a small decision model which control each request means, and carries the action out through Playwright.

It splits the work in two. The caller decides what to do and supplies the values. JevBrowse decides where on the page that lands and reports whether it worked, with probabilities and timings, so the caller can act on doubt instead of guessing. The decision model is Jev, TypeSafe AI's System One model, which only chooses among options and writes no text. When something needs a person, such as a captcha, it stops and hands the page over.

## What it does

- **Acts by description.** `open`, `click`, `type`, `fill`, `select`, `check`, `upload`, `press`, `scroll` and `navigate` take a short description (“Email”, “the Sign in button”) or an index such as `#12` from the latest page digest. `fill` grounds every field of a form in one request, then types each value.
- **Checks and reads the page.** `assert` and `wait_for` return passed, failed or inconclusive with a probability. `extract` answers a question with one of a fixed set of options, a level on a scale or an exact regex match, never free prose.
- **Says when it is unsure.** If several controls fit, or the best one is below the threshold, nothing is executed and the result is `ambiguous` with the candidates and their probabilities. If nothing fits, the result is `none`.
- **Asks before irreversible actions.** Before a click, a risk question asks whether the action looks irreversible, such as pay, delete or send. By default it then returns `needs_confirmation` with a one-time token, and the caller must repeat the same call with the token.
- **Hands captchas to a human.** It detects hCaptcha, reCAPTCHA and Turnstile widgets in code and never tries to solve them. A submit that one blocks returns `needs_human`; `wait_for_human` then blocks, with a screenshot, until the person has finished or `resume` is called.
- **Works in your own browser.** It can attach over the DevTools protocol to a Chrome or Edge you already have open, reuse its tabs and logins, and disconnect afterwards without closing anything it did not launch.
- **Stays inside limits you set.** A domain allowlist refuses navigation and clicks that would leave it. Uploads are only allowed from one named folder. Password fields are always masked, and an option masks every value the session has typed before anything is sent to the model.
- **Four ways in, one runtime.** A Python SDK in async and sync forms, an MCP server with 24 tools over stdio or HTTP, a command-line tool that prints JSON, and an HTTP JSON API with optional bearer-token auth.

## How it is used

1. Ask the runtime for a snapshot of the current page. Identify the target by its label or its index in that snapshot.
2. Request a single interaction. If the result is ambiguous, inspect the candidate controls before continuing.
3. Check the result against the next page state. Hand the browser to a person if the flow requires human verification.

## Under the hood

The safety of the design rests on one rule: the model only ever picks from candidates that the code produced. No selector, script, URL or free text from a model reaches the browser, and every answer is validated before use; unknown ids, non-finite numbers and probabilities that do not add up are rejected with no action taken.

The second rule is freshness. Immediately before any input the target's fingerprint is checked again. A decision that has gone stale is thrown away, and a browser action is never retried. The README credits the jev-ultrafast project from browser-use as the precedent for the atomic snapshot and the freshness guards.

- Snapshot: `browser/snapshot.js`, run with a single `page.evaluate`: indexed controls, visible text and freshness fingerprints in one read, including open shadow roots and same-origin iframes
- Driver: `browser/playwright_driver.py`: async Playwright on Chromium, with input sent through CDP
- Decision providers: `typesafe` (every decision goes to Jev, pinned to `jev-1.13.0`), `hybrid` (a unique exact name match is answered locally, the rest goes to Jev), `heuristic` (offline) and `replay` (recorded fixtures, used by the tests)
- Runtime: `runtime/runtime.py`: the `BrowserRuntime` class, with the policy engine, evidence, upload checks and JSONL tracing beside it
- Caches: a snapshot cache and a cache for read-only decisions, both keyed to a marker of the page's content and dropped when it changes; nothing is kept on disk or shared between sessions
- API layer: `api/cli.py`, `api/mcp_server.py` and `api/http_server.py` (FastAPI), all calling the same runtime; errors carry stable codes and no stack traces
- Regex extraction: runs in a child process that is killed after 2 seconds, because Python's `re` holds the interpreter lock and a thread timeout could not stop a runaway pattern
- Tests: pytest: unit tests, and browser tests in headless Chromium against 16 local fixture pages; none call a paid API

Tools and techniques · Python, Playwright, MCP, Browser Automation, AI Agent Development, FastAPI

## Measured

- 15 of 15: steps of the fixture flow succeeded in the one live run
- 387 to 876 ms: median decision time per method in that run
- about 13,000: input tokens for the whole 15-step run
- 42, 146, 296 ms: one `fill` of 1, 3 and 6 fields offline: browser cost only, no model call
- 63 ms: median snapshot of a page with 300 inputs
- 98%: line coverage at the first measurement, with 371 tests passing

From the project's evaluation notes of 27 September 2026, on one Windows 11 laptop against local fixture pages. The live figures come from a single run with Jev, so they are indicative and not a benchmark.

## Where it stands

Version 0.1.0, built in five commits on 27 September 2026, in a private repository. The last commit message puts the test suite at 504 tests.

The README lists the limits. There is no vision, so canvas interfaces and image-only buttons without accessible names are out of scope. Closed shadow roots and cross-origin iframes are not indexed, only reported. Uploads need a real file input. A hostile page can tamper with the snapshot helper, and no isolation is claimed. Jev does not count, compare dates or do arithmetic, so that stays with the caller. Grounding accuracy has not been measured on a labelled set, and the only live timings are the single run above.

## Availability

The source is not public.
