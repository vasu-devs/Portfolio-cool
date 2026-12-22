# Dry Run Visualised

Step backwards through Python or C++ and see which array cells changed

Learning · Public source · 2026

## What it is

Visual DSA draws your data structures as you step through a Python or C++ program in the browser. You can rewind to the line where an array cell changed and see which index pointed to it.

The program runs once. Each step saves a JSON snapshot of the line number, variables and output so far. Moving the slider replays those snapshots.

## What it does

- **Follow an index.** Pointers mark array indices and highlights show which cells changed since the last step.
- **Control playback.** Step in either direction, jump with the slider or play at 1x to 25x.
- **Change perspective.** Switch between 2D and 3D, expand either view or orbit and zoom the 3D scene.
- **Recognise shapes.** Number lists become arrays or bars, nested lists become grids and adjacency dictionaries become graphs.
- **Follow Python objects.** A `next` field identifies a linked list. Paired `left` and `right` fields identify a tree.
- **Inspect a step.** Read variables alongside printed output. The 2D view also shows the current line.
- **Start with an example.** Choose from 38 Python and 19 C++ templates covering topics such as sorting, searching and dynamic programming.
- **Choose a runtime.** Python runs in the page. C++ source goes to the public Compiler Explorer service for compilation and execution.

## Run it

Run locally with Node.js 20.9 or later. No environment variables are required.

1. Choose Python or C++.
2. Select a template or write a program.
3. Press Run and drag the slider through the trace.

From source

```
git clone https://github.com/vasu-devs/DryRunVisualised.git
cd DryRunVisualised
npm install
npm run dev          # http://localhost:3000
```

## Under the hood

Python records steps through a tracing hook. For C++, the visualiser inserts a print statement after each statement it traces.

- Python tracer: `instrumentors/python.ts` uses `sys.settrace`, detects cycles and clamps numbers to ±10⁹.
- Python runtime: Pyodide 0.25.1 from jsDelivr
- C++ tracer: `instrumentors/cpp.ts` tracks declarations and writes `__TRACE__` records to `cerr`.
- C++ runtime: A Next.js route sends the rewritten source to Godbolt for GCC 14.1.
- Parser: `traceParser.ts` collects steps and converts trees to graphs.
- View selection: `vizDetector.ts` selects a variable and a search, array, grid or graph view.
- Playback: Zustand stores the trace, position, play state and speed.
- 2D: SVG and DOM components with force-directed graph layout
- 3D: Three.js via React Three Fiber and Drei
- Interface: Next.js 16, React 19, Tailwind CSS 4 and Monaco

Tools and techniques · Next.js, TypeScript, Three.js, React, WebAssembly, Pyodide

## What changed

- [2026-02-27 · Early application structure](https://github.com/vasu-devs/DryRunVisualised/commit/01db8a4025766dca5ec44cf38fcbb8096d386ec6)
- [2026-02-28 · Editor and trace view](https://github.com/vasu-devs/DryRunVisualised/commit/9e2af7895ece18b5fd4de3c2dd9c09276123d88a)

## Where it stands

30 commits between 17 and 28 February 2026 and one in September. No releases or automated tests. MIT licence added on 22 December 2026.

Python traces stop at 1,000 steps. C++ tracing covers statements in `main()` with selected scalar and vector types. It skips linked lists and trees. There are no C++ graph templates.

## Links

- [Try it](https://vdsa.siddhvasudev.com)
- [Source · DryRunVisualised · MIT](https://github.com/vasu-devs/DryRunVisualised)
- [Reviewed revision · b9ea91ee](https://github.com/vasu-devs/DryRunVisualised/commit/b9ea91eea8c0f851238fcb2a46a443f6fa571c10)
