# Sell Ice to a Penguin in One Line

[![Bounty](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/yovmiar19/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-entry/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/yovmiar19/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-entry/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

Entry for the make.fun bounty **"Sell Ice to a Penguin in One Line"** — one line of at most 199 characters that sells ice to a penguin.

## The entry

> Every guy here proposes with a pebble, Kevin. Hand her a 40-carat rock of crystal-clear ice — by the time it melts, she's already sitting on your egg.

(150 characters.)

## How it works

`main.ts` is a small, deterministic Node 22 program. It writes the entry line exactly — no trailing newline, no extra text — to `/output/entry.txt`, byte-identical on every run. A guard refuses to write anything unless the line is 1–199 characters and not only whitespace.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
