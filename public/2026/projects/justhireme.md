# JustHireMe

Check which internships meet your location, enrolment and pay requirements

Work · GitHub release · 2026

## What it is

JustHireMe is a desktop app that checks which internships you qualify for before ranking them against your work. A role can match your skills and still leave you guessing whether the stipend covers your minimum.

## What it does

- **One opening, several links.** Compare the company listing with the job board copy from one shortlist entry.
- **Check eligibility first.** Location, enrolment or pay can rule out an opening or flag it for review.
- **See the reasoning.** Check the recommendation against the original listing before drafting a résumé or cover letter.
- **Control submissions.** Automatic applications are off by default. The app can pause for logins, sensitive questions or missing answers. A click alone never confirms submission.

## Try it

1. Install the Windows, macOS or Linux release. Add your profile and projects.
2. Choose a location and minimum monthly pay. To follow the example, set ₹25,000 and flag uncertain pay for review.
3. Run discovery. Check whether the listing guarantees the amount or gives a maximum.
4. Review the draft and answer any outstanding questions. You can stop at the shortlist.

## Under the hood

- Discovery: Python checks for missing links, stale listings, sparse descriptions and seniority requirements.
- Matching: The app stores your constraints separately so you can change your minimum pay and reconsider an opening.
- Desktop: React runs inside Tauri. SQLite stores settings and activity. A graph links profile evidence and a vector index supports similarity searches.

Tools and techniques · Python, FastAPI, React, Rust, AI Agent Development, Vector Database

## What changed

- [2026-07-02 · Revised field matching](https://github.com/vasu-devs/JustHireMe/commit/79cf98a3f81007dfa387d80fa83afe206327ef2d)
- [2026-12-12 · A standalone quality check for version 1.7.0](https://github.com/vasu-devs/JustHireMe/commit/6fdcbb1493d88a5ed825f69b5141f7f74435610b)

## Where I started

Take three search results for an AI role. The first has closed. The second wants three years of experience. The third is the first one again, on another site.

I started with a scout that brought listings from websites and RSS feeds back to my laptop. On 2 May I added automatic removal of stale leads and expanded the search beyond Hacker News.

Each new source could turn up another internship or another copy of one I’d already seen. I needed one entry per opening, with every link attached.

## How the search changed

### April and May · Gather the listings

The first alpha landed on 26 April. Within a week I had a scout, a browser workflow and rules for retiring old leads.

### June and July · Rank the shortlist

Version 1.2 removed the need for a paid search key. In July, thumbs-up and thumbs-down votes began influencing the ranking. Applicants could import a profile without converting it to a single JSON format.

### August · Check the stipend

On 26 August the student workspace gained a search for internships, graduate roles and apprenticeships. A paid AI internship preset followed. It distinguished a guaranteed monthly stipend from “up to” the same amount.

### September · Pause for the applicant

Version 1.7 added opt-in applications. When a form asks about pay or work authorisation, the app pauses for the applicant.

## Why a good match can still be a bad lead

Suppose my résumé mentions Python six times. A similarity search could put a senior Python role right at the top. But if the employer requires five years of experience, another mention of Python won’t help. I wanted the app to show me which condition failed before spending time on a tailored application.

The distinction also changes how I’d debug an empty shortlist. If discovery returned nothing, I’d check the sources. If it found fifty roles and rejected all of them, I’d inspect the rejection reasons. Widening the search radius only helps in one of those cases.

## Would I apply?

Say you need at least ₹25,000 a month. I ran the actual eligibility check three times for the same fictional student and the same remote AI internship. I changed only the stipend line.

- ₹30,000/month → Apply now
- Up to ₹30,000/month → Needs review
- ₹15,000/month → Skip

Two words changed the decision. “Up to” tells you the most you could earn. It says nothing about the minimum. The app held the listing for review instead of assuming it would cover the student’s expenses. These are recommendations from a local test. No application was sent.

## Releases

- [v1.7.2 · 2026-12-20](https://github.com/vasu-devs/JustHireMe/releases/tag/v1.7.2)
- [v1.7.1 · 2026-12-20](https://github.com/vasu-devs/JustHireMe/releases/tag/v1.7.1)
- [v1.7.0 · 2026-09-01](https://github.com/vasu-devs/JustHireMe/releases/tag/v1.7.0)

## Where it stands

The stipend comparison tested one rule for a fictional candidate. It didn’t measure interview outcomes.

## Links

- [Website](https://www.justhireme.ai)
- [Download](https://github.com/vasu-devs/JustHireMe/releases/latest)
- [Source · JustHireMe · AGPL-3.0](https://github.com/vasu-devs/JustHireMe)
- [Release history](https://github.com/vasu-devs/JustHireMe/blob/main/CHANGELOG.md)
- [Reviewed revision · dfa993c9](https://github.com/vasu-devs/JustHireMe/commit/dfa993c9441c0faf7316559d6c2881e8645a0b72)
