# Imprint

A plan to scan a house with Android and check the model against tape measurements

Creative · Written plan · 2026

## What it is

Imprint proposes a way to scan objects, rooms or a house at real-world scale with an Android phone and a laptop, without iPhone LiDAR or cloud storage. A language model would run the tools and write reports. Only measurements and images would determine the geometry.

A Kotlin app using ARCore would lock focus and exposure and keep sharp frames after movement. Each photo would carry a position in metres, lens data and a depth map. The laptop would validate the scan, refine positions with COLMAP, train a Gaussian splat in nerfstudio, build a textured mesh and compare it with tape measurements.

## Where it stands

Written plan only, dated 23 October 2026. Nothing was built. Capture and reconstruction tools were still awaiting installation. Five milestones run from device checks (M0) to merging rooms (M4), each requiring proof on the phone. Depth support and camera stream sizes during tracking still need checking.

Expected room accuracy is roughly a centimetre, below survey grade. Plain white walls, glass, mirrors, shiny or black surfaces and dark rooms pose problems. Movement can cause ghosting.

## Availability

This is a brief. There is no application to install.
