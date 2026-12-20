# GhostSyncWeb

A landing page for the GhostSync desktop app

Tools · Source on file · 2026

## What it is

GhostSyncWeb is the landing page for GhostSync, my Windows app for driving the Antigravity IDE from Telegram. It is one static page that explains the idea in a joking, lazy-on-the-sofa voice and offers the Windows download.

It is a website, not a second app: nothing on it connects to your PC or to the bot. What GhostSync itself does, and its limits, are on the GhostSync page.

## What it does

- **Three download buttons, one file.** The button in the navigation bar, the one in the hero and the one at the foot of the page all link directly to the `GhostSync-v1.0.0.exe` file on the GitHub release.
- **Explains it in six sections.** A hero, three feature cards, a “what” section with a mock chat bubble, a three-point “why”, three numbered steps (download and run, message your Telegram bot, send commands) and three example situations.
- **Animates on load and on scroll.** The navigation and hero slide in when the page opens, the hero figure bobs slowly, and each section and card fades up as it reaches the lower part of the window, reversing when you scroll back.
- **A custom cursor.** The system cursor is hidden and replaced by an orange dot with a ring that trails it. The ring doubles in size over links and feature cards, and a soft shape behind the hero drifts with the mouse.
- **Hand-drawn look without image files.** The hero figure and every icon are inline SVG line drawings, and the chat mock-up is plain CSS. The only image the page loads is the ghost logo.

## How it is used

Open the site and press any of the download buttons. There is no build step: the repository is `index.html`, `style.css` and `main.js`, served as they are.

## How it works

The whole site is about a thousand lines of hand-written HTML, CSS and JavaScript with no framework and no bundler.

- Page: `index.html`, 270 lines, with the SVG drawings inline
- Styles: `style.css`, 632 lines: a paper-coloured background with a dot pattern, an orange accent, a blurred glass navigation bar, and breakpoints at 1024, 768 and 480 pixels
- Motion: `main.js`, 100 lines, using GSAP 3.12 and its ScrollTrigger plugin, both loaded from a CDN
- Type: Gloria Hallelujah for headings and Quicksand for body text, from Google Fonts
- Hosting: Vercel

## Where it stands

Six commits. The page was built on 14 January 2026, the download links were pointed at the GitHub release on 31 January 2026, the day GhostSync v1.0.0 came out, and a link in the footer was updated on 9 September 2026.

The copy is promotional and written for laughs, so treat it as an advert and read the GhostSync page for what the app really does.

## Links

- [Website](https://ghost-sync-web.vercel.app)
- [GhostSync](https://github.com/vasu-devs/GhostSync)
