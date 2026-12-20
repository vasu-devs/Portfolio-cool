# ClientFinder

Rank freelance listings and check whether they are still open

Work · Source on file · 2026

## What it is

ClientFinder is a single-user web app that gathers public freelance and contract listings from job boards and feeds, scores and ranks them against a profile, checks that the best ones are still open and drafts a reply for each. It never sends anything: a draft is opened or copied, and the person sends it themselves.

## What it does

- **Scans 14 free sources.** Freelancer.com's public API, a set of Reddit hiring subreddits, Mastodon, Bluesky, GitHub issues that carry bounties, two Hacker News threads (Who is hiring and Seeking freelancer), Himalayas, RemoteOK, Remotive, Jobicy, Working Nomads, We Work Remotely and Devpost hackathons. Each source can be switched off in Preferences.
- **Scores each listing with rules you can read.** A keyword matcher looks for the profile's skills, tells contract work from full-time roles and pulls out any stated pay. A listing restricted to a location loses points and is flagged, a marketplace project with 60 or more proposals is flagged as crowded, and anything scoring under 40 is dropped.
- **Ranks without a model.** A relevance engine built from the profile document scores every listing on four views: word overlap with the project write-ups, closeness in a space of concepts, how many of the named technologies the profile covers, and which kind of work it is. The reason shown on each listing names the projects it matched and the gaps.
- **Re-ranks with Claude when it can.** With an Anthropic key the app asks Claude to judge the candidates in batches of 12. Without a key, the same requests can run through the Claude command-line tool signed in on the laptop. Either way the answer must pass the same schema before it is used.
- **Drafts a reply for the top picks.** Claude writes the draft when it is available and a template is the fallback. The drafts view has Send email, which opens the draft in your own mail client, and Copy for messages that go into a platform's own box. The app itself transmits nothing.
- **Checks the listing is still open.** Before a listing is shown as a top pick it is checked: Freelancer.com and Remotive through their APIs, other sites by loading the page and looking for closed wording. A check that fails, or a page rendered by JavaScript that it cannot read, counts as unknown, never as closed.
- **Keeps the list clean.** The same advert posted on several boards takes one slot. Listings nobody acted on are purged after 60 days and run records after 90. Each listing moves through stages from new to won, lost or dismissed.
- **Tells you when a source goes quiet.** If a board returns nothing for six scans in a row, the run logs a coded warning and sends a desktop notification.

## How it is used

1. Open the brief and compare the highest-ranked listings with the skills and projects that contributed to their scores.
2. Read the original listing to confirm it is still open. Review the proposed reply and correct any unsupported claim.
3. Track the listing on the board. Sending the reply is a separate manual step.

## Under the hood

Two rankers sit side by side. The keyword matcher is deliberately simple so that every score can be explained. The relevance engine goes further without calling a model at run time: it turns the profile document into an index of concepts and project passages, computes about 30 features per listing, and feeds them to a ridge regression and a set of gradient-boosted depth-2 trees whose outputs are averaged. That model is fitted to Claude's earlier judgements, so Claude teaches it and it then runs alone.

The Claude path is built so the app stays in charge. The app builds the prompt and validates the reply against a JSON schema; the command-line route starts Claude with no tools, no settings and no MCP servers, as a plain structured completion with a five-minute limit.

- Sources: `lib/feeds.ts`: one fetcher per source over public JSON APIs and RSS, capped at 600 items per source, with Reddit requests spaced 35 seconds apart
- Keyword matcher: `lib/matcher.ts`
- Relevance engine: `lib/relevance/`: BM25 over the project write-ups, cosine similarity in concept space with one-hop expansion through a co-occurrence graph, typo-tolerant concept matching, and the fitted weights in `weights.json`
- Model calls: `lib/claude.ts` with the Anthropic SDK and structured JSON output; `scripts/local-claude.mjs` for the command-line route
- Listing check: `lib/verify.ts`
- Storage: Cloudflare D1 through Drizzle, three tables: the workspace, the listings (one JSON document each, unique per address) and the runs
- App: React 19 and TypeScript on Vinext with Vite, Tailwind CSS 4 and zod for validation

Tools and techniques · TypeScript, React, Drizzle, SQLite, Web Scraping, API Integration

## Measured

- 0.70: rank correlation (Spearman) between the no-model ranker and Claude
- 0.80: NDCG@20 against Claude's ordering
- 647: Claude-labelled items the ranker was fitted on

Recorded in the ranker's own weights file by its training script on 20 October 2026, with cross-validation. It measures agreement with Claude's scores on the same listings, not whether a listing turned out to be good.

## Where did the conversation stop?

A company can appear in several searches. Counting every appearance as a fresh lead makes the pipeline look healthier and risks sending someone the same pitch twice. I want to see the last message and what happened next before writing another one.

## Where it stands

The listing check can miss changes on pages that load their content with JavaScript. The ranking evaluation measures agreement with earlier model judgements. It cannot tell you which projects led to paid work.

## Availability

The source is not public.
