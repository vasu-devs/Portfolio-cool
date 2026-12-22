# Kyoka

Rehearse a meeting with a chatbot playing a persona inferred from public searches

AI · Public source · 2026

## What it is

Kyoka turns a name and a meeting note into a brief you can rehearse with a chatbot. Gemini plays the person described by a model’s estimate of their personality, using the meeting note as context.

## What it does

- **Search the web.** Tavily looks for LinkedIn, GitHub and Twitter results. If the note mentions a technical role and GitHub turns up empty, a fourth search looks for a personal site.
- **Sketch a profile.** A model suggests an archetype, triggers, social links and four DISC scores from 0 to 100.
- **Prepare an opening.** A second call suggests an approach, three things to do, three to avoid and an opening line.
- **Follow progress.** The server streams status updates during searches and model calls.
- **Review the evidence.** Compare a radar chart of the scores with the sources, links, model reasoning and meeting brief.

## Run it

Use Python 3.10 or newer, Node.js 20.19 or newer and keys for Tavily and Google Gemini.

1. After cloning, set `TAVILY_API_KEY` and `GOOGLE_API_KEY` in the root `.env`. Without `DEEPSEEK_API_KEY`, Gemini handles profiling.
2. Run `python run.py` to install Python requirements and missing frontend dependencies and start the API on port 8000.
3. Open http://localhost:5173, enter the name and context and start the analysis.

Start it

```
git clone https://github.com/vasu-devs/Kyoka.git
cd Kyoka
python run.py
```

## Under the hood

FastAPI runs three Python classes in sequence. A React page and a Streamlit page in `app.py` use the same classes.

- Research: `backend/agents/researcher.py` requests raw Tavily content and limits each source to 10,000 characters.
- Profile: `backend/agents/profiler.py` uses `deepseek-chat` through the OpenAI SDK at temperature 0 with `gemini-flash-latest` as fallback. Brace counting extracts JSON.
- Strategy: `backend/agents/strategist.py` gives Gemini up to three attempts.
- API: `backend/main.py` offers `GET /analyze/stream` over server-sent events, `POST /analyze` and `POST /chat`.
- Interface: React 19, Vite, Tailwind CSS 4, Framer Motion and Recharts. Vite proxies `/api` to port 8000.

Tools and techniques · Python, LangChain, AI Agent Development, React, FastAPI, Tavily

## What changed

- [2026-01-04 · Structured profiling agent](https://github.com/vasu-devs/Kyoka/commit/49d469865ef580e2a08c429df64b9c94ee318e80)
- [2026-01-04 · FastAPI backend](https://github.com/vasu-devs/Kyoka/commit/d7c086765624499c163856c8366fb3c8597cfb69)
- [2026-01-05 · React interface](https://github.com/vasu-devs/Kyoka/commit/5585c6f72d47287b990dab71ef6eb85676bcc4ab)

## Where it stands

15 commits from 3 to 5 January 2026. No releases or licence file. Voice mode, a LinkedIn extension and CRM sync remain unbuilt.

No scores or labels have been validated. At most four searches return three results each. With almost no evidence the model infers a typical person in the role from the meeting note alone. That tells you little about the individual.

## Source

- [Source · Kyoka](https://github.com/vasu-devs/Kyoka)
- [Reviewed revision · 5a6b8f78](https://github.com/vasu-devs/Kyoka/commit/5a6b8f7894dcc842c591206927a2c50832e36149)
