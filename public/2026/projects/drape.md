# Drape

Watch a tee settle in 3D and see where the fabric comes closest to the form

Simulation · Browser prototype · 2026

## What it is

Drape is a 3D fitting room where you can see how much space a shirt leaves around the chest and stomach. The first tee settles in a Blender simulation. Change the cut, width, length or fabric and the browser takes over the cloth calculations.

## What it does

- **Replay the drape.** The oversized tee measures 31 inches laid flat, with dropped shoulders and elbow-length sleeves. The viewer fills in the motion between eight samples of the Blender simulation.
- **Change the cut.** Switch between a tee, button-up and open shirt. Adjust flat chest width and length, pick from six colours and compare soft knit, heavy tee and woven fabric.
- **Find tight spots.** Three colour bands show estimated distance from the form. They don’t measure pressure.
- **Inspect the form.** Drag to rotate or tilt with the arrow keys. Choose front, 45°, side, back or full figure. Hide the shirt to adjust the form.
- **Export a pose.** Save OBJ exports the preview in centimetres. Other formats include a Blender scene, separate OBJ meshes for the tee and collider, an MDD motion cache and thickened GLB models.
- **Work offline.** The entire viewer fits in one HTML page. Any network request fails the browser check.

## How it is used

Open the page and choose Replay drape to watch the fabric settle. Reset restores the oversized tee. To use the cloth elsewhere, import the rest pose and collider together. Preserve vertex order to apply the cache or run a fresh simulation.

Rebuild with Blender 5.3.1 in this order.

```
bash model/preflight.sh   # check for intersections
bash model/run.sh         # bake and export 42 frames
python model/assemble.py  # pack the viewer
bash model/validate.sh    # reopen and re-import
bash model/render.sh      # render the final pose
```

## Under the hood

Python builds both meshes in Blender, pins the tee at the neck binding and bakes the motion. The browser has a separate solver for edits.

- Form: NumPy reshapes the CC0 MakeHuman base mesh and macro targets using outlines traced by eye from video. No photos or frames are embedded.
- Blender: Cloth collides with the body and itself. Subdivision and a thickness modifier finish the surface.
- Replay: The page stores 16-bit offsets compressed with deflate and encoded in base64. DecompressionStream unpacks them.
- Live simulation: JavaScript applies gravity, makes seven passes over stretch, shear and bend constraints and pushes cloth outside the form.
- Rendering: A software rasteriser draws to a 2D canvas with a depth buffer, without WebGL or a 3D library.
- Checks: Blender checks intersections on every frame and re-imports the models. Playwright drives the viewer.

## Simulated

- 42 frames: baked at 30 fps, replayed from eight samples
- 0: body overlaps or self-intersections on the oversized simulation mesh across all frames
- 2.95 mm: minimum final gap across 144,524 points on the displayed tee
- 61.93 to 61.99 in: circumference at seven rings after settling, against a 62 in target
- 11.2 to 15.0 mm: median front stomach gap from the 27 in to 31 in cut

Simulation results for the oversized tee on 14 December 2026. The last figure compares the earlier cut.

## Where it stands

Local study from 14 December 2026, unpublished and unpackaged. A comparison render shows both cuts. The oversized version passed browser checks for replay, width, fabric and cut changes, OBJ export, reset and a phone-width layout.

The form comes from video without a scale marker. Limb shapes are inferred. Fabric values are illustrative, with no measured stretch or seam allowances. The form can’t sit or move. Only Blender handles cloth touching itself. The closed button-up panel hides gaps between buttons. No real garment was compared, so the simulation can’t establish fit.

## Availability

The source is not public.
