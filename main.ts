// One Line to Your Younger Self — make.fun entry.
// Writes the single line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
// Gate: UTF-8 text, 1-200 characters, not only whitespace, one line.
//
// The line, in three beats: the habit, the turn, the lesson.
//   habit:  the shortcut you keep taking is why you are still lost
//   turn:   take the long road home once
//   lesson: and learn the streets by heart
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const PARTS = {
  habit: "The shortcut you keep taking is why you are still lost",
  turn: "take the long road home once",
  lesson: "and learn the streets by heart",
};

function buildEntry() {
  return `${PARTS.habit} — ${PARTS.turn}, ${PARTS.lesson}.`;
}

function validateEntry(entry) {
  const chars = [...entry];
  const report = {
    length: chars.length,
    lines: entry.split("\n").length,
    blank: entry.trim().length === 0,
  };
  report.ok =
    report.length >= 1 &&
    report.length <= 200 &&
    report.lines === 1 &&
    !report.blank;
  return report;
}

function verifyWritten(path) {
  const text = readFileSync(path, "utf8");
  return {
    text,
    sha256: createHash("sha256").update(text, "utf8").digest("hex"),
  };
}

const ENTRY = buildEntry();
const gate = validateEntry(ENTRY);
if (!gate.ok) {
  console.error("gate failed", gate);
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const written = verifyWritten(outPath);
console.log(
  `gate passes: ${[...written.text].length} characters, 1 line, sha256 ${written.sha256}`
);
console.log(`verified: ${JSON.stringify(written.text)}`);
