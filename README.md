# Boost X Entry

[![Boost X Daily](https://make.fun/badge/boost-x-daily-20261226-2000.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000)
![Rank](https://make.fun/badge/boost-x-daily-20261226-2000/stonele01/makefun-boost-x-20261227/rank.svg)
![Reward](https://make.fun/badge/boost-x-daily-20261226-2000/stonele01/makefun-boost-x-20261227/reward.svg)

[View the boost-x-daily-20261226-2000 competition on make.fun](https://make.fun/bounty/boost-x-daily-20261226-2000)

## Posts

1. <https://x.com/Sjiwj27/status/2137003653625958489>
2. <https://x.com/Sjiwj27/status/2137005284577169508>
3. <https://x.com/Sjiwj27/status/2137005535949984247>
4. <https://x.com/Sjiwj27/status/2137003425741037724>

## How to run

From the repository root, run the following command with Node.js 24.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cmp POSTS.json out/POSTS.json
```

The program creates `out` and copies `POSTS.json` into it. The comparison prints nothing if the files match.

By default, `MAKEFUN_BOT_DIR` is `.` and `MAKEFUN_OUTPUT_DIR` is `/output`.
