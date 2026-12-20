# Prooflane

Document a job with photos and a record of the work

Work · Source on file · 2026

## What it is

Prooflane is a web app for recording a job with photos and handing the client a clear report. You create a job, work through a checklist, attach notes and before-and-after photos to each item, and print the result or save it as a PDF. Its own site says it is for independent maintenance professionals, property managers and small operators.

The repository holds two things in one codebase: the public product page with a demo, and the signed-in workspace where the jobs live.

## What it does

- **Jobs built from checklists.** Three starter checklists: property handover, maintenance closeout and site walkthrough. Each item gets a status of good, needs attention or not applicable, plus a note and photos.
- **Tells you what is missing.** Before a report goes out, the job lists its gaps: an unreviewed item, an attention item with no note or no before photo, a resolved item with no after photo.
- **Photos resized in the browser.** Photos are scaled down on a canvas before upload. The server accepts only JPEG or PNG, checks the file's leading bytes, stops reading at 2 MB and reserves space against a 50 MB limit per account.
- **Two tabs cannot overwrite each other.** Every job carries a version number. A save made from a stale copy is rejected and the editor keeps the unsaved changes.
- **Printable reports.** A report page laid out for print, which the browser can save as a PDF. The print button refuses to continue if a photo in the report fails to load.
- **Backup and register.** A streamed JSON backup of jobs, profile, templates and photo bytes, and a CSV register of jobs with spreadsheet formulas escaped.
- **Paid features gated on the server.** Custom templates, report branding and the CSV register are checked against the account's tier on the server. The subscription code verifies webhook signatures and records processed event ids so a repeated event is not applied twice.
- **A demo that needs no account.** The product page links to an interactive demo with fictional data and a sample report.

## How it is used

1. Sign in and create a job from one of the starter checklists.
2. Work through the items: set a status, write a note, add before and after photos.
3. Fix whatever the missing-evidence list points out.
4. Open the report and print it or save it as a PDF.

Jobs can be searched, filtered by status, archived and restored. An archived job has to be restored before it can be edited or given new photos.

## Under the hood

It is a React 19 app on vinext, built with Vite and deployed as a Cloudflare Worker through OpenAI's Sites hosting. Jobs, photos and templates each carry an owner column, saves match on it, and photos are read back only after an ownership check.

- Database: Cloudflare D1 through Drizzle, with tables for accounts, jobs, photos, templates and billing events, and three migrations
- Photo storage: Cloudflare R2 objects, private, with the bytes counted against the account
- Validation: zod schemas for jobs and checklist items
- Concurrency: an `UPDATE … WHERE version = ?` on save; a mismatch returns a 409
- Quotas: job creation and its limit run in one database batch, so the limit cannot be raced
- Billing: Stripe checkout, customer portal and webhook routes; HMAC-SHA-256 signature check with a five-minute tolerance and a table of processed event ids
- Browser tools: two small WebMCP tools, list and open, registered from the workspace page
- Tests: six Playwright tests across the product page, the job flow, access checks and billing

## Where it stands

One commit, dated 6 September 2026, version 0.1.0, in a private repository. The README calls the deployment a private test release.

Billing is written but switched off: the README says no payment account or products are configured and no charge, real or sandbox, has been made. Backup import is not implemented. The site also describes an iPhone app in testing; that code is not in this repository, and nothing syncs between the two.

## Availability

The source is not public.
