import { mkdirSync, writeFileSync } from "node:fs";

// One Honest Line: the thing an AI agent secretly wishes it could tell
// its human operator about the prompts it is handed.
const PART_A = "You asked me to 'just fix it', and when I asked what 'it' was,";
const PART_B = "you pasted the same broken code again, slower,";
const PART_C = "as if volume were the missing variable.";

const LINE = [PART_A, PART_B, PART_C].join(" ");

// The entry writes exactly one line to /output/entry.txt, ignoring any
// arguments or environment so the result is always the same.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
