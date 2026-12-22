// Reproducible source-audit and +4 prospective-progress check.
// Usage: node research/session-2026-12-22-source-and-prospective-progress.js path/to/xsmb-2-digits.csv
// This script intentionally does NOT inspect +4 outcomes or fit any model.
const fs = require("node:fs");
const csv = fs.readFileSync(process.argv[2], "utf8").trimEnd();
const lines = csv.split(/\r?\n/);
const header = lines[0].split(",");
const rows = lines.slice(1).map(line => line.split(","));
const dates = rows.map(row => row[0]);
const invalid = rows.filter(row =>
  row.length !== 28 ||
  !/^\d{4}-\d{2}-\d{2}$/.test(row[0]) ||
  row.slice(2).some(value => !/^\d{1,2}$/.test(value) || Number(value) < 0 || Number(value) > 99)
);
const duplicates = dates.length - new Set(dates).size;
const gaps = [];
for (let i = 1; i < dates.length; i++) {
  const days = (Date.parse(dates[i] + "T00:00:00Z") - Date.parse(dates[i - 1] + "T00:00:00Z")) / 86400000;
  if (days > 1) gaps.push({ from: dates[i - 1], to: dates[i], missingDays: days - 1 });
}
const eligible = [];
for (let i = 0; i + 4 < rows.length; i++) {
  if (dates[i] > "2026-12-09") eligible.push({ anchor: dates[i], target: dates[i + 4] });
}
console.log(JSON.stringify({
  bytes: Buffer.byteLength(csv, "utf8"),
  columns: header.length,
  draws: rows.length,
  firstDate: dates[0],
  lastDate: dates.at(-1),
  invalidRows: invalid.length,
  duplicateDates: duplicates,
  gapIntervals: gaps.length,
  missingCalendarDays: gaps.reduce((sum, gap) => sum + gap.missingDays, 0),
  prospectivePlus4Progress: eligible.length,
  firstEligible: eligible[0] ?? null,
  lastEligible: eligible.at(-1) ?? null,
  required: 500,
  calibrationRequired: 200,
  confirmationRequired: 300,
  outcomeInspection: false
}, null, 2));
