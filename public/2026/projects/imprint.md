# Imprint

A plan for turning phone photos into scale 3D models

Creative · Written plan · 2026

## What it is

Imprint is a written brief, not a built project. It describes an Android capture app and a laptop pipeline that together would turn a phone's photos into true-to-scale 3D models of objects, a room or a whole house. The folder holds that one document, written as a prompt to paste into a new chat to start the work, and no code.

The brief's reason is that phone scanning apps either need an iPhone with LiDAR or keep their data in a cloud. It proposes a Kotlin app on ARCore that saves each photo with the camera's position in metres, its lens data and a depth map, with exposure and focus locked and a frame kept only when the phone has moved and the image is sharp. Five laptop steps would then check the capture, refine the camera poses with COLMAP, train a Gaussian splat with nerfstudio, build a textured mesh and report the measured error against tape-measure checks. A language model only runs the pipeline and writes reports; the brief says it never invents geometry.

## Where it stands

Nothing in the folder is built. The file is dated 23 October 2026 and lists the capture tools and reconstruction software as not yet installed. It sets five milestones, from a device capability spike (M0) to merging several rooms into one house (M4), and asks that each end with proof from the real phone.

The brief names its own limits: plain white walls, glass, mirrors, shiny or black surfaces and dark rooms reconstruct badly, anything moving causes ghosting, and a phone reaches roughly centimetre accuracy on a room, not survey grade. It also lists what must be checked on the device before any of it is assumed, including whether depth is supported and which camera stream sizes work while tracking runs.

## Availability

This is a brief. There is no application to install.
