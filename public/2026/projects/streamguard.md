# Streamguard

Blur sensitive text in a virtual camera feed

Creative · Local prototype · 2026

## What it is

Streamguard is a filter that sits between your screen and your stream and hides sensitive text before viewers see it. It captures the screen or a webcam, reads the text in each frame with OCR, finds things like card numbers, email addresses, API keys and passwords, blurs them, and sends the result out as a virtual camera.

It is for people who stream or share their screen while coding or working in accounts, where a key or a personal detail can appear without warning.

## What it does

- **Finds known formats.** Fifteen compiled patterns cover Visa, Mastercard and Amex card numbers, email addresses, US and international phone numbers, US Social Security numbers, IPv4 addresses, AWS access keys, GitHub and Slack tokens and private-key headers.
- **Reads the labels too.** Text sitting within 50 pixels to the right of, or below, a label such as “password”, “token” or “api key” is hidden whether or not it matches a pattern. Long random-looking strings count as secrets only when they are next to such a label.
- **Blur or solid fill.** Each detected box is padded by 10 pixels and then either blurred with a heavy Gaussian kernel or painted over in one colour.
- **Outputs a virtual camera.** The redacted frames go to a virtual camera device through pyvirtualcam, which streaming and call software can select as a source, and optionally to a preview window.
- **Three threads, bounded queues.** Capture, OCR with detection, and redaction with output each run in their own thread. The queues between them hold three frames and drop the oldest when full, so a slow OCR pass costs frames, not growing delay.
- **Swappable parts.** Screen capture uses DXcam on Windows and falls back to mss elsewhere. The OCR engine can be EasyOCR, PaddleOCR or Tesseract, and the detection categories and label words are a list in a YAML file.
- **Times every stage.** Rolling timers for capture, OCR, detection, redaction and output are logged every five seconds while it runs.

## How it is used

A Python 3.11 package started from the command line. Settings come from a YAML config; a few flags override it.

```
python -m streamguard                    # screen in, virtual camera and preview out
python -m streamguard --source camera   # a webcam as the input
python -m streamguard --no-virtualcam   # preview window only
python -m streamguard --cpu -c my.yaml  # OCR on the CPU, with your own config
python scripts/demo_test.py              # detection and redaction on made-up frames, no OCR needed
python scripts/live_test.py              # capture the screen, OCR it and preview the blur
```

In the streaming software, choose the virtual camera as the video source in place of the raw screen. `frame_skip` in the config runs OCR on every Nth frame only and reuses the last boxes in between.

## Under the hood

Every stage sits behind a small base class (capture source, OCR engine, detector, redactor, output sink), and one factory module builds the pipeline from the config.

- Capture: DXcam or mss for the screen, a camera index for a webcam, with an optional region
- OCR: EasyOCR by default, English only, with the GPU switched on in the config; boxes below a 0.6 confidence are dropped
- Detection: a regex detector for the fixed formats and a context detector that works on box positions
- Redaction: OpenCV Gaussian blur or a filled rectangle
- Output: pyvirtualcam, plus an OpenCV preview window
- Pipeline: three daemon threads and two bounded queues, with a frame scheduler in front of the OCR step
- Tests: 36 pytest functions for detection, redaction and the pipeline; a demo script that writes before-and-after images from frames of made-up text

Tools and techniques · Python, Computer Vision, Machine Learning, Automation, OCR, OpenCV

## A single frame is enough

Consider a token that appears for a fraction of a second. A redaction drawn after that frame has gone out can’t take it back. The useful test is to record the outgoing feed and inspect the first frame where the secret appears in the original.

## Where it stands

Version 0.1.0, written in March 2026 and kept as a local folder; the manifest names the MIT licence. There is no README and no recorded run of the live pipeline, so no frame rate or delay figure is given here. The saved demo images come from the script that skips capture and OCR.

OCR is set to English. The frame scheduler implements the fixed skip interval only. Anything the OCR misreads, or text in a format outside the pattern list and away from a label, is not hidden.

## Availability

The source is not public.
