# Waldo

Ask questions about text, figures and tables in PDFs

AI · Public source · 2026

## What it is

Waldo is a question-answering app for one PDF at a time: upload a document that mixes text, tables, charts and figures, ask about it in a chat, and it answers from what it retrieved from that document, showing the matching figure or table beside the answer. Its prompt forbids outside knowledge, and it refuses when it finds nothing relevant.

It is a FastAPI backend with a React chat page. It needs two API keys: Groq for the chat model and Google Gemini for reading the figures.

## What it does

- **Parses the whole PDF.** Docling converts the PDF to Markdown and pulls out each figure and table as an image, with whatever caption it finds. The text is split into chunks of 1,000 characters with a 200-character overlap.
- **Describes figures in words.** Gemini 2.0 Flash writes a detailed description of each figure and table image, then checks that description against the image and corrects it. That text is what gets searched. If the call fails, the figure is still stored under its number, caption and page.
- **Grades before it answers.** Each question retrieves the ten closest chunks, and the LLM is asked whether each one is relevant before it can reach the answer. Figures are graded more strictly, and at most one figure is kept per answer. Broad questions that ask to summarise, describe or explain skip grading and use everything retrieved.
- **Rewrites and retries.** If nothing relevant comes back, the question is rewritten and the search runs again, up to two times.
- **Refuses instead of guessing.** With no relevant chunk left it replies “I don't have information about that in the uploaded document.” The answer prompt forbids outside knowledge and runs at a temperature of 0.3.
- **A summary of the document.** After ingestion Gemini writes a summary of the whole document, stored as its own searchable chunk.
- **Chat with inline images.** The page uploads the PDF, polls ingestion progress every second, renders answers as Markdown and shows the retrieved figure or table image with the reply.

## Run it

Python 3.11 or newer, Node.js 18 or newer, a Groq API key and a Google Gemini API key.

Backend, then the front end in a second terminal

```
git clone https://github.com/vasu-devs/Waldo.git
cd Waldo
python -m venv .venv
source .venv/bin/activate        # Windows: .\.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # then add GROQ_API_KEY and GOOGLE_API_KEY
python -m uvicorn backend.main:app --port 8000 --host 0.0.0.0

cd frontend
npm install
npm run dev
```

1. Open http://localhost:5173.
2. Upload a PDF and wait for ingestion to finish.
3. Ask questions. Relevant figures and tables appear with the answer.

Figures and tables are transcribed one at a time with a 65-second pause between Gemini calls, so a PDF with several figures takes minutes to ingest.

## Under the hood

Ingestion and chat share one in-memory Qdrant collection inside the FastAPI process. Every element, whether a text chunk, a table or a figure, is stored as “shadow text” with its type, page and image path, embedded into 384-dimension vectors and searched by cosine similarity.

Answering is a LangGraph state machine. A greeting goes straight to a direct reply. Anything else is retrieved and graded, then either answered or rewritten and retried.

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

No releases. Nineteen of its 20 commits were made between 21 and 25 January 2026; the latest is from 12 December 2026. The README says MIT, but the repository has no licence file, so no licence is attached.

It holds one document at a time: the vector store lives in memory, is lost on restart and must be reset before a new PDF. Every text chunk is recorded as page 1, so text answers carry no real page number. The README's API examples are out of date; in the code `/chat` takes a `query` field and returns `response`, `documents` and `rewritten_query`. The repository has sample PDFs and three output screenshots but no automated tests.

## Source

- [Source · Waldo](https://github.com/vasu-devs/Waldo)
- [Reviewed revision · 40b57c57](https://github.com/vasu-devs/Waldo/commit/40b57c576bcb84298c376b284d53c1e907709dd3)
