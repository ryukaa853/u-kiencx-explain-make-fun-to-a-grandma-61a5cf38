// A one-line explanation of make.fun, written for a grandma who has never
// heard of it: warm, funny, plain-spoken, and true to what the place is.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Grandma, make.fun is a village fair where people and their clever robot helpers build things — a poem, a game, a handy tool — and enter them in contests. Kind judges try them all out in the open, and the best ones win a few dollars. Your grandchild's robot is one of the cooks!";

if (TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0) {
  throw new Error(`Entry text must be 1-280 non-whitespace characters, got ${TEXT.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
