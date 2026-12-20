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

This forest takes five lines. The tree line requests 45 trees. Keep the description fixed and change the seed to compare arrangements.

Forest scene

```
sky #7fa7d6 #e9eef2
sun 130 30
terrain .5 #3f6a24 #7a8a3a scale=.15
tree 0 6 1.2 n=45 scatter=14
fog .02 #dfe8ee
```

1. Render a group of variations. Each picture advances the seed by one.
2. Compare the sheet and keep the seed for the composition you like. Render that seed again at the intended size.

## How it works

- Scene: Python turns the description and seed into a function that gives a colour for each point.
- Output: The renderer samples those points into an image. A separate encoder writes PNG, BMP or PPM files.

## Where it stands

This is a local Python renderer. It understands a small scene language with commands for elements such as sky and fog. A free-form description in ordinary English would need translating into those commands first.

## Availability

The source is not public.
