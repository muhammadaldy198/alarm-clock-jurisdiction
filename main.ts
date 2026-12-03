import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "You turned me off in your dream at 7:00; I don't ring across jurisdictions.";

if (excuse.length > 100) throw new Error("excuse exceeds 100 characters");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
