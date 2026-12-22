# InfoVis

Change the size of an N-Queens board and study the C++ alongside the animation

Learning · Public source · 2026

## What it is

InfoVis pairs algorithm animations with C++ and oral exam practice for competitive coding. In N-Queens, choose a board size and slow down the animation before switching to the code.

## What it does

- **Six units.** Study complexity, primality, recursion and backtracking, basic and advanced dynamic programming, and sorting.
- **Four tabs.** Switch between the visualiser, copyable C++ code, revision notes and viva questions.
- **18 visualisers.** Examples include Fibonacci with memoisation and tabulation, 0/1 knapsack, edit distance, box stacking and balanced partition.
- **Change the input.** Set the Sieve of Eratosthenes limit up to 100 or choose a board size of 4, 5, 6 or 8 for N-Queens. Both have Start and Reset controls.

## Run it

Open the live site or run Vite locally with Node.js.

From the repository root

```
npm install
npm run dev
```

## Under the hood

Each unit passes a topic or list of topics to `StudyHub.tsx`, which renders the same four tabs across the course.

- App: React 19, TypeScript, Vite 7 and Tailwind CSS 4
- Routing: react-router-dom, one route per unit
- Visualisers: 18 React components in `src/visualizers`
- Motion and icons: framer-motion and lucide-react

Languages in the public source · TypeScript, CSS, JavaScript

## Where it stands

Two commits on 7 and 8 January 2026. No releases. MIT licence added on 22 December 2026. Project documentation remains the default Vite template.

Only bubble sort runs. Quick sort and merge sort are marked as coming soon. Mansi and Her Series, Sieve of Atkin and Fermat have code and notes without animations. Unit I has a static chart. Both home page buttons do nothing and no unit covers the advertised graph theory.

## Links

- [Live site](https://info-vis-ten.vercel.app)
- [Source · InfoVis · MIT](https://github.com/vasu-devs/InfoVis)
- [Reviewed revision · 94f0eb7e](https://github.com/vasu-devs/InfoVis/commit/94f0eb7e6a5a1b36bff375e3fae9cbd381dc8d0c)
