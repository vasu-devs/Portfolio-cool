# Arohan

Compare first-year trading scenarios for three proposed AI listings

Learning · Public source · 2026

## What it is

Arohan is an interactive web page that models how three AI company listings might trade in their first year: OpenAI, Anthropic and SpaceXAI. It was compiled on 11 June 2026 as a research exercise and is not investment advice.

The name is Sanskrit for “the ascent”. The repository holds the site, the eight research files behind it and an earlier static prototype. The README says the private-company figures are company-disclosed or press-reported, and unaudited.

## What it does

- **Forecast lab.** Pick a company and a bear, base or bull scenario, then drag a macro slider. A fan chart shows the monthly path for the first 12 months of trading, indexed to the offer price, with an outer band labelled P10-P90 and an inner band labelled P25-P75.
- **Prediction map.** A heatmap of expected return against the offer price, company by month. Three sliders set your own odds for the scenarios, and the map recomputes as you move them.
- **Thirty years of comparables.** A scatter chart of 20 landmark tech listings, from Netscape in 1995 to Klarna in 2025: capital raised against first-day or 12-month return, filterable by era.
- **Month-by-month outlook.** Nine entries from June 2026 to Q2 2027. Each says what the model expects and what to watch, and expands when clicked.
- **Research charts.** Valuation history on a log scale, revenue run-rates, revenue multiples beside past listings, and a board of pricing, day-one and 12-month ranges for each company.
- **Shows what was thrown out.** A section lists the counts of sources and checked claims, and the four claims that were refuted, each with its vote and the reason.
- **The research itself.** Eight markdown files: an executive summary, a dossier on each company, the 20-listing dataset, investor positioning, macro context and the model's methodology.

## Run it

The site is a Vite app in the `app` folder. You need Node.js and npm.

From the repository root

```
cd app
npm install
npm run dev
```

`npm run build` makes a production build and `npm run preview` serves it.

## Under the hood

All the data and the forecast function live in one file, `app/src/data/model.js`.

The forecast is simpler than the charts suggest. Each company has three index paths written into that file as fixed numbers (offer = 100, one value a month). `forecast()` tilts the chosen path by the macro slider, more as the months go on, and draws a band around it that widens with the square root of time. The methodology file describes a comparables regression and a scenario table computed offline. That code is not in the repository.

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

No releases. Eight commits: seven from the build in June 2026 and one on 9 September 2026. An MIT licence followed on 22 December 2026.

The data file is dated 11 June 2026 and nothing in the repository updates it. The verification counts shown on the page are fixed values in the data file; the pipeline that produced them is not in the repository. The research files list their own limits: the financial figures are unaudited, 20 comparables is a small sample, and listings of this size sit far outside it.

## Source

- [Source · Arohan · MIT](https://github.com/vasu-devs/Arohan)
- [Reviewed revision · 1223e1b2](https://github.com/vasu-devs/Arohan/commit/1223e1b26dc3008ad420b171414b2b70ea34d561)
