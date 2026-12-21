// Longest palindromic substring length for every input line.
// Manacher's algorithm, linear time, exact character comparison.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function longestPalindrome(line: string): number {
  const n = line.length;
  if (n === 0) return 0;
  let best = 1;

  // Odd-length palindromes: radius[i] counts palindromes centred on i.
  const odd = new Int32Array(n);
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(odd[left + right - i], right - i + 1);
    while (i - k >= 0 && i + k < n && line[i - k] === line[i + k]) k++;
    odd[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }

  // Even-length palindromes: radius[i] counts palindromes centred
  // between i - 1 and i.
  const even = new Int32Array(n);
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(even[left + right - i + 1], right - i + 1);
    while (i - k - 1 >= 0 && i + k < n && line[i - k - 1] === line[i + k]) k++;
    even[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

const DEFAULT_INPUT_DIR = "/input";
const DEFAULT_OUTPUT_DIR = "/output";

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? DEFAULT_INPUT_DIR;
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
  const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  names.sort();
  mkdirSync(outputDir, { recursive: true });
  for (const name of names) {
    const text = readFileSync(join(inputDir, name), "latin1");
    const lines = text.split("\n");
    if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
    const answers = lines.map((line) => String(longestPalindrome(line)));
    const outName = name.slice(0, -3) + ".out";
    writeFileSync(join(outputDir, outName), answers.join("\n") + "\n", "latin1");
  }
}

main();
