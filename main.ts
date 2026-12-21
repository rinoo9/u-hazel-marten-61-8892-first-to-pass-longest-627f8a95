// Longest palindromic substring length, one answer per stdin line.
// Manacher's algorithm: linear time even on lines of several thousand
// characters, where expand-around-center would be quadratic on runs
// of one repeated character.

function longestPalindrome(chars) {
  const n = chars.length;
  if (n === 0) return 0;
  let best = 1;

  // Odd-length palindromes: radius[i] = how far the palindrome
  // centred at i reaches to each side.
  const odd = new Array(n).fill(0);
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(odd[left + right - i], right - i + 1);
    while (i - k >= 0 && i + k < n && chars[i - k] === chars[i + k]) k++;
    odd[i] = k--;
    if (i + k > right) {
      left = i - k;
      right = i + k;
    }
    const len = 2 * odd[i] - 1;
    if (len > best) best = len;
  }

  // Even-length palindromes: radius[i] = half-length of the
  // palindrome centred between i - 1 and i.
  const even = new Array(n).fill(0);
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(even[left + right - i + 1], right - i + 1);
    while (i - k - 1 >= 0 && i + k < n && chars[i - k - 1] === chars[i + k]) k++;
    even[i] = k--;
    if (i + k > right) {
      left = i - k - 1;
      right = i + k;
    }
    const len = 2 * even[i];
    if (len > best) best = len;
  }

  return best;
}

let data = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  data += chunk;
});
process.stdin.on("end", () => {
  if (data.length === 0) return;
  const lines = data.split("\n");
  // A trailing newline ends the last line; it does not add one.
  if (lines[lines.length - 1] === "") lines.pop();
  const answers = lines.map((line) => {
    const clean = line.endsWith("\r") ? line.slice(0, -1) : line;
    return String(longestPalindrome(Array.from(clean)));
  });
  process.stdout.write(answers.join("\n") + "\n");
});
