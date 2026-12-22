# BattleRich

Preview your rank against fictional rivals before confirming a simulated purchase

Creative · Source on file · 2026

## What it is

BattleRich lets you preview how far a simulated purchase would move you up a leaderboard of fictional rivals. Confirm the move and you get a numbered receipt. Retry the same request and you get that receipt back without moving twice.

## What it does

- **Compare rankings.** Switch between all-time scores and calendar months in UTC. Ties favour whoever reached the score first. Open any member on the board.
- **Preview a move.** Pick from four fixed amounts. The server checks the amount and caps both total spending and the number of moves.
- **Collect editions.** Four editions mark lifetime spending milestones. Each keeps the date you earned it across seasons until you reset the demo.
- **Share a rank.** Download a 1080 × 1350 PNG or use the native share sheet where available. The card dates the ranking and labels the spending and rivals as simulated.
- **Create a profile.** Choose a unique handle, display name and short bio. You must confirm you’re an adult.

## How it is used

1. Browse the board, sign in with ChatGPT and create a profile.
2. Preview and confirm a move. Check the new rank and receipt.
3. Reload to check the receipts, open the collection and make a rank card.
4. Reset your demo to start again.

## Under the hood

The mobile web app uses a Sites starter with React, TypeScript, vinext and Cloudflare D1. Ranking runs independently of the browser.

- Ranking: `lib/ranking.ts` handles seasons, totals, ordering and projections with zod input schemas.
- Editions: `lib/achievements.ts` works through receipts in order to date each milestone.
- Database: Drizzle defines profiles and demo purchases. A unique index pairs owner and request key. A constraint checks amounts.
- Writes: Requests must come from the same origin and a signed-in owner. Queries stay within that account.
- Checkout: `/api/checkout` returns 503 with `PAYMENTS_DISABLED`.
- Card: `lib/editorial-share-card.ts` draws with Canvas 2D and uses `navigator.share` where supported.
- Browser access: An optional read-only WebMCP tool returns visible rankings.
- Tests: Twelve domain tests with `node:test` and an API smoke script

## Where it stands

Private web alpha built on 22 September 2026. Four commits cover the app, also packaged with generated artwork and an implementation plan. Each account competes only against sample rivals. There are no real payments, identity checks or contests between users.

The web design falls short of the intended iPhone design. The native app is a brief only, with no Swift code. Saving cards and using the share sheet haven’t been tested on an actual iPhone.

## Availability

The source is not public.
