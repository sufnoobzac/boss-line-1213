import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "You Slacked me from the hallway: 'real quick, what did we decide?' We decided you would read the pre-read.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
