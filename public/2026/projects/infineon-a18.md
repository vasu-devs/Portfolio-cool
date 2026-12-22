# Infineon A18

Flag likely bugs in C++ snippets with numbered lines and short explanations

Learning · Public source · 2026

## What it is

Infineon A18 reads a CSV of C++ snippets and asks a model which lines likely caused each bug. It numbers every line before the model sees the code, so the model can point straight to the suspected cause.

The Infineon A18 Challenge examples use the RDI API. For rows with context, the pipeline looks up relevant documentation before asking for a diagnosis.

## What it does

- **Read a row.** Supply `ID`, `Code` and optionally `Context`. Output columns are `ID`, `Bug Line` and `Explanation`, with multiple line numbers separated by commas.
- **Look up calls.** The context and up to three `rdi.` call chains drive searches. Passages scoring above 0.3 precede the code in the prompt.
- **Mark the cause.** The parser classifies code, comments, preprocessor lines and blanks. The model returns `bug_lines`, confidence and an explanation in JSON for independent bugs.
- **Check line numbers.** Clamp numbers to the snippet, mapping 0 to 1, and merge duplicates. Drop scores under 0.70 unless that removes every result.
- **Explain the finding.** A second call condenses the bugs into one or two sentences.
- **Choose a provider.** `--provider` selects DeepSeek, Gemini, Groq, OpenAI or Ollama. Calls run five seconds apart with exponential backoff on rate limits. DeepSeek falls back to Groq by default.

## Run it

Use Python 3.10 or later and Git LFS. The safetensors weights alone take about 438 MB.

1. Create the virtual environment and install dependencies.
2. Choose local Ollama or configure a provider key in `.env`, such as `DEEPSEEK_API_KEY`.
3. Run `python main.py`. It waits up to 30 seconds for MCP on port 8003 and warns before proceeding without documentation if the connection fails.

From source

```
git clone https://github.com/vasu-devs/A18-INFINION-.git
cd A18-INFINION-
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

python main.py
python main.py --input my_dataset.csv --output results.csv --provider deepseek --model deepseek-chat
```

Defaults read `input_dataset.csv` and write `output.csv`. Add `--verbose` for debug logs.

## Under the hood

Four Python classes exchange Pydantic models. Only detection and description call a language model. FastMCP exposes `search_documents` over a prebuilt LlamaIndex store with local BAAI/bge-base-en-v1.5 embeddings.

- Entry point: `main.py`: argparse flags for input, output, provider, model and verbose
- Orchestrator: `orchestrator.py`: loads the CSV, starts and connects to the MCP server, loops over the snippets, writes the output
- Parser: `agents/code_parser.py`: regex line classification and numbering, no outside libraries
- Lookup: `agents/mcp_lookup.py`: the `mcp` Python client over SSE to `localhost:8003`, with an in-memory cache per query
- Detector: `agents/bug_detector.py`: one JSON-mode call at temperature 0.1, then the guards
- Describer: `agents/bug_describer.py`: one call at temperature 0.3, then regex clean-up
- Model client: `utils/llm_client.py`: the OpenAI SDK for DeepSeek and OpenAI, google-genai for Gemini, the Groq SDK, and Ollama's REST API
- MCP server: FastMCP on port 8003 over SSE returns the 20 most similar passages.

Tools and techniques · Python, AI Agent Development, Machine Learning, API Integration, MCP, LlamaIndex

## Where it stands

Ten commits on 6 March 2026. No releases. An MIT badge appears without a licence file.

All detections come from the model. The pattern matcher receives no code patterns and the consensus function never runs. The describer strips introductions citing the manual. Two saved outputs cover 20 samples without scores against expected answers, so accuracy remains unknown.

## Source

- [Source · A18-INFINION-](https://github.com/vasu-devs/A18-INFINION-)
- [Reviewed revision · 83df6a8f](https://github.com/vasu-devs/A18-INFINION-/commit/83df6a8fcf2013d39779ba8cbfdeff338633a93f)
