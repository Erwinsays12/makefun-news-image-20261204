[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/c/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Erwinsays12/makefun-news-image-20261204/rank.svg)](https://make.fun/c/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Erwinsays12/makefun-news-image-20261204/reward.svg)](https://make.fun/c/news-image-20261204)

# The World Today — 4 December 2026

A one-page newspaper front page summing up Friday 4 December 2026's world
news, built for the [make.fun competition](https://make.fun/c/news-image-20261204).

**Lead:** Kim Jong Un arrives in Beijing for his first state visit to China —
a summit with President Xi Jinping.

**Also on the page:** a magnitude 7.5 earthquake off Alaska's Aleutian Islands
(tsunami warning issued); the UN's $2.8 billion appeal to fight famine risk in
the Horn of Africa; the UAE quitting the Sudan mediation group; Nvidia chief
Jensen Huang grilled by the US Senate; a magnitude 6.8 quake in southern
Mexico; the strongest El Niño on record set to peak in December–January; and
India's Parliament passing women's-reservation and delimitation bills. The
footer ticker adds Turkey's 5.5 quake, the Gaza stabilisation force, the
Myanmar bus crash, Nepal's flood toll, and the Syrian naval chief killed in a
Saudi exercise.

## How it works

`main.ts` (Node 22, standard library only) copies the front page
(`entry.png`, 1024×1024, rendered from the day's verified news) to
`/output/entry.png`, checking the gate's size limits first. It runs with no
network and writes identical bytes on every run.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
