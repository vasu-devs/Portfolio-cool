# Bhire

Remove closed roles and rank the remaining jobs from the command line

Work · Source on file · 2026

## What it is

Bhire is a command-line job-search workspace for one candidate, written as a single Python file that uses only the standard library. It collects postings from public careers boards and feeds, removes duplicates and closed postings, scores what is left with fixed rules, and prepares draft application packets for a person to review.

It never submits an application, sends email, drives a browser or answers a CAPTCHA. The candidate's résumé, contact details, drafts and history stay in a local folder that Git ignores, so the workflow can be copied to another computer without personal data entering the repository.

## What it does

- **Reads twelve kinds of source.** Adapters for Greenhouse, Lever, Ashby, SmartRecruiters, Workable, Recruitee, Teamtailor and Workday boards, RSS feeds, a configurable adapter for any public JSON endpoint, a plain careers page, and a list of URLs found by hand.
- **Never lists a job twice.** Each URL is normalised and hashed into a stable id, and the database refuses a second row for the same URL. Statuses and notes stay attached, so a job that was reviewed is not offered again.
- **Checks that a posting is still open.** `verify` fetches each posting's public page, stores its text, and discards the lead when the page says the job is closed or filled. A failed fetch is recorded as a failure, not as a closed job.
- **Scores with rules you can read.** The evaluator first rejects on fixed categories: seniority, work arrangement, location limits and work-authorisation requirements. A posting with no description is marked `review_needed`. The rest get a keyword score, and the reasons are stored beside it.
- **Prepares packets, not submissions.** `prepare-apply` writes a folder per job with a cover letter filled from a fixed template and the candidate's own profile, the job description, and a packet of known fields headed “review before submitting”. A queue file lists the packets.
- **Keeps an event log.** Every verification, evaluation, draft, packet and status change is written to an events table with a timestamp.
- **Runs as one pass or on a timer.** `cycle` runs discover, verify, evaluate and rank in order. `watch` repeats the cycle at an interval until it is stopped.
- **Moves between computers.** Two PowerShell scripts pack the private folder into an archive and unpack it on the other machine. The export refuses to overwrite an existing archive and warns that it holds personal data.

## How it is used

A bootstrap script creates the private folder, a sources file and the database. The candidate fills in a profile file and lists the boards to watch, then works through the pipeline:

```
python .\bhire.py discover                 # pull new postings from the configured sources
python .\bhire.py verify                   # fetch each page, drop closed postings
python .\bhire.py evaluate                 # reject ineligible roles, score the rest
python .\bhire.py rank                     # list the best matches
python .\bhire.py prepare-apply --limit 5  # write review packets
python .\bhire.py report                   # counts by status

python .\bhire.py cycle --prepare          # all of the above in one pass
python .\bhire.py watch --prepare --runs 0 --interval-minutes 60
```

After a person has submitted an application themselves, `mark-applied` records it. The README keeps CAPTCHAs, unknown screening questions and the final submit as human steps.

## Under the hood

Everything is in `bhire.py`: an argparse command line over a small SQLite database, with one function per source type that returns the same plain record.

- Database: SQLite with two tables, leads and events; missing columns are added on connection so an older database keeps working
- Fetching: `urllib` with a named user agent; RSS parsed with `xml.etree.ElementTree`
- Careers pages: the `page` adapter reads JobPosting structured data first and falls back to job and career links
- Identity: `normalize_url` lower-cases the scheme and host and drops the fragment; the id is the first 16 hex characters of the URL's SHA-256
- Evaluation: `evaluate_lead`: term lists and regular expressions for the rejections, weighted keywords for the score, a threshold of 15 to count as matched, capped at 100
- Drafts: `draft_for` fills a fixed letter from the profile's summary and first two projects; no language model is involved
- Templates: an example sources file with every source type disabled, and an example profile with empty fields
- Tests: `tests/test_bhire.py`: six tests covering URL normalisation, two evaluator cases, de-duplication, one board adapter and closed-page detection

## Where it stands

Four commits, all on 8 August 2026, in a private repository. It needs Python 3.11 or later, and the setup and transfer scripts are PowerShell.

The repository carries a seed file of previously collected postings with their ranking state; the README says it leaves out email addresses, pitches, review notes and candidate data. The evaluator is keyword rules, so its score is a sorting aid: the README says it labels incomplete listings for review and never guesses eligibility. The apply queue is a hand-off file for a person, not a browser bot.

## Availability

The source is not public.
