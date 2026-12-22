# Learn AI

Learn AI through a handbook, narrated lessons and an agent you can crash

Learning · Source on file · 2026

## What it is

Learn AI teaches experienced backend developers how language models work through reading, audio, video and interactive exercises. In the playground you can hunt for a poisoned document, crash an agent on purpose and judge a model’s answer.

## What it does

- **Read the handbook.** Tick off 17 topics from tokens and embeddings through RAG, agents, evaluation, fine-tuning and system design. Each distinguishes familiar backend concepts from new material.
- **Explore diagrams.** Adjust temperature or follow HNSW search, self-attention, LoRA and the agent loop.
- **Rehearse answers.** Search by question and reveal what a strong answer covers when you’re ready.
- **Listen.** Each audio episode links to a transcript and the corresponding handbook topic.
- **Watch.** Animated explainers show definitions for the current episode. Search across the entire glossary at any time.
- **Play.** Eight levels track points and streaks from a next-token slot machine to a ten-question quiz.

## How it is used

Open `index.html`, `audio.html`, `video.html` or `play.html` directly, or serve the folder locally.

```
python -m http.server 8000
# then open http://localhost:8000
```

The MP3 and MP4 files sit in plain folders beside the pages, so they can be copied to a phone and played offline.

## Under the hood

Four static HTML pages use plain CSS and JavaScript. Only fonts need an outside request.

- Handbook: Hash routes render topics from JavaScript objects in `index.html`.
- Players: Native media elements resume each episode, advance automatically and offer five speeds from 1× to 2×.
- Dictionary: `EP_TERMS` maps episodes to definitions in `GLOSS`.
- Playground: Each level builds its own demo with canvas effects and Web Audio.
- Progress: localStorage holds separate page records and a shared theme.
- Media: MP3 audio takes 34 MB and H.264 video takes 101 MB. Production used neural narration and 13 scene templates with PIL and ffmpeg.

Tools and techniques · Technical Writing, Documentation, HTML, CSS, JavaScript, Information Architecture

## Counted

- 19: episodes, each in audio and in video
- 100 min: of audio in total
- 98 min: of video in total, at 1280×720 and 24 frames a second
- 150: glossary terms, 8 to 18 shown per episode
- 115: interview questions with answers, in ten categories
- 15: animated diagrams in the handbook

Counts as of 18 December 2026. Rounded durations come from media headers.

## Where it stands

Eight private commits. The handbook, diagrams and mobile layout date to 27 June 2026. Audio, video, exercises and the episode dictionary followed on 7 July.

The speech and video generation scripts are missing, so the media can’t be rebuilt. No tests, accounts or progress sync. Progress stays in each browser.

## Availability

The source is not public.
