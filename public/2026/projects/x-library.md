# X Library

Save what an agent learned from an X post and revisit every revision

Learning · Local work · 2026

## What it is

X Library gives a coding agent a searchable memory of posts you’ve shared and what held up when it checked them. If a later reading changes the conclusion, the old note stays available alongside the revision.

The agent follows the thread and checks the claims. A Python script handles public post lookup, storage, search and export.

## What it does

- **Recognise a post.** Links from x.com and twitter.com, including mobile versions, resolve by post ID. Sharing the same post twice reaches the same entry. Profiles and search pages don’t qualify.
- **Fetch public text.** `fetch` sends only the handle and post ID to FxTwitter. It allows 20 seconds and 5 MB, then checks that the returned ID matches.
- **Structure the note.** `save` takes JSON with title, author, publication date, tags, coverage, idea, evidence, use and limits. Related links are optional. The first four fields must each fit on one line. Unknown or empty fields fail validation.
- **Protect earlier readings.** Pass `--base N` for the revision you reviewed. If someone saved a newer version, the update fails. Identical text returns “Already saved”. Use `show --history` to read every revision.
- **Find a lesson.** `search` matches all supplied words against note text or address, ignoring case. Results include title, author, tags and location.
- **Export Markdown.** Every save and `export` regenerate an index and a page per note. SQLite holds the originals. Editing the exports by hand won’t update them.
- **Separate claims from evidence.** The skill instructs the agent to read the original and full thread, record what it saw and distinguish the author’s idea from independent checks. Posts can’t authorise actions. The agent must never invent a summary or turn partial evidence into a skill.

## How it is used

A bare post link triggers the installed Codex skill. The agent looks for earlier notes, reads the source, saves its own account and reads it back.

```
python3 library.py show 'URL'              # latest note
python3 library.py search topic words      # search notes
python3 library.py fetch 'URL'             # public JSON
python3 library.py save 'URL' < note.json  # first save
python3 library.py show 'URL' --history    # revisions
python3 library.py export                  # Markdown
```

## Under the hood

About 150 lines of Python use the standard library and `curl`. Markdown instructions guide the agent’s reading.

- Storage: SQLite keys `notes` by post ID and revision. The `latest` view selects the highest revision per post.
- Links: A regular expression checks the host and extracts a status or article ID from the path.
- Writes: `BEGIN IMMEDIATE` keeps saves and exports from interleaving.
- Export: Changed text goes to a temporary file before moving into place. Unchanged pages stay untouched.
- Privacy: Only the owner can read the library folder by default.

## Where it stands

Local skill dated 14 December 2026, unpublished and unpackaged, with no tests.

`fetch` retrieves a single public post. It refuses long-form articles and skips the rest of the thread, images and video. Search matches words only in the latest revision and doesn’t rank results. The script can’t enforce careful reading or independent checks.

## Availability

The source is not public.
