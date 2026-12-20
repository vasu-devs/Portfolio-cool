# Learn AI

AI engineering course and episode glossary

Learning · Source on file · 2026

## What it is

Learn AI is a self-paced course in applied AI engineering for an experienced backend developer, built as four static web pages: a written handbook, an audio course, a video course with a glossary for every episode, and a page of interactive exercises.

There is no build step and no server code. Each page is one self-contained HTML file, and your progress is kept in the browser.

## What it does

- **A handbook that reads like developer docs.** One page with a sidebar, a page per topic, light and dark themes and a checklist of 17 topics that remembers what you ticked. Topics run from fundamentals (how LLMs work, tokens, embeddings, prompting, calling models) through RAG, vector databases, agents and evaluation to fine-tuning and system design. Each one is framed as what carries over from backend work and what is new.
- **Fifteen animated diagrams.** Among them a token stream, a temperature slider, the RAG pipeline, HNSW graph search, the agent loop, self-attention and LoRA. The commit that added them says all respect the reduced-motion setting and the theme.
- **A searchable question bank.** 115 interview questions in ten categories, each with what a strong answer covers. Click a question to reveal the answer, or keep them closed and test yourself.
- **The course as audio.** 19 spoken episodes, about 100 minutes in all, in a podcast-style player that resumes where you stopped, moves on to the next episode and plays at up to 2×. Every episode has a text transcript and a link to the matching handbook page.
- **The course as video.** The same 19 episodes as animated explainers at 1280×720, about 98 minutes in all, in a playlist player with resume, auto-advance and speed control.
- **A dictionary for each episode.** A 150-term plain-English glossary. Under the video player you see only the terms of the episode you are watching, between 8 and 18 of them, and a search box looks across the whole course.
- **A playground.** Eight levels of hands-on demos: a next-token slot machine, a tokeniser meter, an embedding map, a hunt for a poisoned document, a RAG pipeline, an agent you can crash on purpose and an LLM-judge courtroom. Points and streaks are kept, and the last level is a ten-question quiz.

## How it is used

Open `index.html` in any browser for the handbook; `audio.html`, `video.html` and `play.html` are the other three pages. Nothing is installed. To serve the folder instead of opening the files:

```
python -m http.server 8000
# then open http://localhost:8000
```

The MP3 and MP4 files sit in plain folders beside the pages, so they can be copied to a phone and played offline.

## Under the hood

Everything is hand-written HTML, CSS and JavaScript with no framework and no bundler. The only outside request is for the fonts.

- Handbook: `index.html`, about 179 KB: the text lives in JavaScript objects (`PAGES`, `NAV`, `QCATS`, `VIZ`) and is rendered by hash route
- Players: `audio.html` and `video.html`: an episode list in the script, a native media element, five speeds from 1× to 2×, and the position of each episode saved as you go
- Dictionary: a `GLOSS` object of 150 definitions and an `EP_TERMS` map from each episode to its terms, both inside `video.html`
- Playground: `play.html`: eight level objects that each build their own demo, a canvas for effects, and Web Audio for sound
- Saved state: localStorage, with one key per page and a shared key for the theme
- Media: 19 MP3 files (34 MB) and 19 H.264 MP4 files at 24 frames a second (101 MB), plus one transcript per episode in `audio/scripts/`
- How the media was made: the README says the narration is a neural voice, and a commit message says the videos were drawn frame by frame with a PIL and ffmpeg renderer from 13 scene templates; neither tool is in the repository

Tools and techniques · Technical Writing, Documentation, HTML, CSS, JavaScript, Information Architecture

## Counted

- 19: episodes, each in audio and in video
- 100 min: of audio in total
- 98 min: of video in total, at 1280×720 and 24 frames a second
- 150: glossary terms, 8 to 18 shown per episode
- 115: interview questions with answers, in ten categories
- 15: animated diagrams in the handbook

Counted from the files in the repository on 18 December 2026. Durations were read from the headers of the media files.

## Where it stands

Eight commits in a private repository. The handbook, its diagrams and its mobile layout are dated 27 June 2026; the audio course, the video course, the playground and the per-episode dictionary were all added on 7 July 2026.

The scripts that generated the speech and rendered the videos are not in the repository, so the media cannot be rebuilt from it. There are no tests, and progress is saved per browser with no account or sync.

## Availability

The source is not public.
