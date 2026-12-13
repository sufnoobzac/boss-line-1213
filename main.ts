const fs = require("node:fs");
const path = require("node:path");

const ENTRY_LINE = "You put your name under my Friday sentence at all-hands and started the clap.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
