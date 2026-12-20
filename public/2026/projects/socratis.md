# Socratis

Practise a coding interview out loud while writing a solution

Voice · Public source · 2026

## What it is

Socratis is a mock coding interview you take by voice. You get a problem and a code editor in the browser, and talk to an AI interviewer over a live audio call while you write your solution. The agent is also written to score the interview and produce a report at the end.

It runs on your own machine as three programs: a Next.js front end, an Express API backed by MongoDB, and a Python voice agent built on LiveKit Agents. You bring your own LiveKit, Deepgram and Groq keys.

## What it does

- **A spoken interviewer.** The agent hears you through Deepgram speech-to-text, thinks with Llama 3.3 70B on Groq and answers in a Deepgram voice. It opens by naming your problem and asking you to walk through your approach before you code.
- **It sees your code.** The editor sends your code to the agent half a second after each change, and the agent's instructions are rebuilt around the latest version, so it can ask about a specific line.
- **Questions, not answers.** Its instructions tell it never to write code for you, to stay silent while you type, to keep replies under two sentences, and to answer a mistake by asking how that line handles an edge case.
- **Four built-in problems.** Two Sum, Request Throttler, LRU Cache and Next Permutation, each with JavaScript starter code. A session draws two at random and opens with the first.
- **An interview room.** The problem statement, a live transcript with mute and end-call controls, and a Monaco editor sit in panels you can resize.
- **End it by voice or keyboard.** Say “I'm done” or “end the interview”, press Ctrl+Enter, or use the submit button.
- **A scored report.** When the call ends, the agent is written to send the transcript and your final code to the model and ask for a score out of ten, six dimension scores and written feedback. The result page shows the score, a radar chart of the six dimensions, and the summary, strengths, areas to improve and code review.

## How it is used

It runs locally, following the README's steps. You need Node.js 20.19 or newer, Python 3, a running MongoDB, and API keys for LiveKit Cloud, Groq and Deepgram.

1. Install the three parts with the commands below.
2. Create a `.env` file at the repository root and another in `server/agent`; each place has a `.env.example` to copy. The API needs the MongoDB address and the LiveKit key, secret and URL. The agent needs the LiveKit, Groq and Deepgram keys.
3. Run `python start.py` and open http://localhost:3000.
4. Click Start Interview, allow the microphone and start talking.

Install and start

```
git clone https://github.com/vasu-devs/Socratis.git
cd Socratis
cd server && npm install
cd ../client && npm install
cd ../server/agent && pip install -r requirements.txt
cd ../.. && python start.py
```

`start.py` starts the API on port 4000, the front end on port 3000 and the voice agent, writes `backend.log`, `frontend.log` and `agent.log`, and restarts the agent if it exits. Ctrl+C stops all three.

## Under the hood

The browser and the agent meet in a LiveKit room. Speech travels over WebRTC, and the problem statement and code snapshots travel over the room's data channel as small JSON messages.

- Front end: Next.js 14 and React 18 with Tailwind, the Monaco editor, LiveKit's React components and Recharts for the radar chart
- API: Express 5 in TypeScript: starts sessions, issues LiveKit room tokens and stores sessions in MongoDB through Mongoose, with an in-memory map in front
- Voice agent: `server/agent/agent.py`: a LiveKit Agents session with Silero voice activity detection, Deepgram `nova-2-general` for speech-to-text, Groq `llama-3.3-70b-versatile` through its OpenAI-compatible API, and Deepgram `aura-helios-en` for the voice
- Context handshake: the browser resends the problem every 500 ms until the agent replies `problem_ack`; if nothing arrives within 30 seconds the agent asks which problem you are working on
- Report: the agent asks the model for JSON and posts it to `/api/save-analysis`, which stores it on the session
- Voice patch: `deepgram_patch.py` replaces the Deepgram plugin's synthesis call with a direct HTTP request to Deepgram's speak endpoint
- Launcher: `start.py` runs the three processes and watches them

Tools and techniques · Voice Assistant, Next.js, Python, AI Agent Development, MongoDB, LiveKit

## What changed

- [2026-01-17 · Interview results](https://github.com/vasu-devs/Socratis/commit/abae762b007f11414fa97e27d9ce6537809b0fad)
- [2026-01-22 · Agent latency work](https://github.com/vasu-devs/Socratis/commit/8ef0fbea15181c8714460bb34ac21f322b3f728d)

## What did the interviewer actually see?

An early interviewer praised buggy code and invented explanations of its complexity. Before trying another prompt, I needed to know whether the submitted code had reached the model at all. A plausible critique is a poor test. A deliberate bug on a known line gives the reviewer something specific to find.

## Where it stands

31 commits: 30 between 5 and 22 January 2026 and one in September. No releases. The README says MIT, but the repository has no licence file.

It is a local prototype. The front end calls the API at `localhost:4000`, and every session uses the same fixed id, so it handles one interview at a time. The API can move a session on to a second question, but the agent never asks it to. The report step is described here from the code and was not re-run for this page. The Python packages are not pinned to versions.

## Source

- [Source · Socratis](https://github.com/vasu-devs/Socratis)
- [Reviewed revision · 751059cd](https://github.com/vasu-devs/Socratis/commit/751059cdc6d5072059d02109acd30270020b51f8)
