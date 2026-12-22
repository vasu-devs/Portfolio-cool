# Money Map

Zoom from a spending chart to the bank’s wording for a single payment

Tools · Local work · 2026

## What it is

Money Map turns a bank statement PDF into an offline board where you can follow a chart down to an individual payment. Even a fully refunded purchase stays visible alongside its refund. Neither counts towards spending.

## What it does

- **Read the balance.** The parser opens a password-protected PDF and keeps the bank’s full description for each transaction. A rise or fall in the running balance determines direction.
- **Apply rules in order.** The first matching description and direction set the category, display name, reason and confidence.
- **Account for returns.** A partial refund reduces the latest earlier payment. Transfers to and from the same person count only for the net amount.
- **Check the sums.** Every entry needs a category. Raw totals must match the bank’s summary and adjusted totals must differ by exactly the cancelled amount. Otherwise the script stops.
- **Explore nine charts.** Follow the balance, flows, payment sizes, sections, names, sources and daily or monthly changes. Hover for amounts or click a bar, ribbon or slice to jump across the board.
- **Zoom into payments.** A stronger tint marks a larger amount. Zoom in to see names and totals, then individual payments and dates.
- **Inspect a decision.** A side panel shows the original bank text, totals, a chart and the reason for the category. A ring marks a guess.
- **Find a card.** `Ctrl K` searches and Enter jumps to the first match. Filter by month or kind. Drag the minimap, zoom with `+` and `-`, press `0` for everything or `Esc` to close.

## How it is used

Rebuild from the PDF

```
python parse.py <password>   # PDF to raw.json
python classify.py           # check totals, write data.js
```

1. Open `index.html` in a browser.
2. Scroll to zoom, drag to pan or select a chart, section or card.
3. To change a category, edit the rules in `classify.py` and rerun it.

## Under the hood

One HTML page runs without libraries or network requests. Its animation loop runs only during movement, easing towards the pointer on zoom and coasting after a drag.

- parse.py: `pdfplumber` extracts text. A regular expression identifies rows and joins continuation lines.
- classify.py: The classifier offsets refunds and transfers, then checks totals before writing entries and reasons.
- Colours: Earned, Essentials, Lifestyle, People, Work and investing, Moved and refunded
- Zoom: The board fades between detail levels. Text redraws at each scale to stay sharp.
- Search and filters: A class change controls which cards appear.
- Minimap: A small canvas stays cached between changes.

## Where it stands

Built in October 2026 for one statement from one bank. Another statement would need changes to the line format, opening balance, month names, expected totals and hand-written rules. The board contains real transactions and stays private, undeployed and unshared.

## Availability

The source is not public.
