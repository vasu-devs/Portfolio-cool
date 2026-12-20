# BAEEE

Turn bank alert emails into a categorised spending table

AI · Local work · 2026

## What it is

BAEEE is a single Python script that turns a bank's transaction alert emails into rows in a spending table. It reads the unread alerts in a Gmail inbox, pulls out the amount, the direction, the merchant, the date and the reference number, asks an OpenAI model to tidy the merchant name and pick a category, and saves the result to a Supabase table.

It is a personal tool for keeping a categorised record of bank transactions without typing them in.

## What it does

- **Finds only the alerts.** It logs in over IMAP with a Gmail app password and searches the inbox for unread messages from the bank's alert address with the alert subject line.
- **Extracts the fields with patterns.** Regular expressions read the amount and whether it was debited or credited, the merchant or UPI address, the date and the reference number from the message text, falling back to the HTML part when there is no plain text.
- **Cleans the merchant with a model.** The raw merchant string goes to `gpt-4o-mini` with a structured-output schema, which returns a readable name and a category such as Food, Transport or Utilities.
- **Marks an email read only once saved.** Messages are fetched without setting the read flag. The flag is set after the row is inserted, or when the database reports the reference number as a duplicate, so an alert whose insert failed stays unread and is picked up again on the next run.
- **Skips what it cannot parse.** An alert missing its amount, date or reference number is reported and left unread.

## How it is used

It needs four packages (python-dotenv, supabase, openai, pydantic) and five settings in a dotenv file: the Gmail address and app password, the Supabase address and key, and an OpenAI key. Each run processes whatever is unread and exits:

```
python engine.py
```

## Under the hood

The script uses Python's own `imaplib` and `email` modules for the mailbox, the OpenAI SDK's parse call with a two-field Pydantic model for the merchant, and the Supabase client to insert into a `transactions` table.

Message retrieval → Analysis → Stored result → Draft

Tools and techniques · Python, FastAPI, React, Vite, API Design, LLM Integration

## Where it stands

One script of 179 lines from April 2026, with no README, no tests and no table definition on file. Nothing in the folder schedules it, so it runs when started by hand.

The patterns are written for one bank's alert wording, and duplicate protection relies on the table having a unique rule on the reference number, which is set up outside this folder.

## Availability

The source is not public.
