# Watcher

A plan for finding a few important seconds in an hour of video

Learning · Written plan · 2026

## What it is

Suppose a bag disappears halfway through an hour of footage. When did someone last pick it up, and which bag was it? Watcher is a design for answering those two questions at different levels of detail.

## How the design would handle the question

1. Index the recording once. Give each transcript segment, caption, detection and piece of on-screen text a timestamp.
2. Find the short intervals where the bag appears. Follow their timestamps back to the original frames.
3. Trace the bag’s outline through those frames. Return the relevant times and images so a viewer can check the answer.

## Where it stands

The hardest case is a bag that leaves the frame and returns alongside a similar one. A tracking error could give a convincing answer about the wrong object. The folder contains a design document, with no implementation or test results.

## Availability

This is a brief. There is no application to install.
