# GitArt

Draw with Git contribution history

Creative · Public source · 2026

## What it is

GitArt Studio is a web app for drawing on your GitHub contribution graph. You paint a 52 by 7 grid, and it hands you a zip of a Git repository whose commit dates reproduce the drawing on your profile once you push it.

The repository is assembled in the browser with isomorphic-git on an in-memory filesystem. The commits carry your own email, and you push the result yourself to a new, empty repository.

## What it does

- **Paint by hand.** A brush with levels 0 to 4 and an eraser; click and drag to paint. Each level becomes a number of commits on that day: 0, 1, 5, 10 or 20.
- **Images to pixels.** Drop in an image and it is scaled down to the grid in two steps, converted to lightness and cut into five levels, with optional Floyd-Steinberg dithering. Fit, brightness, contrast, threshold and invert are adjustable.
- **Text.** Type a phrase and it is drawn with a browser font at ten times the grid size, then scaled down. Font, weight, size, letter spacing, offset and alignment are adjustable.
- **Shapes and emoji.** Stamp one of eight shapes (circle, square, triangle, diamond, star, heart, plus, x) or an emoji onto the grid.
- **102 templates.** A Discover tab lists ready-made designs such as Pac-Man Chase, Space Invader, QR Code, Matrix Rain and City Skyline. Open one in the studio to edit it, or download it as it is.
- **Pick the year.** Target any year from 2022 to 2027. The first column is anchored to the first Sunday of that year, and the grid covers the 364 days from there.
- **Export a picture.** Save the grid as SVG, PNG or JPEG in the current theme: Classic Green, Halloween Orange or Neon Purple. Themes change the preview only, not the commits.

## Run it

Use the live site, or run it yourself with `npm install` and `npm run dev`, then open `http://localhost:3000`. The README recommends Node 20 or newer.

1. Draw on the grid, or start from an image, some text or a template.
2. Choose the target year and enter an email address that is verified on your GitHub account. GitHub only counts commits whose author email matches.
3. Press Download to get `heatmap-art.zip`. Unzip it and push it to a brand-new, empty repository with the commands below.

Push the result

```
git remote add origin <YOUR_NEW_REPO_URL>
git branch -M main
git push -u origin main
```

The zip carries its own history, so there is nothing to merge with: do not push it into an existing repository.

## Under the hood

Every tool writes to the same structure: an array of 364 numbers from 0 to 4, stored column by column (`grid[col * 7 + row]`), one column per week.

On download, `generateHeatmapRepo()` creates a memfs volume, runs `git.init`, stages one README file, then makes the commits for each painted day. Author and committer time are set to noon UTC on that date, one second apart. Only the first commit adds a file; the rest record the same tree. The whole folder, `.git` included, is then zipped with JSZip.

- App: Next.js 16, React 19, TypeScript and Tailwind CSS 4; `src/app/page.tsx` is one client component holding the Studio and Discover tabs
- Git engine: `src/lib/gitEngine.ts`: isomorphic-git, memfs and JSZip
- Image: `imageProcessor.ts`: canvas resize, luminance in linear light, tone controls, error-diffusion dithering
- Text and shapes: `dynamicTextEngine.ts` and `shapeEngine.ts`: drawn on a canvas, then sampled down to 52 by 7
- Templates: `templates.ts`: 102 entries, each built by a function that returns a 364-cell grid
- Picture export: `gridExporter.ts`: SVG, PNG and JPEG
- Analytics: `@vercel/analytics`, loaded in `layout.tsx`

Tools and techniques · Next.js, React, TypeScript, Git, isomorphic-git, Git Internals

## What changed

- [2026-04-14 · Stamp tools](https://github.com/vasu-devs/GitArt/commit/3a530a5a2cbe1b12df3aa129b0a104635e0e5ee0)
- [2026-04-14 · Image resizing and dithering](https://github.com/vasu-devs/GitArt/commit/dd7e34cf935c3a6aace61987576f8de2ed87ef62)
- [2026-04-14 · File export](https://github.com/vasu-devs/GitArt/commit/feb2cfe6c053bf29b3c5880d506884501925eb5a)
- [2026-04-14 · Text sampling fix](https://github.com/vasu-devs/GitArt/commit/02a2815a444cea8e5ed77f4bdfaac6a26d3184e7)

## How a drawing becomes a repository

The browser builds a Git repository in a virtual filesystem. A dark square in the drawing translates into more commits for a particular day. The exported repository is the useful inspection point. You can examine its history before deciding whether to push it.

## Where it stands

No releases. The README says MIT, but the repository has no licence file. 23 commits, all on 13 and 14 April 2026.

The README disagrees with the code in places: it lists 30+ templates and a bitmap font file, while the code has 102 templates and draws text with browser fonts. It also says the app has no analytics, and the layout loads Vercel Analytics.

## Links

- [Live site](https://git-art-iota.vercel.app)
- [Source · GitArt](https://github.com/vasu-devs/GitArt)
- [Reviewed revision · 02a2815a](https://github.com/vasu-devs/GitArt/commit/02a2815a444cea8e5ed77f4bdfaac6a26d3184e7)
