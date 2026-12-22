# Mohini

Find similar jewellery even when a bracelet fills only a few pixels

Work · Visual search prototype · 2026

## What it is

Mohini searches a jewellery catalogue from a close-up or a photo of a whole outfit. A bracelet that takes up only a few pixels gets a comparison of its own.

## What it does

- **Search one piece.** Add optional text to a photo. Several catalogue shots of the same product contribute to a single result.
- **Look closer.** The outfit search enlarges areas around ears, wrists and ankles.
- **Compare regions.** Each region gets separate results. Detections with the same top product can be combined.

## How it is used

1. For one piece, start with the clearest picture and inspect the first group of matches.
2. For an outfit, open the look view and check the selected area before judging each match.

## Under the hood

- Vectors: FashionSigLIP turns the query and catalogue photos into comparable lists of numbers.
- Ranking: Each product takes its closest photo’s score. Attributes then help reorder the results.
- Crops: The detector maps crops to the original picture and checks for jewellery before searching.

## Where it stands

Visual similarity can’t establish that two pictures show the same piece. A crop containing mostly skin or hair can miss it altogether.

## Availability

The source is not public.
