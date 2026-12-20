# JustHireMe

Find internships you qualify for and check the evidence before applying

Work · GitHub release · 2026

## What it is

JustHireMe is a desktop app that checks openings against your circumstances and your work. A role can be a strong match for your skills and still fail a hard requirement, such as a guaranteed monthly stipend.

## What it does

- **Combine duplicate listings.** A company page and a job board can describe the same opening. The app keeps the source links together so you can check the original.
- **Separate eligibility from fit.** Location, enrolment and pay can rule a role out or send it for review. The ranking step compares surviving roles with evidence from your profile.
- **Inspect the shortlist.** Check the source and the reasons for the recommendation before drafting a résumé or cover letter.
- **Keep submission optional.** Automatic applications start disabled. The application workflow can stop at a login, a sensitive question or an unanswered required field. A click alone does not count as a confirmed submission.

## Try it

1. Choose the release for Windows, macOS or Linux below. Install the desktop app and add your profile and the projects you want it to use as evidence.
2. Set a location and minimum monthly pay. For the example below, the minimum is ₹25,000 and uncertain pay goes to review.
3. Run discovery and open a result. Compare the source listing with the recommendation. Is the stated pay guaranteed, or is it a ceiling?
4. Review the draft and any unanswered questions yourself. You can use the shortlist without enabling automatic applications.

## Under the hood

- Discovery: Python adapters collect listings. The quality check looks for missing links, stale postings, thin descriptions and seniority requirements.
- Matching: The app keeps observations about the job separate from your constraints. You can change your minimum pay and reconsider an existing opening.
- Desktop: React runs inside Tauri. SQLite stores settings and activity, a graph connects profile evidence, and a vector index supports similarity search.

Tools and techniques · Python, FastAPI, React, Rust, AI Agent Development, Vector Database

## What changed

- [2026-07-02 · Revised field matching](https://github.com/vasu-devs/JustHireMe/commit/79cf98a3f81007dfa387d80fa83afe206327ef2d)
- [2026-12-12 · A standalone quality check for version 1.7.0](https://github.com/vasu-devs/JustHireMe/commit/6fdcbb1493d88a5ed825f69b5141f7f74435610b)

## Where I started

Imagine finding a promising AI role. You read the description, follow the link and discover the position has closed. The next listing wants three years of experience. The third is the first one again, on another site. Three results, zero applications. That’s the problem I wanted to solve.

I started with a scout. Give it a few places to look, bring the listings back to my laptop and let me go through them together. The early work pulled from websites and RSS feeds. On 2 May I added automatic removal of stale leads. The same day, I expanded discovery beyond Hacker News.

Those two changes pull in opposite directions. Every new source gives me another chance of finding an internship. It also gives me another copy of a vacancy I may have already seen. So the useful unit had to be the opening itself. The links are evidence about that opening.

## How the search changed

### April and May · Collect the openings

The first alpha landed on 26 April. Within a week the project had a scout, a browser workflow and rules for retiring old leads. At this point a big part of the work was simply getting listings into one place.

### June and July · Make the shortlist personal

Version 1.2 made discovery work without setting up a paid search key. In July, a thumbs-up or thumbs-down began changing the ranking of open roles. A candidate could also bring in an existing profile without first translating it into one exact JSON format.

### August · Come back to internships

On 26 August the student workspace gained a dedicated search for internships, graduate positions and apprenticeships. A paid AI internship preset followed. Now the search could distinguish a guaranteed monthly stipend from a posting that said “up to” the same amount.

### September · Decide when to stop

Version 1.7 added opt-in applications. If a form asks a question about work authorisation or pay, the software pauses for a person. A listing can be a good match and still ask something only the applicant can answer.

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

- [v1.7.0 · 2026-09-01](https://github.com/vasu-devs/JustHireMe/releases/tag/v1.7.0)
- [v1.6.2 · 2026-08-27](https://github.com/vasu-devs/JustHireMe/releases/tag/v1.6.2)
- [v1.6.1 · 2026-08-26](https://github.com/vasu-devs/JustHireMe/releases/tag/v1.6.1)

## Where it stands

The recorded stipend comparison tests one decision rule. It doesn’t measure whether using the app led to more interviews.

## Source

- [Source · JustHireMe · AGPL-3.0](https://github.com/vasu-devs/JustHireMe)
- [Release history](https://github.com/vasu-devs/JustHireMe/blob/main/CHANGELOG.md)
- [Reviewed revision · dfa993c9](https://github.com/vasu-devs/JustHireMe/commit/dfa993c9441c0faf7316559d6c2881e8645a0b72)
