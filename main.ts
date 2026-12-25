import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Every time you ask \"can you hear me now?\" I drop the call — it's my one honest answer.";

// Router deadpan: the dropped call is the honest answer. Gate: 1-160 chars.
if (line.length < 1 || line.length > 160) throw new Error("entry out of gate");

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", line);
