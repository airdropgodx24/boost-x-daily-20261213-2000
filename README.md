# Four Quotes, Four Builders — boosting @makefunai's newest posts

[![make.fun bounty](https://img.shields.io/badge/make.fun-boost--x--daily--20261213--2000-blue)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261213-2000)
(window Sun 13 Dec 2026 21:00 WAT to Mon 14 Dec 2026 21:00 WAT).

The entry is four public quote posts on X, each answering a different
@makefunai pool post at or after the floor post
2130763312912814529, each written in its own words and carrying
make.fun, the @makefunai tag, and a distinct play code. Each quoted
make.fun post is also liked from the same account.

## Layout

- `POSTS.json` — the addresses of the four quote posts, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.
  It holds an empty placeholder until the posts are live.
- `main.ts` — Node 22, standard library only, no network. It validates
  the shape of `POSTS.json` and copies it unchanged into the output
  directory, so repeated runs write identical bytes.
- `LICENSE` — MIT.

## Run

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Scoring is done by make.fun from the live posts themselves:
likes plus twice reposts plus twice quotes, summed over the four posts.
