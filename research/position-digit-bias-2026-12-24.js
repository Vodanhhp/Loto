// Hướng nghiên cứu mới: thiên lệch cơ cấu quay theo vị trí giải × chữ số.
// (a) Kiểm định phân bố 10 chữ số (hàng chục, hàng đơn vị) cho từng vị trí giải.
// (b) Kiểm tra độ bền: thiên lệch nửa đầu và nửa sau lịch sử có tương quan không.
// (c) Mô hình dự báo: điểm từng số 00–99 = tổng xác suất chữ số theo vị trí (học 2005–2016),
//     chọn Top 10, đánh giá trên kiểm tra 2017–2022 và holdout 2023–2026.
// Chạy: node research/position-digit-bias-2026-12-24.js path/to/xsmb-2-digits.csv
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const raw = fs.readFileSync(csvPath, 'utf8');
const lines = raw.trim().split(/\r?\n/);
const head = lines.shift().split(',');
const ix = Object.fromEntries(head.map((h, i) => [h, i]));
const cols = head.filter(h => h !== 'date');
const asc = [];
for (const line of lines) {
  const c = line.split(',');
  if (!c[ix.date]) continue;
  const rawVals = cols.map(k => (c[ix[k]] || '').trim());
  if (rawVals.length !== 27 || !rawVals.every(t => /^\d+$/.test(t))) continue;
  const vals = rawVals.map(Number);
  if (!vals.every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  const special = vals[0];
  const all = vals.slice(1).sort((x, y) => x - y);
  asc.push({ date: c[ix.date], vals, special, set: new Set([special, ...all]) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';

// ---------- Hàm phân phối chi bình phương ----------
function lnGamma(x) {
  const g = 7, C = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.50734327872191, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lnGamma(1 - x);
  x -= 1;
  let a = C[0];
  const t = x + g + 0.5;
  for (let i = 1; i < g + 2; i++) a += C[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}
function gammpSeries(a, x) {
  let ap = a, sum = 1 / a, del = sum;
  for (let n = 1; n < 2000; n++) {
    ap++; del *= x / ap; sum += del;
    if (Math.abs(del) < Math.abs(sum) * 1e-15) break;
  }
  return sum * Math.exp(-x + a * Math.log(x) - lnGamma(a));
}
function gammq(a, x) {
  if (x <= 0) return 1;
  if (x < a + 1) return 1 - gammpSeries(a, x);
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 2000; i++) {
    const an = -i * (i - a);
    b += 2; d = an * d + b;
    if (Math.abs(d) < 1e-300) d = 1e-300;
    c = b + an / c;
    if (Math.abs(c) < 1e-300) c = 1e-300;
    d = 1 / d; const del = d * c; h *= del;
    if (Math.abs(del - 1) < 1e-15) break;
  }
  return Math.exp(-x + a * Math.log(x) - lnGamma(a)) * h;
}
const chi2sf = (x, df) => gammq(df / 2, x / 2);
const normCdf = x => { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; };

// ---------- (a) Kiểm định phân bố chữ số theo vị trí ----------
// Mỗi vị trí có 2 chuỗi: chữ số hàng chục và hàng đơn vị (54 chuỗi, 540 ô).
const series = [];
for (let j = 0; j < cols.length; j++) {
  for (const kind of ['tens', 'units']) {
    const cnt = Array(10).fill(0);
    for (const d of asc) { const v = d.vals[j]; cnt[kind === 'tens' ? Math.floor(v / 10) : v % 10]++; }
    const exp = N / 10;
    let chi2 = 0;
    for (const c of cnt) chi2 += (c - exp) ** 2 / exp;
    series.push({ position: cols[j], digit: kind, counts: cnt, chi2: +chi2.toFixed(3), p: +chi2sf(chi2, 9).toFixed(6) });
  }
}
const totalChi2 = series.reduce((a, s) => a + s.chi2, 0);
const totalChi2P = chi2sf(totalChi2, 54 * 9);
const BONF = 0.05 / series.length;
const flagged = series.filter(s => s.p < BONF);
const minP = Math.min(...series.map(s => s.p));
const topDeviations = series.slice().sort((a, b) => b.chi2 - a.chi2).slice(0, 8).map(s => ({
  position: s.position, digit: s.digit, chi2: s.chi2, p: s.p,
  counts: s.counts, topDigit: s.counts.indexOf(Math.max(...s.counts)), topCount: Math.max(...s.counts)
}));

// ---------- (b) Độ bền: nửa đầu vs nửa sau; học vs holdout ----------
function devCells(rows) {
  const out = [];
  for (let j = 0; j < cols.length; j++) {
    for (const kind of ['tens', 'units']) {
      const cnt = Array(10).fill(0);
      for (const d of rows) { const v = d.vals[j]; cnt[kind === 'tens' ? Math.floor(v / 10) : v % 10]++; }
      const n = rows.length;
      for (let k = 0; k < 10; k++) out.push(cnt[k] / n - 0.1);
    }
  }
  return out;
}
function corr(a, b) {
  const n = a.length, ma = a.reduce((x, y) => x + y, 0) / n, mb = b.reduce((x, y) => x + y, 0) / n;
  let sab = 0, saa = 0, sbb = 0;
  for (let i = 0; i < n; i++) { const x = a[i] - ma, y = b[i] - mb; sab += x * y; saa += x * x; sbb += y * y; }
  const r = sab / Math.sqrt(saa * sbb);
  const z = r * Math.sqrt(n - 2) / Math.sqrt(1 - r * r);
  return { r: +r.toFixed(4), z: +z.toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(z))))).toFixed(4), cells: n };
}
const half = Math.floor(N / 2);
const persistence = {
  firstHalfVsSecondHalf: corr(devCells(asc.slice(0, half)), devCells(asc.slice(half))),
  learnVsHoldout: corr(devCells(asc.filter(d => periodOf(d.date) === 'learn')), devCells(asc.filter(d => periodOf(d.date) === 'holdout')))
};

