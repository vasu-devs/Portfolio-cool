# Socratis

Talk through a coding problem with an AI interviewer that sees your edits

Voice · Public source · 2026

## What it is

Socratis pairs a browser code editor with a live voice interview. Half a second after you edit a line, the interviewer gets your latest code. Its instructions say to ask how the line handles an edge case and leave the solution to you.

## What it does

- **Meet the interviewer.** The agent names the problem and asks for your approach before coding. Its prompt asks for silence while you type and replies under two sentences.
- **Draw a problem.** A session draws two problems at random and opens the first with JavaScript starter code. The pool covers Two Sum, Request Throttler, LRU Cache and Next Permutation.
- **Arrange the room.** Resize panels for the problem, live transcript and Monaco editor. Mute or end the call from the room.
- **Submit.** Say “I’m done” or “end the interview”, press `Ctrl+Enter` or click submit.
- **Review the attempt.** The agent is designed to request a score out of ten and feedback on the transcript and final code. The results view includes a six-axis radar chart, strengths, improvements and a code review.

## How it is used

Use Node.js 20.19 or newer, Python 3, MongoDB and LiveKit Cloud, Groq and Deepgram credentials.

1. Install the API, browser client and agent.
2. Before starting, copy each `.env.example` to `.env` at the project root and in `server/agent`. Configure MongoDB and the LiveKit key, secret and URL for the API. The agent needs LiveKit, Groq and Deepgram keys.
3. Run `python start.py` and open `http://localhost:3000`.
4. Choose Start Interview and allow microphone access.

Install and start

```
git clone https://github.com/vasu-devs/Socratis.git
cd Socratis
cd server && npm install
cd ../client && npm install
cd ../server/agent && pip install -r requirements.txt
cd ../.. && python start.py
```

`start.py` logs all three processes and restarts the agent if it exits. Ctrl+C stops them together.

## Under the hood

LiveKit carries speech over WebRTC and sends problem statements and code snapshots as JSON over the room’s data channel.

- Browser: Next.js 14, React 18, Tailwind, Monaco, LiveKit and Recharts.
- API: Express 5 issues room tokens and caches MongoDB sessions in memory through a TypeScript service using Mongoose.
- Voice: Silero detects speech. Deepgram `nova-2-general` transcribes it, Groq runs `llama-3.3-70b-versatile` and Deepgram `aura-helios-en` speaks the reply.
- Handshake: The browser repeats the problem every 500 ms until `problem_ack`. After 30 seconds without context the agent asks for the problem.
- Report: The intended JSON destination is `/api/save-analysis`.
- Speech patch: `deepgram_patch.py` calls Deepgram’s speak endpoint directly over HTTP.

Tools and techniques · Voice Assistant, Next.js, Python, AI Agent Development, MongoDB, LiveKit

## What changed

- [2026-01-17 · Interview results](https://github.com/vasu-devs/Socratis/commit/abae762b007f11414fa97e27d9ce6537809b0fad)
- [2026-01-22 · Agent latency work](https://github.com/vasu-devs/Socratis/commit/8ef0fbea15181c8714460bb34ac21f322b3f728d)

## What did the interviewer actually see?

An early interviewer praised buggy code and invented explanations of its complexity. Before trying another prompt, I needed to know whether the submitted code had reached the model at all. A plausible critique is a poor test. A deliberate bug on a known line gives the reviewer something specific to find.

## Where it stands

Local prototype with 30 commits between 5 and 22 January 2026 and one in September. No releases. MIT licence added on 22 December 2026.

The browser calls `localhost:4000`. A fixed session ID limits use to one interview at a time. The agent never requests the second question despite API support. Report generation remains unverified and Python package versions are unpinned.

## Source

- [Source · Socratis · MIT](https://github.com/vasu-devs/Socratis)
- [Reviewed revision · 751059cd](https://github.com/vasu-devs/Socratis/commit/751059cdc6d5072059d02109acd30270020b51f8)
