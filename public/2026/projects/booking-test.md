# Booking test

The voice agent says eleven. Did the calendar save ten?

Voice · Interactive quiz · 2026

## What it is

“Would you ship this call?” asks whether you can tell what a voice agent saved by listening to it confirm an appointment. The caller changes ten to eleven mid-reply. The agent says “eleven” even when the calendar still says ten.

A downloadable Python replay separates two problems. A late retry can overwrite the appointment, and speech already in the queue can contradict a correct booking.

## What it does

- **Listen to the interruption.** Two synthetic voices overlap in a 5.8-second clip. The waveform fills and the transcript highlights each line. You can still read it if audio fails.
- **Pick an answer.** Choose 10:00, 11:00 or can’t tell. Each answer reveals the same conversation ending at ten before the fix and eleven after it.
- **Reorder the call.** Try all 24 orders of four events. Move to eleven, retry the write for ten, receive a late confirmation for ten and play queued speech.
- **Protect the calendar.** A revision number prevents a stale retry from replacing a newer booking.
- **Check speech at playback.** Each fragment carries a turn number. Drop fragments from before the correction or the agent can say “ten, eleven, ten” despite saving eleven.
- **Lose a receipt.** Read the calendar back. If it’s unreadable or the request never arrived, the agent says it can’t verify the booking and will ask someone to check.
- **Handle a clash.** If eleven is taken, the agent reports the conflict and keeps ten.

## How it is used

1. Play the call and pick an answer.
2. Choose “See test results”, then “Download the Python test”.
3. Run with Python 3.9 or newer. No audio, keys or network needed.

The downloaded test

```
python3 interrupted_booking.py
```

For one order you’ll see three guard combinations, then a PASS line for each of six outcomes across all 24 orders.

## Under the hood

Each event runs atomically. Text stands in for queued speech. The page build runs the replay and stops if the results contradict the claims.

- Replay: Python’s itertools.permutations generates the orders. An in-memory SQLite table stores one row per person.
- Write guard: A conditional UPDATE moves revision 1 to 2 for the correction. With the guard on, the old write requires a revision below 1.
- Conflict: A unique hour constraint raises the integrity error behind “eleven is taken”.
- Voices: Kokoro runs locally through kokoro-onnx on the CPU. The voices overlap slightly before FFmpeg encodes the MP3.
- Waveform: An SVG path plots 120 loudness samples from the track.
- Page: One HTML file embeds audio, waveform data, results and Python source. The published page fetches only fonts. The offline copy embeds those too.

## From the replay

- 24: event orders tried for each case
- 12 of 24: orders that saved ten when the write guard was off
- 0 of 24: orders that saved ten with the write guard on
- 6: outcomes checked, each passing in all 24 orders

Each simulated case runs through every possible event order.

## Where it stands

Live checks on 14 December 2026 covered playback, all three answers, reveal, reset and download at five screen widths.

The replay is an offline model only. It tested no microphone, speech service, real phone traffic or live calendar. These counts can’t tell you how often this happens on real calls.

## Availability

The source is not public.
