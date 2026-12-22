# JevBrowse

Ask a browser to fill a form and see which fields it’s unsure about

AI · Source on file · 2026

## What it is

JevBrowse lets a Python script or agent control a browser by describing the controls it needs. If several buttons fit “Sign in”, it returns the candidates and their probabilities without clicking.

The caller supplies the task and values. Jev, TypeSafe AI’s System One model, chooses among controls in a snapshot. Playwright performs the action and reports the outcome and timing.

## What it does

- **Target a control.** Use a label such as “Email” or a snapshot index such as `#12`. A single `fill` request identifies all fields before typing the values.
- **Check the result.** `assert` and `wait_for` return passed, failed or inconclusive with a probability. `extract` returns a fixed choice, scale level or exact regex match.
- **Handle doubt.** Competing or low-confidence matches return `ambiguous`. No match returns `none`.
- **Confirm risky clicks.** If a click looks irreversible, such as paying, deleting or sending, the default response is `needs_confirmation`. Repeat the call with its one-time token.
- **Hand over a captcha.** A blocking hCaptcha, reCAPTCHA or Turnstile returns `needs_human`. `wait_for_human` supplies a screenshot and waits for the person or a `resume` call. JevBrowse never solves captchas.
- **Reuse a session.** Attach to Chrome or Edge over the DevTools protocol, use existing tabs and logins, then disconnect without closing the browser.
- **Restrict access.** Limit navigation and clicks by domain and uploads to one folder. Password fields stay masked. Optionally mask all typed values before model calls.
- **Choose an interface.** Use synchronous or asynchronous Python, 24 MCP tools over stdio or HTTP, a JSON command line or an HTTP JSON API with optional bearer authentication.

## How it is used

1. Take a snapshot and identify a control by label or index.
2. Request one action. Inspect competing matches before proceeding.
3. Check the next page state and hand over any human verification.

## Under the hood

The model can only choose from options the code supplies. Unknown IDs, non-finite numbers and invalid probability totals stop the action. The browser never receives model-written scripts, selectors, URLs or prose.

Immediately before input, the runtime checks the target’s fingerprint again. It discards stale decisions and never retries a browser action. The snapshot and freshness checks follow the precedent set by jev-ultrafast from browser-use.

- Snapshot: `browser/snapshot.js` reads controls, visible text and fingerprints in one `page.evaluate`, including open shadow roots and same-origin frames.
- Driver: Async Playwright controls Chromium through CDP.
- Providers: `typesafe` uses `jev-1.13.0`. `hybrid` handles unique exact names locally. `heuristic` works offline and `replay` uses recorded examples.
- Runtime: `BrowserRuntime` handles policy, evidence, upload checks and JSONL tracing across all interfaces.
- Caches: Page changes clear snapshots and read-only decisions. Both stay in memory within one session.
- Regex: A child process stops after 2 seconds. A thread timeout can’t interrupt a runaway pattern while Python’s `re` holds the interpreter lock.
- Tests: pytest covers units and 16 local fixture pages in headless Chromium without paid API calls.

Tools and techniques · Python, Playwright, MCP, Browser Automation, AI Agent Development, FastAPI

## Measured

- 15 of 15: steps of the fixture flow succeeded in the one live run
- 387 to 876 ms: median decision time per method in that run
- about 13,000: input tokens for the whole 15-step run
- 42, 146, 296 ms: one `fill` of 1, 3 and 6 fields offline: browser cost only, no model call
- 63 ms: median snapshot of a page with 300 inputs
- 98%: line coverage at the first measurement, with 371 tests passing

Local fixture pages on one Windows 11 laptop, 27 September 2026. Live timings come from a single Jev run and are indicative only.

## Where it stands

Version 0.1.0 spans five private commits on 27 September 2026. The final reported suite size was 504 tests.

There’s no vision support for canvas or unlabelled image buttons. Closed shadow roots and cross-origin frames are reported without indexing. Uploads require a real file input. A hostile page can alter the snapshot helper. There’s no isolation. The caller handles counting, date comparisons and arithmetic. Control selection accuracy hasn’t been measured on a labelled set.

## Availability

The source is not public.
