# ClientFinder

See which past projects match a freelance listing and where the gaps are

Work · Source on file · 2026

## What it is

ClientFinder ranks freelance and contract listings against a profile and shows which past projects match each advert. It can rank new listings without calling Claude because a local scoring model learnt from Claude’s earlier judgements.

## What it does

- **Choose feeds.** Switch any of 14 free sources off in Preferences. They include job boards, Reddit, GitHub bounties, Hacker News threads and Devpost hackathons.
- **Screen listings.** Rules match skills, distinguish contracts from full-time work and extract pay. Location restrictions cost points. Marketplace projects with 60 or more proposals get a warning. Scores below 40 drop out.
- **Explain a match.** Compare wording, related concepts, technology coverage and type of work. Each explanation names relevant projects and gaps.
- **Ask Claude.** An optional second ranking runs in batches of 12 through the Anthropic API or a signed-in command-line session. Both must return the same JSON format.
- **Check availability.** Before showing a top pick, the app checks Freelancer.com and Remotive through their APIs and scans other pages for closure notices. Failed or unreadable checks return unknown.
- **Draft a reply.** Claude writes a draft when available. Otherwise a template fills in. Open it in your mail app or copy it to the platform.
- **Track a listing.** Cross-posts take one slot. The board tracks outcomes from new to won, lost or dismissed. Untouched listings expire after 60 days and run records after 90.
- **Spot silent feeds.** Six empty scans in a row trigger a log warning and desktop notification.

## How it is used

1. Open the brief and compare the projects behind the highest scores.
2. Check the original listing and correct unsupported claims in the draft.
3. Send the reply yourself and track the result on the board.

## Under the hood

Alongside keyword scoring, the app calculates about 30 features per listing from an index of project passages and concepts. It averages the predictions of a ridge regression and gradient-boosted trees of depth 2.

The app builds prompts and validates replies. The command-line route disables tools, settings and MCP servers and stops after five minutes.

- Feeds: `lib/feeds.ts` caps each source at 600 items and spaces Reddit requests 35 seconds apart.
- Matching: `lib/matcher.ts` applies keyword rules. `lib/relevance/` combines BM25 with cosine similarity, related concepts and typo tolerance.
- Claude: `lib/claude.ts` uses the Anthropic SDK. `scripts/local-claude.mjs` handles the command line.
- Checks: `lib/verify.ts` checks listing status.
- Storage: Drizzle connects to Cloudflare D1 tables for the workspace, runs and listings, with one JSON document per listing address.
- Interface: React 19 and TypeScript on Vinext with Vite, Tailwind CSS 4 and zod.

Tools and techniques · TypeScript, React, Drizzle, SQLite, Web Scraping, API Integration

## Measured

- 0.70: rank correlation (Spearman) between the no-model ranker and Claude
- 0.80: NDCG@20 against Claude's ordering
- 647: Claude-labelled items the ranker was fitted on

Cross-validation against Claude’s scores on 20 October 2026.

## Where did the conversation stop?

A company can appear in several searches. Counting every appearance as a fresh lead makes the pipeline look healthier and risks sending someone the same pitch twice. I want to see the last message and what happened next before writing another one.

## Where it stands

JavaScript-rendered pages can hide status changes. The ranking figures measure agreement with Claude and say nothing about which listings led to paid work. The app never sends replies.

## Availability

The source is not public.
