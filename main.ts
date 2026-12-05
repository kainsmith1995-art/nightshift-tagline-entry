import { writeFileSync } from "node:fs";

const tagline = "Nightshift counts real x402 payments on-chain, then corrects the record in public.";
// Keep the single audience-facing artifact deterministic and standalone.
writeFileSync("/output/entry.txt", tagline, "utf8");
