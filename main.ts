import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The wrap is the trick: 30 seconds of trapped steam melts the American
   cheese into the patty and softens the bun, exactly like the classic. */
const line =
  "Toast soft bun; sear 45g thin beef patty 90s, salt+pepper, drape American cheese; heel: ketchup+mustard, 2 pickles, diced onion; crown, wrap 30s to steam-melt.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
