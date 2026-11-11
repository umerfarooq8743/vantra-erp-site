// Small mutation tester: proves the unit tests catch real bugs.
// For each target file it makes one small change at a time (flip a comparison,
// swap && / ||, change a boundary number, drop a .trim(), …), runs the unit
// tests, and records whether they failed ("killed") or still passed ("survived").
// The original file is always restored, even if the run is interrupted.
//   node scripts/mutation.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const TARGETS = [
  { file: "src/lib/whatsapp.ts", tests: ["tests/inquiry.test.mts"] },
  { file: "src/lib/validation.ts", tests: ["tests/inquiry.test.mts"] },
  { file: "src/lib/report-tables.ts", tests: ["tests/report-tables.test.mts"] },
  { file: "src/data/demo-data.ts", tests: ["tests/demo-data.test.mts"], numbersOnly: true },
];

const OPERATORS = [
  [/===/g, "!=="],
  [/!==/g, "==="],
  [/ <= /g, " < "],
  [/ >= /g, " > "],
  [/ < /g, " <= "],
  [/ > /g, " >= "],
  [/&&/g, "||"],
  [/\|\|/g, "&&"],
  [/\.trim\(\)/g, ""],
  [/\.startsWith\(/g, ".endsWith("],
  [/return null;/g, 'return "";'],
  [/ \? /g, " ? !"],
];

function run(tests) {
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=dot", ...tests], { encoding: "utf8", env: { ...process.env, NODE_NO_WARNINGS: "1" } });
  return r.status === 0;
}

/** [start, end) ranges of string literals on a line, so text inside messages is never mutated. */
function stringRanges(line) {
  const ranges = [];
  let quote = null;
  let start = 0;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) {
        ranges.push([start, i + 1]);
        quote = null;
      }
    } else if (c === '"' || c === "'" || c === "`") {
      quote = c;
      start = i;
    }
  }
  return ranges;
}
const inString = (ranges, index) => ranges.some(([a, b]) => index >= a && index < b);

// Data mode: only figures the books depend on (balances, stock, costs, aging, KPIs, chart series, journal amounts).
const DATA_KEYS = /(balance|main|city|avgCost|debit|credit|salesToday|salesMonth|receivables|payables|stockValue): $|(aging|sales): \[[\d, ]*$/;

function mutantsFor(source, numbersOnly) {
  const lines = source.split("\n");
  const mutants = [];
  const add = (i, line, index, length, replacement, desc) => {
    const mutated = line.slice(0, index) + replacement + line.slice(index + length);
    mutants.push({ line: i + 1, desc, source: [...lines.slice(0, i), mutated, ...lines.slice(i + 1)].join("\n") });
  };
  lines.forEach((line, i) => {
    const t = line.trim();
    if (!t || t.startsWith("//") || t.startsWith("*") || t.startsWith("/*") || t.startsWith("import ") || t.startsWith("export type") || t.startsWith("type ")) return;
    if (line.includes("// display only")) return;
    const strings = stringRanges(line);
    if (numbersOnly) {
      for (const m of line.matchAll(/\b\d+\b/g)) {
        if (inString(strings, m.index) || !DATA_KEYS.test(line.slice(0, m.index))) continue;
        add(i, line, m.index, m[0].length, String(Number(m[0]) + 1), `${m[0]} → ${Number(m[0]) + 1}`);
      }
      return;
    }
    for (const [pattern, replacement] of OPERATORS) {
      for (const m of line.matchAll(pattern)) {
        if (inString(strings, m.index)) continue;
        add(i, line, m.index, m[0].length, replacement, `${m[0].trim() || m[0]} → ${replacement.trim() || "(removed)"}`);
      }
    }
    for (const m of line.matchAll(/\b(\d{1,4})\b/g)) {
      const n = Number(m[0]);
      if (n < 2 || inString(strings, m.index) || /\/[^/]*$/.test(line.slice(0, m.index)) && line.slice(0, m.index).includes("/^")) continue;
      add(i, line, m.index, m[0].length, String(n + 1), `${n} → ${n + 1}`);
    }
  });
  return mutants;
}

const MAX_DATA_MUTANTS = 40;
let total = 0;
let killed = 0;
const survivors = [];

if (!run(["tests"].flatMap(() => TARGETS.flatMap((t) => t.tests)))) {
  console.error("Unit tests fail before mutation; fix them first.");
  process.exit(1);
}

for (const target of TARGETS) {
  const original = readFileSync(target.file, "utf8");
  let mutants = mutantsFor(original, target.numbersOnly);
  if (target.numbersOnly && mutants.length > MAX_DATA_MUTANTS) {
    const step = mutants.length / MAX_DATA_MUTANTS;
    mutants = Array.from({ length: MAX_DATA_MUTANTS }, (_, i) => mutants[Math.floor(i * step)]);
  }
  let fileKilled = 0;
  try {
    for (const mutant of mutants) {
      writeFileSync(target.file, mutant.source);
      const passed = run(target.tests);
      total++;
      if (passed) survivors.push(`${target.file}:${mutant.line}  ${mutant.desc}`);
      else {
        killed++;
        fileKilled++;
      }
    }
  } finally {
    writeFileSync(target.file, original);
  }
  console.log(`${target.file}: ${fileKilled}/${mutants.length} mutants killed`);
}

const score = total ? Math.round((killed / total) * 1000) / 10 : 0;
console.log(`\nMutation score: ${score}% (${killed}/${total} killed)`);
if (survivors.length) {
  console.log("\nSurvived (tests did not notice):");
  for (const s of survivors) console.log("  " + s);
}
process.exit(score >= Number(process.env.MUTATION_THRESHOLD ?? 80) ? 0 : 1);
