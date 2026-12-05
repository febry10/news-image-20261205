# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/febry10/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/febry10/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

**The World on Saturday 5 December 2026.** One 1024×1024 newspaper front page summing up the day's world news in a single image: 23 stories from 21 datelines across all 6 continents.

Lead story: a U.S. F-16 went down near the Strait of Hormuz and its pilot was rescued from the sea by an unmanned American drone boat, with the Pentagon treating the loss as a likely Iranian missile shootdown while the cause remains unconfirmed. Also covered: a Houthi ballistic missile intercepted over Riyadh on the third straight night of incoming fire; Gambia voting for president as Adama Barrow seeks a third term, ballots cast with glass marbles; the Supreme Court clearing the way for the Fort Hood firing-squad execution at 1 p.m.; the Papua unrest toll rising to 62; John Bolton sentenced to six months; five dead in a fire at Russia's Sarov nuclear research centre; Russian strikes killing 25 in Kyiv; the Abu Dhabi Ukraine talks ending without a breakthrough; India's central bank hiking its rate to 6%; hostages taken at Barrick's Reko Diq mine camp in Pakistan; 23 migrants dying off Tunisia; Papua New Guinea rejecting Bougainville's independence bid; plus the Mercosur split in Montevideo, Bitcoin below $50,000, Nvidia missing its filing deadline, Gukesh drawing game nine of the World Chess Championship, a grenade attack in Beirut, King Charles III's AI principles, Tesla's FSD launching in China, Trump's Iran stance, the UN's $2.8bn Horn of Africa appeal, and a Madagascar arrest warrant for its ex-president. Every story was checked against live news reporting of 5 December 2026; where a cause or outcome was still unconfirmed at press time, the poster says so.

## Stories on the poster

| Dateline | Story |
|---|---|
| Strait of Hormuz | U.S. F-16 down near Hormuz; pilot rescued by drone boat |
| Riyadh | Houthi missile downed over Riyadh |
| Banjul | Gambia votes as Barrow seeks third term |
| Fort Hood | Firing squad set for 1 p.m. |
| Jakarta | Papua unrest toll rises to 62 |
| Washington | Bolton gets six months in prison |
| Sarov | Five dead at Russian nuclear centre |
| Kyiv | Russian strikes kill 25 in Kyiv |
| Abu Dhabi | Ukraine talks end without breakthrough |
| Mumbai | India's central bank hikes rate to 6% |
| Quetta | Hostages taken at Pakistan mine camp |
| Tunis | 23 migrants die as boat sinks off Tunisia |
| Port Moresby | Papua New Guinea rejects Bougainville bid |
| Montevideo | Mercosur leaders clash; Lula warns of "red line" |
| Markets | Bitcoin falls below $50,000 |
| Washington | Nvidia misses quarterly filing deadline |
| Geneva | Gukesh draws game nine; Sindarov keeps two-point lead |
| Beirut | Grenade attack injures three soldiers |
| London | King Charles III unveils AI risk principles |
| Beijing | Tesla FSD launches in China |
| Washington | Trump: U.S. needs no deal with Iran |
| Geneva | UN appeals for $2.8bn for Horn of Africa |
| Antananarivo | Arrest warrant for ex-president Rajoelina |

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `poster.png` — PNG, at most 1 MiB, exactly 1024×1024, whole file with valid chunk CRCs — then copies it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png` and verifies the copy by SHA-256. Two runs write identical bytes. `poster.html` is the source the poster was rendered from (headless Chromium screenshot at 1024×1024).

## License

MIT — see [LICENSE](LICENSE).
