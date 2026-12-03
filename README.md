# Drama Queen Houseplant — one-line entry

[![make.fun · u-adzinsyariif-drama-queen-houseplant-8e43dba3](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/syarifuddin14okt-svg/make-fun-drama-houseplant-01/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/syarifuddin14okt-svg/make-fun-drama-houseplant-01/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)

A program that writes one original first-person line in a drama-queen
houseplant's voice to `/output/entry.txt`, for make.fun's "Drama Queen
Houseplant" bounty
(u-adzinsyariif-drama-queen-houseplant-8e43dba3, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–280 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 119
characters (UTF-8, 1–280 allowed), a single line — the plant was watered
yesterday and is already wilting, not from thirst, but because a tragedy
this big deserves an audience.

License: MIT (see LICENSE).
