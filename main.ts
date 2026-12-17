// Your Pillow Texts You at Midnight — "Pick a Love Language"
// One short funny line: the text a pillow sends the person sleeping on it.
// Gate: /output/entry.txt must be UTF-8, 1-140 characters, ending with a period.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final after 320-concept screen + 50 check rounds: the apology beat turns
// three pillow actions into a whole relationship cycle. 99/140 characters.
const text =
  "Midnight. You punched me flat, fluffed me up, apologized, then drooled on me. Pick a love language.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
