# NetworkBud

Match your skills to recent hiring posts and project discussions

Work · Source on file · 2026

## What it is

NetworkBud is a private web workspace that reads a description of your work and finds recent public posts that mention the same skills. It searches Hacker News hiring and freelancer threads, recent Show HN posts and Remote OK's public feed, ranks what it finds, and keeps your notes on the ones worth a conversation.

It sends nothing. Every result links to its original post, and the message it offers is an editable starter that you copy yourself.

## What it does

- **Builds a profile from a document.** Upload or paste a Markdown or text file of up to 1 MB. Skills are picked out with a fixed dictionary of twelve labels matched by keyword, not by a language model, so instructions written inside the document are treated as plain text.
- **Searches three public sources.** The latest “Who is hiring?” and “Freelancer? Seeking freelancer?” threads on Hacker News, Show HN posts from the last 90 days for the first two skills in the profile, and the first 100 listings in Remote OK's feed. Only the skill labels go into a search query, never the uploaded text.
- **Ranks with a sum you can read.** A score adds 13 points for each skill the post shares with the profile, an amount for the kind of post, more for posts under 14 or 45 days old, and 5 when a country can be read from the text, capped at 98. Each result states which skills matched. The README calls the scores heuristics, not probabilities.
- **Reads place and restrictions from the text.** Country is inferred from words in the post and shown as “Unconfirmed” when nothing matches. Posts with phrases such as “US only” are labelled as location restricted, and plain “remote” is labelled as needing a check.
- **Sorts posts into kinds.** Hiring posts, contract requests and builders to meet sit under separate tabs, with another for authors who describe themselves as founders. Results can be filtered by market and searched by text.
- **Keeps a relationship log.** Save a post with a stage, from Saved to Contacted, Replied and Meeting, and notes of up to 5,000 characters. A later search replaces stale results but never removes anything you saved.
- **Survives a source failing.** The sources are fetched side by side. If one times out, the others' results are kept and a warning names the source that was unavailable.
- **Offers a read-only tool to browser agents.** Where the browser provides `document.modelContext`, the page registers a tool named `read_network_opportunities` that returns the list currently loaded and accepts no input.

## How it is used

1. Sign in, then choose “Add content” and upload a `.md` or `.txt` file, or paste text of at least 30 characters.
2. The profile is saved and a search starts straight away. A new search can be run once a minute.
3. Browse the results by tab, filter by market, or type in the search box.
4. Open a match to read the original text, its publication date and the work-arrangement label, then follow the link to the source.
5. Edit the starter message and copy it. Nothing is sent by the app.
6. Save the post with a stage and a note. “My network” lists everything saved.

For development (Node 22.13 or newer)

```
npm run install:ci
npm run dev
node --experimental-strip-types --test tests/matching.test.mjs
```

## Under the hood

One client page talks to one API route. Every request must be signed in and come from the same origin, and every stored row is keyed by the signed-in user's id. Sign-in is supplied by the hosting platform, which passes the user's identity in request headers; the app holds no passwords.

- Front end: React 19 on vinext, built with Vite for Cloudflare Workers, with shadcn/ui components; the whole workspace is `app/workspace.tsx`
- API: `app/api/workspace/route.ts`: one POST endpoint with four actions (load, upload, discover, save); the request body is read as a stream and refused above about 1.1 MB
- Matching: `lib/matching.ts`: the regex skill dictionary, the country and eligibility readers and the scoring function
- Discovery: `lib/discovery.ts`: the HN Algolia search API and Remote OK's JSON feed, a 40 second timeout per request, `Promise.allSettled`, de-duplication by id, posts older than 90 days dropped, the top 90 kept
- Storage: Cloudflare D1 with two tables, profiles and opportunities, declared in Drizzle; the uploaded text goes to an R2 bucket and the previous upload is deleted
- Search limit: a timestamp in the profile row acts as a lock, so a second search within 60 seconds is refused
- Tests: `tests/matching.test.mjs`: six tests on Node's built-in runner covering skill extraction, location, eligibility, HTML clean-up and the score cap

## Where it stands

One commit, dated 22 September 2026, in a private repository. The README describes it as a workspace personalised for one person, and a default profile is built into the code. The README records a type check, the unit tests, a production build, checks of sign-in and input rejection, and a live search that returned 90 matches with all sources available.

The limits are the README's own. Discovery covers bounded samples of public sources, not every post. Location is inferred from text, not verified. A hiring post may have closed, and contract wording does not promise that freelance work is on offer. Remote OK can time out. Skill extraction knows only its fixed dictionary.

## Availability

The source is not public.
