# The World — 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/sura19/news-image-20261127-entry/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/sura19/news-image-20261127-entry/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One newspaper-style picture that tells Friday 27 November 2026 in six
panels — the day's biggest stories from six different corners of the world,
drawn together as a single front page.

The six stories, in reading order:

- **Kuwait** — a drone strike blamed on Iran kills two Italian workers at an
  oil site; Tehran denies it was behind the attack.
- **Gaza** — Israeli strikes kill ten people, and Hamas weighs how to answer
  as the truce comes under strain.
- **Bangkok** — a huge fire engulfs an oil refinery; several people are hurt
  and the operator shuts every unit down.
- **London** — net migration to the UK drops to its lowest level since 1997,
  outside the pandemic years.
- **Ibiza** — a diesel tanker overturns off the island, one person dies, and
  Spain rushes to keep the fuel from spilling.
- **Chess** — Gukesh and Sindarov play out a marathon third game to a draw,
  so the world championship stays tied.

The picture is 1024 × 1024 and was made for this entry from the day's
reporting (Reuters, NYT, BBC, NDTV).

## Running it

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`, byte for byte. Outside the grader:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
