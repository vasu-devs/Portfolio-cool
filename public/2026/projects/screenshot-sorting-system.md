# Screenshot Sorting System

Sort screenshots on your GPU and collect the links visible in each image

AI · Public source · 2026

## What it is

Screenshot Sorting System groups screenshots by topic and writes a summary with the links it can read. Qwen2-VL-2B runs on your GPU through Hugging Face Transformers. Images stay on your machine and the originals stay in place.

## What it does

- **Read an image.** The model suggests an account, summary, purpose, possible reason for saving, mentioned items, URLs and category.
- **Choose a folder.** Accept one of nine categories. Otherwise require at least two keyword hits or use misc.
- **Protect originals.** Copy each screenshot into `output/<category>/` and append a timestamp if the name already exists.
- **Collect links.** Combine URLs from the links field, summary and mentioned items, removing duplicates.
- **Clean text.** Remove emoji, hashtags and mention prefixes and collapse repeated characters and spaces.
- **Browse results.** Find individual text in `output/extracted/`, a Markdown page per category and summaries, tags and URLs in `links.md`.

## Run it

Suggested setup is Python 3.11 or newer, an NVIDIA GPU with at least 6 GB of VRAM and 16 GB of RAM. The first run downloads about 4 GB.

Install and run

```
git clone https://github.com/vasu-devs/SSS.git
cd SSS
pip install -r requirements.txt
python main.py
```

Start with images in `./screenshots` or run `python main.py --input <folder> --output <folder>`. Set categories, model, temperature and token limit in `config.yaml`.

## Under the hood

`main.py` loads the model once, processes images individually and clears the GPU cache every five images.

- Vision: Qwen2-VL-2B-Instruct via `AutoModelForVision2Seq` in bfloat16 at temperature 0.1. The parser reads up to 512 new tokens as `key: value` pairs.
- Classifier: `src/classifier.py`: the model's suggestion first, a keyword map as the fallback
- Links: `src/link_extractor.py`: a URL regular expression
- Cleaner: `src/text_cleaner.py`: regular expressions for emoji, hashtags and mentions
- Files and logs: `src/file_manager.py` and `src/logger.py`
- Config: `config.yaml`, read with PyYAML

Tools and techniques · Python, PyTorch, Qwen2-VL, Transformers, Computer Vision, GPU Optimization

## Where it stands

Two commits on 28 February 2026. No releases. MIT licence added on 22 December 2026.

No tests or recorded runs establish processing speed. Duplicate detection, manual reclassification, folder watching, mobile and cloud versions remain unbuilt. There’s no resizing or confidence threshold. The code ignores `image_size` in `config.yaml`.

## Source

- [Source · SSS · MIT](https://github.com/vasu-devs/SSS)
- [Reviewed revision · 4ab82e73](https://github.com/vasu-devs/SSS/commit/4ab82e7352f9fd410c2f05b3853c29a17a912b6d)
