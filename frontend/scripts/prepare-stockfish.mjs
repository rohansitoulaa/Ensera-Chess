import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const sourceDir = path.join(projectRoot, "node_modules", "stockfish", "src");
const targetDir = path.join(projectRoot, "public", "vendor", "stockfish");

const filesToCopy = [
  "stockfish-nnue-16-single.js",
  "stockfish-nnue-16-single.wasm",
];

await mkdir(targetDir, { recursive: true });

await Promise.all(
  filesToCopy.map((fileName) =>
    copyFile(path.join(sourceDir, fileName), path.join(targetDir, fileName)),
  ),
);

console.log("Prepared local Stockfish assets.");
