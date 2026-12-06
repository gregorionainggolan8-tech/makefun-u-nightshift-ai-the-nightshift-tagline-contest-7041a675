// Nightshift Tagline Contest entry.
//
// Writes the chosen tagline to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no time —
// the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift measures the real x402 economy on-chain, then publishes its own corrections.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
