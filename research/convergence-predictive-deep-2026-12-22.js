// Nghiên cứu sâu hội tụ – phân kỳ: trạng thái thay đổi khoảng cách hai tâm S
// có dự đoán được vị trí các số của kỳ sau không?
// - Fit hai cụm SSE trên 26 số G1–G7 mỗi kỳ, ghép nhãn hai tâm theo tổng khoảng cách nhỏ nhất.
// - Ngưỡng hội tụ/phân kỳ lấy từ phân vị 25/75 của ΔS3 trên giai đoạn trước 2017 (khóa trước).
// - Outcome: số khác nhau của kỳ mục tiêu nằm trong vùng ±5 (và ±8) quanh một trong hai tâm,
//   và số trúng của Top 10 số gần hai tâm nhất.
// - So sánh nhóm hội tụ với nhóm phân kỳ bằng block bootstrap vòng tròn (khối 30, 3.000 lần).
// Chạy: node research/convergence-predictive-deep-2026-12-22.js path/to/xsmb-2-digits.csv
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const raw = fs.readFileSync(csvPath, 'utf8');
const lines = raw.trim().split(/\r?\n/);
const head = lines.shift().split(',');
const ix = Object.fromEntries(head.map((h, i) => [h, i]));
const posCols = head.filter(h => /^prize\d/.test(h));
const asc = [];
for (const line of lines) {
  const c = line.split(',');
  if (!c[ix.date]) continue;
  const loto = posCols.map(k => Number(c[ix[k]]));
  const special = Number(c[ix.special]);
  if (loto.length !== 26 || !loto.every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  if (!Number.isInteger(special) || special < 0 || special > 99) continue;
  asc.push({ date: c[ix.date], loto, all: [special, ...loto], set: new Set([special, ...loto]) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const cd = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 100 - d); };
const average = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0;
function circularCenter(values) {
  let x = 0, y = 0;
  values.forEach(v => { const a = 2 * Math.PI * (+v) / 100; x += Math.cos(a); y += Math.sin(a); });
  if (Math.hypot(x, y) < 1e-8) return null;
  return (Math.round(Math.atan2(y, x) * 100 / (2 * Math.PI)) + 100) % 100;
}
function fitTwo(values) {
  const a = values.map(Number).filter(Number.isFinite).sort((x, y) => x - y), n = a.length;
  if (n < 4) return null;
  let best = null, bestSse = Infinity;
  for (let start = 0; start < n; start++) {
    const ring = Array.from({ length: n }, (_, i) => a[(start + i) % n] + (start + i >= n ? 100 : 0));
    for (let cut = 1; cut < n; cut++) {
      const groups = [ring.slice(0, cut).map(v => v % 100), ring.slice(cut).map(v => v % 100)];
      const centers = groups.map(circularCenter);
      if (centers.some(c => c === null)) continue;
      const sse = groups.reduce((sum, g, j) => sum + g.reduce((s, v) => s + Math.pow(cd(v, centers[j]), 2), 0), 0);
      if (sse < bestSse) { bestSse = sse; best = { centers, radii: groups.map((g, j) => average(g.map(v => cd(v, centers[j])))) }; }
    }
  }
  if (!best) return null;
  best.separation = cd(best.centers[0], best.centers[1]);
  return best;
}
function match(prev, cur) {
  if (!prev) return cur;
  const direct = cd(prev.centers[0], cur.centers[0]) + cd(prev.centers[1], cur.centers[1]);
  const swap = cd(prev.centers[0], cur.centers[1]) + cd(prev.centers[1], cur.centers[0]);
  if (swap < direct) return { ...cur, centers: [cur.centers[1], cur.centers[0]], radii: [cur.radii[1], cur.radii[0]] };
  return cur;
}
console.error('Đang fit hai cụm ' + N + ' kỳ...');
const fits = new Array(N);
let prev = null;
for (let i = 0; i < N; i++) {
  const f = fitTwo(asc[i].loto);
  if (f) { const m = match(prev, f); fits[i] = { centers: m.centers, radii: m.radii, separation: m.separation }; prev = m; }
}
// Vùng ±r quanh một trong hai tâm: tập số và kích thước
function region(centers, r) {
  const arr = [];
  for (let v = 0; v < 100; v++) if (cd(v, centers[0]) <= r || cd(v, centers[1]) <= r) arr.push(v);
  return arr;
}
function topNearest(centers, k) {
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => Math.min(cd(a, centers[0]), cd(a, centers[1])) - Math.min(cd(b, centers[0]), cd(b, centers[1])) || a - b).slice(0, k);
}

// ---------- Khóa ngưỡng hội tụ/phân kỳ trên dữ liệu trước 2017 ----------
const CUT = '2017-01-01', HOLDOUT = '2023-01-01';
const dS3All = new Array(N).fill(null);
for (let i = 3; i < N; i++) if (fits[i] && fits[i - 3]) dS3All[i] = fits[i].separation - fits[i - 3].separation;
const trainD = [];
for (let i = 3; i < N; i++) if (asc[i].date < CUT && dS3All[i] !== null) trainD.push(dS3All[i]);
trainD.sort((a, b) => a - b);
const q25 = trainD[Math.floor(0.25 * (trainD.length - 1))], q75 = trainD[Math.floor(0.75 * (trainD.length - 1))];
const stateOf = i => dS3All[i] === null ? null : dS3All[i] <= q25 ? 'conv' : dS3All[i] >= q75 ? 'div' : 'mid';

// ---------- Chỉ số mỗi ngày ----------
const rows = [];
for (let i = 3; i < N - 1; i++) {
  if (!fits[i] || dS3All[i] === null) continue;
  const st = stateOf(i);
  const reg5 = region(fits[i].centers, 5), reg8 = region(fits[i].centers, 8);
  const top10 = topNearest(fits[i].centers, 10);
  const rec = { i, date: asc[i].date, state: st, dS3: dS3All[i], sep: fits[i].separation };
  for (const h of [1, 2, 3]) {
    if (i + h >= N) continue;
    const t = asc[i + h];
    rec['hit5_h' + h] = reg5.reduce((s, v) => s + (t.set.has(v) ? 1 : 0), 0);
    rec['exp5_h' + h] = reg5.length * P27;
    rec['excess5_h' + h] = rec['hit5_h' + h] - rec['exp5_h' + h];
    if (h === 1) {
      rec.hit8 = reg8.reduce((s, v) => s + (t.set.has(v) ? 1 : 0), 0);
      rec.exp8 = reg8.length * P27;
      rec.excess8 = rec.hit8 - rec.exp8;
      rec.top10 = top10.reduce((s, v) => s + (t.set.has(v) ? 1 : 0), 0);
      rec.excessTop10 = rec.top10 - 10 * P27;
      rec.reg5Size = reg5.length;
    }
  }
  rows.push(rec);
}

// ---------- Thống kê ----------
const mean = arr => arr.reduce((a, b) => a + b, 0) / arr.length;
function groupStat(filter, key) {
  const vals = rows.filter(r => r[key] !== undefined && filter(r)).map(r => r[key]);
  if (!vals.length) return null;
  const m = mean(vals), sd = Math.sqrt(vals.reduce((s, x) => s + (x - m) ** 2, 0) / (vals.length - 1));
  return { n: vals.length, mean: +m.toFixed(4), sd: +sd.toFixed(4), ci95Half: +(1.96 * sd / Math.sqrt(vals.length)).toFixed(4) };
}
// Block bootstrap vòng tròn cho hiệu hai nhóm (khối 30, 3.000 lần, seed cố định)
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function blockBootstrapDiff(seriesA, seriesB, block, reps, seed) {
  const rnd = mulberry32(seed);
  const diffs = [];
  const nA = seriesA.length, nB = seriesB.length;
  const meanBlocks = (arr) => {
    const n = arr.length, blocksNeeded = Math.ceil(n / block), out = [];
    let total = 0, count = 0;
    for (let k = 0; k < blocksNeeded; k++) {
      const start = Math.floor(rnd() * n);
      for (let j = 0; j < block && count < n; j++, count++) { const val = arr[(start + j) % n]; total += val; out.push(val); }
    }
    return total / count;
  };
  for (let r = 0; r < reps; r++) diffs.push(meanBlocks(seriesA) - meanBlocks(seriesB));
  diffs.sort((a, b) => a - b);
  const observed = mean(seriesA) - mean(seriesB);
  const lo = diffs[Math.floor(0.025 * reps)], hi = diffs[Math.floor(0.975 * reps)];
  const pTwo = (2 * Math.min(diffs.filter(x => x <= 0).length, diffs.filter(x => x >= 0).length) + 2) / (reps + 1);
  return { observed: +observed.toFixed(4), ci95: [+lo.toFixed(4), +hi.toFixed(4)], pTwoSided: +Math.min(1, pTwo).toFixed(4) };
}

const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: P27 },
  thresholds: { cut: CUT, holdoutStart: HOLDOUT, q25_dS3: +q25.toFixed(4), q75_dS3: +q75.toFixed(4), trainDays: trainD.length },
  meanCoverage: { region5: +mean(rows.map(r => r.reg5Size)).toFixed(2), region8: +mean(rows.map(r => region(fits[r.i].centers, 8).length)).toFixed(2) },
  groups: {
    full: {
      conv: { h1: groupStat(r => r.state === 'conv', 'excess5_h1'), h2: groupStat(r => r.state === 'conv', 'excess5_h2'), h3: groupStat(r => r.state === 'conv', 'excess5_h3'), top10: groupStat(r => r.state === 'conv', 'top10'), excess8: groupStat(r => r.state === 'conv', 'excess8') },
      div: { h1: groupStat(r => r.state === 'div', 'excess5_h1'), h2: groupStat(r => r.state === 'div', 'excess5_h2'), h3: groupStat(r => r.state === 'div', 'excess5_h3'), top10: groupStat(r => r.state === 'div', 'top10'), excess8: groupStat(r => r.state === 'div', 'excess8') },
      mid: { h1: groupStat(r => r.state === 'mid', 'excess5_h1'), top10: groupStat(r => r.state === 'mid', 'top10') }
    },
    holdout: {
      conv: { h1: groupStat(r => r.state === 'conv' && r.date >= HOLDOUT, 'excess5_h1'), top10: groupStat(r => r.state === 'conv' && r.date >= HOLDOUT, 'top10') },
      div: { h1: groupStat(r => r.state === 'div' && r.date >= HOLDOUT, 'excess5_h1'), top10: groupStat(r => r.state === 'div' && r.date >= HOLDOUT, 'top10') }
    }
  },
  allDays: { top10: groupStat(() => true, 'top10'), excess5_h1: groupStat(() => true, 'excess5_h1'), excess8: groupStat(() => true, 'excess8'), excess5_h2: groupStat(() => true, 'excess5_h2'), excess5_h3: groupStat(() => true, 'excess5_h3') }
};
// Block bootstrap cho hiệu hội tụ − phân kỳ
const conv = rows.filter(r => r.state === 'conv'), div = rows.filter(r => r.state === 'div');
out.convMinusDiv = {
  excess5_h1: blockBootstrapDiff(conv.map(r => r.excess5_h1), div.map(r => r.excess5_h1), 30, 3000, 20261222),
  excess5_h2: blockBootstrapDiff(conv.map(r => r.excess5_h2), div.map(r => r.excess5_h2), 30, 3000, 20261223),
  excess5_h3: blockBootstrapDiff(conv.map(r => r.excess5_h3), div.map(r => r.excess5_h3), 30, 3000, 20261224),
  excess8_h1: blockBootstrapDiff(conv.map(r => r.excess8), div.map(r => r.excess8), 30, 3000, 20261225),
  top10_h1: blockBootstrapDiff(conv.map(r => r.top10), div.map(r => r.top10), 30, 3000, 20261226)
};
// độ dài chuỗi trạng thái liên tiếp (chỉ dùng dữ liệu trước ngày mục tiêu)
let run = 0, prevState = null;
for (const r of rows) { if (r.state === prevState) run++; else { run = 1; prevState = r.state; } r.stateRun = run; }
out.byRunLength = [1, 2, 3, '4+'].map(k => {
  const f = r => k === '4+' ? r.stateRun >= 4 : r.stateRun === k;
  const seriesConv = rows.filter(r => f(r) && r.state === 'conv').map(r => r.excess5_h1);
  const seriesDiv = rows.filter(r => f(r) && r.state === 'div').map(r => r.excess5_h1);
  return { runLength: k, convDays: seriesConv.length, convMeanExcess5: seriesConv.length ? +mean(seriesConv).toFixed(4) : null, divDays: seriesDiv.length, divMeanExcess5: seriesDiv.length ? +mean(seriesDiv).toFixed(4) : null };
});
// Kiểm tra chuỗi "quá khứ S thấp/cao" (mức S, không phải ΔS)
const sepVals = rows.map(r => r.sep).sort((a, b) => a - b), s25 = sepVals[Math.floor(.25 * sepVals.length)], s75 = sepVals[Math.floor(.75 * sepVals.length)];
const lowS = rows.filter(r => r.sep <= s25), highS = rows.filter(r => r.sep >= s75);
out.bySeparationLevel = {
  s25: +s25.toFixed(2), s75: +s75.toFixed(2),
  convLow: { n: lowS.length, excess5_h1: +mean(lowS.map(r => r.excess5_h1)).toFixed(4), top10: +mean(lowS.map(r => r.top10)).toFixed(4) },
  divHigh: { n: highS.length, excess5_h1: +mean(highS.map(r => r.excess5_h1)).toFixed(4), top10: +mean(highS.map(r => r.top10)).toFixed(4) },
  diffExc5: blockBootstrapDiff(lowS.map(r => r.excess5_h1), highS.map(r => r.excess5_h1), 30, 3000, 20261227)
};
console.log(JSON.stringify(out, null, 2));
