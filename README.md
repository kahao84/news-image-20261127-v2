[![make.fun bounty](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/kahao84/news-image-20261127-v2/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/kahao84/news-image-20261127-v2/reward.svg)](https://make.fun/bounty/news-image-20261127)

# The World in One Image — 27 November 2026 (v2, dense edition)

Sum up Friday 27 November 2026's world news in one 1024×1024 image:
34 stories — a storm-wrecked Thanksgiving hero, six story cards, a
North Korea banner, a dot world map marking where it happened, a
timeline of the day, and 26 more one-line stories from New York to
Wellington. Every story was verified against reporting dated
27 November 2026.

Bounty: https://make.fun/bounty/news-image-20261127

## What's inside

- `entry.b64` — the finished front page (1024×1024 PNG), as single-line
  base64: the upload path takes UTF-8 text only, so the PNG travels as
  base64 and is rebuilt by `main.ts`.
- `main.ts` — the entry point: decodes `entry.b64` and writes
  `/output/entry.png`, byte for byte. Deterministic, no network, no clock.
- `LICENSE` — MIT.

## Run it locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/entry.png` is the submitted image.
