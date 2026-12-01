import { mkdirSync, writeFileSync } from "node:fs";

// One sharp, funny sentence arguing an unpopular food opinion:
// soup is not a meal. Rule -> literal violation -> flat consequence.
const LINE =
  "Soup is not a meal, it is hot water with ambition \u2014 serving it as dinner just boils your guests' patience while the bread beside it does all the real work.";

if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry line must be 1-180 chars, a single line; got ${LINE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
