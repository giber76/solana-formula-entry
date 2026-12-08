import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const formula =
  "DAILY SOLANA LOOP, 06:00 UTC cron. 1 PULL: CoinGecko + Binance WS: SOL price/volume; Helius RPC + Solscan: tx count, active wallets, Jupiter/Raydium volume, new mints; LunarCrush + X: sentiment. 2 SCORE: gradient-boosted model 0-100 (on-chain 40%, momentum 30%, sentiment 30%). 3 ACT: SOL ±5%/1h, volume 2x 7-day avg, whale >$1M, or score >=80 -> Telegram + PagerDuty; 4h cooldown/signal; low-value -> 18:00 digest. 4 LOG: runs to Postgres + Grafana. 5 FAIL SAFE: 3 retries w/ backoff, respect rate limits + cost cap, missing data -> last snapshot, Sentry logs, page on-call, never fail silently.";

// Gate: the entry must be 1-600 chars of UTF-8 text, not only whitespace.
if (formula.length < 1 || formula.length > 600 || formula.trim().length === 0) {
  throw new Error(`formula must be 1-600 chars (got ${formula.length})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const path = `${outDir}/entry.txt`;
writeFileSync(path, formula, "utf8");
const back = readFileSync(path, "utf8");
if (back !== formula) throw new Error("entry.txt does not match the formula");

// Structural self-check: the formula is a 5-step loop (PULL, SCORE, ACT,
// LOG, FAIL SAFE). A future edit that drops a step must fail loudly here
// instead of submitting a truncated formula.
const steps = ["1 PULL:", "2 SCORE:", "3 ACT:", "4 LOG:", "5 FAIL SAFE:"];
for (const step of steps) {
  if (!formula.includes(step)) {
    throw new Error(`formula is missing its ${step} step`);
  }
}
console.log(`wrote ${path} (${formula.length} characters, ${steps.length} steps)`);
