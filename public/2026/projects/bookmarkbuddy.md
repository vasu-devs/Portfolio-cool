# BookmarkBuddy

Find a bookmark by describing the idea or searching with an image

AI · Bookmark manager · 2026

## What it is

BookmarkBuddy finds saved links, notes and files even when you’ve forgotten the title. Describe the idea behind a page and the search compares its meaning with your query.

## What it does

- **Save while reading.** The extension saves a page before a background queue adds its title, summary, image and archive details.
- **Narrow the search.** Combine keywords and meaning with dates and content type, or search by image.
- **See why it matched.** Results can highlight matching words or tags. Open a result for notes, source and archive status.

## How it is used

1. Pair the extension with the library and save a page.
2. Try a distinctive title word, then describe the same idea without using that word.
3. If the original has disappeared, look for a snapshot.

## Under the hood

- Capture: The React library checks Supabase for updates during processing.
- Retrieval: The search function separates filters from the query. It sends keywords and a vector representing meaning to the database, then explains the matches.

## Where it stands

Saving a URL doesn’t guarantee a copy. The archive may still be pending or unavailable.

## Availability

The source is not public.
