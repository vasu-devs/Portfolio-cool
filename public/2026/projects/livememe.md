# LiveMeme

Cue an OBS reaction when a stream crosses sound and motion thresholds

Creative · OBS prototype · 2026

## What it is

LiveMeme cues captions, images and sound in OBS when a stream gets loud and busy. A burst of movement and sound can trigger a celebration while the streamer’s controls stay off air.

## What it does

- **Choose a source.** Use a screen, a camera or a simulated event.
- **Set thresholds.** Set the sensitivity to movement and sound.
- **Space out reactions.** A cooldown and a per-minute cap limit automatic playback.
- **Preview the effect.** Monitor events in the studio. A separate transparent page plays the reaction over the broadcast.

## How it is used

1. Choose “Make a clutch play” to send a simulated spike through the same rules as live capture.
2. Repeat during the cooldown. The studio explains why it suppressed the second reaction.
3. Preview the page as an OBS browser source and check the mix before going live.

## Under the hood

- Decision: A local rule compares audio level and frame movement with the thresholds. The director checks timing limits.
- Playback: Node.js sends events to the studio and overlay. The overlay plays the effect and sound.

## Where it stands

The demo simulates the event and can fetch real media online. A loud, busy frame can’t establish who won. A live OBS broadcast remains unverified.

## Availability

The source is not public.
