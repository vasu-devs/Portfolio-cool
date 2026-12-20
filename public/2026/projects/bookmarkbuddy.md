# BookmarkBuddy

Recover a saved page from a phrase, an idea or an image

AI · Bookmark manager · 2026

## What it is

BookmarkBuddy is a searchable library for links, notes and files. If you remember a phrase, you can search the text. If you remember only what a page was about, a second search compares its meaning with your query.

## What it does

- **Save now, process later.** The browser extension captures a page. A background queue can add a title, summary, image and archive details after it appears in the library.
- **Search by memory.** A query can combine keywords with meaning, dates and content type. There is also a search by image.
- **Inspect a match.** Search results can show which words or tags matched. Open an item to check its notes, source and archive status.

## How it is used

1. Pair the extension with the library and save a page while reading it.
2. Look it up first with a distinctive word from the title, then try a description of the idea without that word.
3. Open the result and check the saved details. If the original page has disappeared, check whether a snapshot was captured.

## Under the hood

- Capture: A browser extension sends saves to a React library backed by Supabase. The library checks for updates while processing is in progress.
- Retrieval: The search function separates filters from the query and sends keywords and a vector representing the query’s meaning to a database search. It adds match explanations to the results.

## Where it stands

A saved URL and a saved copy are different things. A link can be in the library while its archive is still pending or unavailable.

## Availability

The source is not public.
