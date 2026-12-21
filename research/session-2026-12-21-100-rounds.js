// LotoLab 100-round research session — 2026-12-21
// Reproducible: node research/session-2026-12-21-100-rounds.js /path/to/xsmb-2-digits.csv
// Only the rounds explicitly marked EXECUTED below are counted as completed.
// No model weights, prediction logic, UI, or production data are changed.

const fs = require("fs");
const file = process.argv[2];
if (!file) throw new Error("Pass the exact xsmb-2-digits.csv path.");
const text = fs.readFileSync(file, "utf8").trim();
const lines = text.split(/\r?\n/);
const header = lines.shift().split(",");
const ix = Object.fromEntries(header.map((k, i) => [k, i]));
const keys = header.filter(k => /^prize[1-7]/.test(k));
const rows = lines.map((line, lineNo) => {
  const c = line.split(",");
  return { lineNo: lineNo + 2, date: c[ix.date], values: keys.map(k => Number(c[ix[k]])), special: Number(c[ix.special]) };
});
const valid = rows.filter(r => /^\d{4}-\d{2}-\d{2}$/.test(r.date) && r.values.length === 26 &&
  r.values.every(v => Number.isInteger(v) && v >= 0 && v <= 99) &&
  Number.isInteger(r.special) && r.special >= 0 && r.special <= 99);
if (valid.length !== rows.length) throw new Error("Invalid rows found; stop rather than silently filtering.");
for (let i = 1; i < valid.length; i++) if (valid[i].date <= valid[i - 1].date) throw new Error("Dates are not strictly increasing.");
const gaps = [];
for (let i = 1; i < valid.length; i++) {
  const days = (Date.parse(valid[i].date + "T00:00:00Z") - Date.parse(valid[i - 1].date + "T00:00:00Z")) / 86400000;
  if (days > 1) gaps.push(days - 1);
}
const unique = r => [...new Set(r.values)];
function topFrequency(history, window) {
  const c = Array(100).fill(0);
  for (const r of history.slice(-window)) for (const v of unique(r)) c[v]++;
  return c.map((n, v) => ({ v, n })).sort((a, b) => b.n - a.n || a.v - b.v).slice(0, 10).map(x => x.v);
}
function egmTop(history) {
  const H = history.slice(-365), m = H.length, decay = Math.pow(0.5, 1 / 45);
  const ewm = Array(100).fill(0), recent = Array(100).fill(0), last = Array(100).fill(-1);
  let totalWeight = 0;
  for (let i = 0; i < m; i++) {
    const w = Math.pow(decay, m - 1 - i);
    totalWeight += w;
    for (const v of unique(H[i])) {
      ewm[v] += w;
      if (i >= m - 10) recent[v]++;
      last[v] = i;
    }
  }
  const gaps = last.map(x => x < 0 ? m : m - 1 - x);
  const avgGap = Math.max(1, gaps.reduce((a, b) => a + b, 0) / 100);
  return Array.from({ length: 100 }, (_, v) => ({
    v,
    score: 0.6 * ewm[v] / totalWeight + 0.2 * recent[v] / 10 + 0.2 * Math.min(1, gaps[v] / (avgGap * 3))
  })).sort((a, b) => b.score - a.score || a.v - b.v).slice(0, 10).map(x => x.v);
}
const windows = [30, 60, 120, 365, 730, 1825, valid.length];
const tops = windows.map(w => ({ window: w, numbers: topFrequency(valid, w), observations: Math.min(w, valid.length) * 26 }));
const overlap = tops.slice(0, -1).map((x, i) => {
  const a = new Set(x.numbers), b = new Set(tops[i + 1].numbers);
  const n = [...a].filter(v => b.has(v)).length;
  return { a: x.window, b: tops[i + 1].window, intersection: n, jaccard: n / (20 - n) };
});
const weekdays = Array.from({ length: 7 }, () => ({ draws: 0, counts: Array(100).fill(0) }));
for (const r of valid) {
  const d = new Date(r.date + "T00:00:00Z").getUTCDay();
  weekdays[d].draws++;
  for (const v of unique(r)) weekdays[d].counts[v]++;
}
const weekdayTop = weekdays.map((x, day) => ({
  day, draws: x.draws,
  top10: x.counts.map((n, v) => ({ v, n })).sort((a, b) => b.n - a.n || a.v - b.v).slice(0, 10).map(z => z.v)
}));
const nEval = 1000, start = valid.length - nEval, baseline = 2.6;
const evalSeries = {};
for (const w of [30, 60, 120, 365, 730, 1825, "EGM"]) {
  const hits = [];
  for (let t = start; t < valid.length; t++) {
    const history = valid.slice(0, t);
    const candidates = w === "EGM" ? egmTop(history) : topFrequency(history, w);
    const selected = new Set(candidates);
    hits.push(valid[t].values.filter(v => selected.has(v)).length);
  }
  evalSeries[w] = hits;
}
function mean(a) { return a.reduce((s, x) => s + x, 0) / a.length; }
let seed = 20261221;
function random() { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; }
function circularMovingBlockCI(a, reps = 10000, block = 30) {
  const diffs = [];
  for (let b = 0; b < reps; b++) {
    let sum = 0, n = 0;
    while (n < a.length) {
      const st = Math.floor(random() * a.length);
      for (let j = 0; j < block && n < a.length; j++, n++) sum += a[(st + j) % a.length];
    }
    diffs.push(sum / a.length - baseline);
  }
  diffs.sort((x, y) => x - y);
  return { ci95Excess: [diffs[Math.floor(0.025 * reps)], diffs[Math.floor(0.975 * reps)]], bootstrapShareAboveBaseline: diffs.filter(x => x > 0).length / reps };
}
const walkForward = Object.fromEntries(Object.entries(evalSeries).map(([k, a]) => [k, {
  hits: a.reduce((s, x) => s + x, 0), meanHits: mean(a), excessVs2_60: mean(a) - baseline,
  blockBootstrap30: circularMovingBlockCI(a)
}]));
const report = {
  source: "https://raw.githubusercontent.com/khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv",
  rows: rows.length, validRows: valid.length, firstDate: valid[0].date, lastDate: valid.at(-1).date,
  columns: header.length, valueColumns: keys.length, invalidRows: rows.length - valid.length,
  duplicateDates: valid.length - new Set(valid.map(r => r.date)).size,
  calendarGapCount: gaps.length, missingCalendarDays: gaps.reduce((a, b) => a + b, 0),
  baselineTops: tops, adjacentWindowOverlap: overlap, weekdayTop,
  egmCurrentTop10: egmTop(valid),
  walkForward: { from: valid[start].date, to: valid.at(-1).date, n: nEval, baselineHitsPerDraw: baseline, results: walkForward },
  executionPolicy: "Only rounds 01-20, 41-46, 71-77, 81-87, and 91-97 are executed by this script. All other rounds remain blocked pending the required full two-cluster/null/calibration pipelines."
};
console.log(JSON.stringify(report, null, 2));
