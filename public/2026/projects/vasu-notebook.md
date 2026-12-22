# Vasu Notebook

Preview six notebook engravings in 3D and print a full-size tracing stencil

Creative · Local work · 2026

## What it is

Vasu Notebook lets you compare engraving designs on a 3D notebook before tracing one onto a real cover. One design turns 52 weeks of GitHub contributions into bars. Square-root scaling and a minimum height keep even the quietest weeks visible. The kit fits a 152.4 × 215.9 mm cover, or 6 × 8½ inches.

## What it does

- **Compare designs.** Switch among six engravings to change the model and its accompanying note.
- **Choose a finish.** Try gold, silver or an unfilled impression pressed into the cover.
- **Inspect the mark.** Choose Inspect engraving and pan with Shift and drag. Two designs also support one-finger panning.
- **Turn the book.** Drag to rotate, scroll or pinch to zoom and press a button to flip. Keyboard controls include arrows, plus, minus, Home and Enter.
- **Trace in stages.** Some A4 PDFs split the transfer into main shapes and fine lines. Grey guides align the passes.
- **Use other tools.** Each design has a full-cover SVG and a recessed GLB model. Blender scenes include studio lighting and a camera.
- **Explore another set.** Seven further covers share a separate viewer and an eight-sheet stencil PDF.

## How it is used

Open the standalone page in a WebGL 2 browser. It works offline without a server.

1. Pick a design and finish.
2. Turn the notebook and inspect the engraving up close.
3. Print the A4 tracing sheet at 100% and measure the 50 mm bar.
4. Trace only black artwork. Test the finish on a hidden spot or matching scrap first.

## How it works

All six models fit in a single gzip-compressed buffer of 16-bit values embedded as base64. The browser unpacks it with `DecompressionStream` and draws it with custom WebGL 2 shaders without a 3D library.

- Mesh: Seven parts share the page block, ribbon and most of the binding across interchangeable covers.
- Cloth: The page computes face normals. A noise function adds grain.
- Finish: Each face carries a material number and a shader uniform switches the fill.
- Shadow: A blurred HTML element rotates with the model.
- Lettering: Noto Sans Brahmi supplies the Brahmi letters.

## Where it stands

Unpublished local design kit dated 12 December 2026. There’s no record of a physical engraving.

The 14 mm thickness and 0.18 mm recess are preview estimates only. Don’t use the recess as a cutting depth. Gold and silver are simulated and the actual colour depends on the binding.

## Availability

The source is not public.
