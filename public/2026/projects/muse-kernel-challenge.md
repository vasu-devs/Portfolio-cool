# Muse kernel challenge

Experiments with attention and inference kernels

AI · Local work · 2026

## What it is

These are my kernels for the Muse Spark Open Kernel Challenge: hand-written GPU code for one layer of a large language model's decoder, each timed against the baseline kernel the challenge supplies. The target is GPU execution time on an H200 when a captured CUDA graph is replayed with a cold L2 cache, not Python import or compile time.

The folder covers five problems: gated attention, dense projections, routed experts, the whole decoder layer and a prefill layer. Each has a submission file and a written report of every experiment, including the ones that lost.

## What it does

- **One file per problem.** Each submission is a single Python file that compiles its CUDA source when it loads, through PyTorch's inline extension loader, with Triton and PyTorch paths beside it.
- **Kernels written for Hopper.** The CUDA uses the H200's `wgmma` tensor-core instructions, TMA bulk copies, `mbarrier` rings between a producer warp and consumer warps, and programmatic dependent launch between kernels.
- **Quantised weights stay quantised.** The routed-expert kernels repack the 4-bit NVFP4 weights losslessly once, before timing, and decode them in registers inside the kernel.
- **Checked under three assemblers.** A compile script builds each kernel with three versions of the assembler and reads the output for register spills and serialised `wgmma` instructions, after one version broke a kernel the others accepted.
- **Correct here, timed there.** The laptop's RTX 4060 only proves correctness against the reference. Timing comes from check runs on the judge, where a sweep at import time prints one line per variant.
- **A receipt for every promotion.** A change becomes the default only with a receipt: file hashes, the judge run, paired timings against the previous file and the count of wins. A guard script checks the attention entry points still match the validated hash.
- **One agent per problem.** The work was split between coding agents, one per problem, under a shared brief: write only in your own folder, log every check you spend, and leave scored submissions to the lead.
- **Losses written up.** Each report lists what was closed and why. A purpose-built projection kernel never beat cuBLAS in three checks; fused and dynamically scheduled expert kernels never beat the selected one across nine.

## How it is used

The challenge's command-line tool sends a file to the judge. A check run is the full test and timing run kept off the board; a submit is the same run, scored. Both have a daily limit.

```
python3 -B attention/verify_selection.py   # offline: entry points match the validated hash
okc problems --json                        # today's remaining checks and scored runs
okc check submission.py                    # tests, then timing, kept off the board
okc submit submission.py                   # the same run, on the board
```

A passing run returns each shape's time against the baseline, a speedup with a 95% interval, and a profile of where the time went.

## Under the hood

Every problem folder holds the challenge's own task description, reference and checks, the candidate kernels, the check-run files and a report. The whole-layer entry is assembled from the attention, projection and expert pieces by a build script.

- Entry points: `attention/submission.py`, `proj/submission.py`, `moe2/submission.py`, `layer/submission.py`, `prefill/submission.py`
- Kernels: CUDA C++ built at load with `torch.utils.cpp_extension.load_inline`, plus Triton
- Layer build: `build_layer.py` combines the attention, expert and projection sources into one file
- Assembler screen: `compile_sm90a.py` and `check_sass.py`, run against three `ptxas` versions
- Judge benchmarking: `make_bench.py` and `bench_tail.py` add an import-time sweep that times variants and the baseline in one process
- Receipts: `promotion.json` beside each promoted change, and a `REPORT.md` in every experiment folder

Tools and techniques · CUDA, Triton, C++, Python, PyTorch, GPU Programming

## Measured

- 2.21x: gated attention decode, best scored run
- 1.43x: dense projections, scored run of 26 October
- 2.02x: routed experts, a check run on 30 October, kept off the board
- 1.84x: whole decoder layer, scored run of 30 October
- 1.42x: prefill layer, scored run of 26 October, on its own board

Speedup over the challenge's baseline kernel, measured by its judge on one H200. Each shape is replayed as a CUDA graph with a cold L2 cache, in the same run as the baseline, and a problem's figure is the geometric mean over its loads. These are the best runs the project's reports record, from 24 to 30 October 2026. Differences of a few percent are inside run-to-run noise.

## Where it stands

The work is dated 23 to 30 October 2026. No final standing is on file, so none is given here. The 1.84x decoder file is kept beside the default entry, which is still the earlier selection. The attention default was last changed for correctness, after a reproduced shared-memory write race, with no speed claimed for it.

A patch that carries the kernels into a serving engine was prepared and never validated natively, so nothing here says how they perform in serving. The laptop GPU cannot run the Hopper-only paths at all, so every timing depends on the judge's hardware.

## Availability

The source is not public.
