# Kyoka

Turn public information into a meeting brief and rehearse the conversation

AI · Public source · 2026

## What it is

Kyoka takes a person's name and a note about a meeting you have coming up, searches the public web for that person, and has language models write a personality profile and a brief for the meeting. It then lets you rehearse the conversation against a chatbot playing that person.

The README aims it at recruiters, investors and founders. Every score and label in a profile is a language model's estimate from at most twelve search results; the repository holds no validation of them.

## What it does

- **Web research.** Three Tavily searches for the name alongside LinkedIn, GitHub and Twitter, three results each. If the meeting note mentions a technical role and no GitHub page turned up, a fourth search looks for a personal site.
- **Personality profile.** A model returns a summary, four DISC scores from 0 to 100, an archetype label, a list of triggers, do and don't lists, and any social links it found.
- **Battle card.** A second model call writes a short brief for the meeting: the overall approach, three dos, three don'ts and a suggested opening line.
- **Live progress.** While the searches and model calls run, the page shows status lines streamed from the server.
- **Results page.** A radar chart of the four DISC scores, the triggers, the brief, the links and sources used, and the model's own reasoning.
- **Rehearsal chat.** A chat panel where Gemini answers in the persona the profile describes, with your meeting note as context.

## Run it

You need Python 3.10 or newer, Node.js 20.19 or newer, and API keys for Tavily and Google Gemini.

1. Create a `.env` file in the repository root with `TAVILY_API_KEY` and `GOOGLE_API_KEY`. `DEEPSEEK_API_KEY` is optional: without it the profile step falls back to Gemini.
2. Run `python run.py`. It installs the Python requirements, runs `npm install` in `frontend` if that has not been done, and starts the API on port 8000 and the page on port 5173.
3. Open http://localhost:5173, enter a name and the meeting context, and start the analysis.

Start it

```
git clone https://github.com/vasu-devs/Kyoka.git
cd Kyoka
python run.py
```

## Under the hood

A FastAPI back end runs three steps in order and a React page shows the result. The three steps are plain Python classes that each make their own API calls.

- Researcher: `backend/agents/researcher.py`: Tavily advanced search with raw page content, each source cut to 10,000 characters
- Profiler: `backend/agents/profiler.py`: DeepSeek `deepseek-chat` through the OpenAI SDK at temperature 0, falling back to Gemini `gemini-flash-latest`; the JSON is pulled out of the reply by brace counting
- Strategist: `backend/agents/strategist.py`: Gemini, with up to three attempts
- API: `backend/main.py`: `GET /analyze/stream` over server-sent events, `POST /analyze` and `POST /chat`
- Front end: React 19, Vite, Tailwind CSS 4, Framer Motion and Recharts; Vite proxies `/api` to port 8000
- Second front end: `app.py`, a Streamlit page over the same three classes

Tools and techniques · Python, LangChain, AI Agent Development, React, FastAPI, Tavily

## What changed

- [2026-01-04 · Structured profiling agent](https://github.com/vasu-devs/Kyoka/commit/49d469865ef580e2a08c429df64b9c94ee318e80)
- [2026-01-04 · FastAPI backend](https://github.com/vasu-devs/Kyoka/commit/d7c086765624499c163856c8366fb3c8597cfb69)
- [2026-01-05 · React interface](https://github.com/vasu-devs/Kyoka/commit/5585c6f72d47287b990dab71ef6eb85676bcc4ab)

## Where it stands

15 commits between 3 and 5 January 2026. No releases and no licence file.

A profile rests on at most four searches of three results each. When the searches return almost nothing, it is inferred from the meeting context alone, so it describes a typical person in that role and not the individual. The README's roadmap (a voice mode, a LinkedIn extension, CRM sync) is not built.

## Source

- [Source · Kyoka](https://github.com/vasu-devs/Kyoka)
- [Reviewed revision · 5a6b8f78](https://github.com/vasu-devs/Kyoka/commit/5a6b8f7894dcc842c591206927a2c50832e36149)
