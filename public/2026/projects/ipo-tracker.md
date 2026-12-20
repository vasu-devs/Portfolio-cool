# IPO tracker

Explore how valuation assumptions change three hypothetical AI listings

Learning · Local work · 2026

## What it is

IPO tracker is one static web page that sets out a scenario model for how public listings of three AI companies might be valued: OpenAI, Anthropic, and xAI treated as part of SpaceX. It comes with a written research file that the page is built from.

Despite the name, it tracks nothing live. No part of it fetches data or updates itself: every figure on the page is written into its files, and the research file states its own cut-off of 10 June 2026. The numbers are the model's estimates, and the page's footer says it is a research dashboard and not investment advice.

## What it does

- **A card per company.** Each card shows a quality score out of 100, a base valuation, a modelled first-day move, a revenue signal and the main risk, with a short summary of the reasoning.
- **Valuation ranges.** A chart draws a bear, base and bull value for each company on one scale, so the spread is visible next to the point estimate.
- **History for comparison.** A bar chart shows average first-day IPO returns by period, for all IPOs and for technology IPOs. The research file gives Jay Ritter's public IPO datasets as the source of those priors.
- **A reaction map.** Six groups (venture funds, active funds, index funds, hyperscalers, retail investors and existing AI companies) each get a score and a sentence on how the model expects them to respond.
- **A scenario lab.** Three sliders, for AI demand, rate and multiple pressure, and new-issue capital supply, move from -20 to +20. The page redraws each company's adjusted valuation and first-day figure as you drag.
- **The research file.** A Markdown document with the evidence collected for each company, the historical priors, the scoring model, bull, base and bear cases, a list of data to watch next and the links it drew on.

## How it is used

Open `index.html` in a browser. There is nothing to install and no server. Scroll through the forecasts, then move the sliders in the scenario lab to see how the estimates shift. The page links to the research file for the reasoning behind each number.

## Under the hood

The score is a weighted sum of seven inputs, each given as a mark out of 100 in a table in the research file. The sliders apply a fixed sensitivity per company to its base value, and the result is held between three quarters of the bear value and 112% of the bull value.

- Page: `index.html`, `styles.css` and `app.js`: plain HTML, CSS and JavaScript, no framework and no build step
- Data: three company profiles, six history periods and six reaction groups written as arrays at the top of `app.js`
- Charts: drawn by hand on the 2D canvas, scaled for the screen's pixel ratio and redrawn on resize
- Score weights: demand and scarcity 24%, revenue quality 19%, margin path 16%, capital intensity 14%, governance and disclosure 11%, float and index mechanics 9%, IPO window 7%
- Research file: `research.md`, with a source list of company announcements, academic IPO data and press reports

## Where it stands

A one-off research page dated June 2026. It has no data source, so it shows the view at its cut-off and nothing since.

The scores, ranges and slider sensitivities are judgement calls written into the files; no back-test or check against later outcomes is on file. The research file describes itself as a probabilistic model and not financial advice.

## Availability

The source is not public.
