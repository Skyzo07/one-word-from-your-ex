// One Word From Your Ex — writes the single winner word to entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

const WORD = "Placeholder";

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), WORD + "\n");
