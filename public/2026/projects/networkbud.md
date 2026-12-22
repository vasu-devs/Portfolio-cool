# NetworkBud

Find public posts that match your skills and see why each one ranked

Work · Source on file · 2026

## What it is

NetworkBud finds public posts that mention your skills and shows which words earned each match. The private workspace extracts skill labels from a description of your work. Only those labels go into search queries.

You can keep notes and edit a suggested message. The app sends nothing on your behalf.

## What it does

- **Extract skills.** A dictionary matches keywords against twelve labels in Markdown or plain text up to 1 MB. Instructions in the text have no special effect.
- **Search three sources.** Check the latest Hacker News hiring and freelancer threads, 90 days of Show HN for the first two skills and the first 100 Remote OK listings.
- **Read the score.** Each shared skill adds 13 points. Post type and age contribute more, with bonuses under 14 and 45 days. A recognised country adds 5. Scores stop at 98 and represent a ranking, not a probability.
- **Check restrictions.** “US only” flags a restriction. “Remote” needs checking. An unidentified country appears as “Unconfirmed”.
- **Browse by intent.** Tabs separate hiring, contract requests, builders and self-described founders. Filter by market or search the text.
- **Keep notes.** Track Saved, Contacted, Replied and Meeting stages with up to 5,000 characters of notes. Refreshing results preserves saved posts.
- **Keep partial results.** If a source times out, a warning names it and the other results remain.
- **Read through an agent.** Browsers supporting `document.modelContext` get `read_network_opportunities`, a read-only tool that takes no input and returns the loaded list.

## How it is used

1. Sign in and choose “Add content”. Upload a `.md` or `.txt` file or paste at least 30 characters.
2. Saving starts the search. Open a match to check its date, work arrangement and original source.
3. Edit and copy the starter message yourself.
4. Save a stage and note. Find saved posts in “My network”.

For development (Node 22.13 or newer)

```
npm run install:ci
npm run dev
node --experimental-strip-types --test tests/matching.test.mjs
```

## Under the hood

One page calls one route. The host supplies identity through headers. Requests require sign-in and the same origin. Rows belong to individual users and the app stores no passwords.

- Page: `app/workspace.tsx` uses React 19, vinext, Vite and shadcn/ui on Cloudflare Workers.
- API: `app/api/workspace/route.ts` accepts load, upload, discover and save over POST. Streaming stops above about 1.1 MB.
- Matching: `lib/matching.ts` extracts skills, country and restrictions and calculates scores.
- Discovery: `lib/discovery.ts` queries HN Algolia and Remote OK concurrently with a 40 second timeout per request and `Promise.allSettled`. It removes duplicates by id and posts older than 90 days and keeps the top 90.
- Storage: Drizzle defines profiles and opportunities in Cloudflare D1. Each R2 upload replaces the previous one. A profile timestamp blocks repeat searches within 60 seconds.
- Checks: Six Node tests in `tests/matching.test.mjs` cover skills, location, eligibility, HTML cleanup and the score cap.

## Where it stands

One private commit on 22 September 2026. Built for one person with a default profile. Reported checks covered types, unit tests, production build, sign-in and input rejection. A reported live search returned 90 matches with all sources available.

Coverage is limited to samples and a fixed skill dictionary. Remote OK can time out. Locations are inferred and unverified. Hiring posts may have closed and contract language doesn’t guarantee freelance work.

## Availability

The source is not public.
