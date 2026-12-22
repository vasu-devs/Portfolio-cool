# Muse kernel challenge

How five decoder kernels fared against the Muse challenge baseline on an H200

AI · Local work · 2026

## What it is

For the Muse Spark Open Kernel Challenge, I wrote GPU kernels to speed up a language model’s decoder layer on an H200. One assembler version broke a kernel that others accepted, so a compile script checks kernels under three versions.

The judge times GPU execution during CUDA graph replay with a cold L2 cache. Import and compilation time stay outside the measurement.

## What it does

- **Package a submission.** Each problem gets a single Python entry point. PyTorch compiles inline CUDA at load time alongside Triton and PyTorch paths.
- **Use Hopper instructions.** The kernels combine `wgmma` tensor operations, TMA bulk copies and `mbarrier` rings between producer and consumer warps. Programmatic dependent launch coordinates kernels.
- **Keep weights compact.** Routed experts repack 4-bit NVFP4 weights losslessly before timing. They decode weights in registers during execution.
- **Inspect assembly.** Checks look for register spills and serialised `wgmma` instructions across assembler versions.
- **Compare variants.** An import-time sweep times candidates and the baseline in the same judge process. The laptop checks correctness against the reference.
- **Choose a default.** Each promotion records hashes, the judge run, paired timings and wins against the previous selection. A guard checks the attention entry points against the validated hash.
- **Split the work.** Coding agents each owned a problem directory and logged every check. The brief reserved scored submissions for the lead.
- **Keep the losses.** A custom projection kernel failed to beat cuBLAS in three checks. Across nine checks, fused and dynamically scheduled expert kernels never beat the selection.

## How it is used

Both commands run the full tests and timings under daily limits. A check stays off the board. A submission counts towards the score.

```
python3 -B attention/verify_selection.py   # verify hashes
okc problems --json                        # daily limits
okc check submission.py                    # unscored
okc submit submission.py                   # scored
```

A passing run returns timings by shape, speedup with a 95% interval and a profile of execution time.

## Under the hood

The whole-layer submission combines attention, dense projection and routed-expert code. Prefill has a separate leaderboard.

- Entries: `attention/submission.py`, `proj/submission.py`, `moe2/submission.py`, `layer/submission.py`, `prefill/submission.py`
- Compilation: CUDA C++ through `torch.utils.cpp_extension.load_inline`, plus Triton
- Layer build: `build_layer.py` combines sources. `compile_sm90a.py` and `check_sass.py` check three `ptxas` versions.
- Timing: `make_bench.py` and `bench_tail.py` add the sweep.
- Selection: `promotion.json` records each promoted change. Each experiment includes a `REPORT.md`.

Tools and techniques · CUDA, Triton, C++, Python, PyTorch, GPU Programming

## Measured

- 2.21x: gated attention decode, best scored run
- 1.43x: dense projections, scored run of 26 October
- 2.02x: routed experts, a check run on 30 October, kept off the board
- 1.84x: whole decoder layer, scored run of 30 October
- 1.42x: prefill layer, scored run of 26 October, on its own board

Best recorded judge runs from 24 to 30 October 2026 on one H200. Each speedup is the geometric mean across loads against the same-run baseline. Differences of a few per cent fall within run-to-run noise.

## Where it stands

Work ran from 23 to 30 October 2026. Final standing is unknown. The 1.84x decoder entry sits alongside an earlier default. A reproduced shared-memory write race prompted the last attention change. No speedup is claimed for that correction.

The RTX 4060 can’t run Hopper-only paths. All timings depend on the judge. A serving-engine patch was prepared without native validation, so serving performance remains unknown.

## Availability

The source is not public.
