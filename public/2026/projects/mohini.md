# Mohini

Find similar pieces of jewellery from a photograph

Work · Visual search prototype · 2026

## What it is

Mohini searches a product catalogue with a photograph. You can give it a close-up of a single piece or a wider picture where a bracelet takes up only a small part of the frame.

## What it does

- **Search one item.** Send a reference image and optional text to the search view. Results are grouped by product, so several photos of one piece can contribute to one match.
- **Find small details.** The full-look search examines regions around the ears, wrists and ankles at a larger scale. A piece that occupies a few pixels in the original frame gets a separate comparison.
- **Compare alternatives.** Each detected region gets its own set of results. Repeated detections that lead to the same top product can be combined.

## How it is used

1. For a single piece, use the clearest photo available and inspect the first group of similar products.
2. For a whole outfit, use the look view. Check which area the system selected before judging the matches for that area.

## Under the hood

- Representation: FashionSigLIP turns a query and catalogue photos into comparable lists of numbers, called vectors.
- Retrieval: The engine compares the query with stored vectors. A product takes the score of its closest photo, then attributes help reorder the results.
- Small objects: The detector maps crops back to the original picture and checks whether each crop looks like jewellery before retrieving products.

## Where it stands

A close visual match is a suggestion. It cannot establish that two pictures show the same piece. If the crop catches mostly skin or hair, the search can miss the item altogether.

## Availability

The source is not public.
