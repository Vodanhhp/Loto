// Hướng nghiên cứu khác: quan hệ "số đi kèm" giữa kỳ trước và kỳ sau,
// và các mẫu liền kề (kề 1 đơn vị, cùng hàng đơn vị, lặp lại, cùng vị trí giải).
// Chia thời gian cố định: học 2005-2016, kiểm tra 2017-2022, holdout 2023-2026.
// Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả (ĐB + G1–G7) của kỳ mục tiêu.
// Chạy: node research/companion-pattern-2026-12-22.js path/to/xsmb-2-digits.csv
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
  asc.push({ date: c[ix.date], loto, all, set: new Set(all) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';

// ---------- Học ma trận chuyển tiếp s -> v từ các cặp kỳ liên tiếp trong giai đoạn học ----------
const nPrev = Array(100).fill(0), nJoint = Array.from({ length: 100 }, () => Array(100).fill(0));
for (let t = 0; t + 1 < N; t++) {
  if (!(periodOf(asc[t + 1].date) === 'learn' && periodOf(asc[t].date) === 'learn')) continue;
  for (const s of asc[t].set) {
    nPrev[s]++;
    for (const v of asc[t + 1].set) nJoint[s][v]++;
  }
}
// Xác suất P(v xuất hiện ở kỳ sau | s xuất hiện ở kỳ trước), có làm trơn nhẹ về tỷ lệ nền
const pBase = 1 - Math.pow(0.99, 27);
const P = Array.from({ length: 100 }, (_, s) => Array.from({ length: 100 }, (_, v) => {
  const a = 5; // làm trơn yếu (5 quan sát tương đương)
  return (nJoint[s][v] + a * pBase) / (nPrev[s] + a);
}));

// Ma trận chuyển tiếp theo từng vị trí giải (26 vị trí G1–G7): giá trị cùng vị trí kỳ trước → kỳ sau
const nPosPrev = Array.from({ length: 26 }, () => Array(100).fill(0));
const nPosJoint = Array.from({ length: 26 }, () => Array.from({ length: 100 }, () => Array(100).fill(0)));
for (let t = 0; t + 1 < N; t++) {
  if (!(periodOf(asc[t + 1].date) === 'learn' && periodOf(asc[t].date) === 'learn')) continue;
  for (let j = 0; j < 26; j++) {
    const s = asc[t].loto[j]; nPosPrev[j][s]++;
    for (const v of asc[t + 1].set) nPosJoint[j][s][v]++;
  }
}
const PPOS = Array.from({ length: 26 }, (_, j) => Array.from({ length: 100 }, (_, s) => Array.from({ length: 100 }, (_, v) => {
  const a = 5;
  return (nPosJoint[j][s][v] + a * pBase) / (nPosPrev[j][s] + a);
})));
function scorePositionTransition(prevSet, prevDraw) {
  return Array.from({ length: 100 }, (_, v) => { let sum = 0; for (let j = 0; j < 26; j++) sum += PPOS[j][prevDraw.loto[j]][v]; return sum; });
}

// ---------- Các hàm cho điểm ứng viên v dựa trên kỳ trước ----------
function scoreTransitionSum(prevSet) { // tổng xác suất chuyển tiếp từ các số kỳ trước
  return Array.from({ length: 100 }, (_, v) => { let s = 0; for (const p of prevSet) s += P[p][v]; return s; });
}
function scoreTransitionMax(prevSet) { // số kỳ trước có xác suất cao nhất dẫn tới v
  return Array.from({ length: 100 }, (_, v) => { let m = 0; for (const p of prevSet) if (P[p][v] > m) m = P[p][v]; return m; });
}
const cd = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 100 - d); };
function scoreNeighbor(prevSet) { // gần kề ±1 trên vòng 00–99 so với số kỳ trước
  return Array.from({ length: 100 }, (_, v) => { let s = 0; for (const p of prevSet) if (cd(v, p) === 1) s += 1; return s; });
}
function scoreSameLastDigit(prevSet) { // cùng hàng đơn vị với số kỳ trước
  const digits = new Set([...prevSet].map(p => p % 10));
  return Array.from({ length: 100 }, (_, v) => digits.has(v % 10) ? 1 : 0);
}
function scoreRepeat(prevSet) { // lặp lại đúng số kỳ trước
  return Array.from({ length: 100 }, (_, v) => prevSet.has(v) ? 1 : 0);
}
function scoreUniformTieBreak() { return Array(100).fill(0); } // đối chứng: chọn 10 số nhỏ nhất (00–09)

function evaluate(scorer, topK = 10) {
  const stats = { learn: [], valid: [], holdout: [] };
  for (let i = 1; i < N; i++) {
    const prevSet = asc[i - 1].set;
    const scores = scorer(prevSet, asc[i - 1]);
    const top = scores.map((s, v) => ({ s, v })).sort((a, b) => b.s - a.s || a.v - b.v).slice(0, topK).map(x => x.v);
    const hits = top.filter(v => asc[i].set.has(v)).length;
    stats[periodOf(asc[i].date)].push(hits);
  }
  const sum = arr => {
    const n = arr.length, avg = arr.reduce((a, b) => a + b, 0) / n;
    const sd = Math.sqrt(arr.reduce((a, b) => a + (b - avg) ** 2, 0) / (n - 1));
    const diff = avg - topK * pBase, half = 1.96 * sd / Math.sqrt(n);
    return { draws: n, avgHits: +avg.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)], hitRate: +(avg / topK).toFixed(4) };
  };
  return { valid: sum(stats.valid), holdout: sum(stats.holdout) };
}

const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: pBase, topK: 10, chancePerDraw: +(10 * pBase).toFixed(4) },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date },
  note: 'Ma trận chuyển tiếp chỉ học trên giai đoạn học 2005–2016; giai đoạn kiểm tra và holdout chưa từng được dùng để ước lượng.',
  models: {
    transition_sum: evaluate(scoreTransitionSum),
    transition_max: evaluate(scoreTransitionMax),
    position_transition: evaluate(scorePositionTransition),
    neighbor_pm1: evaluate(scoreNeighbor),
    same_last_digit: evaluate(scoreSameLastDigit),
    repeat_prev: evaluate(scoreRepeat),
    fixed_00_09: evaluate(scoreUniformTieBreak)
  }
};
console.log(JSON.stringify(out, null, 2));
