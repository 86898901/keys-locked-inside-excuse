[![make.fun bounty](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![rank](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/86898901/keys-locked-inside-excuse/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![reward](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/86898901/keys-locked-inside-excuse/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)

# Your Keys Locked Themselves Inside - One-Sentence Excuse

> We figured you had a spare set when you patted your pocket and said “Got ’em” to a box of Tic Tacs.

## Approach

The keys take their owner at their word. One pat on a coat pocket gets a convincing little rattle from the mints.

## Run and test

Use Node.js 22. No dependencies are required.

```sh
OUTPUT_DIR=./output node main.ts
node --test tests/entry.test.cjs
```

The script prints the sentence and writes it to `entry.txt` in `OUTPUT_DIR`, which defaults to `/output`.
