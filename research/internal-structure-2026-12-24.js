// Hướng nghiên cứu mới: cấu trúc nội bộ một kỳ XSMB.
// Kiểm tra quan hệ giữa các số trong cùng ngày so với mốc ngẫu nhiên độc lập đều.
// Chia thời gian cố định: học 2005–2016, kiểm tra 2017–2022, holdout 2023–2026.
// Chạy: node research/internal-structure-2026-12-24.js path/to/xsmb-2-digits.csv
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const raw = fs.readFileSync(csvPath, 'utf8');
const lines = raw.trim().split(/\r?\n/);
const head = lines.shift().split(',');
const ix = Object.fromEntries(head.map((h, i) => [h, i]));
const prizeCols = head.filter(h => /^prize\d/.test(h));
const asc = [];
for (const line of lines) {
  const c = line.split(',');
  if (!c[ix.date]) continue;
  const rawVals = ['special', ...prizeCols].map(k => (c[ix[k]] || '').trim());
  if (!rawVals.every(t => /^\d+$/.test(t))) continue;
  const vals = rawVals.map(Number);
  if (!vals.every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  const special = vals[0];
  const loto = vals.slice(1);
  asc.push({ date: c[ix.date], special, prize1: loto[0], loto, all: [special, ...loto] });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';
const mirror = x => (x + 5) % 10;
const rev = v => (v % 10) * 10 + Math.floor(v / 10);
const circDist = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 100 - d); };
const normCdf = x => { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; };

// ---------- Kiểm định tỷ lệ nhị phân (0/1 mỗi kỳ) so với mốc p0 ----------
function rateSummary(flags, p0) {
  const n = flags.length, k = flags.reduce((a, b) => a + b, 0);
  const p = k / n, se = Math.sqrt(p0 * (1 - p0) / n), diff = p - p0, z = diff / se;
  return { draws: n, events: k, rate: +p.toFixed(4), baseline: +p0.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - 1.96 * se).toFixed(4), +(diff + 1.96 * se).toFixed(4)], z: +z.toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(z))))).toFixed(4) };
}
// ---------- Kiểm định trung bình (số mỗi kỳ) so với mốc mean0 ----------
function meanSummary(vals, mean0) {
  const n = vals.length, avg = vals.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(vals.reduce((a, b) => a + (b - avg) ** 2, 0) / Math.max(1, n - 1));
  const se = sd / Math.sqrt(n), diff = avg - mean0, z = diff / se;
  return { draws: n, mean: +avg.toFixed(4), baseline: +mean0.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - 1.96 * se).toFixed(4), +(diff + 1.96 * se).toFixed(4)], z: +z.toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(z))))).toFixed(4) };
}

const P26 = 1 - Math.pow(0.99, 26); // mốc 1 số xuất hiện trong 26 lô
const P25 = 1 - Math.pow(0.99, 25); // mốc 1 số xuất hiện trong 25 lô còn lại sau G1
// Mốc cho các đại lượng cấu trúc một kỳ: rút 27 số độc lập đều trên 00–99.
// distinct_count: E = 100*(1-0.99^27)
const E_DISTINCT = 100 * (1 - Math.pow(0.99, 27));
// distinct_tens_digits / distinct_units_digits: 10*(1-0.9^27)
const E_DISTINCT_DIGIT = 10 * (1 - Math.pow(0.9, 27));
// Cặp vị trí (i<j) trong 27 vị trí: 351 cặp.
// Khoảng cách vòng ≤5 (không kể trùng số): mỗi số có 10 số lân cận trong 1..5 (5 gần + 5 xa? không, trên vòng tròn 00–99,
// các số cách 1..5 theo khoảng cách ngắn nhất có 10 số), nên xác suất = 0,10.
// Trùng số đúng (khoảng cách 0): xác suất = 0,01.
const PAIRS = 27 * 26 / 2;
const E_NEAR = PAIRS * 0.10;
const E_SAME = PAIRS * 0.01;
const E_AVG_DIST = 25; // khoảng cách vòng tròn trung bình của hai số ngẫu nhiên đều trên 00–99

const per = { learn: { de_in_lo: [], de_dao_in_lo: [], de_bong_in_lo: [], g1_in_other_lo: [], distinct: [], distinctTens: [], distinctUnits: [], nearPairs: [], samePairs: [], avgPairDist: [] },
  valid: { de_in_lo: [], de_dao_in_lo: [], de_bong_in_lo: [], g1_in_other_lo: [], distinct: [], distinctTens: [], distinctUnits: [], nearPairs: [], samePairs: [], avgPairDist: [] },
  holdout: { de_in_lo: [], de_dao_in_lo: [], de_bong_in_lo: [], g1_in_other_lo: [], distinct: [], distinctTens: [], distinctUnits: [], nearPairs: [], samePairs: [], avgPairDist: [] } };
