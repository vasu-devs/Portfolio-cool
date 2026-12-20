# Screenshot Sorting System

Sort screenshots into folders with a vision model on your own GPU

AI · Public source · 2026

## What it is

Screenshot Sorting System (SSS) is a Python command-line tool that sorts a folder of screenshots into category folders, using a vision model that runs on your own GPU. For each image it also writes a short summary and any links it could read.

It runs Qwen2-VL-2B through Hugging Face Transformers, so no image goes to a cloud API. The nine categories are anime, tech, hiring, finance, learning, health, news, memes and misc.

## What it does

- **Reads each screenshot.** The model is asked for seven fields: account name, a summary of two or three sentences, purpose, why you might have saved it, items mentioned, visible URLs and a suggested category.
- **Sorts into folders.** The model's suggested category is used if it is one of the nine. Otherwise a keyword list scores the text, and a category needs at least two hits; anything else goes to misc.
- **Copies, does not move.** Each image is copied into `output/<category>/` and the original stays where it was. If the name is already taken, a timestamp is added.
- **Pulls out links.** URLs are collected from the model's links field, the summary and the mentioned items, then de-duplicated.
- **Cleans the text.** Emoji and hashtags are removed, the @ is stripped from mentions, and runs of repeated characters and spaces are collapsed.
- **Writes it all down.** One `.txt` file per image in `output/extracted/`, a `links.md` listing every image with its category, summary, links and tags, and one markdown file per category.

## Run it

Needs Python (the README badge says 3.11 or newer) and an NVIDIA GPU. The README asks for at least 6 GB of VRAM and 16 GB of RAM, and says the model, about 4 GB, downloads on the first run.

Install and run

```
git clone https://github.com/vasu-devs/SSS.git
cd SSS
pip install -r requirements.txt
python main.py
```

Put your screenshots in `./screenshots` first, or name the folders yourself: `python main.py --input <folder> --output <folder>`.

Categories, the model name, temperature and token limit are set in `config.yaml`.

## Under the hood

`main.py` loads the model once, then takes the images one at a time through a fixed chain: vision model, text cleaner, link extractor, classifier, file copy, log entry. The GPU cache is cleared every five images.

- Vision: `src/vision_model.py`: Qwen2-VL-2B-Instruct through `AutoModelForVision2Seq` in bfloat16, temperature 0.1, up to 512 new tokens; the reply is parsed line by line as `key: value`
- Classifier: `src/classifier.py`: the model's suggestion first, a keyword map as the fallback
- Links: `src/link_extractor.py`: a URL regular expression
- Cleaner: `src/text_cleaner.py`: regular expressions for emoji, hashtags and mentions
- Files and logs: `src/file_manager.py` and `src/logger.py`
- Config: `config.yaml`, read with PyYAML

Tools and techniques · Python, PyTorch, Qwen2-VL, Transformers, Computer Vision, GPU Optimization

## Where it stands

Two commits, both on 28 February 2026. No releases. The README says MIT, but the repository has no licence file.

There are no tests and no recorded runs in the repository, so the README's 5 to 10 seconds per image on an RTX 4060 is its own figure, not a benchmark. The README lists what is not built: duplicate detection, manual reclassification, folder watching, a mobile app and a cloud option. `SPEC.md` describes resizing large images and a confidence threshold that the code does not have, and the `image_size` setting in `config.yaml` is never read.

## Source

- [Source · SSS](https://github.com/vasu-devs/SSS)
- [Reviewed revision · 4ab82e73](https://github.com/vasu-devs/SSS/commit/4ab82e7352f9fd410c2f05b3853c29a17a912b6d)
