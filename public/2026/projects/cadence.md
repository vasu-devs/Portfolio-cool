# Cadence

An interactive history of AI model releases

Learning · Public source · 2026

## What it is

Cadence is a website that shows AI model releases on one timeline, from 1943 to September 2026, so you can see how the gap between releases has shrunk. Every release is a single vertical line on a time axis, and the page zooms from eight decades down to single days.

It is a curated record, not a census. The README says the recent years are denser partly because releases really are faster and partly because they are better documented.

## What it does

- **The barcode timeline.** A canvas strip with one mark per release. A scrolling story zooms it into shorter and shorter windows, and when zoomed far enough, same-day releases fan out inside their day.
- **Frontier lanes.** Flagship launches from nine labs since 2018, one lane per lab. Smaller variants, previews of the same model and same-day siblings are left out, so each dot is one new top model.
- **Pace charts.** The average time between releases for each year on a log scale, and releases per month since January 2018.
- **The last three months by day.** A day-by-day grid you can move through with the keyboard. Records dated only to a month or a year are left out of it, so they cannot fake a spike on the 1st.
- **A searchable index.** Search the catalogue and filter by date range, region, type of model and open weights. The same filters scope the timeline above the list.
- **Download the data.** The full dataset is a JSON file linked from the page, and each record carries a source link.
- **Works by touch and in both themes.** Charts and timelines can be inspected by tapping, and the page has light and dark themes.

## How it is used

Open the site and scroll. To refresh the data, the curated research file is run through one script, which writes both the bundled and the downloadable dataset and stops with an error code if the input is malformed.

```
node scripts/build-data.mjs data/research-2026-09-30.json
npm run build      # production build with Vite
npm test           # statistics tests on node:test
```

Every calculation of “today” uses a fixed as-of date set in the code, so the figures do not change with the visitor's clock.

## Under the hood

A static site with no framework and no runtime dependencies beyond one font. The statistics are pure functions kept apart from the drawing code, and the page text is filled in from the data when it loads.

- Timeline: `src/ui/strip.js`: canvas for the marks, DOM for the axis labels, with the visible window found by binary search
- Statistics: `src/lib/stats.js`: windows, yearly gaps, monthly counts, the daily grid and the filters
- Charts: hand-written SVG in `src/ui/charts.js` and `frontier-chart.js`
- Data build: `scripts/build-data.mjs` cleans the records, drops future dates and duplicates, and sorts by date
- Record: name, organisation, country, date, date precision, category, open weights, parameters, note and source
- Hosting: Vite build on Vercel with a strict Content-Security-Policy, year-long caching for hashed assets and an hourly revalidation for the data file

Tools and techniques · JavaScript, Canvas API, SVG, Data Visualization, Vite, HTML

## In the dataset

- 2,872: model releases and milestones, 1943 to September 2026
- 68 years: the time the first 100 entries span
- 43 days: the time the latest 100 entries span, up to the as-of date
- 2,686: records dated to the exact day

Counted from the dataset file in the repository, as of 30 September 2026. These describe a selective catalogue, not the whole industry.

## Why the gaps matter

Two repositories can ship the same number of releases in a year. One might ship every fortnight and the other in a single frantic week. Plotting the time between consecutive releases on a logarithmic scale lets a short burst and a long pause share the same chart.

## Where it stands

Launched on 29 and 30 September 2026 in five commits, version 1.0.0. The site is live. The repository went public under the MIT licence on 22 December 2026.

The data stops at 30 September 2026 and is refreshed by hand. The README says the catalogue is selective and that the quality of its sources varies from entry to entry. Tests cover the statistics and the frontier list; the interface is checked by screenshot.

## Links

- [Website](https://ai-cadence.siddhvasudev.com/)
- [Source · ai-cadence · MIT](https://github.com/vasu-devs/ai-cadence)
- [Reviewed revision · c7d3e8d1](https://github.com/vasu-devs/ai-cadence/commit/c7d3e8d194316af07cd3bc5942ee6b8822a74d61)
