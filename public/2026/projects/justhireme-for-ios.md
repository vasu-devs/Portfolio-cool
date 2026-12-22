# JustHireMe for iOS

An iOS prototype that keeps each application alongside the résumé it used

Work · Source on file · 2026

## What it is

JustHireMe for iOS puts job matches, applications and tailored résumés in a SwiftUI notebook. If a form asks for consent or a fact missing from your profile, the application comes back to you. Answering and retrying costs no extra credit.

## What it does

- **Build a profile.** The device extracts editable sections from Markdown, text and text-based PDFs. Saves check for conflicting revisions and leave originals on the device.
- **Review matches.** For You requires mandatory criteria and a relevance score above 0.80. The score measures fit, not hiring odds.
- **Limit applications.** Authorise a daily cap, total attempts and an end date. Pause or cancel campaigns. A request key protects retries against duplicate submissions and charges.
- **Check the résumé.** Preview, share or save each PDF and cover letter. The server reproduces selected facts verbatim and rejects unknown ones.
- **Track outcomes.** A timeline shows confirmation status and outcomes you report.
- **Account for credits.** The server records each verified Apple purchase once, restores credits once for failed or unsubmitted attempts and reverses refunded purchases.
- **Explore the demo.** Sample data needs no account, purchase, AI request or employer contact.

## How it is used

Use a Mac with Xcode 26 or later and XcodeGen for iOS 17. The simulator script builds, tests and records a walkthrough. The final command adds a local backend.

```
python3 scripts/validate-mobile.py  # checks on any OS
xcodegen generate --spec ios/project.yml
bash ios/scripts/run-simulator.sh  # simulator walkthrough
RUN_CONNECTED_E2E=1 bash ios/scripts/run-simulator.sh
```

Release builds validate before archiving. `ios/scripts/archive-release.sh` handles signing and upload with an App Store Connect API key. A manual GitHub Actions workflow offers the same route.

## Under the hood

The backend keeps accounts and credits under `/v1` and adds discovery, matching and submission under `/v2`.

- App: SwiftUI, StoreKit, PDFKit and Keychain with a privacy manifest.
- Accounts: FastAPI checks Supabase sessions on each authenticated request. SQLAlchemy connects to PostgreSQL with row-level security and no client policies.
- Billing: Apple certificate and ownership checks, notifications and hourly reconciliation cover missed transactions.
- Discovery: Workers poll Greenhouse, Lever and Ashby with leases, backoff and closure tracking.
- Matching: A third-party model uses a pinned rubric, daily limits and explicit consent.
- Submission: Use an authorised Greenhouse API where configured. Otherwise Playwright clicks once in isolated Chromium and requires acceptance and visible confirmation.
- Recovery: A crash or timeout leaves an uncertain result with no automatic retry. A separate outbox queues email only after confirmation.
- CI: GitHub Actions runs both backend suites on Linux and app tests on a hosted Mac.

Tools and techniques · Swift, SwiftUI, StoreKit, iOS Development, Python, FastAPI

## The second device changes the problem

On a laptop, a local database can be the whole account. On a phone, reinstalling the app raises a harder question. How does a returning user recover a purchase without starting again? That’s why the mobile work includes sessions and purchase recovery alongside the job feed.

## Where it stands

Private prototype of the public desktop project. 22 commits from 7 September to 12 October 2026. On 29 September, 29 cloud and 94 backend tests passed on both SQLite and PostgreSQL, along with 17 app model tests, 5 UI scenarios and an iPhone simulator walkthrough against a local backend. The iPad check covered layout only.

Fixtures replaced boards, matching, employer acceptance, email, sign-in and Apple receipt checks. No employer contact, email, real StoreKit purchase, live match or submission, signed device build, TestFlight upload, device performance test or production deployment. Login, one-time codes, CAPTCHA, multi-step forms, iframes and unsupported systems still need user action.

## Links

- [JustHireMe, the parent project](https://github.com/vasu-devs/JustHireMe)