for (const d of asc) {
  const b = per[periodOf(d.date)];
  const lotoSet = new Set(d.loto);
  const a = Math.floor(d.special / 10), c = d.special % 10;
  const bong = mirror(a) * 10 + mirror(c);
  const g1 = d.prize1;
  const g1InOther = d.loto.slice(1).some(v => v === g1); // G1 so với 25 vị trí lô còn lại
  b.de_in_lo.push(lotoSet.has(d.special) ? 1 : 0);
  b.de_dao_in_lo.push(lotoSet.has(rev(d.special)) ? 1 : 0);
  b.de_bong_in_lo.push(lotoSet.has(bong) ? 1 : 0);
  b.g1_in_other_lo.push(g1InOther ? 1 : 0);
  const all = d.all;
  b.distinct.push(new Set(all).size);
  b.distinctTens.push(new Set(all.map(v => Math.floor(v / 10))).size);
  b.distinctUnits.push(new Set(all.map(v => v % 10)).size);
  let near = 0, same = 0, distSum = 0;
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const dd = circDist(all[i], all[j]);
    distSum += dd;
    if (dd === 0) same++;
    else if (dd <= 5) near++;
  }
  b.nearPairs.push(near);
  b.samePairs.push(same);
  b.avgPairDist.push(distSum / PAIRS);
}

const tests = {
  de_in_lo: ['de_in_lo', 'rate', P26],
  de_dao_in_lo: ['de_dao_in_lo', 'rate', P26],
  de_bong_in_lo: ['de_bong_in_lo', 'rate', P26],
  g1_in_other_lo: ['g1_in_other_lo', 'rate', P25],
  distinct_count: ['distinct', 'mean', E_DISTINCT],
  distinct_tens: ['distinctTens', 'mean', E_DISTINCT_DIGIT],
  distinct_units: ['distinctUnits', 'mean', E_DISTINCT_DIGIT],
  near_pairs_le5: ['nearPairs', 'mean', E_NEAR],
  same_pairs: ['samePairs', 'mean', E_SAME],
  avg_pair_distance: ['avgPairDist', 'mean', E_AVG_DIST]
};
const results = {};
for (const [name, [key, kind, base]] of Object.entries(tests)) {
  const fn = kind === 'rate' ? rateSummary : meanSummary;
  results[name] = Object.fromEntries(['learn', 'valid', 'holdout'].map(p => [p, fn(per[p][key], base)]));
}

// ---------- Mô phỏng đối chứng 20.000 kỳ độc lập đều (seed cố định) ----------
let seed = 20261224;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
function simSummary() {
  const M = 20000;
  let sumDist = 0, sumNear = 0, sumSame = 0, sumTens = 0, sumUnits = 0;
  for (let s = 0; s < M; s++) {
    const arr = []; for (let i = 0; i < 27; i++) arr.push(Math.floor(rnd() * 100));
    const st = new Set(), su = new Set();
    for (const v of arr) { st.add(Math.floor(v / 10)); su.add(v % 10); }
    sumTens += st.size; sumUnits += su.size;
    for (let i = 0; i < 27; i++) for (let j = i + 1; j < 27; j++) {
      const dd = circDist(arr[i], arr[j]);
      sumDist += dd;
      if (dd === 0) sumSame++; else if (dd <= 5) sumNear++;
    }
  }
  return {
    distinctTens: +(sumTens / M).toFixed(4),
    distinctUnits: +(sumUnits / M).toFixed(4),
    nearPairs: +(sumNear / M).toFixed(4),
    samePairs: +(sumSame / M).toFixed(4),
    avgPairDist: +(sumDist / M / PAIRS).toFixed(4)
  };
}
const sim = simSummary();

const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pIn26: +P26.toFixed(6), pIn25: +P25.toFixed(6) },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date },
  tests: results,
  nullSimulation: sim,
  notes: [
    'Cả 10 kiểm định không học tham số; các giai đoạn chỉ dùng để kiểm tra độ ổn định theo thời gian và tránh chọn lọc mẫu.',
    'Mốc ngẫu nhiên: 27 số độc lập đều trên 00–99. de_in_lo, de_dao_in_lo, de_bong_in_lo: xác suất 1 số cố định nằm trong 26 lô = 1 − 0,99^26 = 0,2296. g1_in_other_lo: 1 − 0,99^25 = 0,2222.',
    'near_pairs_le5: số cặp vị trí (i<j) có khoảng cách vòng tròn 1–5; same_pairs: khoảng cách 0 (trùng số); avg_pair_distance: khoảng cách vòng tròn trung bình của 351 cặp.',
    'Với 10 kiểm định × 3 giai đoạn, cần xem cả hiệu chỉnh đa kiểm định; kết quả được tóm tắt trong báo cáo.'
  ]
};
console.log(JSON.stringify(out, null, 2));
