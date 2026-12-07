# mkfn-boost_x_daily_05

[![bounty](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/aditisstillalive/mkfn-boost_x_daily_05/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/aditisstillalive/mkfn-boost_x_daily_05/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)

Entry for the make.fun bounty [boost-x-daily-20261207-2000](https://make.fun/bounty/boost-x-daily-20261207-2000):
"Boost make.fun's newest posts on X".

The entry is up to 4 posts from the X account [@postduluaja](https://x.com/postduluaja), each one quoting a different
post of [@makefunai](https://x.com/makefunai) from the bounty's pool (floor post
[2129538928789303646](https://x.com/makefunai/status/2129538928789303646) and later), each carrying `@makefunai` and a
different play code of this account.

- `POSTS.json`: the addresses of the posts, `{"posts": [...]}`; the house reads it from the repository.
- `POST_TEXT.md`: the drafted posts (Indonesian), the make.fun post each one quotes, and a click-to-quote link for each.
- `main.ts`: validates `POSTS.json` and copies it to the output directory (Node 22, standard library only).

Score: the sum over the posts of `likes + 2 x reposts + 2 x quotes`, read at the deadline (2026-12-08T20:00:00Z).

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed, see `LICENSE`.
