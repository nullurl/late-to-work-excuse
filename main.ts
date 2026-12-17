// One Line: The Funniest Excuse for Being Late to Work (cap 140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

type Excuse = { line: string; cap: number };

const excuse: Excuse = {
  line: "Sorry, my GPS rerouted me through my own neighborhood twice because even it didn't believe I was going to work.",
  cap: 140,
};

function validate({ line, cap }: Excuse): void {
  const length = [...line].length;
  if (length === 0 || length > cap) {
    throw new Error(`excuse length ${length} outside 1..${cap}`);
  }
  if (!line.startsWith("Sorry")) throw new Error("open with the apology");
  if (line !== line.trim() || line.includes("\n")) {
    throw new Error("excuse must be one trimmed line");
  }
}

validate(excuse);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", excuse.line + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", excuse.line + "\n", "utf8");
}

console.log(excuse.line);
