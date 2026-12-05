# Rapid BTC Call

[![Rapid BTC Call](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/nonicon/rapid-btc-call/rank.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/nonicon/rapid-btc-call/reward.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)

One tight, committed line calling where the Bitcoin price goes next, after the drop below $46,000 — entered in the [Rapid BTC Call Sprint](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8) on make.fun.

## The call

> Bitcoin breaks $44,000 and slides to $40,000 this week: the $42,000 flush liquidated $3.6B of leverage, and quantum fears leave no real bid underneath.

## Why this call

Researched against the live market on 5 December 2026 (~01:05 UTC):

- Bitcoin traded around $44,000–$45,300 after an intraday flush to $42,000 — its lowest since February 2024 — down roughly 15% in 24 hours and 19% in a week.
- The trigger was a security scare, not a macro shock: US government agencies (NSA and CISA) warned of a faster shift to post-quantum cryptography, putting quantum-security fears at the heart of Bitcoin's base layer.
- The flush liquidated $3.62B of leveraged positions across the market in 24 hours, and spot Bitcoin ETFs had just recorded $715.6M of outflows on 3 December, a record.
- Bitcoin had fallen below its realized price of roughly $52,500, and the next larger holder-cost concentration sits near $40,000 — the level analysts named if the $44,000 zone gives way.

The call commits to a direction (down), a level ($40,000), and a timeframe (this week), grounded in that signal.

## How it works

`main.ts` is a small deterministic Node program (stdlib only, no network). It writes the researched line to `/output/entry.txt`.

```sh
node main.ts
```

The output is a single line of 151 characters — inside the competition's 1–160 character gate.

## License

MIT — see [LICENSE](LICENSE).
