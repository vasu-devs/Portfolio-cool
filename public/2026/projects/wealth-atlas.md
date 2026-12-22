# Wealth Atlas

Search fortunes from antiquity to today by industry, country or idea

Learning · Local work · 2026

## What it is

Wealth Atlas lets you look up how people made their fortunes even if you don’t know their names. Search for an industry, country or idea and every word has to appear somewhere in the profile.

## What it does

- **Combine lists.** Four lists supply 637 records before matching normalised names to remove duplicates.
- **Narrow the grid.** Region, era, sector and origin come from country, dates, industry text and the self-made flag. Each option shows a count. Remove filters individually.
- **Sort six ways.** Order by current fortunes, all-time wealth in either direction, era in either direction or name. Sorting uses the dollar figure so another currency in the same sentence won’t change the order.
- **Read a profile.** Open a card for the history, companies, beliefs, family and flow of money wherever those details exist.
- **Surprise me.** Open a random match. With no matches, the picker draws from the full collection.
- **Explore industries.** Hidden Industries covers 14 trades, how people earn money in them and how to enter.
- **Follow the research.** Research Frontiers links to key papers across 9 areas.

## How it is used

Open index.html directly. There’s no installation or build. Only the fonts load externally, from Fontshare and Google Fonts.

1. Press `/` to focus search.
2. Set Region, Era, Sector and Origin and choose a sort order.
3. Open a card and press `Esc` to close it.
4. Switch tabs for Hidden Industries or Research Frontiers.

## Under the hood

A plain HTML page, stylesheet and script share about 2 MB of bundled data. On load the script calculates filter values, sort keys, totals and the span of years.

- data.js: Six lists cover living billionaires, historical figures, quiet fortunes, self-made playbooks, industries and research.
- app.js: Merges profiles and displays 24 cards at a time with Show more.
- Search: Each record becomes a lowercase string. Filtering starts 120 ms after you stop typing.
- Output: Text is escaped before insertion into the page.

## Where it stands

Unpublished local page last changed on 13 June 2026. There’s no record of how the data was gathered or checked. Treat all figures as unverified public-source estimates. Historical amounts approximate inflation adjustments and current fortunes change.

## Availability

The source is not public.
