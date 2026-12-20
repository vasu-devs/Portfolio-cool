# Watcher

Video AI guide

Learning · Written plan · 2026

## What it is

Watcher is a single document, not a built project. The folder holds one technical guide on how to build a system that understands hour-long video in two ways at once: fine detail about particular objects and regions, and the overall story of what happened. There is no code in it.

The guide argues that no one representation of a video is both detailed enough for object masks and compact enough to hold an hour, so it proposes two stacks joined by a timestamped store. The first indexes the whole video once into a transcript, on-screen text, captions, detections and embeddings, and answers most questions by retrieving the relevant slices for a long-context video model. The second runs segmentation and tracking models only on the few seconds a question points to. Around that it covers the token arithmetic of an hour of video, a survey of current approaches, a named tool for each component, buying against self-hosting, a three-phase roadmap, benchmarks to test against and ten open risks.

## Where it stands

Nothing in the folder is built: it contains the guide and nothing else, with no code, data or results. The document never uses the name Watcher.

Among the risks it lists: keeping an object's identity across an hour of footage is the error-prone step that caps the whole pixel side, no public benchmark tests hour-long video, pixel detail and narrative together, and a pipeline stitched from separate models is capped by its weakest stage.

## Availability

This is a brief. There is no application to install.
