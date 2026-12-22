# Prooflane

Check a maintenance job for missing photos before printing the client report

Work · Source on file · 2026

## What it is

Prooflane turns a maintenance checklist and before-and-after photos into a printable client report. Mark a problem resolved without an after photo and the job flags the gap. If a photo fails to load, the print button stops the report going out.

## What it does

- **Start a job.** Start with property handover, maintenance closeout or site walkthrough. Mark each item good, needs attention or not applicable. Add notes and photos.
- **Spot gaps.** The job flags unchecked items and problems missing a note or before photo.
- **Upload photos.** The browser resizes images on a canvas. The server checks JPEG or PNG signatures, stops at 2 MB and reserves space against a 50 MB account limit.
- **Edit across tabs.** A stale save fails the version check. The editor keeps the unsaved changes.
- **Export records.** A streamed JSON backup includes jobs, profile, templates and photo bytes. The CSV register escapes spreadsheet formulas.
- **Check access.** The server checks account tier for custom templates, report branding and CSV export.
- **Explore the demo.** A fictional job and sample report are available without signing in.

## How it is used

1. Sign in and choose a checklist.
2. Review each item and attach notes and before-and-after photos.
3. Resolve gaps in the evidence list.
4. Print the report or save it as a PDF in the browser.

Search jobs or filter by status. Restore an archived job before editing it or adding photos.

## Under the hood

React 19 runs on vinext, built with Vite and deployed through OpenAI Sites as a Cloudflare Worker. Saves check ownership of jobs, photos and templates. Photo reads also require an owner match.

- Database: Drizzle and Cloudflare D1 with three migrations for accounts, jobs, photos, templates and billing events
- Photos: Private Cloudflare R2 objects count towards account storage.
- Validation: zod schemas check jobs and checklist items.
- Concurrency: `UPDATE … WHERE version = ?` returns a mismatch to the app, which responds with 409.
- Limits: Job creation and its quota check share a database batch.
- Billing: Stripe checkout, portal and webhook routes. HMAC-SHA-256 checks allow five minutes of clock difference. Processed event IDs prevent duplicate handling.
- Browser: WebMCP tools list and open jobs.
- Tests: Six Playwright tests cover the product page, jobs, access and billing.

## Where it stands

Private test release 0.1.0 with one commit on 6 September 2026.

Billing is switched off. No payment account or products are configured and no real or sandbox charge has been made. Backup import is unbuilt. The iPhone app described as in testing is separate and doesn’t sync with the web app.

## Availability

The source is not public.