// ---------- (c) Mô hình dự báo từ thiên lệch chữ số theo vị trí ----------
// Học phân bố chữ số từng vị trí trên 2005–2016, làm trơn Dirichlet về 0.1.
const LEARN_N = asc.filter(d => periodOf(d.date) === 'learn').length;
const SMOOTH = 500;
const pT = [], pU = [];
for (let j = 0; j < cols.length; j++) {
  const ct = Array(10).fill(0), cu = Array(10).fill(0);
  for (const d of asc) {
    if (periodOf(d.date) !== 'learn') continue;
    const v = d.vals[j];
    ct[Math.floor(v / 10)]++; cu[v % 10]++;
  }
  pT.push(ct.map(c => (c + SMOOTH * 0.1) / (LEARN_N + SMOOTH)));
  pU.push(cu.map(c => (c + SMOOTH * 0.1) / (LEARN_N + SMOOTH)));
}
function posDigitTop10() {
  const score = Array.from({ length: 100 }, (_, v) => {
    const a = Math.floor(v / 10), b = v % 10;
    let s = 0;
    for (let j = 0; j < cols.length; j++) s += pT[j][a] * pU[j][b];
    return s;
  });
  return Array.from({ length: 100 }, (_, v) => v).sort((x, y) => score[y] - score[x] || x - y).slice(0, 10);
}
const fixedTop10 = () => Array.from({ length: 10 }, (_, i) => i);
function summarize(arr) {
  const n = arr.length, avg = arr.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(arr.reduce((a, b) => a + (b - avg) ** 2, 0) / Math.max(1, n - 1));
  const diff = avg - 10 * P27, halfCi = 1.96 * sd / Math.sqrt(n), se = sd / Math.sqrt(n);
  return { draws: n, avgHits: +avg.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - halfCi).toFixed(4), +(diff + halfCi).toFixed(4)], hitRate: +(avg / 10).toFixed(4), z: +(diff / se).toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(diff / se))))).toFixed(4) };
}
const top10 = posDigitTop10();
const control = fixedTop10();
const stats = { pos_digit_top10: { learn: [], valid: [], holdout: [] }, fixed_00_09: { learn: [], valid: [], holdout: [] } };
for (const d of asc) {
  const per = periodOf(d.date);
  const count = top => top.filter(v => d.set.has(v)).length;
  stats.pos_digit_top10[per].push(count(top10));
  stats.fixed_00_09[per].push(count(control));
}

const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, positions: cols.length, pAppear27: +P27.toFixed(6), chanceTop10: +(10 * P27).toFixed(4) },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date },
  fairness: {
    tests: series.length,
    bonferroniAlpha: +BONF.toFixed(5),
    flaggedCount: flagged.length,
    minP: +minP.toFixed(6),
    totalChi2: +totalChi2.toFixed(2),
    totalDf: 54 * 9,
    totalP: +totalChi2P.toFixed(6),
    expectedChi2PerTest: 9,
    topDeviations
  },
  persistence,
  model: {
    pos_digit_top10: Object.fromEntries(['learn', 'valid', 'holdout'].map(p => [p, summarize(stats.pos_digit_top10[p])])),
    fixed_00_09: Object.fromEntries(['learn', 'valid', 'holdout'].map(p => [p, summarize(stats.fixed_00_09[p])])),
    top10
  },
  notes: [
    'Kiểm định công bằng: 54 chuỗi (27 vị trí × hàng chục/hàng đơn vị), mỗi chuỗi chi bình phương df 9; hiệu chỉnh Bonferroni 54 kiểm định.',
    'Độ bền: tương quan Pearson của độ lệch tần suất từng ô (540 ô) giữa hai nửa lịch sử và giữa học với holdout.',
    'Mô hình pos_digit_top10 ước lượng xác suất chữ số hàng chục và hàng đơn vị riêng cho từng vị trí trên 2005–2016 (làm trơn 500 quan sát tương đương), giả định hai chữ số độc lập trong cùng vị trí; không thay đổi theo kỳ nên cùng một Top 10 cho mọi kỳ.'
  ]
};
console.log(JSON.stringify(out, null, 2));
