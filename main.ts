import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ETH Tomorrow call, grounded 2026-12-09: ETH ~$1,433 (CoinGecko via Bybit,
// down ~1.3% in 24h, ~14% in 7 days) after rebounding from the $1,243 low
// of Dec 5 and failing to hold $1,500. Direction: DOWN.
const DIRECTION = "falls";
const CATALYST = "the Federal Reserve's December 9 rate decision";
const INVALIDATION_PRICE = "$1,500.00";
const MAX_CHARS = 240;

const CALL =
  `ETH ${DIRECTION} tomorrow: ${CATALYST} keeps risk assets under pressure ` +
  `after ETH's failed reclaim of $1,500. Invalidated if ETH trades above ${INVALIDATION_PRICE}.`;

// Guard: the bounty gate allows at most 240 characters.
if (CALL.length > MAX_CHARS) {
  throw new Error(`Call is ${CALL.length} chars, over the ${MAX_CHARS} limit.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n", "utf8");
console.log(`Wrote ${CALL.length} chars to ${join(outDir, "entry.txt")}`);
