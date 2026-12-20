# Vasu Notebook

Illustrated notebook covers and a 3D preview

Creative · Local work · 2026

## What it is

Vasu Notebook is a set of engraving designs for the cover of a notebook, each one drawn as a full-size vector file, modelled in 3D and laid out as a printable tracing stencil. An offline web page shows the notebook in 3D, so a design and a finish can be judged before anything touches the real cover.

It is a design kit, not an app: drawings, models, stencils and a viewer for one notebook of 152.4 × 215.9 mm (6 × 8½ in).

## What it does

- **Six engravings in one viewer.** The main viewer switches between six cover designs. Choosing one swaps the model and a short note beside it that explains the design.
- **Three finishes.** Each engraving can be shown filled in gold, filled in silver, or unfilled, which is pressed into the cover without colour.
- **A close view of the engraving.** Inspect engraving moves in on the mark. The close view pans with Shift and drag, and on two of the designs one finger pans it on a touch screen.
- **Turn, zoom and flip.** Drag to turn, scroll or pinch to zoom, and flip the book over with one button. The arrow keys, plus and minus, Home and Enter do the same from the keyboard.
- **Stencils at actual size.** Each design has an A4 tracing PDF with a 50 mm bar to measure after printing. Some designs add separate sheets for a transfer in two passes, main shapes first and finer lines second, with grey lines for alignment.
- **Files for other tools.** Every design also comes as an SVG with a full-cover artboard and as a GLB model with the engraving recessed. Blender scenes hold the models with their studio lighting and camera.
- **One design drawn from data.** One engraving draws 52 weeks of GitHub contribution counts as a row of bars. The weekly counts are square-root scaled above a minimum height, so the quietest weeks stay visible.
- **More sets.** A second set of seven covers has its own viewer and an eight-sheet stencil PDF. Two further sets, a single cover and seven more marks, carry personal stories and are not described here.

## How it is used

The viewer is a single file that opens in any browser with WebGL 2. It needs no server and no network.

1. Open the viewer and pick an engraving and a finish.
2. Drag to turn the notebook, scroll or pinch to zoom, and choose Inspect engraving for the close view.
3. Print that design's tracing sheet on A4 at actual size and check that the bar measures 50 mm.
4. Trace only the black artwork, and test the finish on a hidden spot or a matching scrap before working on the cover.

## How it works

The viewer uses no 3D library. All six models are packed into one gzip-compressed buffer of 16-bit values that sits inside the page as base64. The browser unpacks it with `DecompressionStream` and the page draws it with its own WebGL 2 shaders.

- Mesh: seven parts: the page block, ribbon and most of the binding are shared, and each design adds its own cover
- Shading: one vertex and one fragment shader; face normals are computed in the page, and a noise function gives the cloth its grain
- Materials: a number on each face selects cover cloth, page edges or the engraving fill, and a uniform switches the finish
- Shadow: a blurred HTML element moved with the same rotation as the model
- Models: kept as Blender scenes and GLB files; the 14 mm thickness and the 0.18 mm recess are estimates for the preview
- Stencils: A4 PDFs at 100%, with the cover frame and a 50 mm scale bar
- Lettering: Brahmi letters set in Noto Sans Brahmi

## Where it stands

The files are dated 12 December 2026. They are designs and previews: nothing on file records a cover being engraved.

The gold and silver are simulated fills and the recess depth is a visual choice, not an instruction for how deep to cut. The actual colour depends on the binding material. Nothing is published; the kit is a local folder.

## Availability

The source is not public.
