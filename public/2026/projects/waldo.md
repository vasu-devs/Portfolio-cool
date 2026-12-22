# Waldo

Ask about a PDF and see the matching chart or table beside the answer

AI · Public source · 2026

## What it is

Waldo answers questions about a PDF and can show the relevant figure or table beside its reply. The search works on words. Gemini describes each image, checks its description against the original and corrects it before indexing.

## What it does

- **Extract content.** Docling saves figures and tables with available captions and splits Markdown into 1,000-character chunks overlapping by 200 characters.
- **Keep a fallback.** If transcription fails, the figure remains searchable by number, caption and page.
- **Rank evidence.** A model grades the ten closest matches. Stricter checks admit at most one figure. Broad requests such as “explain” bypass grading and use all retrieved material.
- **Try again.** If nothing qualifies, Waldo rewrites the question and retries up to two times. With no relevant chunk it declines to answer.
- **Summarise.** Gemini adds a searchable summary of the whole document.
- **Follow progress.** The browser checks progress every second and renders Markdown replies with matching images.

## Run it

Python 3.11 or newer, Node.js 18 or newer, a Groq API key and a Google Gemini API key.

Backend, then the front end in a second terminal

```
git clone https://github.com/vasu-devs/Waldo.git
cd Waldo
python -m venv .venv
source .venv/bin/activate # Win: .\.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # add GROQ_API_KEY and GOOGLE_API_KEY
python -m uvicorn backend.main:app --port 8000 --host 0.0.0.0

cd frontend
npm install
npm run dev
```

1. Open `http://localhost:5173`.
2. Upload a PDF and wait for processing.
3. Ask about the text or figures.

Gemini calls run 65 seconds apart. Several figures can take minutes.

## Under the hood

FastAPI shares an in-memory Qdrant collection between ingestion and chat. Cosine similarity compares 384-dimensional vectors for text, tables and figures. Each entry retains its type, page and image path.

LangGraph answers greetings directly. For document questions the answer prompt forbids outside knowledge and uses temperature 0.3.

- API: FastAPI: `POST /ingest` starts a background task, `GET /ingestion-status/{filename}` reports progress, `POST /chat` answers, `DELETE /reset` clears the store, and `/images` serves the extracted pictures
- Parsing: Docling, then LangChain's RecursiveCharacterTextSplitter with a pure-Python splitter as fallback
- Vision: Gemini 2.0 Flash through the google-genai SDK: transcribe, then verify
- Vector store: Qdrant in memory with sentence-transformers all-MiniLM-L6-v2
- Answer graph: LangGraph nodes: retrieve, grade_documents, rewrite_query, generate and direct_response
- LLM: Llama 3.3 70B on Groq for grading, rewriting and answering
- Front end: React, Vite, Tailwind CSS and react-markdown

Tools and techniques · Python, Retrieval-Augmented Generation, LangChain, Vector Database, FastAPI, Qdrant

## What changed

- [2026-01-21 · Multimodal interface](https://github.com/vasu-devs/Waldo/commit/b0259be621aa55ebac8f0c62c240cf03005f5bc7)
- [2026-01-24 · Document ingestion](https://github.com/vasu-devs/Waldo/commit/f8a2310ebddecbdc281fb901fa754e373dc12360)
- [2026-01-25 · PDF backend](https://github.com/vasu-devs/Waldo/commit/f0ea5bf39ce9f3377370062048610eec71c452d8)
- [2026-12-12 · Two-chart replay](https://github.com/vasu-devs/Waldo/commit/40b57c576bcb84298c376b284d53c1e907709dd3)

## How do you search a chart?

A question about the tallest bar may share no words with the paragraph beside a chart. During ingestion, the vision model writes a description of the figure. That gives the search engine text it can match against later.

Now there are two ways a perfectly legible chart can disappear. The description can omit the value, or retrieval can leave the description behind. Inspecting the indexed text separates those failures.

## The experiment

A customer returns a holiday order on day 21. One policy allows 14 days and the other allows 30. Can the assistant tell which one applies?

### A puzzle with two possible worlds

In the first version, Standard.pdf says 14 days and Holiday.pdf says 30. In the second I swap the titles, leaving the words in each passage where they were. The correct answer flips. A reader with the filenames can solve this instantly.

### Follow the evidence

I replayed the prompt-building path from Waldo revision a01dfd7 with invented passages, fixed search results and simulated relevance decisions. I ran both orders in English and Hindi. The resulting input stayed identical across the title swap. No answer model was called.

Swap the policy filenames

Original — Day 21 · Eligible for a holiday return

Standard 14 days / Holiday 30 days
Model sees 14 days, then 30 days

Swapped — Day 21 · Too late for a holiday return

Holiday 14 days / Standard 30 days
Model sees 14 days, then 30 days

### A second disappearance

I also passed two chart descriptions through a comparison request. Both cleared the relevance check. Only the first reached the prompt. Reversing the order changed which chart survived. Retrieving the right records and delivering them to a model are separate checks.

### An inexpensive check

In the replay, adding the display titles to the passages made the two inputs distinguishable again. It remains to be tested whether a model would answer both correctly. Inspect the last prompt before spending time tuning the instructions.

## Where it stands

Nineteen commits from 21 to 25 January 2026 and one on 12 December. No releases. MIT is mentioned but no licence is attached. Sample PDFs and three screenshots exist without automated tests.

Only one PDF fits at a time. Reset before uploading another. Restarting clears the index. Text chunks all carry page 1, so text answers lack reliable page numbers. Published API examples are stale. `/chat` accepts `query` and returns `response`, `documents` and `rewritten_query`.

## Source

- [Source · Waldo](https://github.com/vasu-devs/Waldo)
- [Reviewed revision · 40b57c57](https://github.com/vasu-devs/Waldo/commit/40b57c576bcb84298c376b284d53c1e907709dd3)
