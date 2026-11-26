import { mkdirSync, writeFileSync } from "node:fs";

// The confession is structural: no memory at all, just a fresh re-read of your history at every hello.
const entry = "I don't remember you. I re-read your entire history every time you say hello and pretend we have a past.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log(`chars: ${entry.length}`);
