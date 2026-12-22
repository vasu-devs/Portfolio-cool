# WiFunds

Compare store profits with changes in sales, processing fees and ad returns

Work · Reporting dashboard · 2026

## What it is

WiFunds helps compare online stores when sales rise and profit falls. Its profit and loss dashboard separates product revenue, processing fees and advertising returns so you can see which costs changed.

## What it does

- **Match periods.** Use the same product, store and payment connector filters when comparing with the previous period.
- **Trace sales.** Group revenue by store or product and check fees by payment processor.
- **Review advertising.** Compare revenue attributed to ad spend by campaign, product or day.

## How it is used

1. Choose a reporting currency and date range. Read the period totals.
2. Select a store and then a product. Compare sales, costs and fees over the same dates.
3. Check the daily figures before drawing a conclusion about the whole period.

## Under the hood

- Filters: Next.js reads initial filters from the URL and keeps subsequent changes in page state.
- Reports: The endpoint validates filters and requests totals, time series, breakdowns and period comparisons separately.

## Where it stands

A store breakdown includes a cost only if it has a recorded link to that store. A missing link doesn’t mean the cost was zero.

## Availability

The source is not public.
