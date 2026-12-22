# Dreamer

Turn a rough idea into a plan and review each change an AI agent proposes

AI · Source on file · 2026

## What it is

Dreamer turns a typed or dictated idea into a seven-section plan you review one section at a time. Even at the database level, agents can only propose changes. Reject a suggestion with a reason and the next round sees that feedback.

An optional daily search called Discovery starts without a prompt. It looks for software startup ideas, tries to find evidence against them and writes up survivors. A field can finish the day without a winner.

## What it does

- **Save the thought first.** The web app writes to IndexedDB and mobile uses SQLite before any network or model call. A fixed key prevents duplicates on retry. The raw text survives a failed AI call.
- **Wait for both searches.** Research and prior art searches run in parallel. Both must succeed before planning begins. Critique and revision follow, then the agents stop for review.
- **Review a proposal.** Accept, edit and accept, or reject changes to the problem, solution, market, prior art, risks, plan and open questions. Database triggers enforce proposal status.
- **Recover interrupted work.** Each change and its follow-up share an outbox transaction. A heartbeat renews a ten-minute lease. Failed calls stop after three attempts. Archiving cancels an active run.
- **Look for a reason to stop.** Discovery looks for established competitors and failed precedents in 11 fields by default. Then 16 committees score survivors on 53 criteria. A score below 40% from a panel with veto power eliminates a candidate.
- **Limit model use.** An append-only ledger reserves the maximum cost before each call and settles actual usage afterwards. Rolling 24-hour call and spend limits pause the worker. Each research run gets 6 searches and 5 page fetches.
- **Check the edition.** Each field must appear exactly once with a decision and all required documents. Incomplete editions stay available for audit and hidden from readers.
- **Choose a provider.** Production requires the Anthropic API. A signed-in Codex command line works locally and is rejected at production start-up.

## How it is used

For development only, Docker Compose starts Postgres, runs migrations and launches the API, worker and web app. Supply an Anthropic API key or sign in to Codex. Discovery stays off unless you set `DISCOVERY_ENABLED=true`.

```
docker compose --profile agents up --build

# or by hand, from server/
npm ci && npm run migrate
npm run dev            # API
npm run dev:worker     # separate worker process

# from web/
npm ci && npm run dev
```

Capture a thought in Vault. Open the idea to review proposals. Discovery lists daily editions, candidates, scores and documents for the winners.

## Under the hood

An HTTP request needs an answer in seconds. A model conversation can last minutes. Separate API and worker processes share PostgreSQL. Functions called reactors compare a completed run with its siblings to decide what enters the queue next.

- API: Node, TypeScript and Express with `zod` validation, parameterised SQL through `pg` and hand-written migrations
- Queue: The worker claims jobs with `FOR UPDATE SKIP LOCKED`. Per-user locks and caps keep a backlog from monopolising the worker.
- Agents: Each agent makes a reasoning call, then a forced tool call for structured output.
- Discovery: Agents return validated results. A single module translates them into database writes in the same transaction.
- Accounting: A shared interface wraps `@anthropic-ai/sdk` and Codex with a dated price table.
- Web: React 18 and Vite with TanStack Query. Server-sent events flag specific queries for refresh. Documents use `marked`, DOMPurify and Mermaid.
- Mobile: Expo and React Native with an SQLite queue, OS keystore sessions and on-device speech recognition without cloud fallback
- Sessions: bcrypt password hashes and short-lived access tokens. Reusing an old refresh token revokes its whole family.
- Operations: Prometheus metrics, readiness checks, audited operator actions and guarded backup, restore and maintenance commands

Tools and techniques · TypeScript, Node.js, PostgreSQL, React, React Native, Docker

## Who changed the idea?

Start with “a notebook for my research”. An agent might turn that into “a subscription product for research teams”. Three assumptions crept in with six words. There’s now a customer, a price model and a team. Keeping the initial note beside the proposal means I can accept the useful parts without mistaking the rest for something I decided.

## Where it stands

Private release candidate for a controlled closed beta. Commits span 10 to 19 July 2026. The later local Docker update on 8 September 2026 followed 393 backend unit tests, 62 database integration tests and 31 web tests passing, plus a database restore drill. Discovery has completed full editions.

No publicly verified deployment. Staging with managed Postgres and acceptance of a signed Android build on physical devices remain open. Open registration, mobile encryption at rest and load testing are unfinished.

## Availability

The source is not public.
