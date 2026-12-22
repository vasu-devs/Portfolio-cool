# CamBud

An iPhone camera prototype that shows each person where to stand for a group photo

Creative · Public source · 2026

## What it is

CamBud is an iPhone camera prototype designed to guide a group into position with an outline for each person. The guides sit over the viewfinder, out of reach of the photo encoder.

If someone steps into frame, the new head count has to hold for 0.8 seconds before the layout changes. Once the countdown starts, every outline stays put through capture.

## What it does

- **Count the group.** The planner assigns one outline per person for groups of one to six. An empty frame gets a starter outline. Above six, individual guides disappear.
- **Read the scene.** Apple Vision labels map to Outdoors, City, Café, Beach or Indoors. Changing scene takes two matching readings.
- **Choose a pose.** Seven poses, including walking and looking back, form 19 fixed arrangements.
- **Find your place.** Numbered floor markers identify each position. The planner compares each body’s position, size and joints with its outline.
- **Save the portrait.** The encoder takes only the sensor JPEG, corrects orientation and centre-crops to 3:4.
- **Try another layout.** A button offers another arrangement for the same group size.
- **Count saved photos.** The wallet starts with ten credits and spends one only after a successful save. Keychain records cover interrupted saves and repeat purchases.
- **Optional layout chooser.** The gateway takes the scene, head count and recent layout IDs. Photos and joint data stay on the phone. Paid calls default to off. If the request fails, the local choice stands.

## How it is used

1. Open the viewfinder and allow camera access.
2. Frame the group and follow the numbered guides.
3. Take the picture. The guides disappear during capture.

Browser preview with Node 22 or later, then iOS on a Mac

```
npm test          # layout and gateway rules
npm run check     # syntax
npm start         # http://localhost:4173

bash scripts/test-ios.sh   # Mac with Xcode and XcodeGen
```

In the browser preview, choose the scene and group size by hand to see the guides over a sample photo.

## Under the hood

On the phone, AVFoundation feeds frames to Apple Vision. The planner uses its observations to place vector outlines in SwiftUI. A test compares the Swift and browser catalogues.

- Camera: `CameraEngine.swift` requests body poses up to five times a second and classifies the scene.
- Planner: `Composition.swift` stabilises the count and scene, selects a layout and matches people to slots.
- Outlines: `ShadowOverlay.swift` draws 13-point figures in fixed 2:3 slots to prevent stretching.
- Photo: `PortraitPhoto.swift` crops to whole pixels with Core Image and encodes the JPEG.
- Catalogue: `ios/Resources/compositions.json` mirrors `web/compositions.js`.
- Credits: `CreditWallet.swift` and `PurchaseStore.swift` use StoreKit.
- Gateway: `server/main.mjs` and `server/decision.mjs` require a bearer token, cap requests at 4 KiB and check the layout ID and slot count.
- Project: XcodeGen targets iOS 17 or later via `project.yml`.

Tools and techniques · Swift, SwiftUI, iOS Development, Computer Vision, StoreKit, XCTest

## How do you get back into the frame?

Once I hand someone the phone, my original composition is gone. A pose outline leaves a reference on the live camera view. The person taking the photo can line me up with it without having to remember where I stood.

## Where it stands

The second of two commits on 22 September 2026 replaced browsing pose photographs with guides in the viewfinder. The project went public under the MIT licence on 22 December 2026.

Only the browser preview at two phone sizes, 19 Node tests and syntax checks ran. The Swift app remains uncompiled and untested on simulator or iPhone, including detection, capture and purchases. StoreKit products are for testing only. The chooser hasn’t run against a live model.

## Source

- [Source · CamBud · MIT](https://github.com/vasu-devs/CamBud)
- [Reviewed revision · fc8761d0](https://github.com/vasu-devs/CamBud/commit/fc8761d0bb496d36203ea539e3f55434cc5d3efc)
