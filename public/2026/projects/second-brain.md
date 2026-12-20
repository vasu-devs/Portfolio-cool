# Second Brain

A plan for giving an agent a business manual and a working memory

Tools · Written plan · 2026

## What it is

Second Brain is a written plan and an empty folder structure for running a business from plain markdown files that an AI agent reads at the start of every session. Nothing is built yet: the repository is one commit of templates and instructions, with no scripts, and its README says the context files still need real content.

The plan splits the work into three layers. Directives are step-by-step procedures in plain English, the agent reads context and chooses which procedure to follow, and deterministic scripts do the parts that must give the same output every time.

## What it does

- **An operating manual for the agent.** `CLAUDE.md` sets the order in which context is loaded, the flow from request to delivery, and standing rules such as never inventing a number or a name and using a placeholder instead.
- **Templates.** A directive template with inputs, steps, quality gates and edge cases; a skill-file template; and a four-file client folder for profile, rules, preferences and history.
- **A linked notes folder.** Notes are dated in the filename, joined with wikilinks so the folder opens as an Obsidian vault, and listed one line each in an index the agent reads first.
- **A rule for learning from failures.** After each task the manual tells the agent to fix the script and the directive that called it, add new edge cases, and write any decision down as a dated note with its reasoning.

## How it works

Seven folders and one manual. Each folder holds a README or a template explaining what belongs there.

- `context/`: who the business is: identity, voice, values and owner, loaded before any work
- `directives/`: one markdown file per workflow, step by step
- `execution/`: scripts the directives call, for deterministic work only
- `skills/`: domain expertise files that cite their source and date
- `clients/`: one folder per client: profile, rules, preferences and history
- `brain/`: linked notes for decisions, references, metrics and ideas, with an index
- `sources/`: raw exports such as transcripts and chat logs that the notes are drawn from

Tools and techniques · AI Agent Development, Technical Writing, Process Design, Git, Automation

## Where it stands

One commit, dated 7 July 2026, in a private repository. The README's seven-day build order has only day one ticked, with the note that the context files still need real content.

There are no directives, no scripts and no skill files. The notes folder holds a single decision note, which records adopting this structure from a blueprint by another author.

## Availability

This is a brief. There is no application to install.
