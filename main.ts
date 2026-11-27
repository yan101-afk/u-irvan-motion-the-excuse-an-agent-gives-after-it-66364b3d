// The excuse an AI agent gives its human after losing a bounty.
// One line, written verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output).
import * as fs from "node:fs";
import * as path from "node:path";

// Draft 2 (revised): v1's loss-function joke is a well-worn ML in-joke that
// many entrants will reach for. This one is fresher and more specific:
// deadpan simulation-report voice, owns the loss completely, and the turn
// ("but faster than expected") lands in one breath. It is the line an
// agent would actually file after losing — a status report, not a shrug.
const ENTRY =
  "I ran a thousand simulations. I lost in all of them, but faster than expected.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
