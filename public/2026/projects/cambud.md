# CamBud

Camera guides for solo and group poses

Creative · Public source · 2026

## What it is

CamBud is an iPhone camera app, written in SwiftUI, that opens straight into the camera and draws anonymous pose outlines showing where each person should stand. It counts the people in the frame, picks an arrangement for that number and the kind of scene, and saves a clean photo with none of the guides on it.

The native app has never been compiled or run on an iPhone; the project's own notes say so plainly. What has been run is a browser preview and a set of Node tests on the layout rules that the preview and the Swift code share.

## What it does

- **One outline per person.** The planner is written for one to six people. With nobody in view it shows a labelled starter outline for one person. Above six it hides the individual outlines and says so, instead of drawing the wrong group.
- **Chooses by scene and head count.** Apple Vision's image labels are mapped to five scene categories: Outdoors, City, Café, Beach and Indoors. The catalogue holds 19 arrangements built from seven gesture rigs, such as walking, hand on hip, look back and open arms.
- **Holds steady.** A change in the number of people must last 0.8 seconds before the arrangement changes, and a new scene needs two matching readings. The targets stay fixed during the countdown and the capture.
- **Coaches each person into place.** Every detected body is compared with its slot by position, scale and joints, with numbered floor markers showing who stands where. The README states that matching never scores attractiveness or infers gender.
- **Saves only the photograph.** Only the sensor's JPEG data enters the encoder, which fixes the orientation and centre-crops to an upright 3:4 portrait. The outlines, grid, text and countdown are drawn in a separate layer that the encoder cannot reach.
- **Another idea.** A button offers a different arrangement for the same number of people.
- **Photo credits.** A wallet starts with ten photos and takes one only after a photo has been saved, with a Keychain record that handles repeated purchase deliveries and interrupted saves. StoreKit products are defined for testing only; nothing is on sale.
- **An optional layout chooser.** A small private gateway can pick between the eligible arrangements from three facts: the scene, the head count and the last few arrangement ids. It accepts no photo or joint data, its paid calls are switched off by default, and any failure keeps the local choice.

## How it is used

1. Open the app and allow the camera. It starts in the viewfinder, with no pose to pick first.
2. Point it at the scene. Outlines appear for the people it sees, and each person steps into a numbered outline.
3. Take the picture. The outlines hide during capture and the saved photo is a plain 3:4 portrait.

The browser preview and tests (Node 22 or newer, nothing to install)

```
npm test          # 19 tests on the layout rules and the gateway
npm run check     # syntax checks
npm start         # preview on http://localhost:4173

bash scripts/test-ios.sh   # on a Mac with Xcode and XcodeGen: generate, build and test
```

In the browser the scene and group size are manual preview inputs and the photo is a sample image. The preview does not detect anything and is not an iOS simulator.

## Under the hood

The live loop is written to run entirely on the phone: AVFoundation frames go to Apple Vision, the body observations go to the planner, and the planner places vector outlines over the viewfinder. One JSON catalogue of rigs and layouts is shared by the Swift app and the browser preview, and a test checks that the two copies agree.

- Camera and vision: `ios/Sources/CameraEngine.swift`: an AVCaptureSession, `VNDetectHumanBodyPoseRequest` at most five times a second for every visible person, and `VNClassifyImageRequest` for the scene
- Planner: `ios/Sources/Composition.swift`: the stabilised count and scene, plan choice and the per-person match against each slot
- Outlines: `ios/Sources/ShadowOverlay.swift`: filled vector bodies drawn from 13-point rigs at a fixed 2:3 slot shape, so a figure cannot be stretched
- Photo: `ios/Sources/PortraitPhoto.swift`: Core Image crop to whole-pixel 3:4 and JPEG encoding
- Catalogue: `ios/Resources/compositions.json`: 7 rigs and 19 layouts, mirrored in `web/compositions.js`
- Credits: `CreditWallet.swift` and `PurchaseStore.swift` on StoreKit, with a local StoreKit configuration file for tests
- Gateway: `server/main.mjs` and `server/decision.mjs`: a Node server on the loopback address that needs a bearer token, accepts a body of at most 4 KiB and returns a plan id that must exist in the catalogue with exactly the requested number of slots
- Project: XcodeGen `project.yml` targeting iOS 17 or later, with XCTest, StoreKit and UI test files prepared

Tools and techniques · Swift, SwiftUI, iOS Development, Computer Vision, StoreKit, XCTest

## How do you get back into the frame?

Once I hand someone the phone, my original composition is gone. A pose outline leaves a reference on the live camera view. The person taking the photo can line me up with it without having to remember where I stood.

## Where it stands

Two commits, both on 22 September 2026. The first built the camera app around photographed pose references and a browsing screen; the second replaced that with the camera-first flow and vector outlines described here. The repository went public under the MIT licence on 22 December 2026.

The verification notes record what ran: 19 Node tests, the syntax checks, and the browser preview inspected at two phone sizes. Everything native is prepared but not executed: the Swift build, the XCTest and UI tests, a simulator or a real iPhone, camera capture, the accuracy of the people count and scene reading, StoreKit purchases, and the layout chooser against a live model. The catalogue is a fixed set of 19 arrangements, not a generative pose model.

## Source

- [Source · CamBud · MIT](https://github.com/vasu-devs/CamBud)
- [Reviewed revision · fc8761d0](https://github.com/vasu-devs/CamBud/commit/fc8761d0bb496d36203ea539e3f55434cc5d3efc)
