# IPO tracker

Change AI demand and compare the modelled valuations of three hypothetical IPOs

Learning · Local work · 2026

## What it is

IPO tracker models how the same change in AI demand could affect three hypothetical listings differently. It compares OpenAI, Anthropic and xAI, treating xAI as part of SpaceX.

## What it does

- **Compare companies.** Each card pairs a quality score out of 100 with a base valuation, estimated first-day move, revenue signal and main risk.
- **See the range.** Bear, base and bull valuations share a scale so you can compare the spread around each estimate.
- **Look back.** A chart compares average first-day returns for technology IPOs and all IPOs by period. Jay Ritter’s public IPO datasets inform the historical assumptions.
- **Compare reactions.** The model scores likely responses from venture funds, active funds, index funds, hyperscalers, retail investors and existing AI companies.
- **Change assumptions.** Move AI demand, rate and multiple pressure or new-issue capital supply from -20 to +20. Each company’s valuation and first-day estimate update as you drag.

## How it is used

Open `index.html` in a browser without installing anything or starting a server. Try the scenario sliders, then follow the research link for the scoring model, evidence and data to watch.

## Under the hood

Seven marks out of 100 combine into a weighted score. Each slider has a fixed effect per company. The adjusted value stays between three quarters of the bear estimate and 112% of the bull estimate.

- Page: Plain HTML, CSS and JavaScript without a framework or build step
- Data: `app.js` stores three profiles, six historical periods and six reaction groups in arrays.
- Charts: The 2D canvas scales to the screen’s pixel ratio and redraws on resize.
- Weights: Demand and scarcity 24%, revenue quality 19%, margin path 16%, capital intensity 14%, governance and disclosure 11%, float and index mechanics 9%, IPO window 7%
- Research: `research.md` links company announcements, academic IPO data and press coverage.

## Where it stands

Static research as of 10 June 2026. The page fetches no data and never updates itself. Scores, ranges and sensitivities reflect judgement. No back-test or comparison with later outcomes has been recorded. These estimates aren’t investment advice.

## Availability

The source is not public.
