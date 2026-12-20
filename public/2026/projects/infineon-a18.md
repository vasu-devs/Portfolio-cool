# Infineon A18

Find likely bugs in C++ snippets and explain the flagged lines

Learning · Public source · 2026

## What it is

Infineon A18 is a command-line pipeline that finds the buggy lines in C++ snippets and explains each bug in a sentence or two. It reads a CSV of snippets, looks up the relevant API documentation through a local MCP server, asks a language model for the faulty line numbers and writes the results to a CSV.

The README calls it the Agentic C++ Bug Detection System and says it was designed for the Infineon A18 Challenge. The sample snippets in the repository use the RDI API, with calls such as `RDI_BEGIN()` and `rdi.smartVec()`.

## What it does

- **CSV in, CSV out.** Reads a CSV with `ID`, `Code` and an optional `Context` column (a few alternative column names are accepted) and writes `ID`, `Bug Line`, `Explanation`. A snippet with several bugs gets its line numbers comma-separated in one row.
- **Documentation first.** For each row that has a context, it searches the documentation index with that context text and with up to three `rdi.` call chains found in the code. Passages scoring above 0.3 are kept and placed in the prompt ahead of the code.
- **Numbered lines.** The parser tags every line as code, comment, preprocessor or blank and prefixes it with its 1-based number, as in `1: RDI_BEGIN();`, so the model reports numbers it can see.
- **Root-cause prompt.** The model is told to read the documentation before the code, to report every independent bug, and to flag the line that causes a failure, not the later line where it shows. It answers in JSON with `bug_lines`, a confidence and an explanation.
- **Guards on the answer.** A line number of 0 is shifted to 1, numbers outside the snippet are clamped, duplicates are merged per line, and detections under 0.70 confidence are dropped unless that would leave nothing.
- **Plain-English explanation.** A second model call turns all the bugs in a snippet into one or two short sentences. Stock openers such as “The bug is:” are stripped and anything past two sentences is cut.
- **Five providers, with fallback.** DeepSeek, Gemini, Groq, OpenAI or a local Ollama model, chosen with `--provider`. Calls are spaced five seconds apart, rate-limit errors are retried with exponential backoff, and a failed primary falls back to a second provider (DeepSeek, then Groq, by default).
- **Runs without the documentation server.** If the MCP server does not start or the connection fails, the run logs a warning and carries on without documentation.

## Run it

You need Python 3.10 or newer and an API key for one of the providers, or a local Ollama model. Clone with Git LFS installed: the embedding model's weight files are stored with LFS, and the safetensors file alone is about 438 MB.

1. Create a virtual environment and install the requirements.
2. Put your key in a `.env` file, for example `DEEPSEEK_API_KEY` for the default provider.
3. Run `python main.py`. It starts the MCP server on port 8003 itself, waits up to 30 seconds for it, then works through the snippets.

From the README

```
git clone https://github.com/vasu-devs/A18-INFINION-.git
cd A18-INFINION-
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

python main.py
python main.py --input my_dataset.csv --output results.csv --provider deepseek --model deepseek-chat
```

With no arguments it reads `input_dataset.csv`, the 20-snippet sample in the repository, and writes `output.csv`. `--verbose` turns on debug logging.

## Under the hood

`orchestrator.py` runs four agents in order for each snippet: parser, documentation lookup, detector, describer. The agents are plain Python classes that hand Pydantic models to one another, and only the detector and the describer call a model.

The documentation side is in the repository too. `usb/server/` holds a FastMCP server with a `search_documents` tool over a prebuilt LlamaIndex vector store, using BAAI/bge-base-en-v1.5 embeddings loaded from local files.

- Entry point: `main.py`: argparse flags for input, output, provider, model and verbose
- Orchestrator: `orchestrator.py`: loads the CSV, starts and connects to the MCP server, loops over the snippets, writes the output
- Parser: `agents/code_parser.py`: regex line classification and numbering, no outside libraries
- Lookup: `agents/mcp_lookup.py`: the `mcp` Python client over SSE to `localhost:8003`, with an in-memory cache per query
- Detector: `agents/bug_detector.py`: one JSON-mode call at temperature 0.1, then the guards
- Describer: `agents/bug_describer.py`: one call at temperature 0.3, then regex clean-up
- Model client: `utils/llm_client.py`: the OpenAI SDK for DeepSeek and OpenAI, google-genai for Gemini, the Groq SDK, and Ollama's REST API
- MCP server: `usb/server/mcp_server.py`: FastMCP on port 8003 over SSE; the retriever returns the 20 most similar passages

Tools and techniques · Python, AI Agent Development, Machine Learning, API Integration, MCP, LlamaIndex

## Where it stands

All ten commits are from one day, 6 March 2026. There are no releases. The README carries an MIT badge, but the repository has no licence file.

The README describes more than the code runs. It presents detection as two layers, pattern matching plus a model, with a confidence boost when they agree. A pattern matcher and a consensus function do exist in `bug_detector.py`, but the lookup agent never supplies a code pattern to match and the consensus function is never called, so in this revision every detection comes from the model. The README also says each explanation opens by citing the manual; the describer strips such openers instead.

The repository holds two saved output files for the 20 samples but no scoring against expected answers, so I make no accuracy claim.

## Source

- [Source · A18-INFINION-](https://github.com/vasu-devs/A18-INFINION-)
- [Reviewed revision · 83df6a8f](https://github.com/vasu-devs/A18-INFINION-/commit/83df6a8fcf2013d39779ba8cbfdeff338633a93f)
