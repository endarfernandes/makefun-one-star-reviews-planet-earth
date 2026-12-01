// One-Star Reviews of Planet Earth — entry program (Angle: advertised stars, got streetlights).
// Writes exactly one review line to /output/entry.txt.
// Deterministic, Node stdlib only, no network, no randomness.
// Verified: the line is 76 characters / 76 bytes, ASCII, no trailing
// newline, inside the bounty gate of 1–159 characters; two runs byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The stars were the selling point. Earth installed streetlights to hide them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
