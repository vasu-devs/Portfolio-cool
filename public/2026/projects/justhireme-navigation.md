# JustHireMe navigation

A new header for the JustHireMe mobile site

Work · Website revision · 2026

## What it is

This is the working copy in which I rebuilt the header of the iPhone beta page on the JustHireMe website. The flat full-width header became a floating bar styled like a strip of notebook paper, with section links that mark where you are on the page.

It is one change to JustHireMe, not a project of its own. The change is in the public repository as two commits from 23 September 2026 and is live at the address below. The folder is a partial copy of the website: source, styles and images, without the HTML entry pages or the server functions.

## What it does

- **Follows the section in view.** Four links (How it works, Auto-apply, Pricing, FAQ) each carry a crayon underline in their own tint. The underline appears on the link whose section sits in the middle of the screen.
- **Lifts when you scroll.** Once the top of the page leaves the viewport the bar gains a deeper shadow. Both this and the section tracking use `IntersectionObserver`, with no scroll listeners.
- **Hand-drawn outline.** The bar is edged with the same wobbly pencil line as the cards on the page. A second, flatter path was added for very wide shapes, because the card path stretched apart at the corners.
- **Condenses on small screens.** Below 1000 px the section links drop out and the brand and the Join the beta button remain; below 420 px the “iPhone beta” tag goes too. Transitions are switched off for visitors who ask for reduced motion.

## What to look for

1. Open the linked iPhone beta page in a wide browser window. Scroll from How it works to FAQ and watch the underline follow the section in view.
2. Narrow the window to 1000 pixels or less. The links disappear, leaving the brand and the beta button. At 420 pixels the iPhone beta label disappears too.

## How it works

The page is a separate Vite entry of the website, written in React with Phosphor icons. The whole change sits in two files: the page's `main.jsx` gained a `navLinks` list, two observers and a `shape` option on the pencil outline, and its stylesheet replaced the sticky header rules with a sticky wrapper around a three-column grid.

- Section tracking: one `IntersectionObserver` with a root margin of -45% top and -50% bottom, which sets `aria-current` on the matching link
- Scroll lift: a one-pixel sentinel at the top of the page, watched by a second observer
- Underline: the page's existing crayon stroke component, scaled in from the left on hover and on the current link
- Outline: an SVG path in a 100 × 100 box with `vector-effect: non-scaling-stroke`

## Where it stands

Shipped. The folder's two changed files are identical to the public repository at the second commit, which made the bar opaque after the first had left it slightly translucent. Later commits to the same page, such as its scrolling and scrollbar work, are not part of this copy.

The two HTML entry files named in the Vite config, and the server functions the page calls, are not in the folder.

## Links

- [The page](https://justhireme.ai/ios/)
- [JustHireMe](https://github.com/vasu-devs/JustHireMe)
