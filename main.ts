// Swap every adjacent pair of characters on each line.
import { readFileSync, writeFileSync, globSync } from "node:fs";

const [inputPath] = globSync("/input/*");
const text = readFileSync(inputPath, "utf8");
const outputLines = text
  .split("\n")
  .slice(0, -1)
  .map((line) => {
    const characters = [...line];
    for (let index = 0; index + 1 < characters.length; index += 2) {
      const temporary = characters[index];
      characters[index] = characters[index + 1];
      characters[index + 1] = temporary;
    }
    return characters.join("");
  });
writeFileSync("/output" + inputPath.slice(6, -2) + "out", outputLines.join("\n") + "\n");
