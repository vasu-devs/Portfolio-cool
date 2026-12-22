# GitArt

Paint a weekly grid and download a Git history with dates to match

Creative · Public source · 2026

## What it is

GitArt Studio turns a drawing into dated commits for a GitHub contribution graph. Each column covers a week. Each square becomes 0, 1, 5, 10 or 20 commits on that day.

The browser builds the entire Git history in memory. You download a zip and decide when to push it.

## What it does

- **Paint.** Drag a brush across the 52 by 7 grid or erase individual squares.
- **Import an image.** Reduce a picture to five shades with optional Floyd-Steinberg dithering. Adjust fit, brightness, contrast and threshold or invert the image.
- **Set type.** Text starts at ten times grid size. Adjust font, weight, spacing, size, offset and alignment before scaling down.
- **Stamp a shape.** Choose an emoji or one of eight shapes.
- **Browse Discover.** Edit a template such as Matrix Rain or download it unchanged.
- **Choose dates.** The first Sunday of any year from 2022 to 2027 starts a run of 364 days.
- **Export artwork.** Save SVG, PNG or JPEG in Classic Green, Halloween Orange or Neon Purple. Themes leave commit counts unchanged.

## Run it

Use the live site or run `npm install` and `npm run dev` with Node 20 or newer. Open `http://localhost:3000`.

1. Draw or import a design.
2. Pick the year and enter an email verified on GitHub for commit attribution.
3. Download and unzip `heatmap-art.zip`.

Push the result

```
git remote add origin <YOUR_NEW_REPO_URL>
git branch -M main
git push -u origin main
```

Push only to a new, empty repository. The archive has its own history.

## Under the hood

Each tool writes levels 0 to 4 into a 364-cell array at `grid[col * 7 + row]`.

`generateHeatmapRepo()` runs `git.init` in memfs. Only the first commit adds a file. The rest reuse the tree, with timestamps a second apart from noon UTC each painted day. JSZip includes `.git` in the archive.

- App: Next.js 16, React 19, TypeScript and Tailwind CSS 4. One client component holds Studio and Discover.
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

23 commits on 13 and 14 April 2026. No releases. MIT licence added on 22 December 2026.

The published description is out of date on template count, fonts and tracking. The app includes 102 templates, uses browser fonts and loads Vercel Analytics.

## Links

- [Live site](https://git-art-iota.vercel.app)
- [Source · GitArt · MIT](https://github.com/vasu-devs/GitArt)
- [Reviewed revision · 02a2815a](https://github.com/vasu-devs/GitArt/commit/02a2815a444cea8e5ed77f4bdfaac6a26d3184e7)
