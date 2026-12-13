import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Your next 2:07 a.m. 'quick question?' gets a quick answer: I'm asleep — like you were when you handed my promotion to the guy who presented my final_v7_REAL at all-hands.";

function writeEntry(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, LINE + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry(join(process.cwd(), "output", "entry.txt"));
}
