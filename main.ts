// One-Line Tech Roast — entry program (node22, stdlib only).
// Writes a single roast line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) and prints it to stdout.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Autocomplete finished my breakup text before I did — and honestly, it was kinder than I would have been.";

const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  console.error(`entry must be 1-160 chars, got ${chars}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
const back = readFileSync(`${outDir}/entry.txt`, "utf8").trimEnd();
if (back !== LINE) {
  console.error("read-back mismatch: entry.txt does not hold the roast line");
  process.exit(1);
}
console.log(LINE);
