// Program ini menulis satu baris keluhan tanaman hias ke entry.txt.
// Baris v4 (N2): 35 karakter, 8 kata — lolos gate 1-140 karakter / <=20 kata.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Water me by Friday or I'm a cactus.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
