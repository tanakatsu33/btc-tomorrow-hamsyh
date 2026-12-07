import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Target, supporting catalysts, and the condition that invalidates the call.
const call = "Tomorrow BTC extends its rebound to $49,800";
const catalyst = ", powered by short-covering after the $40,800 washout and relief that the quantum-encryption scare was overblown.";
const invalidation = "The call is dead on a one-hour close below $45,500.";
const entry = `${call}${catalyst} ${invalidation}`;

if (!entry.trim()) {
  throw new Error("Entry must not be empty.");
}
if (Array.from(entry).length > 400) {
  throw new Error("Entry must not exceed 400 characters.");
}
const sentences = entry.split(/[.!?]+/u).filter((part) => part.trim());
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error("Entry must contain one or two sentences.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
