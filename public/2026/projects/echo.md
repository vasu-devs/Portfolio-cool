# Echo

Turn an Android walk-through into a textured room and a Gaussian splat

Simulation · Local work · 2026

## What it is

Echo builds a room at real-world scale from photos you take as you walk through it with an Android phone. The phone records where it was for every shot, yet the laptop works those positions out again from the images.

On the test phone, ARCore sometimes corrected its path mid-scan, leaving earlier positions tens of centimetres out. Echo uses those positions to choose image pairs and recover scale and gravity. COLMAP solves the geometry.

## What it does

- **Lock the camera.** Hold still for two seconds to fix exposure, white balance and focus. The default 10 ms exposure cap trades higher ISO for sharper handheld shots.
- **Choose frames.** Move 8 cm or turn 8 degrees to trigger a shot. Skip it if the gyroscope predicts over 4 pixels of blur or it’s much softer than the sharpest frame in the last second.
- **Follow coverage.** A map marks shots, a soft tick confirms each one and warnings flag low light or excessive speed.
- **Record a session.** Each 4080×3060 JPEG gets a row of pose, intrinsics, distortion, exposure and sharpness data. Sessions include nerfstudio transforms, feature points and 200 Hz motion readings.
- **Check before reconstruction.** `ingest` reports photo count, sharpness, pose matches, exposure lock and gaps or jumps in the path.
- **Recover metres.** A RANSAC fit keeps ARCore positions that agree within 10 cm. One mesh unit equals one metre.
- **Build both views.** COLMAP depth and OpenMVS produce textured `room.glb` and `room.obj` models. Brush trains a Gaussian splat through Vulkan.
- **Compare with a tape.** `measure` fits walls, draws a floor plan and compares distances with measurements you enter.

## How it is used

1. Build and install over adb. Reconstruction runs locally on a Linux laptop with an NVIDIA GPU.
2. Light the room, name the scan and tap while facing the centre. Wait for the lock.
3. Walk slowly along the walls facing inwards, first at chest height, then lower and higher. Tap to stop.
4. Pull the session over adb and run the pipeline.
5. Open `room.glb` in Blender or view the splat.

On the laptop

```
./gradlew testDebugUnitTest installDebug  # test, install

uv run pipeline/echo.py all <session>  # all stages
uv run pipeline/echo.py ingest <session>  # check capture
uv run pipeline/echo.py refine <session>
uv run pipeline/echo.py mesh <session>
uv run pipeline/echo.py measure <session>
uv run pipeline/echo.py splat <session>

uv run pipeline/live.py <session>  # view on port 8765
```

Allow roughly 150 to 400 photos and 5 to 10 minutes of walking per room.

## How it works

All processing stays on the phone and laptop. The live view shows solved cameras and points, incoming depth maps and the finished textured room.

- Capture: Kotlin on Android 12 or later. `CaptureActivity.kt` uses ARCore 1.57 Shared Camera over Camera2. `Capture.kt` selects frames.
- Tests: Six tests in `CaptureTest.kt` cover poses, frame selection, sharpness, conversion, intrinsics and transforms.
- Pipeline: `pipeline/echo.py` uses uv, numpy and Pillow and logs every command.
- Tools: Docker runs COLMAP 4.2.1 with CUDA and OpenMVS 2.4.0. Brush 0.3.0 handles splats.
- Resources: Resolution targets a 10 GB limit per container so only the oversized step dies. Dense stages check for about 0.25 GB free per photo.
- Reruns: Inputs stay untouched. Earlier outputs move aside with a timestamp and meshing skips completed stages.

Tools and techniques · Kotlin, Android, ARCore, Computer Vision, 3D Reconstruction, Python

## Measured

- 4080×3060: photos streamed at about 30 a second while ARCore kept tracking
- 16.6 ms: constant offset between a photo's timestamp and ARCore's for the same exposure
- 2.5%: disagreement between ARCore's and Camera2's focal length
- 200 Hz: gyroscope and accelerometer rate

One capability run on a Samsung Galaxy S23 on 23 October 2026.

## A convincing model can be the wrong size

A tiny object close to a camera and a larger one farther away can occupy the same number of pixels. A measured reference in the scene gives me an independent check. I’d compare a second known distance against the mesh before trusting its dimensions.

## Where it stands

Local work from 23 to 26 October 2026. Only introductory documentation and an icon were committed. Nothing was pushed. Capture, end-to-end reconstruction and splatting were reported working. Only one phone model was used. Multi-room merging, scale-check taps, ARCore depth and RAW capture haven’t started. A later study builds a room by hand in Blender from measurements for a three.js walkthrough.

Automatic wall selection is rough. Plain white walls, mirrors, glass and glossy surfaces reconstruct poorly. Tape accuracy remains unmeasured. Centimetre-level accuracy across a room and scale within 1 to 2% are expectations only, below survey grade.

## Availability

The source is not public.
