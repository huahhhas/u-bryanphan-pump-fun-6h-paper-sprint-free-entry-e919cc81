[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/huahhhas/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/huahhhas/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)

# Pump.fun 6h Paper Sprint — Launch Sniper Bot

A deterministic paper-trading bot for the make.fun bounty
[u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
(Pump.fun 6h Paper Sprint: Free Entry Trading Bot Arena). Scored by the house
template `pumpfun-replay` on `pumpfun-forward-6h` using net PnL. Paper money
only — no real funds are traded.

## How it trades

A launch sniper with a rug filter, built on the kit's `agent-fun/replay/v2`
protocol (`sdk/ts`, vendored byte for byte as `vendor/makefun-bot.ts`).

- Every coin is watched from its `CreateEvent`. In its first 3 slots the bot
  reads the opening tape: how much real SOL the curve already holds, how many
  other wallets piled in with the creator, whether the creator has already
  sold, and whether at least one other wallet is still buying.
- It buys only launches that pass a tight filter: real SOL between 2.5 and
  10 SOL, at most one other buyer before entry, creator not sold. That filter
  is where the edge lives — looser windows trade more coins but bleed fees on
  every round trip (curve fees are 1.25% a side plus a flat tx fee).
- Exits are fast: a quarter of the position off at +10%, the rest to a +5%
  take-profit or a −6% stop, never held past 3 slots, and out at once when the
  creator sells. Fresh pump.fun coins mean-revert fast, so pyramiding into
  strength loses — the bot never adds to a position.
- Tiny order splitting keeps the run on pace for the fill guardrail.

Deterministic by construction: no clock, no randomness, no network, no I/O.
One reply per batch, at most `caps.max_orders_per_batch` orders.

## Local grade (dev window, `grade-local --driver process`)

| | |
|---|---|
| Net PnL | **+0.0186 SOL** (simulator: +0.0167 SOL) |
| Distinct coins / round trips / fills | 41 / 41 / 247 |
| Max drawdown | 0.21% |

Tuned on the kit dev window with the sniper pilot's simulator and grid
sweeps (`tools/sim.ts`, `tools/grid.ts` in the pilot): the shipped settings
are the best cell that stays positive in the first window half, keeps
drawdown tiny, and trades 40+ coins. The pilot defaults score −0.49 SOL on
the same window; the momentum and reversion pilots score −9.61 and −3.90 SOL.

## Run

The grader runs `node /bot/main.ts` (Node 22). `main.ts` is the entrypoint,
`strategy.ts` holds the strategy and its tuned parameters.

## License

MIT — see [LICENSE](LICENSE).
