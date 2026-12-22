# BAEEE

Turn bank alerts into spending records and leave failed imports unread

AI · Local work · 2026

## What it is

BAEEE turns unread bank alerts in Gmail into a categorised spending table in Supabase. The inbox doubles as a retry queue. If an insert fails, the alert stays unread for the next run.

## What it does

- **Find alerts.** An IMAP search matches unread messages by sender and subject.
- **Read the transaction.** Regular expressions pick out the amount, debit or credit, merchant or UPI address, date and reference number. HTML fills in when plain text is missing.
- **Check required fields.** If the amount, date or reference number is missing, the script reports the alert and leaves it unread.
- **Name the merchant.** `gpt-4o-mini` takes the raw merchant text and returns a readable name and a category such as Food, Transport or Utilities.
- **Mark as read.** The script fetches mail without changing the read flag. It sets the flag only after an insert succeeds or the database reports a duplicate reference.

## How it is used

Install python-dotenv, supabase, openai and pydantic. Set the Gmail address and app password, Supabase address and key, and OpenAI key in a dotenv file. Each run checks unread mail and exits.

```
python engine.py
```

## Under the hood

Python’s `imaplib` and `email` handle mail. The OpenAI SDK parses the response into a two-field Pydantic model. The Supabase client writes to `transactions`.

Message retrieval → Analysis → Stored result → Draft

Tools and techniques · Python, FastAPI, React, Vite, API Design, LLM Integration

## Where it stands

One 179-line Python script from April 2026. It runs by hand and has no scheduler, documentation, tests or table definition.

The patterns match one bank’s wording. Duplicate protection depends on a unique rule set separately on the reference number.

## Availability

The source is not public.
