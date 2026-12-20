# Taste

Design feedback library and page checker

Creative · Local work · 2026

## What it is

Taste is a local tool that records my reactions to designs and checks new pages against that record before I see them. It keeps one append-only log of verdicts, a queue of images and videos that agents have made for me to rate, a digest generated from the log, and a page checker that runs in a headless browser.

It is built for working with AI coding agents. A skill tells an agent to read the profile before designing anything I will look at, a hook refuses the first write of a UI file in a session that has not read it, and the skill has the agent queue each screenshot it shows me, so my reaction lands back in the log.

## What it does

- **One verdict log.** Every verdict is one line of JSON: the time, where it came from, the item, like, pass or unsure, and the reason in my own words. The file is never rewritten. An undo is a new `clear` line, and the latest line for each item is the one that counts.
- **A queue of things to rate.** `taste add FILE --title T --note N` copies an image or video of up to 50 MB into an inbox with a small description file. Anything in the inbox that has no verdict yet is offered to the rating page.
- **Verdicts given in conversation.** `taste record FILE|ID like|pass|unsure "exact words"` stores a verdict I gave in chat against the image I was judging. It copies the screenshot into a kept folder first, so the evidence outlives the scratch file, and it refuses an empty reason.
- **A digest agents can read.** After every verdict the digest is rebuilt: the current count of each verdict, things made for me first because they are the strongest evidence, then reference pages I liked and disliked with my reasons, and a running lean for each tag where a like adds one and a dislike subtracts one.
- **A check before anything is shown.** `taste check URL|FILE` opens the page in headless Chromium at a fixed 2024 by 1128 window, saves a screenshot and prints FAIL and warn lines. A visible default scrollbar, sideways scrolling, unstyled native form controls and a short list of looks I have rejected are failures, and the command exits with 1. Text under 12 px, clipped text, more than 250 words on the first screen and content narrower than 55% of the window are warnings.
- **A rating server on loopback.** `taste serve` serves the rating page with two endpoints: one lists the unrated inbox, the other accepts a verdict. Verdicts posted from any other origin are refused, as are malformed ones and bodies over 20,000 bytes.
- **A gate for agents.** A hook that runs before a file is written denies the first UI file of a session (HTML, CSS, JSX, TSX, Svelte, Vue, QML, SVG) unless the session's transcript shows the profile was read. It denies once with instructions, lets the retry through, and passes on any error so a broken hook cannot stall a session. A second hook adds a reminder when a prompt is about something visual or sounds like a verdict.

## How it is used

The agent runs the check and fixes every FAIL before showing a page, queues the screenshot, and records whatever I say about it in my exact words. Running `taste` with no arguments opens the rating page in the browser.

```
taste check page.html                         # screenshot and test the page
taste add shot.png --title "Report page" --note "second pass"
taste record shot.png pass "the exact words"   # a verdict given in chat
taste digest                                  # rebuild the digest from the log
taste serve                                   # the rating server on 127.0.0.1:8765
```

The check prints its own limit after every run: it cannot judge how a whole screen feels, so the screenshot still has to be compared with approved and rejected examples by eye.

## Under the hood

A Python script of 318 lines on the standard library, a Node script of 81 lines for the browser check, and two short Python hooks. The checker reads everything from the rendered page: it evaluates computed styles and element sizes inside the browser, so it tests what is painted and not what the stylesheet says.

- Command line and server: Python `argparse` and `http.server`; a self-check of the verdict parser runs at the start of every command
- Page checker: `playwright-core` driving a Chromium that is already installed; returns JSON with fails, warnings and the fonts in use
- Stores: a JSON Lines verdict log, a generated Markdown digest, a hand-kept profile, and folders for the inbox, kept screenshots and check screenshots
- Rating page: served from UILarp, my separate reference gallery, whose swipe view posts verdicts back to this server
- Hooks: one before file writes and one on prompt submission, both written to fail open
- Service: a systemd user unit keeps the server running

## Where it stands

A local tool dated 5 December 2026. It is not packaged or published, and its checks are written against my own recorded preferences and one window size.

The checker only measures what can be read from a rendered page. Whether a screen looks right as a whole is still judged by eye, and the profile that agents read is kept by editing it; no code generates it from the log.

## Availability

The source is not public.
