# Drape

Adjust the width, length and fabric of a shirt on a 3D dress form

Simulation · Browser prototype · 2026

## What it is

Drape is a 3D fitting room that runs in a browser tab. It shows a tee, a button-up or an open shirt on a headless dress form, lets you change the garment's width, length and fabric, and shows how much room the fabric leaves around the chest and stomach.

The starting garment is an oversized tee, 31 inches wide laid flat with a dropped shoulder and elbow-length sleeves, simulated as cloth in Blender. The dress form is an estimate shaped from video, so the result is a guide to how a cut hangs, not a measurement of fit.

## What it does

- **Replays a Blender cloth simulation.** The starting tee is a baked Blender cloth run. The page replays eight sampled states of it and interpolates between them, so you can watch the fabric settle.
- **Lets you change the garment.** Three cuts, six colours, sliders for flat chest width and length, and three fabric behaviours: soft knit, heavy tee and woven. Any change switches to a lighter solver that settles the new garment in the page.
- **Shows the fabric gap.** An overlay colours the garment by its estimated clearance from the form in three bands, so tight spots stand out. It is a distance estimate, not a pressure reading.
- **Views and form.** Drag to rotate, arrow keys to tilt, preset front, 45°, side and back views, a full-figure view, and a form-only view with the garment hidden. The estimates behind the form can be adjusted in the page.
- **Exports the result.** Save OBJ writes the current preview in centimetres. The folder also holds the Blender scene, a single-layer quad tee and its collider as OBJ files, the 42 cloth states as an MDD cache, and thickened GLB models for rendering.
- **Works with nothing online.** The page is one self-contained HTML file. The browser test fails if the page makes any network request.

## How it is used

Open the fitting room page in a browser. Reset restores the oversized tee; Replay drape plays the settling again. For other software, import the rest-pose tee and the collider together, keep the vertex order, and either apply the motion cache or run a new cloth solve.

The assets are rebuilt from the project folder with Blender 5.3.1, one step at a time:

```
bash model/preflight.sh   # the starting pattern must not cut through the form or itself
bash model/run.sh         # build the scene, bake 42 frames, write the models and replay data
python model/assemble.py  # pack the standalone viewer page
bash model/validate.sh    # reopen the scene and re-import the models
bash model/render.sh      # render the final pose
```

## Under the hood

Python scripts drive Blender without its interface: they build the dress form and the tee pattern as meshes, add a cloth modifier with body contact and self-contact, pin the garment at the neck binding, bake 42 frames at 30 fps and save the scene. The page is then assembled from a viewer source file with the form and the replay data embedded in it.

- Dress form: the MakeHuman base mesh and macro targets (CC0), posed and reshaped with NumPy using outlines traced by eye from video. No photographs or video frames are stored in it
- Reference cloth: Blender's cloth solver with collision against the form and self-collision, then subdivision and a thickness modifier for the displayed surface
- Replay data: eight sampled frames stored as 16-bit offsets, deflate-compressed and base64-embedded; the page unpacks them with DecompressionStream
- Live solver: a position-based solver in plain JavaScript: gravity, then seven passes over stretch, shear and bend links, with a contact step that pushes fabric back outside the form. It has no self-collision
- Renderer: a software rasteriser with a depth buffer, drawn to a 2D canvas. No WebGL and no 3D library
- Checks: Blender scripts that count overlaps with the form and self-intersections on every frame and re-import the exported models, plus a Playwright script that drives the page

## Simulated

- 42 frames: of baked cloth at 30 fps, replayed in the page as eight samples
- 0: overlaps with the form and self-intersections on the simulation mesh, in all 42 frames
- 2.95 mm: smallest distance from the displayed tee to the form at the last frame, over 144,524 points
- 61.93 to 61.99 in: around the tee at seven rings after settling, against a 62 in target
- 11.2 to 15.0 mm: median gap at the front of the stomach, earlier 27 in cut to the 31 in cut

From the project's own Blender and browser logs for the oversized tee, 14 December 2026. These are distances inside a simulation with illustrative fabric constants; nothing was compared with a real garment.

## Where it stands

A local study dated 14 December 2026, not published or packaged. There are two versions in the folder: an earlier tee 27 inches wide and the oversized 31-inch one, with a side-by-side comparison render. The browser test passed on the oversized version: replay, the width, fabric and cut changes, OBJ export, reset and a phone-width layout.

The limits are stated in the project's own notes. The form is an estimate from video with no scale marker, with inferred limbs. The fabric constants are illustrative, with no measured stretch or seam allowances. The form stands still, so sitting and movement are not modelled. Only the Blender tee uses self-contact, and the buttoned cut uses a closed panel, so it cannot show gaps between buttons. A clean simulation does not establish that a real garment fits.

## Availability

The source is not public.
