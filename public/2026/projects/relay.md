# Relay

Share a local AI model with a friend and set a weekly limit on their use

AI · Public source · 2026

## What it is

Relay lets a friend use your AI model from a browser, up to a weekly limit you set. You can host it on your own machine without opening a public port.

Each request leaves a receipt showing who used how many units and when. The receipt leaves out the prompt and answer. Sending the same request ID twice can’t incur a second charge.

## What it does

- **Offer a share.** Send a private invitation or list the offer for signed-in members. A borrower requests a percentage and waits for your approval.
- **Set a ceiling.** Each share has a hard limit. Plans last seven days and expire without renewing.
- **Host with Ollama.** Pair the connector with a private code. It polls Relay for prompts, passes them to local Qwen and never executes the output.
- **Host in a tab.** A tab can use a model already built into the browser. It discards conversation history between borrowers.
- **Invite guests.** The free hosted edition needs no account or payment. A guest code identifies the request to the host. Clearing the browser cookie or letting it expire after eight days ends access.
- **Queue prompts.** The hosted server encrypts queued prompts with AES-256-GCM and binds each to its request ID and direction. Prompts expire after two minutes.
- **Calculate the bill.** The self-hosted server multiplies a quarter of the monthly reference price by the seller’s rate and the fraction of weekly units used. It measures usage itself and rounds the running balance once.
- **Take card payments.** Operators can enable Stripe Connect direct charges through Checkout. Relay takes no application fee.

## How it is used

Self-hosting needs Node 22.18 or later and no runtime npm dependencies. Open the private setup link printed at startup to create the first account. For local Qwen, install `qwen2.5:7b-instruct` in Ollama.

```
npm start                           # open the setup link
node host.js http://127.0.0.1:4381  # enter the pairing code
npm test                            # runs locally
```

1. The operator issues a weekly allowance. Choose Share allowance, set a percentage and rate, then publish the offer.
2. The borrower checks the maximum and requests a share.
3. Approve it in Activity. The borrower selects Use share and sends a prompt. Each request stands alone.
4. Ending a share frees unused capacity. Withdrawing an offer closes pending requests and preserves approved shares.

## Under the hood

Both editions check limits in the same SQLite ledger. The hosted edition locks one Postgres record per active week and loads that week’s rows into SQLite in memory.

- Ledger: `ledger.js` uses `node:sqlite`, immediate transactions and integer cents.
- Ollama: `providers.js` counts input and output tokens reported by the chat API.
- Peer hosts: `peers.js` and `host.js` handle pairing. Relay stores hashed keys and counts Unicode code points in the prompt.
- Server: `server.js` runs one Node HTTP process and uses scrypt for passwords.
- Hosted edition: Vercel Functions call the cloud modules. Only this edition needs `pg`.
- Interface: A static page uses plain JavaScript and CSS under a strict content security policy.

Languages in the public source · JavaScript, CSS, HTML

## Where it stands

Three commits on 12 December 2026. The hosted pilot is offline for now. It allowed 50 listings, 250 requests and 1,000 receipts per week. Relay can’t import or resell personal plan quotas. Pairing and request locks require a single process.

Only share with people you trust. Queue encryption isn’t end-to-end, and a peer can log or alter prompts and run a different model. Never send sensitive text. Public use would need abuse controls, moderation, account recovery, monitoring and backups. Billing omits escrow, webhooks, disputes, refunds and tax handling.

## Source

- [Source · relay · MIT](https://github.com/vasu-devs/relay)
- [Reviewed revision · 02af7876](https://github.com/vasu-devs/relay/commit/02af787630b911a631b53f3c8eac159ddb9dbaa4)
