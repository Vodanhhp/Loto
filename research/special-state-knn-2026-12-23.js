// Hướng nghiên cứu mới: quy tắc dân gian từ giải ĐB kỳ trước, tần suất theo thứ × từng số,
// và mô hình láng giềng gần nhất theo trạng thái 27 số (kNN Jaccard).
// Chia thời gian cố định: học 2005-2016, kiểm tra 2017-2022, holdout 2023-2026.
// Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả (ĐB + G1–G7) của kỳ mục tiêu.
// Chạy: node research/special-state-knn-2026-12-23.js path/to/xsmb-2-digits.csv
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
  const all = [special, ...loto];
  const uniq = [...new Set(all)];
  asc.push({ date: c[ix.date], special, loto, all, uniq, set: new Set(all) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';
const weekdayOf = d => { const [y, m, dd] = d.split('-').map(Number); return new Date(Date.UTC(y, m - 1, dd)).getUTCDay(); };

// ---------- Mô hình 1: quy tắc dân gian từ giải ĐB kỳ trước ----------
// Danh sách ứng viên cố định theo thứ tự ưu tiên, sinh từ số đề ab (a hàng chục, b hàng đơn vị),
// bóng số m(x) = (x + 5) % 10. Lấy tối đa 10 số khác nhau, thiếu thì bù từ 00 tăng dần.
const mirror = x => (x + 5) % 10, two = (x, y) => x * 10 + y;
function specialRuleTop10(ab) {
  const a = Math.floor(ab / 10), b = ab % 10, ma = mirror(a), mb = mirror(b);
  const cand = [ab, two(b, a), two(ma, mb), two(mb, ma), two(a, mb), two(ma, b), two(b, ma), two(mb, a), two(a, a), two(b, b), two(ma, ma), two(mb, mb), two(a, 0), two(b, 0), two(0, a), two(0, b)];
  const out = [];
  for (const v of cand) if (!out.includes(v)) out.push(v);
  for (let v = 0; out.length < 10 && v < 100; v++) if (!out.includes(v)) out.push(v);
  return out.slice(0, 10);
}

// ---------- Mô hình 2: tần suất từng số theo thứ trong tuần (học 2005–2016) ----------
const wdDraws = Array(7).fill(0), wdHits = Array.from({ length: 7 }, () => Array(100).fill(0));
for (const d of asc) {
  if (periodOf(d.date) !== 'learn') continue;
  const wd = weekdayOf(d.date);
  wdDraws[wd]++;
  d.uniq.forEach(v => wdHits[wd][v]++);
}
const WD_SMOOTH = 200;
const PW = Array.from({ length: 7 }, (_, wd) => Array.from({ length: 100 }, (_, v) => (wdHits[wd][v] + WD_SMOOTH * P27) / (wdDraws[wd] + WD_SMOOTH)));
function weekdayTop10(date) {
  const wd = weekdayOf(date), p = PW[wd];
  return Array.from({ length: 100 }, (_, v) => v).sort((x, y) => p[y] - p[x] || x - y).slice(0, 10);
}

// ---------- Mô hình 3: kNN trạng thái (Jaccard của tập 27 số, k = 100 láng giềng gần nhất) ----------
// Mỗi kỳ lưu bitmask 100 bit (4 từ 32 bit) để tính giao nhanh.
const W = 4;
const masks = asc.map(d => {
  const m = new Uint32Array(W);
  for (const v of d.uniq) m[v >> 5] |= (1 << (v & 31));
  return m;
});
const popcnt = x => { x = x - ((x >> 1) & 0x55555555); x = (x & 0x33333333) + ((x >> 2) & 0x33333333); return (((x + (x >> 4)) & 0x0F0F0F0F) * 0x01010101) >> 24; };
const KN = 100, KNN_SMOOTH = 100;
function knnTop10(t) {
  // Ứng viên láng giềng j <= t-2 (cần kỳ j+1 nằm trước kỳ mục tiêu t)
  const mt = masks[t], st = asc[t].uniq.length;
  const sims = [];
  for (let j = 0; j <= t - 2; j++) {
    const mj = masks[j];
    let inter = 0;
    for (let w = 0; w < W; w++) inter += popcnt(mt[w] & mj[w]);
    const uni = st + asc[j].uniq.length - inter;
    sims.push([inter / uni, j]);
  }
  // Sắp xếp giảm dần theo Jaccard, hoà thì ưu tiên kỳ gần hơn (j lớn hơn)
  sims.sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  const hits = Array(100).fill(0);
  for (let q = 0; q < KN && q < sims.length; q++) {
    const nxt = asc[sims[q][1] + 1];
    for (const v of nxt.uniq) hits[v]++;
  }
  const m = Math.min(KN, sims.length);
  const score = hits.map(h => (h + KNN_SMOOTH * P27) / (m + KNN_SMOOTH));
  return Array.from({ length: 100 }, (_, v) => v).sort((x, y) => score[y] - score[x] || x - y).slice(0, 10);
}

const fixedTop10 = () => Array.from({ length: 10 }, (_, i) => i);

function summarize(arr) {
  const n = arr.length, avg = arr.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(arr.reduce((a, b) => a + (b - avg) ** 2, 0) / Math.max(1, n - 1));
  const diff = avg - 10 * P27, half = 1.96 * sd / Math.sqrt(n);
  const se = sd / Math.sqrt(n);
  return { draws: n, avgHits: +avg.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)], hitRate: +(avg / 10).toFixed(4), z: +(diff / se).toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(diff / se))))).toFixed(4) };
}
function normCdf(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; }

