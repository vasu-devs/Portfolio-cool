# LiveMeme

Trigger captions, images and sound from a live stream

Creative · OBS prototype · 2026

## What it is

LiveMeme is a local control desk for streamers. It watches motion and sound levels and sends a timed reaction to a transparent layer in OBS, the broadcasting app. A sudden burst of sound and movement can cue a celebration.

## What it does

- **Choose the input.** Use a screen or camera feed, or try a simulated event before connecting a live source.
- **Control the timing.** Set the sensitivity to motion and sound. A cooldown and a per-minute cap limit how often automatic reactions can play.
- **Keep the controls off air.** The studio handles selection and monitoring. A separate transparent page shows the reaction over the stream.

## How it is used

1. In the interactive demo, choose “Make a clutch play”. That sends a simulated spike through the same decision path used by capture.
2. Trigger it again during the cooldown. Check the studio for the reason the second reaction was suppressed.
3. Preview the overlay as a browser source in OBS and check the mix before broadcasting.

## Under the hood

- Decision: The local rule compares audio level and frame movement with the chosen thresholds. The director checks timing limits before allowing a reaction.
- Playback: A Node.js service sends events to the studio and overlay. The overlay handles the visible effect and its sound.

## Where it stands

The demo simulates the moment but can fetch real media online. Local thresholds can detect a loud, busy frame. They cannot tell who won the game. A live OBS broadcast remains unverified.

## Availability

The source is not public.
