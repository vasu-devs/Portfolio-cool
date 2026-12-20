# BattleRich

See how simulated spending changes your rank against fictional rivals

Creative · Source on file · 2026

## What it is

BattleRich is a prototype of a status competition: members appear on a monthly and an all-time ranking, and a member moves up by spending. In this prototype all spending is simulated, the rivals are fictional and labelled as such, and the real checkout route always answers that payments are disabled.

What exists is a mobile web app, plus generated artwork and a written brief for a native iPhone version. The iPhone app has not been started.

## What it does

- **Monthly and all-time rankings.** Seasons are calendar months in UTC. Ties go to whoever reached the score first, and you can open any member on the board.
- **A move with a preview.** Choose one of four fixed demo amounts, see the rank it would give you, then confirm. Each move produces a numbered receipt and a reveal of the result.
- **A ledger that cannot double-count.** Every move carries a request key that is unique per account in the database, so a retried request returns the same receipt. Amounts, a total cap and a count cap are enforced on the server.
- **Four collectible editions.** Milestones on your lifetime demo total, worked out from saved receipts with the date each was earned. They survive a change of season and are cleared by a demo reset.
- **A rank card to share.** A 1080 × 1350 PNG drawn in the browser, with a download link and the native share sheet where the browser offers it. The card states that rivals are fictional, the money is simulated and when the rank was captured.
- **Profiles.** A unique handle, a display name, a short bio and a required confirmation of being an adult.

## How it is used

1. Look at the board, then sign in and create a profile.
2. Preview a move, confirm it, and see your rank and receipt update.
3. Reload to check the receipts were saved, open the collection, and generate a rank card.
4. Reset your own demo when you want to start again.

## Under the hood

The app is React and TypeScript on vinext with a Cloudflare D1 database, built from a Sites starter and signed into with a ChatGPT account. Ranking rules live in one pure module that the tests exercise without a browser.

- Ranking: `lib/ranking.ts`: seasons, totals, ordering and the projected rank, with zod input schemas
- Editions: `lib/achievements.ts`: milestones derived from the ordered list of receipts
- Database: Drizzle schema with a profiles table and a demo purchases table; a unique index on owner and request key and a check constraint on the allowed amounts
- Write protection: every write needs a signed-in owner and a same-origin request; queries are scoped to the owner
- Checkout: `/api/checkout` returns `PAYMENTS_DISABLED` with a 503
- Share card: Canvas 2D rendering in `lib/editorial-share-card.ts`, shared through `navigator.share` when files are supported
- Browser tool: an optional read-only WebMCP tool that returns the visible rankings
- Tests: twelve domain tests on `node:test` and a script of API smoke tests

## Where it stands

Built on 22 September 2026. There are two private repositories: one holds the app alone in four commits, and the other holds the same app in a folder beside the artwork, the product research, an implementation plan and the iPhone brief.

It is a private web alpha with no real payments, no identity checks and no competition between real users; each account sees its own data against sample rivals. The iPhone brief records that no Swift code exists and says the web page's editorial design does not meet the intended product. The README notes that saving the card and the share sheet were not tested on an actual iPhone.

## Availability

The source is not public.
