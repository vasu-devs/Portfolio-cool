# Cadence

Zoom from eight decades of AI releases to the models launched on a single day

Learning · Public source · 2026

## What it is

Cadence plots AI model releases on a timeline you can zoom from decades to days. The first 100 entries span 68 years. The latest 100 fit into 43 days.

Recent years look denser partly because releases have accelerated and partly because more of them are documented.

## What it does

- **Zoom in.** Scroll to narrow the window. Each mark represents a release. At close range, releases on the same day fan apart within that day.
- **Compare nine labs.** Each lane tracks a lab’s flagship launches since 2018, excluding smaller variants, repeated previews and same-day siblings.
- **Measure the gaps.** A log scale shows the average gap by year. A second chart counts monthly releases since January 2018.
- **Explore the last three months.** Move through the daily grid with arrow keys. Entries known only to the month or year stay off the grid to avoid false spikes on the 1st.
- **Filter both views.** Search by name or filter by date range, region, model type and open weights. The timeline and list change together.
- **Download the catalogue.** Every JSON record includes a source link.
- **Inspect by touch.** Tap a chart or timeline in either light or dark mode.

## How it is used

Scroll through the site. To update the catalogue, rebuild both the bundled and downloadable data. Malformed input stops the script with an error.

```
node scripts/build-data.mjs data/research-2026-09-30.json
npm run build      # production build with Vite
npm test           # statistics tests on node:test
```

Calculations use a fixed date so the visitor’s clock can’t change the figures.

## Under the hood

The static page fills in its text from the data. Statistics run independently of drawing. The only runtime dependency is a font.

- Timeline: `src/ui/strip.js` uses binary search for the visible range, canvas for marks and DOM labels.
- Statistics: `src/lib/stats.js` calculates gaps, counts and windows and applies filters.
- Charts: Handwritten SVG in `src/ui/charts.js` and `frontier-chart.js`.
- Data: `scripts/build-data.mjs` removes duplicates and future dates, then sorts the records.
- Hosting: Vercel serves the Vite build, caches hashed assets for a year and revalidates data hourly.

Tools and techniques · JavaScript, Canvas API, SVG, Data Visualization, Vite, HTML

## In the dataset

- 2,872: model releases and milestones, 1943 to September 2026
- 68 years: the time the first 100 entries span
- 43 days: the time the latest 100 entries span, up to the as-of date
- 2,686: records dated to the exact day

Counts from the selected catalogue as of 30 September 2026.

## Why the gaps matter

Two repositories can ship the same number of releases in a year. One might ship every fortnight and the other in a single frantic week. Plotting the time between consecutive releases on a logarithmic scale lets a short burst and a long pause share the same chart.

## Where it stands

Version 1.0.0 launched over five commits on 29 and 30 September 2026. The site is live. The source went public under the MIT licence on 22 December 2026.

The hand-updated catalogue stops at 30 September 2026. Coverage is selective and source quality varies. Tests cover statistics and flagship selections. Interface checks use screenshots.

## Links

- [Website](https://ai-cadence.siddhvasudev.com/)
- [Source · ai-cadence · MIT](https://github.com/vasu-devs/ai-cadence)
- [Reviewed revision · c7d3e8d1](https://github.com/vasu-devs/ai-cadence/commit/c7d3e8d194316af07cd3bc5942ee6b8822a74d61)
