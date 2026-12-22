# InfoVis

Practise algorithms with visual traces, C++ and oral exam questions

Learning · Public source · 2026

## What it is

InfoVis is a study site for a competitive coding course: six units, each with animated visualisers, C++ code, revision notes and viva questions. In the code the project is named `algo-visualizer`.

## What it does

- **Six units.** Complexity analysis, primality testing, recursion and backtracking, basic dynamic programming, advanced DP and sorting.
- **Four tabs per topic.** Visualizer, C++ Code with a copy button, Revision Notes and Viva Q&A.
- **18 visualisers.** Sieve of Eratosthenes, N-Queens, water overflow, next happy number, sum string, Fibonacci with memoisation and tabulation, tiling, 0/1 knapsack, LCS, LIS, edit distance, box stacking, binomial coefficients, balanced partition, sorting, sort by frequency, minimum unsorted subarray and pairs with difference K.
- **You set the input.** The sieve takes a limit of up to 100, and N-Queens takes a board size (4, 5, 6 or 8) and a speed. Both have Start and Reset buttons.

## Run it

Open the live site, or run the Vite app yourself with Node.js installed.

From the repository root

```
npm install
npm run dev
```

## Under the hood

One shared component, `StudyHub.tsx`, renders the topic list and the four tabs. A unit page passes it either a single topic or a list of them, and each topic carries its own visualiser, code, notes and questions.

- App: React 19, TypeScript, Vite 7 and Tailwind CSS 4
- Routing: react-router-dom, one route per unit
- Visualisers: 18 React components in `src/visualizers`
- Motion and icons: framer-motion and lucide-react

Languages in the public source · TypeScript, CSS, JavaScript

## Where it stands

Two commits, on 7 and 8 January 2026. No releases. An MIT licence followed on 22 December 2026. The README is still the stock Vite template, so this page is drawn from the code alone.

Unfinished parts are visible in the code. The sorting visualiser runs bubble sort only; quick sort and merge sort are marked as coming soon. Three of the four primality topics (Mansi and Her Series, Sieve of Atkin, Fermat) have code and notes but no visualiser. Unit I shows a complexity chart with no controls. The two buttons on the home page do nothing, and the home page mentions graph theory, which no unit covers.

## Links

- [Live site](https://info-vis-ten.vercel.app)
- [Source · InfoVis · MIT](https://github.com/vasu-devs/InfoVis)
- [Reviewed revision · 94f0eb7e](https://github.com/vasu-devs/InfoVis/commit/94f0eb7e6a5a1b36bff375e3fae9cbd381dc8d0c)
