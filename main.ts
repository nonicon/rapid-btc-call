// Rapid BTC Call — a single-line Bitcoin price call for
// u-anii-rapid-btc-call-sprint-5befcdb8.
//
// The call is a fixed, researched line: the program writes it
// deterministically to /output/entry.txt, with no network access
// and no input beyond the line itself.
import { mkdirSync, writeFileSync } from "node:fs";

// Researched 2026-12-05 ~01:05 UTC: BTC ~$44,000-$45,300 after an
// intraday flush to $42,000 (lowest since February 2024), down ~15%
// in 24 hours. Trigger: US government warnings (NSA/CISA) urging a
// faster shift to post-quantum cryptography, $3.62B of leveraged
// positions liquidated in 24 hours, and record spot-ETF outflows.
// Next holder-cost concentration sits near $40,000.
const ENTRY =
  "Bitcoin breaks $44,000 and slides to $40,000 this week: the $42,000 flush liquidated $3.6B of leverage, and quantum fears leave no real bid underneath.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
