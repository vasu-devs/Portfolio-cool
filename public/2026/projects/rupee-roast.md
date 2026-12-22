# Rupee Roast

Get a spending breakdown and a roast based on your bank statement

Tools · Public source · 2026

## What it is

Rupee Roast categorises an Indian bank statement and asks a model to make fun of your spending. The app runs locally but sends statement text to Groq. A second model gets the score, total spent and first 20 transactions for the roast.

## What it does

- **Read a statement.** Upload a PDF or paste text into `POST /api/v1/analyze`. The parser crops 40 points above and 20 below, reverting to full pages if Markdown falls below 50 characters.
- **Extract transactions.** `llama-3.3-70b-versatile` returns JSON with date, merchant, amount, direction, impulse flag and one of nine categories including UPI.
- **Flag impulses.** The prompt flags food, shopping and travel debits above 500. The server repeats the check and adds entertainment.
- **Read the roast.** `llama-3.1-8b-instant` plays a hedge-fund analyst using Gen-Z slang to deliver a diagnosis, receipts, consequences and a fix.
- **Inspect the numbers.** Compare inflows, outflows, the three largest categories, average and largest debit. The “Receipt of Shame” lists each transaction and its tags.

## How it is used

Use Python 3.10 or newer, Node.js and a Groq API key. The container uses Node 20.

1. Set `GROQ_API_KEY` in `server/.env` and install `pymupdf4llm` separately.
2. Choose manual startup or the launcher below. The launcher kills anything listening on ports 8000 and 3000 before installing dependencies and starting both processes.
3. Open `http://localhost:3000` and upload or paste the statement.

Startup options

```
python run_delulu.py

# or start the two halves yourself
cd server
pip install -r requirements.txt
python -m uvicorn main:app --reload

cd web
npm install
npm run dev
```

Ctrl+C stops the launcher’s processes. No `GEMINI_API_KEY` is used.

## Under the hood

FastAPI returns transactions, a score out of 100, the roast and a 500-character Markdown preview in one response. The analysis server uses no database and writes no statement to disk.

- Web app: Next.js 16 and React 19 with Tailwind CSS 4, Framer Motion for transitions and Recharts for the two charts. The roast is rendered with react-markdown
- Proxy: a rewrite in `next.config.js` sends `/api/v1/*` to the server on `127.0.0.1:8000`
- API: The FastAPI route in `server/main.py` accepts a PDF or text.
- PDF parser: `server/app/services/parser.py`: PyMuPDF to crop the pages, PyMuPDF4LLM to produce Markdown
- Analyser: `server/app/services/analyzer.py`: Groq's async client, a JSON schema inside the prompt, and a pass that normalises amounts and field names for the page
- Launcher: `run_delulu.py`: frees the ports, installs dependencies and starts both processes on Windows, macOS or Linux

Languages in the public source · TypeScript, Python, CSS

## Where it stands

Ten commits from 4 to 7 January 2026. No releases or hosted link. MIT licence added on 22 December 2026.

The old Finanjo clone address fails. Dependencies omit `pymupdf4llm`. Setup references to Gemini and Plotly are outdated. The header buttons and “CREDITS: 99” are decorative. Failed analysis returns an empty list and a score of 50 without an error. The model assigns scores without a formula. The investment comparison simply multiplies spending by 1.3.

## Source

- [Source · RupeeRoast · MIT](https://github.com/vasu-devs/RupeeRoast)
- [Reviewed revision · ff9c3b0b](https://github.com/vasu-devs/RupeeRoast/commit/ff9c3b0bee5ad1f802dd2835b7b29c461ec7b575)
