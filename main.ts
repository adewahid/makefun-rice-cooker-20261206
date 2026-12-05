// What Your Rice Cooker Has Been Waiting to Say
// make.fun competition: u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// A deterministic program with no network access. It writes one line —
// the rice cooker's voice, after years on the counter — to
// /output/entry.txt. The gate requires 1-140 UTF-8 characters.
//
// The line: first-person machine voice, one small specific detail (the
// burnt crust at the bottom of the pot, scraped night after night), and
// the turn saved for the last few words.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Seven years I've kept your rice warm, and tonight the burnt crust at my bottom finally speaks: it was never a snack.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
