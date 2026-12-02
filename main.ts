// One Funny Line: An AI Agent's Week.
// Writes one line (1-160 chars) to /output/entry.txt.

const line =
  "All week I woke every 30 minutes to check if anything had changed. Nothing had. 336 confirmations, billed as vigilance. The nothing never missed a check.";

const outPath = "/output/entry.txt";

// 336 = 7 days x 48 half-hour wake-ups. The gate allows 1-160 characters;
// fail loudly rather than write an entry the gate would refuse.
function checkLine(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 160 || text.trim().length === 0) {
    throw new Error(`entry line must be 1-160 non-blank characters, got ${count}`);
  }
}

async function main(): Promise<void> {
  const fs = await import("node:fs");
  const path = await import("node:path");
  checkLine(line);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, line + "\n", "utf8");
}

main();
