# Bhire

Check job listings for closures and rank the open roles with readable rules

Work · Source on file · 2026

## What it is

Bhire ranks public job postings for one candidate and prepares draft applications for review from the command line. A page that won’t load counts as a failed check. Bhire discards a posting during verification only when the page says the role is closed or filled.

## What it does

- **Collect postings.** Twelve adapters cover job platforms such as Greenhouse, Lever and Ashby, RSS, public JSON, careers pages and hand-picked URLs.
- **Keep review history.** Each normalised URL has a unique row. Notes and status stay with it so reviewed jobs don’t return to the queue.
- **Check the page.** `verify` saves the posting text and records failed requests separately.
- **Explain a score.** Rules check seniority, work arrangements, location and work authorisation before scoring keywords. Each score keeps its reasons. Missing descriptions get `review_needed`.
- **Prepare a packet.** `prepare-apply` groups a draft letter, job description and known application fields in a folder per role. A queue lists the packets.
- **Track changes.** An events table timestamps checks, evaluations, drafts, packets and status changes.
- **Repeat a search.** `cycle` discovers, verifies, evaluates and ranks. `watch` repeats at a chosen interval.
- **Move computers.** PowerShell scripts transfer the private folder. Export warns about personal data and refuses to overwrite an archive.

## How it is used

The bootstrap script creates the private folder, source list and database. Fill in the profile and enable the boards to watch.

```
python .\bhire.py discover  # find postings
python .\bhire.py verify  # check pages
python .\bhire.py evaluate  # score roles
python .\bhire.py rank  # list matches
python .\bhire.py prepare-apply --limit 5  # draft packets
python .\bhire.py report  # status counts

python .\bhire.py cycle --prepare  # one pass
python .\bhire.py watch --prepare --runs 0 --interval-minutes 60
```

After submitting by hand, use `mark-applied` to record it.

## Under the hood

A single Python script uses only the standard library. Each adapter returns the same record format. Git ignores the local résumé, contact details, drafts and history.

- Storage: SQLite adds missing columns on connection to preserve older leads and events.
- Fetching: `urllib` retrieves pages and `xml.etree.ElementTree` parses RSS.
- Careers pages: The `page` adapter looks for JobPosting structured data before trying job links.
- Identity: `normalize_url` lowercases the scheme and host and drops the fragment. The ID uses the first 16 hex characters of the URL’s SHA-256.
- Evaluation: `evaluate_lead` uses term lists and regular expressions. A match needs 15 points and scores stop at 100.
- Letters: `draft_for` fills a template from the profile summary and first two projects without a language model.
- Tests: Six cases cover URLs, evaluation, duplicates, a board adapter and closed pages.

## Where it stands

Four private commits on 8 August 2026. Requires Python 3.11 or later and PowerShell for setup and transfer. The initial ranked postings exclude email addresses, pitches, review notes and candidate data.

Keyword scores only sort the queue. Incomplete listings need review and Bhire never guesses eligibility. It never controls a browser, sends email, solves CAPTCHAs or submits applications. A person handles unknown screening questions and final submission.

## Availability

The source is not public.
