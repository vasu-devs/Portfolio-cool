# WiFunds

Trace changes in profit by store, product and period

Work · Reporting dashboard · 2026

## What it is

WiFunds is a profit and loss dashboard for comparing online stores. When sales rise but profit falls, the useful question is which costs changed in the same period. The dashboard separates product revenue, processing fees and advertising returns.

## What it does

- **Narrow the comparison.** Set a date range, product, store or payment connector. Check the previous period against the same selection.
- **Follow the revenue.** Group sales by store or product, then examine fees by payment processor.
- **Check advertising spend.** Compare the revenue attributed to ad spend across campaigns, products or days.

## How it is used

1. Choose a reporting currency and a date range. Start with the period totals.
2. Pick a store, then narrow the view to a product. Compare the revenue change with costs and fees over the same dates.
3. Check the daily series before attributing a change to the whole period.

## Under the hood

- View: A Next.js dashboard reads the initial filters from the URL and holds later changes in page state.
- Calculations: The reporting endpoint validates the filters and requests the totals, time series, breakdowns and period comparison separately.

## Where it stands

The store breakdown depends on a recorded link between a cost and a store. A missing link isn’t evidence of zero cost.

## Availability

The source is not public.
