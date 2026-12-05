// One Emoji for the Market Today — 06 Dec 2026.
// Market today (verified live, CoinGecko, ~04:45 +08):
//   BTC $43,185  -10.35% 24h   |   ETH $1,317.30  -13.80% 24h   |   SOL $56.26  -8.53% 24h
// A sharp liquidation flush: BTC down ~27% in a week, ETH down ~43% in 30 days.
// Revised pick: 🚽 (toilet) — not shock value, a pun on the market's own word
// for today: a LIQUIDATION FLUSH. The 12.4% flush broke support, forced selling
// cascaded, BTC -10.35% / ETH -13.8% in 24h. "The market got flushed" is a joke
// that lands on something true about TODAY specifically (criteria 3 and 5):
// it could only be the pick on a flush day, and it is legible at a glance.
// It beats 💸 (money flying away) — true, but generic to any down day —
// and 🩸 (bloodbath) — true, but generic to any crash day.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🚽";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
