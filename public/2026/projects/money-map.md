# Money Map

Trace a spending chart back to the payments on a bank statement

Tools · Local work · 2026

## What it is

Money Map turns a bank statement PDF into a zoomable board in the browser: charts on the left and every payment as a card on the right, grouped into sections. Two short Python scripts build a data file and one HTML page draws it.

It is a private tool in a single folder. The page loads nothing from the network.

## What it does

- **Reads the statement.** A parser opens the password-protected PDF and writes one row per transaction with its full narration. Whether a row is money in or out is taken from the movement of the running balance.
- **Classifies by an ordered rule list.** Each rule is a pattern on the narration, a direction, a category, the name to show, a sentence on why, and a flag for sure or guess. The first rule that matches wins.
- **Cancels out refunds and returns.** A payment that was refunded in full, and its refund, are both still listed but never counted. A part refund is taken off the latest earlier payment. Money sent to a person and received back cancels, so each person counts only for the net amount.
- **Refuses to write wrong totals.** The classifier stops unless every entry is classified, the raw totals equal the bank's own summary, and the netted totals differ from them by exactly the cancelled amount.
- **Nine charts.** A balance line, a flow diagram, a donut, month by month, sections, payment sizes, largest names, day by day and sources. Hovering a mark shows the figure, and clicking a bar, ribbon or slice jumps to that section, name, kind or month.
- **Cards that open as you zoom.** Zoomed out, the sections are pastel tiles with a stronger tint for more money. Zooming in shows names and totals, then every payment with its date.
- **Explains each classification.** The side panel for a section or card shows totals, a small chart, the bank's original text and why the entry was classified that way. A ring marks a guess.
- **Search and filters.** `Ctrl K` searches and Enter jumps to the first match. The top bar filters by month and by six kinds of money. `0` shows everything, `+` and `-` zoom, `Esc` closes, and the minimap can be dragged.

## How it is used

Rebuild from the PDF

```
python parse.py <password>   # statement PDF -> raw.json
python classify.py           # raw.json -> data.js, or an error if the totals do not reconcile
```

1. Open index.html in a browser.
2. Scroll to zoom, drag to move, and click a chart, a section or a card.
3. To change how something is classified, edit the rule list in classify.py and run it again.

## Under the hood

The board is one HTML file with no library. All movement comes from one frame loop that only runs while something moves: scrolling zooms towards the pointer with easing, dragging follows the pointer and coasts, and jumps are tweened.

- parse.py: `pdfplumber` text extraction and one regular expression per statement line; continuation lines are joined to the narration
- classify.py: the rule list, the refund and person netting, three assertions on the totals, and a data file of entries with their reasons
- Kinds: six kinds of money, each a group of categories with one colour: Earned, Essentials, Lifestyle, People, Work and investing, Moved and refunded
- Zoom levels: each level is its own layer, switched with one opacity fade; the world is never cached as a bitmap, so text is redrawn sharp at every zoom
- Search and filters: only toggle a class on the cards
- Minimap: a small canvas, cached between changes

## Where it stands

Dated October 2026. It is built for one statement from one bank: the line format, the opening balance, the month names and the expected totals are written into the scripts, and the rules were written by hand for that statement. Another statement would need those edited.

The folder holds real transactions, so it is not deployed or shared, and the README says so.

## Availability

The source is not public.