const stats = { special_rule10: { valid: [], holdout: [] }, weekday_number: { valid: [], holdout: [] }, knn_state: { valid: [], holdout: [] }, fixed_00_09: { valid: [], holdout: [] } };
for (let t = 1; t < N; t++) {
  const per = periodOf(asc[t].date);
  if (per === 'learn') continue;
  const target = asc[t].set;
  const count = top => top.filter(v => target.has(v)).length;
  const prevSpecial = asc[t - 1].special;
  stats.special_rule10[per].push(count(specialRuleTop10(prevSpecial)));
  stats.weekday_number[per].push(count(weekdayTop10(asc[t].date)));
  stats.fixed_00_09[per].push(count(fixedTop10()));
  stats.knn_state[per].push(count(knnTop10(t)));
}

// ---------- Phần mô tả: số kép (00,11,...,99) và chuyển tiếp kép ----------
const isDouble = v => v % 10 === Math.floor(v / 10);
let dblTotal = 0, nrmTotal = 0, dblDraws = 0, dblLag = 0, dblNext = 0;
for (let t = 0; t < N; t++) {
  const dbl = asc[t].uniq.filter(isDouble).length;
  dblTotal += dbl; nrmTotal += asc[t].uniq.length - dbl;
  if (dbl > 0) dblDraws++;
  if (t > 0) {
    const prevHasDbl = asc[t - 1].uniq.some(isDouble);
    if (prevHasDbl) { dblLag++; if (dbl > 0) dblNext++; }
  }
}
const pDouble = dblTotal / (N * 10), pNormal = nrmTotal / (N * 90);
const sePct = Math.sqrt(P27 * (1 - P27) / N);
const wdChi = (() => {
  const exp = N / 7; let chi = 0; const cnt = Array(7).fill(0);
  for (const d of asc) cnt[weekdayOf(d.date)]++;
  for (const c of cnt) chi += (c - exp) ** 2 / exp;
  return { counts: cnt, chi2: +chi.toFixed(2), df: 6 };
})();

const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: +P27.toFixed(6), topK: 10, chancePerDraw: +(10 * P27).toFixed(4) },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date },
  models: Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, { valid: summarize(v.valid), holdout: summarize(v.holdout) }])),
  doubles: {
    distinctDoubleHits: dblTotal, distinctNonDoubleHits: nrmTotal,
    ratePerDoubleNumber: +pDouble.toFixed(4), ratePerNonDoubleNumber: +pNormal.toFixed(4),
    z: +(((pDouble - pNormal) / sePct)).toFixed(2),
    drawsWithAnyDouble: dblDraws, shareDrawsWithAnyDouble: +(dblDraws / N).toFixed(4),
    lag1: { prevDrawHasDouble: dblLag, nextDrawHasDouble: dblNext, rate: +(dblNext / dblLag).toFixed(4), base: +(dblDraws / N).toFixed(4) }
  },
  weekdayCalendar: wdChi,
  notes: [
    'Mô hình chỉ dùng thông tin trước kỳ mục tiêu; tham số học trên 2005–2016 (weekday_number) hoặc không cần học (special_rule10, knn_state với k=100 cố định trước).',
    'knn_state: láng giềng j ≤ t-2 để kỳ kế tiếp của láng giềng luôn nằm trước kỳ mục tiêu; làm trơn 100 quan sát tương đương về tỷ lệ nền.'
  ]
};
console.log(JSON.stringify(out, null, 2));
