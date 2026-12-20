# Rupee Roast

Turn a bank statement into a spending score and a roast

Tools · Public source · 2026

## What it is

Rupee Roast is a web app that reads a bank statement and tells you, rudely, where the money went. Upload a PDF or paste the text, and it returns the transactions it found, each with a category, plus a score out of 100 and a written roast of your spending.

It is a Next.js page in front of a FastAPI server. The server turns the PDF into Markdown, has a Llama model on Groq pull out the transactions, then has a second model write the roast. The prompts are written for Indian statements: amounts are in rupees and UPI is one of the categories.

## What it does

- **PDF or pasted text.** Two tabs: upload a statement as a PDF, or paste the transactions as text. Both go to the same endpoint, `POST /api/v1/analyze`.
- **Statement to Markdown.** The server crops 40 points off the top and 20 off the bottom of every page to drop headers and footers, then converts the pages to Markdown with PyMuPDF4LLM. If the cropped result is under 50 characters it converts the full pages instead.
- **Transactions as JSON.** `llama-3.3-70b-versatile` on Groq, at temperature 0 and in JSON mode, returns each transaction with a date, merchant, amount, debit or credit, one of nine categories and an impulsive flag. The prompt tells it to return an empty list when the input has no transaction table.
- **Impulse flag.** The prompt asks the model to mark a debit above 500 on food, shopping or travel as impulsive. The server then applies the rule again itself, with entertainment added, so the flag does not rest on the model alone.
- **The roast.** A smaller model, `llama-3.1-8b-instant`, gets the total spent, the score and the first 20 transactions. It writes the roast in Markdown as a hedge-fund analyst who talks in Gen-Z slang, in four fixed sections: a diagnosis, the receipts, why it matters and a fix.
- **The report.** Money out, money in and the number of entries; the three largest categories; a pie chart by category; the average and the largest debit; and a “Receipt of Shame” that lists every transaction with its category and impulsive tag.
- **Reality against fantasy.** Total spending is shown next to what it would be worth “if invested”. That second figure is the spending multiplied by a fixed 1.3, not a market projection. The score is the model's own number from 0 to 100; no formula sits behind it.

## How it is used

It runs on your own machine as two processes: the FastAPI server on port 8000 and the Next.js app on port 3000, which forwards `/api/v1/*` to the server. You need Python 3.10 or newer, Node.js (the README says 18 or newer; the Dockerfile uses 20) and a Groq API key.

1. Clone the repository and put your key in `server/.env` as `GROQ_API_KEY`.
2. Install `pymupdf4llm` yourself. The server imports it, but `server/requirements.txt` does not list it.
3. Run `python run_delulu.py`. It kills whatever is listening on ports 8000 and 3000, installs the Python and Node dependencies and starts both processes. Ctrl+C stops them.
4. Open `http://localhost:3000` and upload a statement PDF or paste its text.

Commands from the README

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

The README also asks for a `GEMINI_API_KEY`, but no code in the repository reads one.

## Under the hood

One request does everything. The page posts the file or the text to the server, which answers with the transactions, the score, the roast and a 500-character preview of the Markdown.

Nothing is kept: there is no database and the server writes nothing to disk. The statement text does leave your machine, because it is sent to Groq for the two model calls.

- Web app: Next.js 16 and React 19 with Tailwind CSS 4, Framer Motion for transitions and Recharts for the two charts; the roast is rendered with react-markdown
- Proxy: a rewrite in `next.config.js` sends `/api/v1/*` to the server on `127.0.0.1:8000`
- API: FastAPI; `server/main.py` holds the single analysis route, which takes either a file or a text field
- PDF parser: `server/app/services/parser.py`: PyMuPDF to crop the pages, PyMuPDF4LLM to produce Markdown
- Analyser: `server/app/services/analyzer.py`: Groq's async client, a JSON schema inside the prompt, and a pass that normalises amounts and field names for the page
- Launcher: `run_delulu.py`: frees the ports, installs dependencies and starts both processes on Windows, macOS or Linux

Languages in the public source · TypeScript, Python, CSS

## Where it stands

Ten commits between 4 and 7 January 2026, and nothing since. There are no releases, and the repository links to no hosted version. The README shows an MIT badge, but the repository has no licence file.

Gaps you can see in the code: the README's clone address uses an earlier name, Finanjo, and does not resolve; `pymupdf4llm` is missing from the requirements file; the README lists Gemini and Plotly, but the page that runs uses neither (analysis is Groq only, the charts are Recharts). The header buttons and the “CREDITS: 99” counter are decoration with nothing behind them. If the analysis call fails, the server answers with an empty transaction list and a score of 50, not an error.

## Source

- [Source · RupeeRoast](https://github.com/vasu-devs/RupeeRoast)
- [Reviewed revision · ff9c3b0b](https://github.com/vasu-devs/RupeeRoast/commit/ff9c3b0bee5ad1f802dd2835b7b29c461ec7b575)
