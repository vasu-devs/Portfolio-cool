# Streamguard

A virtual camera prototype that looks for sensitive text and nearby labels

Creative · Local prototype · 2026

## What it is

Streamguard is a virtual camera prototype designed to hide sensitive text in a screen share or webcam feed. It looks at where text appears as well as what it says. A string beside a password label can trigger a blur even if it matches no known format.

## What it does

- **Match known formats.** Fifteen patterns cover Visa, Mastercard and Amex numbers, email, US and international phone numbers, US Social Security numbers, IPv4 addresses, AWS access keys, GitHub and Slack tokens and private-key headers.
- **Read nearby labels.** The detector checks text within 50 pixels to the right of or below labels such as “password”, “token” and “api key”. Long random-looking strings need that context.
- **Cover the text.** Each box gains 10 pixels of padding before a Gaussian blur or solid fill.
- **Preview the output.** Send processed frames to a virtual camera, an optional preview window or both.
- **Bound the delay.** Each queue holds three frames. When OCR falls behind, a full queue drops the oldest frame.
- **Configure detection.** Choose EasyOCR, PaddleOCR or Tesseract. Set categories and label words in YAML.
- **Inspect timing.** Every five seconds the pipeline logs rolling timings for capture, OCR, detection, redaction and output.

## How it is used

Start with Python 3.11 or newer. Command-line flags override YAML settings.

```
python -m streamguard                   # screen
python -m streamguard --source camera   # webcam
python -m streamguard --no-virtualcam   # preview only
python -m streamguard --cpu -c my.yaml  # custom settings
python scripts/demo_test.py             # simulated OCR
python scripts/live_test.py             # live preview
```

Select the virtual camera in the streaming app. Set `frame_skip` to run OCR every Nth frame and reuse the last boxes between readings.

## Under the hood

A factory builds each stage from the configuration. Three threads handle capture, recognition and detection, then redaction and output.

- Capture: DXcam on Windows, mss elsewhere or a webcam by index, with an optional region
- OCR: The default EasyOCR setup uses the GPU and drops boxes below 0.6 confidence.
- Detection: A regex detector matches formats. A separate detector compares box positions.
- Redaction: OpenCV applies a Gaussian blur or draws a filled rectangle.
- Output: pyvirtualcam and an OpenCV preview
- Tests: 36 pytest functions cover detection, redaction and the pipeline. A demo generates before-and-after images from synthetic text.

Tools and techniques · Python, Computer Vision, Machine Learning, Automation, OCR, OpenCV

## A single frame is enough

Consider a token that appears for a fraction of a second. A redaction drawn after that frame has gone out can’t take it back. The useful test is to record the outgoing feed and inspect the first frame where the secret appears in the original.

## Where it stands

Local version 0.1.0 from March 2026, listed under the MIT licence. No project guide or recorded live run. Frame rate and delay remain unknown. The saved demo images bypass capture and OCR.

OCR is set to English and scheduling supports only fixed intervals. Misread text can remain visible, as can unfamiliar formats away from a recognised label.

## Availability

The source is not public.
