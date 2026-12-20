# Dreamer

Turn rough ideas into research and build plans

AI · Source on file · 2026

## What it is

Dreamer is an idea vault where AI agents develop what you put in. You type or dictate a rough thought; agents research it, look for prior art, draft a plan, criticise the plan and revise it, and the result is a seven-section document you review section by section. Nothing an agent writes is applied on its own: every change arrives as a proposal you accept, edit or reject.

A second part, Discovery, takes no input at all. When switched on it generates new software startup ideas once a day, puts them through a staged evaluation designed to kill weak ones, and writes a set of documents for the ideas that survive. Both parts share one backend, with a web app and a mobile app in front of it.

## What it does

- **Captures before anything can fail.** The raw text is saved on the device before any network or model call, in IndexedDB on the web and SQLite on mobile, with visible queued, syncing and synced states. A fixed idempotency key per capture means a retry creates exactly one idea, and if the AI step fails the raw thought is saved as it is.
- **Runs a fixed agent cycle.** Research and prior-art agents work in parallel with web search. The plan agent starts only when both have succeeded, then critique, then refine. The chain stops there and waits for you, so agents cannot keep running on their own.
- **Agents propose, you decide.** The living document has seven sections: problem, solution, market, prior art, risks, plan and open questions. Database triggers allow an agent to insert only a proposed version. You accept, edit and accept, or reject with a reason, and your recent rejections are given to the next cycle.
- **Survives crashes and retries.** A state change and its follow-up work are written in one transaction through an outbox table. Each run holds a ten-minute lease renewed by a heartbeat, and failed calls back off and stop after three attempts. Archiving an idea cancels its run mid-flight.
- **Evaluates ideas adversarially.** Discovery convenes 11 independent fields by default. Each one scouts candidates from dated evidence, screens them, runs a falsification pass whose job is to find the incumbent or the dead precedent, and sends survivors to 16 committees scoring 53 criteria. A candidate scoring below 40% of the maximum on a failure tribunal that holds a veto is eliminated, and a field may end with no winner.
- **Counts every model call.** Each provider call first reserves its worst-case cost in an append-only ledger and then settles the real usage. A rolling 24-hour limit on calls and on spend pauses the worker when it is reached. Web research is capped at 6 searches and 5 page fetches per run.
- **Refuses to publish a bad day.** Before a Discovery day is marked done, a guard checks that every field is present once and reached a decision with the documents it owes. A day that fails is quarantined: kept for audit, hidden from the product.
- **Works with two model backends.** Agents call one provider interface. The Anthropic API is the production backend; a signed-in Codex command line can stand in for local runs and is rejected at production start-up.

## How it is used

Locally it runs as a Docker Compose stack that builds Postgres, applies the migrations and starts the API, the worker and the web app. It needs a model credential: an Anthropic API key, or a signed-in Codex command line. Discovery is off by default and is switched on with `DISCOVERY_ENABLED=true`. The README marks the Compose file as a development convenience, never a production manifest.

```
docker compose --profile agents up --build   # Postgres, migrations, API, worker, web

# or by hand, from server/
npm ci && npm run migrate
npm run dev            # the API
npm run dev:worker     # the agent worker, a separate process

# from web/
npm ci && npm run dev
```

In the web app: capture a thought on the Vault page, open the idea to read the living document and work through the review queue, and open Discovery for the daily editions, each field's candidates and scores, and the documents written for the winners.

## Under the hood

The backend is two processes over one PostgreSQL database: an HTTP API that must answer in seconds, and an agent worker whose runs hold a model conversation open for minutes. Everything autonomous goes through one durable queue table. What runs next is decided by pure functions, called reactors, that take a finished run and its siblings and return the next kinds to enqueue.

- API: Node and TypeScript on Express, `zod` validation on every request, raw parameterised SQL through `pg` with hand-written migrations and no ORM
- Worker: claims runs with `FOR UPDATE SKIP LOCKED` behind a per-user lock and running cap, so one person's backlog cannot starve the rest
- Agents: one class per kind (research, prior art, plan, critique, refine) with an injected model provider; each makes an open reasoning call, then a structuring call with forced tool use so the output always validates
- Discovery: scout, shortlist, falsify, board, deep research, document and finalise agents; agents return validated output and one module derives every database write in the settling transaction
- Model providers: `@anthropic-ai/sdk` and the Codex command line behind one interface, wrapped by an accounting layer and a dated price table
- Web: React 18 and Vite, TanStack Query, a server-sent event stream that invalidates exact query keys, and `marked` with DOMPurify and Mermaid for documents
- Mobile: Expo and React Native, an SQLite capture outbox, sessions in the OS keystore, and on-device speech recognition with no cloud fallback
- Sessions: bcrypt password hashes, short-lived access tokens, and rotating refresh tokens where reusing an old one revokes the whole family
- Operations: readiness and Prometheus metrics endpoints, an operator role with audit rows, and guarded backup, restore and maintenance commands

Tools and techniques · TypeScript, Node.js, PostgreSQL, React, React Native, Docker

## Who changed the idea?

Start with “a notebook for my research”. An agent might turn that into “a subscription product for research teams”. Three assumptions crept in with six words. There’s now a customer, a price model and a team. Keeping the initial note beside the proposal means I can accept the useful parts without mistaking the rest for something I decided.

## Where it stands

The commit history runs from 10 to 19 July 2026, and the project's own records show work continuing into September; this page describes that later state. The repository is private. The README calls it a release candidate for a controlled closed beta, not a publicly verified deployment.

Its own records say the local Docker app was last updated on 8 September 2026 after 393 backend unit tests, 62 database integration tests and 31 web tests passed, with a database restore drill, and that the Discovery engine has run complete editions. Two gates remain open by its own account: a real staging deployment with managed Postgres, and a signed Android build accepted on physical devices. Open registration, mobile encryption at rest and load testing are also listed as not done.

## Availability

The source is not public.
