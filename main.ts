import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The alarm did its job, just in the wrong reality: dream-me reported
// for duty while real-me stayed in bed covering the shift.
const line =
  "The alarm rang in my dream, so dream-me got up and went to work; real me stayed home covering his shift.";

// Guard the gate before writing anything: the bounty accepts UTF-8
// text of 1-120 characters, not only white space, and the brief asks
// for a single line. A violation exits non-zero instead of shipping
// an entry the scorer would mark invalid.
const faults: string[] = [];
if (line.length < 1 || line.length > 120) {
  faults.push(`is ${line.length} characters, outside the 1-120 limit`);
}
if (line.trim() === "") faults.push("is only white space");
if (line.includes("\n") || line.includes("\r")) {
  faults.push("spans more than one line");
}
if (faults.length > 0) {
  console.error(`refusing to write entry: line ${faults.join("; ")}`);
  process.exit(1);
}

const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, `${line}\n`, "utf8");
console.log(line);
