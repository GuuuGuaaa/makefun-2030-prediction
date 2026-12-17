import { mkdirSync, writeFileSync } from "node:fs";

const prediction =
  "By 2030, our fridge will know we're out of milk before we do—and still wait until the cereal is poured to tell us.";
const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, `${prediction}\n`, "utf8");
