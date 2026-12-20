# Booking test

Did the calendar save what the voice agent said?

Voice · Interactive quiz · 2026

## What it is

Booking test is a one-page quiz about a voice agent, published under the title “Would you ship this call?”. It plays a six-second simulated phone call in which the caller changes an appointment from ten to eleven halfway through the agent's reply, then asks what the calendar saved.

The point is that the agent says “eleven” either way, so the answer cannot be heard. Behind the page is a small Python and SQLite replay that runs the same call with its events in every possible order, with and without two guards, and shows when the calendar ends up on the old time. It is for anyone building or reviewing a voice agent that writes to a calendar.

## What it does

- **Plays the call.** A 5.8-second clip with two synthetic voices, a waveform that fills as it plays, and a transcript that highlights the current line. If the audio cannot play, the transcript is still there to read.
- **Asks one question.** “What did the calendar save?” with three answers: 10:00, 11:00 or can't tell. Any answer opens the reveal, which shows the same words ending in two different calendars: ten before the fix and eleven after it.
- **Replays every event order.** Four events are shuffled through all 24 orders: the correction to eleven, a redelivered old write for ten, a late spoken receipt for ten, and the moment queued speech is played.
- **Guards the write.** Each calendar change carries a revision number. An old write is applied only if nothing newer has been saved, so a late retry cannot put ten back.
- **Guards the speech.** Each queued fragment is tagged with the turn it belongs to and checked when it is about to be spoken. Fragments from before the correction are dropped. Without this guard the replay plays “ten, eleven, ten”.
- **Covers the awkward outcomes.** A lost receipt is settled by reading the calendar back. If the calendar cannot be read, or the request never arrived, the agent says it cannot verify the appointment and will ask someone to check. If eleven is already taken, it says so and the ten o'clock slot stays.
- **Hands over the test.** The page offers the Python file as a download, so the result can be checked without trusting the page.

## How it is used

1. Open the page, press play, then pick an answer.
2. Choose “See test results” for the counts, and “Download the Python test” for the file.
3. Run the file. It needs Python 3.9 or newer and nothing else: no audio, no keys, no network.

The downloaded test

```
python3 interrupted_booking.py
```

It prints the three guard combinations for one order, then one PASS line for each of six outcomes, each checked across all 24 orders.

## Under the hood

The calendar is an in-memory SQLite table with one row per person, a unique hour and a revision column. Text fragments stand in for queued speech, and each event runs atomically. A build script runs the replay first and refuses to build the page if the output does not support what the page says.

- The replay: one Python file using only the standard library: sqlite3 for the calendar and itertools.permutations for the 24 orders
- Write guard: a conditional UPDATE on the revision column; the correction moves revision 1 to 2, and the old write only applies below revision 1
- Slot conflict: the unique constraint on the hour raises an integrity error, which the replay turns into the “eleven is taken” reply
- Voices: made locally with the Kokoro model through kokoro-onnx on the CPU, mixed into one track with a slight overlap for the interruption, then encoded to MP3 with FFmpeg
- Waveform: 120 loudness samples taken from the real audio track, drawn as an SVG path
- The page: one HTML file with the audio, the waveform data, the 24 results and the Python source embedded. The offline copy also embeds its fonts; the published copy loads only its fonts from a font host

## From the replay

- 24: event orders tried for each case
- 12 of 24: orders that saved ten when the write guard was off
- 0 of 24: orders that saved ten with the write guard on
- 6: outcomes checked, each passing in all 24 orders

Counts from the replay's own output. They are possible event orders in a simulation, not a failure rate from real calls.

## Where it stands

The page was checked live on 14 December 2026 at five screen widths: playback, all three answers, the reveal, reset and the download.

It is an offline model only. No microphone, speech service, real phone traffic or live calendar was tested, and it says nothing about how often this ordering happens in real calls.

## Availability

The source is not public.
