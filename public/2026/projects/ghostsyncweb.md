# GhostSyncWeb

A Windows download page that shows how GhostSync takes commands over Telegram

Tools · Source on file · 2026

## What it is

GhostSyncWeb introduces GhostSync, my Windows app for controlling the Antigravity IDE from Telegram. A mock conversation shows how to send commands from the sofa. The only image the page loads is the ghost logo.

## What it does

- **Follow the steps.** Six sections cover the idea, three features, setup and example situations.
- **Scroll back.** Cards fade into view and reverse as you scroll back. The opening figure floats above a shape that follows the mouse.
- **Hover.** An orange dot replaces the cursor. Its trailing ring doubles in size over links and feature cards.
- **Draw in code.** Inline SVG draws the figure and icons. CSS draws the chat.

## How it is used

The navigation, opening section and footer all download `GhostSync-v1.0.0.exe` directly from GitHub.

## How it works

Vercel serves about a thousand lines of HTML, CSS and JavaScript without a framework or build step.

- Page: `index.html`, 270 lines, with the SVG drawings inline
- Styles: `style.css`, 632 lines: a paper-coloured background with a dot pattern, an orange accent, a blurred glass navigation bar, and breakpoints at 1024, 768 and 480 pixels
- Motion: `main.js`, 100 lines, using GSAP 3.12 and its ScrollTrigger plugin, both loaded from a CDN
- Type: Gloria Hallelujah for headings and Quicksand for body text, from Google Fonts
- Hosting: Vercel

## Where it stands

Six commits. The page was built on 14 January 2026. Download links changed on 31 January when GhostSync v1.0.0 came out. A footer link changed on 9 September.

This is an advert. It has no connection to your PC or bot. See GhostSync for the app’s capabilities and limits.

## Links

- [Website](https://ghost-sync-web.vercel.app)
- [GhostSync](https://github.com/vasu-devs/GhostSync)
