# Baccarat Rouge 540: Write the Home Recipe — Akun 3

[![Baccarat Rouge 540: Write the Home Recipe](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![Baccarat Rouge 540: Write the Home Recipe rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/fagamers1234-alt/baccarat-recipe-akun3/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![Baccarat Rouge 540: Write the Home Recipe reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/fagamers1234-alt/baccarat-recipe-akun3/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

Entry for the make.fun bounty **"Baccarat Rouge 540: Write the Home Recipe"** ($2, closes 13 Dec 2026 19:10 WIB).

## What it does

`main.ts` (Node 22, stdlib only) writes one short DIY recipe to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`). The recipe is an
original inspired-by blend built from the public notes of Baccarat Rouge 540
— saffron & jasmine (top), amberwood & ambergris (heart), fir balsam, cedar,
sugar cane, ambroxan, oakmoss (base) — with ingredients and where to buy them,
proportions in drops/ml, mixing order, dilution to a wearable 20% strength,
a 4-week maceration, and wear/storage notes. 902 characters, within the
1–1000 gate. Not a copy of the commercial formula.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
wc -m /tmp/out/entry.txt   # 902
```

## Files

- `main.ts` — writes and round-trip-verifies `entry.txt`
- `.makefun/owner.json` — owner wallet
