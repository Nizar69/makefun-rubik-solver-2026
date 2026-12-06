# Rubik's Cube Solver — bounded two-phase search

[![Competition](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206) [![Rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/Nizar69/makefun-rubik-solver-2026/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206) [![Reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/Nizar69/makefun-rubik-solver-2026/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)

Solver for the [make.fun 6 December 2026 Rubik's Cube bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206). It uses a deterministic Kociemba-style two-phase coordinate search and runtime-generated tables. Search work is node-bounded rather than time-bounded; it first obtains a legal fallback solution and then tries to improve it within a fixed node budget. The executable uses only Node's standard library and committed source files.

## Run

```sh
node main.ts
```

The program reads each `/input/<id>/cube.txt` and writes a space-separated half-turn-metric solution to `/output/<id>/solution.txt`.

## Attribution and license

MIT; see [LICENSE](LICENSE) and [NOTICE](NOTICE). The implementation is derived from cubejs 1.3.2, with deterministic bounded search behavior adapted for this harness.
