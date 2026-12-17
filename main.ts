import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line = "Fourth visit, 2:07 AM: he sniffed the meatloaf, ate shredded cheese from the bag, and whispered 'we're good' to the pickles.";
if (line.length > 280) throw new Error("entry too long: " + line.length);
const candidates = [];
if (process.env.MAKEFUN_OUTPUT_DIR) candidates.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
candidates.push("/output/entry.txt");
candidates.push(join(dirname(fileURLToPath(import.meta.url)), "entry.txt"));
let done = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n");
    done = true;
    break;
  } catch {}
}
if (!done) throw new Error("could not write entry.txt");
console.log(line);
