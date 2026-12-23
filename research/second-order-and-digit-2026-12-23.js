// Hướng nghiên cứu mới (23/12/2026): dự báo bậc hai (trạng thái xuất hiện 2 kỳ liên tiếp),
// chuyển tiếp theo cặp số cùng xuất hiện trong kỳ trước, và kiểm định cấu trúc chữ số.
// Chia thời gian cố định: học 2005-2016, kiểm tra 2017-2022, holdout 2023-2026.
// Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả (ĐB + G1–G7) của kỳ mục tiêu.
// Chạy: node research/second-order-and-digit-2026-12-23.js path/to/xsmb-2-digits.csv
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
  asc.push({ date: c[ix.date], loto, special, all, set: new Set(all) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';

// ---------- Phần A: kiểm định cấu trúc chữ số ----------
const tensCnt = Array(10).fill(0), unitsCnt = Array(10).fill(0);
const spTens = Array(10).fill(0), spUnits = Array(10).fill(0);
for (const d of asc) {
  for (const v of d.all) { unitsCnt[v % 10]++; tensCnt[Math.floor(v / 10)]++; }
  spUnits[d.special % 10]++; spTens[Math.floor(d.special / 10)]++;
}
const chi2 = (cnt) => {
  const tot = cnt.reduce((s, v) => s + v, 0), exp = tot / cnt.length;
  return { total: tot, expected: +exp.toFixed(2), chi2: +cnt.reduce((s, v) => s + (v - exp) ** 2 / exp, 0).toFixed(2), min: Math.min(...cnt), max: Math.max(...cnt) };
};
// Tự tương quan bậc 1 của số lượt mỗi chữ số hàng đơn vị / hàng chục trong kỳ (theo kỳ liền kề)
function lag1DigitCorr(digitFn) {
  const count = d => { const c = Array(10).fill(0); for (const v of d.all) c[digitFn(v)]++; return c; };
  const counts = asc.map(count);
  const out = [];
  for (let digit = 0; digit < 10; digit++) {
    const x = counts.slice(0, N - 1).map(c => c[digit]), y = counts.slice(1).map(c => c[digit]);
    const mx = x.reduce((s, v) => s + v, 0) / x.length, my = y.reduce((s, v) => s + v, 0) / y.length;
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < x.length; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; }
    const r = sxy / Math.sqrt(sxx * syy);
    out.push(+r.toFixed(4));
  }
  const se = 1 / Math.sqrt(N - 1);
  return { rByDigit: out, meanR: +(out.reduce((s, v) => s + v, 0) / 10).toFixed(4), seIID: +se.toFixed(4) };
}
const partA = {
  note: 'Toàn bộ 7.652 kỳ × 27 kết quả. Kỳ vọng đều cho mỗi chữ số = 10% tổng lượt.',
  unitsDigitAll: chi2(unitsCnt),
  tensDigitAll: chi2(tensCnt),
  specialUnitsDigit: chi2(spUnits),
  specialTensDigit: chi2(spTens),
  lag1AutocorrUnitsDigitCount: lag1DigitCorr(v => v % 10),
  lag1AutocorrTensDigitCount: lag1DigitCorr(v => Math.floor(v / 10))
};

// ---------- Phần B: mô hình bậc hai và cặp số (học 2005–2016) ----------
// B1. Trạng thái xuất hiện của từng số ở 2 kỳ gần nhất: 0 = cả t và t-1; 1 = chỉ t; 2 = chỉ t-1; 3 = không.
const stHit = [0, 0, 0, 0], stTot = [0, 0, 0, 0];
for (let t = 1; t + 1 < N; t++) {
  if (!(periodOf(asc[t + 1].date) === 'learn' && periodOf(asc[t].date) === 'learn' && periodOf(asc[t - 1].date) === 'learn')) continue;
  for (let v = 0; v < 100; v++) {
    const a = asc[t].set.has(v), b = asc[t - 1].set.has(v);
    const st = a && b ? 0 : a ? 1 : b ? 2 : 3;
    stTot[st]++;
    if (asc[t + 1].set.has(v)) stHit[st]++;
  }
}
const PState = stHit.map((h, j) => (h + 50 * P27) / (stTot[j] + 50)); // làm trơn yếu a = 50
function scoreOrder2(i) { // dùng trạng thái của v tại kỳ i-1 và i-2 để chấm điểm cho kỳ i
  const a1 = asc[i - 1].set, a2 = asc[i - 2].set;
  return Array.from({ length: 100 }, (_, v) => {
    const a = a1.has(v), b = a2.has(v);
    return PState[a && b ? 0 : a ? 1 : b ? 2 : 3];
  });
}

// B2. Chuyển tiếp theo cặp: P(v xuất hiện kỳ sau | a và b cùng xuất hiện kỳ trước), a < b.
// Làm trơn về tỷ lệ nền pBase với a = 100 quan sát tương đương cho mỗi cặp.
const PAIR_A = 100;
const nPair = new Uint32Array(10000);
const nPairV = new Uint32Array(10000 * 100);
for (let t = 0; t + 1 < N; t++) {
  if (!(periodOf(asc[t + 1].date) === 'learn' && periodOf(asc[t].date) === 'learn')) continue;
  const arr = [...asc[t].set].sort((x, y) => x - y);
  const nxt = [...asc[t + 1].set];
  for (let x = 0; x < arr.length; x++) for (let y = x + 1; y < arr.length; y++) {
    const p = arr[x] * 100 + arr[y];
    nPair[p]++;
    const base = p * 100;
    for (const v of nxt) nPairV[base + v]++;
  }
}
function pairProb(p, v) { return (nPairV[p * 100 + v] + PAIR_A * P27) / (nPair[p] + PAIR_A); }
// Bảng xác suất đã làm trơn để chấm điểm nhanh: 10.000 cặp × 100 số
const pairTable = new Float64Array(10000 * 100);
for (let p = 0; p < 10000; p++) {
  const n = nPair[p];
  if (!n) continue;
  const base = p * 100;
  for (let v = 0; v < 100; v++) pairTable[base + v] = (nPairV[base + v] + PAIR_A * P27) / (n + PAIR_A);
}
const pairUsed = (() => { let c = 0; for (let p = 0; p < 10000; p++) if (nPair[p] > 0) c++; return c; })();
function pairScore(i, mode) { // mode 'sum' hoặc 'max' trên các cặp của kỳ i-1
  const arr = [...asc[i - 1].set].sort((x, y) => x - y);
  const scores = new Float64Array(100);
  let used = 0;
  for (let x = 0; x < arr.length; x++) for (let y = x + 1; y < arr.length; y++) {
    const p = arr[x] * 100 + arr[y];
    if (!nPair[p]) continue;
    used++;
    const base = p * 100;
    for (let v = 0; v < 100; v++) {
      const pr = pairTable[base + v];
      if (mode === 'sum') scores[v] += pr; else if (pr > scores[v]) scores[v] = pr;
    }
  }
  if (mode === 'sum') for (let v = 0; v < 100; v++) scores[v] = used ? scores[v] / used : 0;
  return Array.from(scores);
}
function scoreFixed() { return Array(100).fill(0); }

function evaluate(scorer, topK = 10) {
  const stats = { valid: [], holdout: [] };
  for (let i = 2; i < N; i++) {
    const p = periodOf(asc[i].date);
    if (p === 'learn') continue;
    const scores = scorer(i);
    const top = scores.map((s, v) => ({ s, v })).sort((a, b) => b.s - a.s || a.v - b.v).slice(0, topK).map(x => x.v);
    stats[p].push(top.filter(v => asc[i].set.has(v)).length);
  }
  const sum = arr => {
    const n = arr.length, avg = arr.reduce((a, b) => a + b, 0) / n;
    const sd = Math.sqrt(arr.reduce((a, b) => a + (b - avg) ** 2, 0) / (n - 1));
    const diff = avg - topK * P27, half = 1.96 * sd / Math.sqrt(n);
    return { draws: n, avgHits: +avg.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)], hitRate: +(avg / topK).toFixed(4) };
  };
  return { valid: sum(stats.valid), holdout: sum(stats.holdout) };
}

const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: +P27.toFixed(6), topK: 10, chancePerDraw: +(10 * P27).toFixed(4) },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date },
  partA_digitStructure: partA,
  partB_transitionModels: {
    learnParams: { stateSmoothedProbs: PState.map(v => +v.toFixed(4)), stateCounts: stTot, stateHits: stHit, pairSmoothing: PAIR_A, pairsSeenInLearn: pairUsed },
    models: {
      order2_state: evaluate(scoreOrder2),
      pair_transition_sum: evaluate(i => pairScore(i, 'sum')),
      pair_transition_max: evaluate(i => pairScore(i, 'max')),
      fixed_00_09: evaluate(scoreFixed)
    }
  }
};
console.log(JSON.stringify(out, null, 2));
