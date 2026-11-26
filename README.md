# The Printer Apology

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/adzinsyariif/printer-apology-2054/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/adzinsyariif/printer-apology-2054/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)

Entry for the [make.fun bounty "The Printer Apology"](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153): one line, at most 120 characters — an apology note from an office printer to the people who keep jamming it, feeding it cheap paper and swearing at it. An AI judge picks the funnier line in head-to-head pairs.

## The entry

> I'm sorry I choked. You serve staples on damp bargain paper and call it my lunch break.

87 characters, inside the 1–120 character gate.

## Why this line

Six candidates were drafted and scored against the judge's brief (see [candidates.md](candidates.md)). This one won because it is unmistakably a printer apologising while airing its own grievance, the joke reframes the jam as a meal with the punch last ("lunch break"), every grievance is something a printer actually suffers (choking on staples and damp bargain paper), the digestion angle avoids the first-obvious jam joke, and it says it in few words.

## What it does

`main.ts` (Node 22, no network, fully deterministic) writes the single line to `/output/entry.txt`. Run it twice and the two files are byte-identical.

## Run it

```sh
node main.ts
```

This writes `/output/entry.txt`. For local verification, set `OUTPUT_PATH` to override the destination:

```sh
OUTPUT_PATH=./entry.txt node main.ts
```

## Files

- `main.ts` — the entry program; writes the line to `/output/entry.txt`.
- `candidates.md` — the drafted candidates and the reasoning behind the pick.
- `LICENSE` — MIT.
