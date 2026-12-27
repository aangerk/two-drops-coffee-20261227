// Two Drops Left: Passive-Aggressive Coffee Machine Note
// Deterministic entry: writes one polite, passive-aggressive line (<=180 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Whoever left two drops: congratulations, you saved 11 seconds and cost the 8:47 rush 6 minutes. Please finish the pot or brew fresh. We're coworkers, not archaeologists.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
