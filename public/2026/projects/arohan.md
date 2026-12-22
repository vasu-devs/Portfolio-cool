# Arohan

Compare first-year returns under three scenarios for proposed AI listings

Learning · Public source · 2026

## What it is

Arohan models the first year of trading for proposed OpenAI, Anthropic and SpaceXAI listings. Change the odds of a bear, base or bull scenario and watch the expected return change month by month.

Each company starts with three fixed paths. The offer price counts as 100. Moving the macro slider bends the chosen path more in later months.

## What it does

- **Trace a forecast.** The fan chart follows 12 months of trading with bands labelled P10-P90 and P25-P75.
- **Compare scenarios.** Three sliders weight the scenarios in a heatmap of monthly returns against the offer price.
- **Look back.** Plot capital raised against first-day or 12-month returns. Filter by era from Netscape in 1995 to Klarna in 2025.
- **Follow the outlook.** Expand nine entries from June 2026 to Q2 2027 for expectations and signals to watch.
- **Compare valuations.** View valuation histories on a log scale, revenue run-rates, multiples and price ranges.
- **Inspect rejected claims.** See the vote and reasoning behind each of four rejected claims.
- **Read the research.** Eight Markdown documents cover the companies, past listings, investor positioning, macro conditions, methodology and an executive summary.

## Run it

The Vite app needs Node.js and npm.

From the project root

```
cd app
npm install
npm run dev
```

`npm run build` makes a production build and `npm run preview` serves it.

## Under the hood

In `app/src/data/model.js`, `forecast()` widens the band around each path with the square root of time.

- App: React 19, Vite and Tailwind CSS 4
- Charts: Recharts: a composed area and line chart for the fan, a scatter chart for the comparables
- Animation: the `motion` library
- Data and model: `app/src/data/model.js`: companies, scenarios, 20 comparables, the outlook and `forecast()`
- Research: `research/*.md`, with a copy under `app/public/research` so the built site can link to the files
- Prototype: `site/`: plain JavaScript with Chart.js 4, kept for reference

Tools and techniques · React, TypeScript, Recharts, Financial Modeling, Data Visualization, Technical Writing

## What changed

- [2026-06-10 · First IPO model](https://github.com/vasu-devs/Arohan/commit/f63f65aae4fcefc222e6b0941b1883b2d7d54fdd)
- [2026-06-10 · Custom model controls](https://github.com/vasu-devs/Arohan/commit/9bbfacf7f0f688872b1a05762540a8bfad519c9e)
- [2026-06-10 · Arohan name](https://github.com/vasu-devs/Arohan/commit/955dd042049338f58be6b331b969643fab003e8e)
- [2026-06-10 · Research included with the application](https://github.com/vasu-devs/Arohan/commit/aa23f1ed269340c66db161057e45479c755ec433)

## Where it stands

Seven commits in June 2026 and one on 9 September. No releases. MIT licence added on 22 December 2026.

This research exercise offers no investment advice. Data stops at 11 June 2026 with no automatic updates. Private company figures are unaudited. The 20 comparisons form a small sample well below the size of these listings. Verification counts are fixed. The verification pipeline, regression and offline scenario calculations aren’t included.

## Source

- [Source · Arohan · MIT](https://github.com/vasu-devs/Arohan)
- [Reviewed revision · 1223e1b2](https://github.com/vasu-devs/Arohan/commit/1223e1b26dc3008ad420b171414b2b70ea34d561)
