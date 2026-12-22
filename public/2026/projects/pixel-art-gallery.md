# Pixel art gallery

Draw a forest in five lines and vary the scene by changing a seed

Creative · Rendering study · 2026

## What it is

Pixel Art Gallery draws variations of a landscape from a short scene description. Keep the sky, sun, terrain, trees and fog the same and change a single number to rearrange the forest.

## What it does

- **Set a seed.** The seed varies terrain, trees, clouds and stars. Reuse it to recover a composition.
- **Compare variations.** Tile the pictures on a contact sheet.
- **Specify a scene.** Set the time on a clock or choose a centre and zoom for the Mandelbrot set.

## How it is used

The tree command requests 45 trees.

Forest scene

```
sky #7fa7d6 #e9eef2
sun 130 30
terrain .5 #3f6a24 #7a8a3a scale=.15
tree 0 6 1.2 n=45 scatter=14
fog .02 #dfe8ee
```

1. Render variations with the seed increasing by one each time.
2. Pick a composition from the sheet and render its seed at the final size.

## How it works

- Scene: Python turns the description and seed into a function that gives a colour for each point.
- Output: The renderer samples those points into an image. A separate encoder writes PNG, BMP or PPM files.

## Where it stands

The local Python renderer understands a small command language. Translate ordinary English into scene commands first.

## Availability

The source is not public.
