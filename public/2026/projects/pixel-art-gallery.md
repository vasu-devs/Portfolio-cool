# Pixel art gallery

Generate variations of a scene from a few lines of text

Creative · Rendering study · 2026

## What it is

Pixel Art Gallery turns a short scene description into a picture. A forest file specifies the sky, sun, terrain, trees and fog. Keeping the file and changing one number gives you another forest with the same ingredients.

## What it does

- **Change the landscape.** A seed controls variation in terrain, scattered trees, clouds and stars. Reuse the seed to revisit a composition.
- **Compare versions.** The renderer can tile the results into one contact sheet, so a change in composition is visible at a glance.
- **Draw a precise scene.** Built-in scenes take their own parameters. A time sets the hands of a clock. A centre and zoom select a region of the Mandelbrot set.

## How it is used

1. Describe the layers of the picture, starting with the sky. Choose a size and a starting seed.
2. Render a group of variants. Each version advances the seed by one.
3. Compare the sheet, then render the chosen seed on its own at the intended size.

## How it works

- Scene: Python turns the description and seed into a function that gives a colour for each point.
- Output: The renderer samples those points into an image. A separate encoder writes PNG, BMP or PPM files.

## Availability

The source is not public.
