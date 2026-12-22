# Taste

Keep design feedback in my own words and check new pages against past verdicts

Creative · Local work · 2026

## What it is

Taste records what I like and dislike about designs so coding agents can check a page before showing it to me. When I change my mind, the original reason stays in the log. An undo adds a `clear` entry and only the latest verdict counts.

The agent skill asks for a profile check before design work and queues screenshots for a verdict afterwards. A headless browser checks the rendered page in between.

## What it does

- **Queue an example.** `taste add FILE --title T --note N` copies an image or video up to 50 MB into the inbox with a description. The rating page shows unrated items.
- **Keep the evidence.** A chat verdict preserves the screenshot before recording like, pass or unsure. Empty reasons are rejected. Each JSON line keeps the time, source, item, verdict and my exact words.
- **Rebuild the digest.** After each verdict, the digest counts reactions and puts work made for me first. Reference examples follow with reasons. Each like adds one to a tag’s score and each dislike subtracts one.
- **Check the page.** Headless Chromium takes a 2024 by 1128 screenshot. Default scrollbars, sideways scrolling, unstyled native controls and selected rejected styles trigger FAIL and exit code 1.
- **Flag possible problems.** Warnings cover text below 12 px, clipping, over 250 words on the first screen and content narrower than 55% of the window.
- **Rate locally.** `taste serve` lists the inbox and accepts verdicts on loopback. It rejects other origins, malformed verdicts and bodies over 20,000 bytes.
- **Remind the agent.** If the transcript lacks a profile read, a hook refuses the first UI write and explains why. Retries pass. A second hook flags visual requests and possible verdicts. Both let work continue on error.

## How it is used

The agent corrects each FAIL, queues the screenshot and records my reaction. Run `taste` alone to open the rating page.

```
taste check page.html  # check the rendered page
taste add shot.png --title "Report page" --note "second pass"
taste record shot.png pass "the exact words"  # chat
taste digest  # rebuild the digest
taste serve  # 127.0.0.1:8765
```

Compare the screenshot by eye with approved and rejected examples after the check.

## Under the hood

A 318-line standard-library Python script handles verdicts. An 81-line Node checker reads computed styles and element sizes in the browser. Two Python hooks run before writes and on prompt submission.

- Commands: Python `argparse` and `http.server`. Every command starts with a verdict parser self-check.
- Browser: `playwright-core` drives an installed Chromium and returns failures, warnings and fonts as JSON.
- Storage: A JSON Lines log, generated Markdown digest, editable profile and separate folders for incoming, kept and checked images
- Rating page: UILarp supplies the swipe view that posts verdicts back to the local server.
- Service: A systemd user unit keeps the server running.

## Where it stands

Local tool dated 5 December 2026, unpackaged and unpublished. Checks cover my preferences at one window size and can’t judge the whole screen. The profile agents read still needs manual editing. Verdicts update the digest automatically.

## Availability

The source is not public.
