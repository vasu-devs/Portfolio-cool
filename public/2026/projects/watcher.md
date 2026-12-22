# Watcher

A plan to trace a missing bag back to the moment someone picked it up

Learning · Written plan · 2026

## What it is

Watcher proposes a way to find the moment someone last picked up a missing bag in an hour of video. A timestamped index would narrow the search to a few seconds before tracing the bag in the original frames.

## How the design would handle the question

1. Index the recording once, timestamping transcript segments, captions, detections and on-screen text.
2. Find intervals containing the bag and use the timestamps to retrieve full-resolution frames.
3. Trace its outline and return times and images so the viewer can check the answer.

## Where it stands

Design only, with no implementation or test results. If the bag leaves the frame and returns beside a similar one, a tracking error could produce a convincing answer about the wrong bag.

## Availability

This is a brief. There is no application to install.
