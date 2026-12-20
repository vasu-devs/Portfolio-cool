# Dry Run Visualised

Step through algorithms visually

Learning · Public source · 2026

## What it is

Visual DSA is an algorithm visualiser. You write Python or C++ in the browser, press Run, and step through the program line by line while its arrays, grids, linked lists, trees and graphs are drawn in 2D or 3D, with every variable's value shown at each step.

It is for people learning data structures and algorithms. Python runs inside the browser itself; C++ is compiled and run through the public Compiler Explorer service.

## What it does

- **Step through any run.** Play, pause, step forwards and backwards, drag a slider to any step, and choose a speed from 1x to 25x.
- **Two views of one trace.** Switch between a 2D view and a 3D scene you can orbit, zoom and drag things around in. Either can be expanded to fill the window.
- **Structures it recognises.** Lists of numbers become arrays or bars, lists of lists become grids, adjacency-list dictionaries become graphs, and Python objects with a `next` field or `left` and `right` fields become linked lists and trees. Everything else is shown as a labelled value.
- **57 ready-made templates.** 38 in Python and 19 in C++, grouped under searching, sorting, two pointer, dynamic programming, graphs, backtracking, linked lists, stacks and queues, and maths.
- **Shows what changed.** Cells that changed since the previous step are highlighted, and index variables are drawn as pointers on the array they index.
- **Variables and output.** A panel lists every variable at the current step, the program's printed output is shown beside it, and the 2D view names the line being executed.
- **Python in the browser.** Python is traced with `sys.settrace` and run by Pyodide in the page, so it needs no server.
- **C++ through Compiler Explorer.** C++ is rewritten to print a trace line after each statement in `main()`, then compiled with GCC 14.1 and run by the Godbolt API.

## Run it

Use the live demo below, or run it locally with Node.js 20.9 or newer. No environment variables are needed.

1. Open the visualiser and choose Python or C++.
2. Pick a template or write your own code.
3. Press Run, then use the slider and step buttons, and switch between 2D and 3D.

From source

```
git clone https://github.com/vasu-devs/DryRunVisualised.git
cd DryRunVisualised
npm install
npm run dev          # http://localhost:3000
```

## Under the hood

Running a program produces a trace: one JSON snapshot per executed line, holding the line number, the variables and the output so far. The interface never runs your code again; it only plays that trace back.

- Python tracer: `instrumentors/python.ts` wraps your code in a `sys.settrace` hook that serialises lists, dicts, sets, tuples, linked-list and tree nodes and plain objects, guards against cycles, clamps numbers to ±10⁹ and stops after 1,000 steps
- Python runtime: Pyodide 0.25.1, loaded from jsDelivr
- C++ tracer: `instrumentors/cpp.ts` tracks declarations and injects `cerr` trace lines; it follows `int`, `double`, `float`, `long`, `bool`, `char` and `string` variables, vectors of `int`, `double` and `string`, and 2D `int` vectors
- C++ runtime: a Next.js API route posts the instrumented source to godbolt.org and reads the trace back from the program's output
- Trace parser: `traceParser.ts` collects the `__TRACE__` lines into steps and turns trees into graphs for drawing
- Detector: `vizDetector.ts` picks the main variable and the kind of view: search, array, grid or graph
- Playback: a Zustand store holding the trace, the current step, play state and speed
- 2D view: SVG and DOM components, with a force-directed layout for graphs
- 3D view: Three.js through React Three Fiber and Drei
- Shell: Next.js 16, React 19, Tailwind CSS 4 and the Monaco editor

Tools and techniques · Next.js, TypeScript, Three.js, React, WebAssembly, Pyodide

## What changed

- [2026-02-27 · Early application structure](https://github.com/vasu-devs/DryRunVisualised/commit/01db8a4025766dca5ec44cf38fcbb8096d386ec6)
- [2026-02-28 · Editor and trace view](https://github.com/vasu-devs/DryRunVisualised/commit/9e2af7895ece18b5fd4de3c2dd9c09276123d88a)

## Where it stands

31 commits: 30 between 17 and 28 February 2026 and one in September. No releases. The README says MIT, but the repository has no licence file.

C++ tracing covers statements inside `main()` and the variable types listed above; it has no linked-list or tree support, and none of the C++ templates uses a graph. A Python trace stops after 1,000 steps. The repository also holds an API route that runs Python on the server with a 15-second timeout; the page does not call it. There are no automated tests.

## Source

- [Source · DryRunVisualised](https://github.com/vasu-devs/DryRunVisualised)
- [Reviewed revision · b9ea91ee](https://github.com/vasu-devs/DryRunVisualised/commit/b9ea91eea8c0f851238fcb2a46a443f6fa571c10)
