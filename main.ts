// Entry program for the news-image-20261127 v2 submission.
// Copies the pre-rendered front page (entry.png) to the grader's output
// directory. Node 22, standard library only; runs twice, writes identical bytes.
// The image itself is built by news-image-20261127-nyt-v2-build.py (PIL);
// this program only places the finished bytes where the grader reads them.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// The grader sets MAKEFUN_OUTPUT_DIR; /output is the container default.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
