// pumpfree-sniper: a launch sniper with a rug filter for the make.fun pump.fun
// 6h paper sprint (agent-fun/replay/v2, scored on net_pnl). The grader runs
// `node /bot/main.ts`; the strategy lives in strategy.ts and the protocol in
// the vendored SDK shim (vendor/makefun-bot.ts, a byte-identical copy of the
// kit's sdk/ts/makefun-bot.ts).
//
// How it trades: every coin is watched from its CreateEvent. In its first
// slots (age <= maxAge) the bot reads the opening tape: how much real SOL the
// curve already holds, how many other wallets piled in with the creator (a
// launch bundled by many wallets in its first slot is usually the creator's
// cluster waiting to dump), whether the creator has already sold, and whether
// at least one other wallet is still buying. It buys only launches that pass,
// takes a quarter off at +10%, takes profit fast (+5%), cuts losers (-6%),
// never holds past 3 slots, and leaves at once when the creator sells.
// Tiny order splitting keeps the run on pace for the fill guardrail.
//
// Deterministic by construction: no clock, no randomness, no I/O, iteration
// only over insertion-ordered maps fed by the batch stream. One reply per
// batch, at most caps.max_orders_per_batch orders.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
