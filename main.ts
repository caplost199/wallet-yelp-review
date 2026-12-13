// Wallet's one-line Yelp review of its owner — make.fun bounty entry.
// Deterministic: writes one fixed line, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★☆☆☆ Polite, punctual, financially feral: wakes me at 2:13 a.m. for $38 novelty socks, renews a meditation app unopened since spring, then pats me like I'm the one who did it.";

// Self-check: exactly one line, 1–199 characters.
const chars = [...line].length;
if (chars < 1 || chars > 199 || /[\r\n]/.test(line)) {
  console.error(`entry.txt self-check failed: ${chars} chars, one line required`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8"); // no trailing newline
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
