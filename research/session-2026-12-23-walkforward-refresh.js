// Reproducible LotoLab refresh: source audit, 27-result frequency baselines,
// window overlap, and 1,000-draw walk-forward. No model/UI writes.
// Usage: node research/session-2026-12-23-walkforward-refresh.js path/to/xsmb-2-digits.csv
const fs = require("node:fs");
const crypto = require("node:crypto");
const raw = fs.readFileSync(process.argv[2], "utf8");
const lines = raw.trimEnd().split(/\r?\n/);
const header = lines.shift().split(",");
const ix = Object.fromEntries(header.map((x, i) => [x, i]));
const prizeKeys = header.filter(x => /^prize[1-7]/.test(x));
if (header.length !== 28 || prizeKeys.length !== 26) throw new Error("Unexpected CSV schema");
const rows = lines.map((line, i) => {
  const c = line.split(",");
  return { line: i + 2, date: c[ix.date], special: Number(c[ix.special]), values: prizeKeys.map(k => Number(c[ix[k]])) };
});
for (let i = 0; i < rows.length; i++) {
  const r = rows[i];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date) || r.values.length !== 26 ||
      ![r.special, ...r.values].every(v => Number.isInteger(v) && v >= 0 && v <= 99))
    throw new Error("Invalid row " + r.line);
  if (i && r.date <= rows[i - 1].date) throw new Error("Duplicate or unordered date at row " + r.line);
}
const blobSha = crypto.createHash("sha1").update("blob " + Buffer.byteLength(raw) + "\0").update(raw).digest("hex");
const unique = r => [...new Set([r.special, ...r.values])];
const freq = history => {
  const a = Array(100).fill(0);
  for (const r of history) for (const v of unique(r)) a[v]++;
  return a;
};
const top = (history, window) => freq(history.slice(-window))
  .map((count, number) => ({ number, count }))
  .sort((a, b) => b.count - a.count || a.number - b.number).slice(0, 10);
const windows = [30, 60, 120, 365, 730, 1825, rows.length];
const windowTop10 = windows.map(window => ({ window, top10: top(rows, window) }));
const windowOverlap = windowTop10.slice(0, -1).map((x, i) => {
  const y = windowTop10[i + 1];
  const intersection = x.top10.filter(a => y.top10.some(b => a.number === b.number)).length;
  return { windows: [x.window, y.window], intersection, jaccard: intersection / (20 - intersection) };
});
const baseline = 2.3766;
const evalStart = rows.length - 1000;
let seed = 20261223;
const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
function bootstrap30(hits, reps = 10000) {
  const diffs = [];
  for (let b = 0; b < reps; b++) {
    let sum = 0, n = 0;
    while (n < hits.length) {
      const start = Math.floor(random() * hits.length);
      for (let j = 0; j < 30 && n < hits.length; j++, n++) sum += hits[(start + j) % hits.length];
    }
    diffs.push(sum / hits.length - baseline);
  }
  diffs.sort((a, b) => a - b);
  return {
    ci95_excess: [diffs[Math.floor(.025 * reps)], diffs[Math.floor(.975 * reps)]],
    bootstrap_share_excess_positive: diffs.filter(x => x > 0).length / reps
  };
}
const walkForward = {};
for (const window of [30, 60, 120, 365, 730, 1825, "all"]) {
  const hits = [];
  for (let t = evalStart; t < rows.length; t++) {
    const history = rows.slice(0, t);
    const candidates = new Set(top(history, window === "all" ? t : window).map(x => x.number));
    hits.push(unique(rows[t]).filter(v => candidates.has(v)).length);
  }
  const mean = hits.reduce((a, b) => a + b, 0) / hits.length;
  walkForward[window] = {
    total_hits: hits.reduce((a, b) => a + b, 0),
    mean_hits_per_draw: mean,
    excess_vs_baseline: mean - baseline,
    ...bootstrap30(hits)
  };
}
const gaps = [];
for (let i = 1; i < rows.length; i++) {
  const d = (Date.parse(rows[i].date + "T00:00:00Z") - Date.parse(rows[i - 1].date + "T00:00:00Z")) / 86400000;
  if (d > 1) gaps.push(d - 1);
}
const output = {
  source: "khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv",
  git_blob_sha1: blobSha, bytes: Buffer.byteLength(raw), rows: rows.length,
  first_date: rows[0].date, last_date: rows.at(-1).date,
  columns: header.length, prize_positions: prizeKeys.length, invalid_rows: 0,
  duplicate_dates: 0, calendar_gap_intervals: gaps.length,
  missing_calendar_days: gaps.reduce((a, b) => a + b, 0),
  result_set: "unique values in special + 26 G1-G7 positions (27 slots)",
  baseline_unique_hits_per_top10_draw: baseline,
  window_top10: windowTop10, adjacent_window_overlap: windowOverlap,
  walk_forward: { from: rows[evalStart].date, to: rows.at(-1).date, n: 1000, results: walkForward },
  prospective: { plus4_eligible_anchors: 9, convergence_ledger_records: 0, lag10_ledger_records: 0, outcomes_opened: false },
  constraints: "No model weights, ranking logic, UI, Supabase, or production changes."
};
console.log(JSON.stringify(output, null, 2));
