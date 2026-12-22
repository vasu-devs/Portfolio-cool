# JustHireMe navigation

Follow the current section with a crayon underline on the iPhone beta page

Work · Website revision · 2026

## What it is

I rebuilt the JustHireMe iPhone beta header so a crayon underline follows the section you’re reading. The floating strip of notebook paper needed its own pencil outline. Stretching the cards’ outline across the page pulled the corners apart.

## What it does

- **Track the section.** How it works, Auto-apply, Pricing and FAQ each have a different tint. The link for the section near the middle of the screen gets the underline.
- **Lift the bar.** The shadow deepens as the top of the page leaves view. Two observers handle the shadow and section tracking without scroll listeners.
- **Draw the edge.** A flatter pencil path with smaller side insets keeps the corners together.
- **Fit narrow screens.** The bar sheds links and then the beta label as space runs out. Reduced motion switches off transitions.

## What to look for

1. Open the iPhone beta page in a wide window. Scroll from How it works to FAQ and follow the underline.
2. At 1000 px or less the links disappear, leaving the brand and Join the beta button. At 420 px or less the iPhone beta label disappears too.

## How it works

The iPhone page has a separate Vite entry with React and Phosphor icons. A sticky wrapper holds a three-column grid.

- Section tracking: An `IntersectionObserver` uses margins of -45% above and -50% below to set `aria-current` on the matching link.
- Shadow: A second observer watches a one-pixel marker at the top.
- Underline: The crayon stroke scales from the left on hover and on the current link.
- Outline: An SVG path uses a 100 × 100 box and `vector-effect: non-scaling-stroke`.

## Where it stands

This website revision shipped in two commits on 23 September 2026. The second made the translucent bar opaque. Both changed files match that revision.

This partial copy excludes later scrolling and scrollbar changes, both HTML entry pages and the server functions.

## Links

- [The page](https://justhireme.ai/ios/)
- [JustHireMe](https://github.com/vasu-devs/JustHireMe)
