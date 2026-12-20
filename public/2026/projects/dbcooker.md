# DBCooker

A redraw of a published SQLite benchmark

Tools · Research note · 2026

## What it is

This is one chart, not a project of mine. DBCooker is a research system that uses an LLM to write new built-in functions for database engines, described in a paper by Wei Zhou and co-authors. The chart redraws a single result from that paper's Figure 3.

It has two rows of 25 blocks, one block for each SQLite function in the paper's real-world test. A block is filled when the generated function compiled and passed its tests. The top row is DBCooker and the bottom row is the general coding agent the paper compares it with, both running on the same model. The paper gives 88% for DBCooker and 60% for the other agent.

## Where it stands

One small HTML figure, made on 14 December 2026. Those figures are the paper's. I did not run the benchmark, and there is no benchmark code, data or run of my own on file.

## Links

- [The paper](https://arxiv.org/abs/2612.13739)
