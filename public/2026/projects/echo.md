# Echo

Turn Android captures into scale 3D models

Simulation · Local work · 2026

## What it is

Echo turns a walk around a room with an Android phone into a 3D model at real-world scale. An ARCore capture app records sharp, evenly exposed full-resolution photos, each with the camera's position in metres, and a Linux pipeline rebuilds the room from them as a textured mesh and as a Gaussian splat.

Nothing goes to a cloud service. The phone only captures; the reconstruction runs on a laptop with an NVIDIA GPU.

## What it does

- **Locks the camera once for the whole scan.** At the start you hold still for two seconds while exposure, white balance and focus are metered and then fixed, so colours match across every photo. Exposure time is capped at 10 ms by default, trading it for ISO to keep handheld photos sharp.
- **Keeps only useful photos.** A new photo is taken after the camera has moved 8 cm or turned 8 degrees. It is skipped if the gyroscope predicts more than 4 pixels of motion blur or if it is much softer than the sharpest frame of the last second.
- **Guides you while you walk.** The screen says when it is too dark or you are moving too fast, ticks softly for each photo, and draws a coverage map of where photos were taken.
- **Writes a complete session folder.** 4080×3060 JPEGs, one line of pose, intrinsics, distortion, exposure and sharpness per photo, a nerfstudio-format transforms file, ARCore's feature points, and 200 Hz gyroscope and accelerometer readings.
- **Checks the capture before spending GPU time.** `ingest` writes a report: photo count, sharpness, how well photos matched poses, whether the exposure lock held, and gaps or jumps in the path.
- **Solves the cameras again, then scales to metres.** COLMAP works out camera positions from the images alone. ARCore's poses are used only to choose which photos to match and, through a RANSAC fit that keeps the poses agreeing within 10 cm, to set metre scale and gravity.
- **Builds a mesh and a splat.** COLMAP dense depth and OpenMVS produce a textured `room.glb` and `room.obj` in which one unit is one metre. Brush trains a Gaussian splat on the GPU through Vulkan.
- **Compares the model with a tape measure.** `measure` fits walls to the scan, draws a top-down floor plan and compares wall-to-wall sizes with measurements you typed into a file. The README warns that the wall pick is automatic and rough.

## How it is used

1. Build and install the app on the phone over adb.
2. Light the room, name the scan, point at the middle of the room and tap the button. Hold still while the camera locks.
3. Walk slowly along the walls facing into the room, at chest height, then lower and higher. Tap again to stop.
4. Pull the scan folder to the laptop with adb and run the pipeline on it.
5. Open `room.glb` in Blender, or view the splat.

On the laptop

```
./gradlew testDebugUnitTest installDebug       # build, test and install the app

uv run pipeline/echo.py all <session>          # ingest, refine, mesh, measure, complete, splat
uv run pipeline/echo.py ingest <session>       # or one step at a time
uv run pipeline/echo.py refine <session>
uv run pipeline/echo.py mesh <session>
uv run pipeline/echo.py measure <session>
uv run pipeline/echo.py splat <session>

uv run pipeline/live.py <session>              # watch a run in the browser on port 8765
```

The README's guide says a room typically needs 150 to 400 photos and 5 to 10 minutes of walking, and that plain white walls, mirrors, glass and glossy surfaces reconstruct badly.

## How it works

The README gives the reason for solving the cameras twice: on the test phone ARCore sometimes corrects itself mid-scan, and the poses it reported before the correction stay wrong by tens of centimetres. So the images decide the geometry and ARCore only supplies scale and the direction of gravity.

- Capture app: Kotlin, ARCore 1.57 with its Shared Camera mode over Camera2, Android 12 or later; `CaptureActivity.kt` runs the session and `Capture.kt` holds the keyframe gate, blur and sharpness maths
- App tests: `CaptureTest.kt`: six unit tests on pose maths, the keyframe gate, the sharpness measure, image conversion, intrinsics and the transforms file
- Pipeline: `pipeline/echo.py`: one Python script run with uv, depending on numpy and Pillow, that drives the other tools and logs every command to a file
- Reconstruction tools: COLMAP 4.2.1 with CUDA and OpenMVS 2.4.0 in Docker containers, and Brush 0.3.0 for the splat
- Memory and disk guards: every container runs under a 10 GB memory cap so an oversized step is killed alone; the script picks image resolutions that fit that cap and checks free disk at about 0.25 GB per photo before the dense steps
- Safe reruns: the session folder is never modified, earlier outputs are moved aside with a timestamp, and the mesh step skips stages whose output already exists
- Live view: `pipeline/live.py`: a local page showing the solved cameras and points, each depth map as it is made, and the textured room when it is done

Tools and techniques · Kotlin, Android, ARCore, Computer Vision, 3D Reconstruction, Python

## Measured

- 4080×3060: photos streamed at about 30 a second while ARCore kept tracking
- 16.6 ms: constant offset between a photo's timestamp and ARCore's for the same exposure
- 2.5%: disagreement between ARCore's and Camera2's focal length
- 200 Hz: gyroscope and accelerometer rate

From the project's capability test on one Samsung Galaxy S23, a single run recorded in its findings note of 23 October 2026.

## A convincing model can be the wrong size

A tiny object close to a camera and a larger one farther away can occupy the same number of pixels. A measured reference in the scene gives me an independent check. I’d compare a second known distance against the mesh before trusting its dimensions.

## Where it stands

Local work from 23 to 26 October 2026; it has not been pushed anywhere, and only the README and icon are committed. The README's status table lists the capture app as working on the phone, the pipeline as working end to end and the splat as working. Merging several rooms into a house, scale-check taps, ARCore depth and RAW capture are not started.

The accuracy report from tape measurements is listed as still to come, so there is no measured accuracy figure. The README's own expectation is roughly centimetre-level accuracy across a room, not survey grade, with scale typically within 1 to 2%. Everything on file was done with one phone model. The folder also holds a later side study: Blender scripts that build one room by hand from measurements, and a small three.js viewer for walking through it.

## Availability

The source is not public.
