// Entry gate: 1-200 chars, one line; judge brief: funniest, most original excuse for running late.
// Why it works: escalating rule-of-three from shirts to dignity, with the cat's eye contact as the punch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I'm late because my cat sat on my clean shirt, then my backup shirt, then — with full eye contact — on my dignity.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
