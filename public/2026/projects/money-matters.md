# Money Matters

Trace a chart back to the bank payments behind it

Tools · Local work · 2026

## What it is

Money Matters turns a bank statement into a map of spending you can explore down to individual payments. The parser decides whether money came in or went out by following the running balance. A misplaced column can’t change that decision.

## What it does

- **Check each row.** Parsing stops when a balance fails to add up. Row counts, both totals and the closing balance must agree with the bank’s summary.
- **Recognise payees.** Aliases translate bank descriptions into familiar names. The first matching rule sets the category.
- **Reconcile income.** Each incoming amount belongs to exactly one group. A gap of one whole unit or more fails the build. Hand-recorded transfers must match statement credits.
- **Explore payments.** Click a flow diagram, monthly stack, log-scale timeline, size chart, large payment or calendar cell to see the underlying rows.
- **Forecast cash.** Sliders compare projected month-end cash with recent spending and a one-month cushion.
- **Mark expenses.** Tick who each payment was for. Both views share the browser record and support export and import.
- **Explore a plan.** Zoom from sections to cards and steps alongside nine charts. Open the side panel for reasoning, evidence and risks.
- **Control access.** The planning middleware checks HTTP Basic credentials in constant time on every request. Missing settings block access.

## How it is used

Convert the statement with `pdftotext -layout`.

```
python3 parse.py statement.txt   # check transactions.csv
python3 categorize.py            # monthly categories
python3 -I build_data.py         # generate data.js
python3 -I where.py              # build the breakdown
```

Open either board in a browser. Drag to pan and scroll to zoom. On the planning board, `Ctrl K` searches, `0` fits the board and `Esc` closes the panel.

## Under the hood

Both boards use plain HTML and inline scripts. The audit board reads generated `data.js` and smooths motion in a single animation loop. The planning board uses hand-edited data.

- parse.py: one regular expression per statement line, a running-balance check per row and four assertions against the summary
- categorize.py: the category rules and the payee aliases, imported by the audit scripts
- build_data.py: groups categories into piles, flags a payment as refunded when the same amount comes back from the same payee within seven days, and writes the board's data
- where.py: fills an HTML template to write a standalone page
- Audit board: inline SVG charts, a panel of payments for whatever was clicked, pinch and drag with momentum
- Planning board: A minimap, zoom controls and a side panel surround the cards, sections and timeline.
- middleware.js: Vercel Routing Middleware with a matcher on every path and no-store headers

## Where it stands

I built these private, unpublished tools in October and November 2026 for my own accounts. They depend on one bank’s layout, a fixed opening balance, custom rules and hand-entered figures.

## Availability

The source is not public.
