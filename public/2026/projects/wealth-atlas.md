# Wealth Atlas

Trace how large fortunes were made across history

Learning · Local work · 2026

## What it is

Wealth Atlas is a static web page for browsing profiles of the world's large fortunes, from antiquity to the present. Each profile says who the person was, how they made the money and what they believed.

It is a searchable, filterable grid of cards over one bundled data file. Two further tabs hold short write-ups of lesser-known industries and of research areas.

## What it does

- **One pool of people.** Four lists in the data file, 637 records in all, are merged into one pool and de-duplicated by a normalised name, so a person who appears in two lists shows once.
- **Search across everything.** The search box matches every word against the whole record, not only the name, so a country, an industry or an idea finds people too. `/` focuses the search.
- **Four filters built from the data.** Region, era, sector and origin are derived from each record's country, dates, industry text and self-made flag. Each filter lists its values with counts, and active filters show as removable chips.
- **Six ways to sort.** Biggest fortunes today, all-time wealth high to low or low to high, most recent era, oldest first, or by name. Wealth is parsed from the text figure, anchored to a dollar amount so other currencies in the same sentence do not disturb the order.
- **A profile for each card.** Clicking a card opens a panel with how the fortune was built, the full history, how the operation works, beliefs, family, companies, how the money flows and lesser-known facts, where the record has them.
- **Surprise me.** One button opens a random profile from the current results.
- **Two more tabs.** Hidden Industries has 14 entries on how each trade works, how people make money in it and how to enter. Research Frontiers has 9 entries with key papers and links.

## How it is used

Open index.html in a browser. There is nothing to install or build. The page's fonts load from Fontshare and Google Fonts; everything else is in the folder.

1. Type in the search box, or press `/` first.
2. Narrow the grid with the Region, Era, Sector and Origin filters and pick a sort order.
3. Click a card to read the profile. `Esc` closes it.
4. Switch tabs for Hidden Industries and Research Frontiers.

## Under the hood

Four files and no framework: one HTML page, one stylesheet, one script and a data file of about 2 MB that sets a single global object. The script derives the filter values and sort keys once when the page loads and stores them on each record.

- data.js: six lists: living billionaires, historical figures, quiet fortunes, self-made playbooks, hidden industries and research frontiers
- app.js: merges and de-duplicates the people, derives region, era, sector and origin, then filters, sorts and renders 24 cards at a time with a Show more button
- Search: each record is flattened to one lower-case string when the page loads; typing is debounced by 120 ms
- Header figures: the counts and the span of years at the top are computed from the data when the page loads
- Output: text from the data passes through an escaping function before it is written into the page

## Where it stands

The files were last changed on 13 June 2026. It is a local folder and is not published.

The folder has no record of how the data file was compiled or checked. The page's own footer says the figures are estimates compiled from public sources, inflation-adjusted approximations for historical people, and that they move constantly. Treat the numbers in it as unverified.

## Availability

The source is not public.
