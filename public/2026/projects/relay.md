# Relay

Share access to a locally hosted AI model

AI · Public source · 2026

## What it is

Relay lets one person offer part of a weekly allowance on an AI model they host, and lets a friend request a share of it and use it from a browser. Every request is metered against a hard limit and leaves a receipt.

The only provider that works today is a local Qwen model served by Ollama, or a language model already built into the host's browser. The README is explicit that there is no quota import and no resale of personal Claude, Codex or Antigravity plans. There are two editions in one small codebase: a free hosted one with no accounts or payments, and a self-hosted Node server with accounts and optional billing.

## What it does

- **Share a slice of a week.** A host sets a weekly budget and publishes a listing, either as a private invitation link or on a marketplace visible to signed-in members. A borrower requests a percentage and nothing is usable until the host approves it.
- **Hard limits and receipts.** A share has a hard unit ceiling and a plan lasts exactly seven days with no renewal. Each request writes a receipt with units, actor, time and identifiers, and no prompt or answer text. Reusing a recorded request id cannot post a second charge.
- **Host from your own machine.** A small connector script pairs with a private code, polls Relay outbound and passes each prompt to the fixed local model. It needs no public port and does not execute what the model returns.
- **Host from a browser tab.** If the browser already has a built-in language model available, the tab itself can host. It never triggers a model download, and it discards conversation history between borrowers.
- **Guests without accounts.** In the hosted edition a random HTTP-only cookie identifies each browser and a guest code tells the host whose request to approve. Access is lost when the cookie is cleared or expires after eight days.
- **Encrypted hand-off.** In the hosted edition a queued prompt is encrypted by the server with AES-256-GCM, bound to the request id and direction, and expires after two minutes. The README states plainly that this is not end-to-end encryption.
- **Bills by a fixed formula.** In the self-hosted edition the bill is the monthly reference price divided by four, times the seller's rate, times the share of the week's units used, rounded once on the running balance. The seller cannot submit a usage figure.
- **Optional card settlement.** The self-hosted server can settle through Stripe Connect direct charges and Checkout when an operator configures it. It takes no application fee and has no escrow, webhooks, refunds or tax handling.

## How it is used

The self-hosted server needs Node 22.18 or later and has no runtime npm dependencies. It listens on the loopback address, port 4381 by default, and prints a private setup link that works only for creating the first account. Hosting a model needs Ollama with `qwen2.5:7b-instruct` installed; no model files are bundled.

```
npm start                              # the server; open the setup link it prints
node host.js http://127.0.0.1:4381     # on the machine running Ollama; paste the pairing code
npm test                               # ledger, payment and host tests, no external services
```

1. The operator issues a weekly allowance to a member, who chooses Share allowance, sets a percentage and a rate, and publishes privately or on the marketplace.
2. The borrower opens the link, reviews the maximum and requests a share.
3. The host approves in Activity. The borrower chooses Use share and sends a prompt; each request stands alone.
4. Ending a share releases the unused capacity. Withdrawing a listing closes pending requests and keeps approved shares.

## Under the hood

Plain JavaScript modules with one dependency, `pg`, used only by the hosted edition. The same ledger code runs in both editions: the hosted one loads a week's rows from Postgres into an in-memory SQLite ledger so the quota checks are identical.

- Ledger: `ledger.js` on Node's built-in `node:sqlite`: users, sessions, plans, offers, leases and receipts, with writes wrapped in immediate transactions and prices computed in integer cents
- Providers: `providers.js`: Ollama's chat API for the local model, counting its reported input and output tokens, plus a custom partner contract with `/v1/redeem` and `/v1/use` that no provider has agreed to
- Peer hosts: `peers.js` and `host.js`: pairing keys stored as hashes, an outbound polling connector, and units counted on the server as Unicode code points of the prompt
- Server: `server.js`: a single Node HTTP process, passwords derived with scrypt, optional Stripe settlement
- Hosted edition: Vercel Functions in `api/` over the `cloud/` modules, a Postgres database with one locked record per active week, and the encrypted job queue
- Front end: one static page with plain JavaScript and CSS, served under a strict content security policy

Languages in the public source · JavaScript, CSS, HTML

## Where it stands

Three commits, all on 12 December 2026: the first build, the hosted edition, and a change that opened the hosted edition to guests and removed every payment step from it. The hosted edition has pilot limits of 50 listings, 250 requests and 1,000 receipts a week.

A member-hosted model sees the prompts, can log or alter them, and Relay cannot verify which model a peer runs, so the README says to share only with people you trust and never send sensitive text. Pairing and in-flight locks live in one process, so several workers are not supported. Before opening it to strangers the README lists what is missing: abuse prevention, moderation, password recovery, dispute and refund handling, monitoring and backups.

## Source

- [Source · relay · MIT](https://github.com/vasu-devs/relay)
- [Reviewed revision · 02af7876](https://github.com/vasu-devs/relay/commit/02af787630b911a631b53f3c8eac159ddb9dbaa4)
