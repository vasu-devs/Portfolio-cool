# Second Brain

A plan for an AI agent to pick up past decisions from linked Markdown notes

Tools · Written plan · 2026

## What it is

Second Brain is a plan for giving an AI agent a business’s working history at the start of each session. Each note gets one line in an index the agent reads first. Linked notes preserve past decisions and the reasons behind them.

The agent would choose a procedure written in plain English. Scripts would handle steps that need the same result every time.

## What it does

- **Missing facts.** The manual tells the agent to use a placeholder whenever a name or number is missing.
- **Procedures.** A template sets out inputs, steps, quality checks and edge cases.
- **Linked notes.** Each filename carries a date. Wikilinks let you open the notes as an Obsidian vault.
- **After a failure.** The instructions call for correcting both the script and the procedure that called it, then recording the new edge case.

## How it works

`CLAUDE.md` sets the reading order for seven folders.

- `context/`: Business identity, voice, values and owner
- `directives/`: One Markdown file per workflow
- `execution/`: Scripts called by procedures
- `skills/`: Domain knowledge with sources and dates
- `clients/`: A template with separate files for profile, rules, preferences and history
- `brain/`: An index and linked notes on decisions, references, metrics and ideas
- `sources/`: Raw transcripts and chat logs behind the notes

Tools and techniques · AI Agent Development, Technical Writing, Process Design, Git, Automation

## Where it stands

One commit on 7 July 2026 covers the first day of a seven-day plan. The context still needs filling in. Only templates and instructions exist for procedures and skills. There are no scripts.

The sole decision note records adopting another author’s blueprint.

## Availability

This is a brief. There is no application to install.
