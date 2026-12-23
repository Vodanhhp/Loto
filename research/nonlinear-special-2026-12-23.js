// Hướng nghiên cứu mới: cây tăng cường độ dốc (gradient boosted trees, phi tuyến) trên đặc trưng quá khứ,
// chuyển tiếp thực nghiệm từ giải ĐB kỳ trước ("bạc nhớ"), và trạng thái "nháy" (số xuất hiện >= 2 lần trong kỳ trước).
// Chia thời gian cố định: học 2005-2016, kiểm tra 2017-2022, chốt 2023-2026. Không dùng kiểm tra/chốt để chọn tham số.
// Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả (ĐB + G1–G7) của kỳ mục tiêu.
// Chạy: node research/nonlinear-special-2026-12-23.js path/to/xsmb-2-digits.csv
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const rawCsv = fs.readFileSync(csvPath, 'utf8');
const lines = rawCsv.trim().split(/\r?\n/);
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
  const presence = new Uint8Array(100), mult = new Uint8Array(100);
  for (const v of all) { presence[v] = 1; mult[v]++; }
  asc.push({ date: c[ix.date], special, all, presence, mult });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';
const weekdayOf = d => { const [y, m, dd] = d.split('-').map(Number); return new Date(Date.UTC(y, m - 1, dd)).getUTCDay(); };

// ---------- Đặc trưng từng số (chỉ từ các kỳ trước kỳ mục tiêu) ----------
const WINDOWS = [10, 30, 90, 365];
const counts = Object.fromEntries(WINDOWS.map(w => [w, Array(100).fill(0)]));
const queues = Object.fromEntries(WINDOWS.map(w => [w, []]));
const lastSeen = Array(100).fill(-1);
const ewm = Array(100).fill(0);
const DECAY = Math.pow(0.5, 1 / 45);
let prevPresence = new Uint8Array(100);
const FCOUNT = 15;
const FEATURE_NAMES = ['freq10', 'freq30', 'freq90', 'freq365', 'gap', 'ewm45', 'lastDraw', 'wd_1', 'wd_2', 'wd_3', 'wd_4', 'wd_5', 'wd_6', 'gapSq', 'ewmSq'];
const rawAll = new Float32Array(N * 100 * FCOUNT);
function makeFeatures(idx) {
  const wd = weekdayOf(asc[idx].date);
  const o0 = idx * 100 * FCOUNT;
  const maxW = WINDOWS[WINDOWS.length - 1];
  let maxEwm = 1e-9;
  for (let v = 0; v < 100; v++) if (ewm[v] > maxEwm) maxEwm = ewm[v];
  for (let v = 0; v < 100; v++) {
    const o = o0 + v * FCOUNT;
    const gap = lastSeen[v] < 0 ? maxW : Math.min(maxW, idx - lastSeen[v]);
    const g = gap / maxW, e = ewm[v] / maxEwm;
    rawAll[o] = counts[10][v] / 10;
    rawAll[o + 1] = counts[30][v] / 30;
    rawAll[o + 2] = counts[90][v] / 90;
    rawAll[o + 3] = counts[365][v] / 365;
    rawAll[o + 4] = g;
    rawAll[o + 5] = e;
    rawAll[o + 6] = prevPresence[v];
    for (let k = 0; k < 6; k++) rawAll[o + 7 + k] = (wd === k + 1) ? 1 : 0;
    rawAll[o + 13] = g * g;
    rawAll[o + 14] = e * e;
  }
}
function addDay(idx) {
  const p = asc[idx].presence;
  for (const w of WINDOWS) {
    const q = queues[w];
    q.push(p);
    for (let v = 0; v < 100; v++) if (p[v]) counts[w][v]++;
    if (q.length > w) { const old = q.shift(); for (let v = 0; v < 100; v++) if (old[v]) counts[w][v]--; }
  }
  for (let v = 0; v < 100; v++) { ewm[v] *= DECAY; if (p[v]) { ewm[v] += 1; lastSeen[v] = idx; } }
  prevPresence = p;
}
for (let i = 0; i < N; i++) {
  if (i >= 365) makeFeatures(i);
  addDay(i);
}

// ---------- Lượng tử hoá 16 mức theo phân vị giai đoạn học ----------
const BINS = 16;
const learnIdx = [];
for (let i = 365; i < N; i++) if (periodOf(asc[i].date) === 'learn') learnIdx.push(i);
const thresh = Array.from({ length: FCOUNT }, () => new Float64Array(BINS - 1));
for (let f = 0; f < FCOUNT; f++) {
  const vals = [];
  for (const i of learnIdx) {
    const o0 = i * 100 * FCOUNT + f;
    for (let v = 0; v < 100; v += 5) vals.push(rawAll[o0 + v * FCOUNT]);
  }
  vals.sort((a, b) => a - b);
  for (let b = 1; b < BINS; b++) thresh[f][b - 1] = vals[Math.floor(vals.length * b / BINS)];
}
const binAll = new Uint8Array(N * 100 * FCOUNT);
for (let i = 365; i < N; i++) {
  const o0 = i * 100 * FCOUNT;
  for (let v = 0; v < 100; v++) {
    const o = o0 + v * FCOUNT;
    for (let f = 0; f < FCOUNT; f++) {
      const val = rawAll[o + f], th = thresh[f];
      let b = 0;
      while (b < BINS - 1 && val > th[b]) b++;
      binAll[o + f] = b;
    }
  }
}

// ---------- Cây tăng cường độ dốc (logistic loss) ----------
const GBM = { trees: 60, depth: 2, lr: 0.1, minLeaf: 500, l2: 1.0 };
const nLearnRows = learnIdx.length * 100;
const trainRows = new Int32Array(nLearnRows), trainY = new Uint8Array(nLearnRows), rowBase = new Int32Array(nLearnRows);
{ let r = 0; for (const i of learnIdx) { const o0 = i * 100 * FCOUNT; for (let v = 0; v < 100; v++) { trainRows[r] = r; rowBase[r] = o0 + v * FCOUNT; trainY[r] = asc[i].presence[v]; r++; } } }
let baseRate = 0; for (let r = 0; r < nLearnRows; r++) baseRate += trainY[r]; baseRate /= nLearnRows;
const logit = p => Math.log(p / (1 - p)), sigmoid = z => z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z));
const F = new Float32Array(nLearnRows).fill(logit(baseRate));
const trees = [];

function buildNode(rows, grad, hess, depth) {
  // rows: Int32Array chỉ số dòng; trả về nút lá hoặc nút tách
  let G = 0, H = 0;
  for (const r of rows) { G += grad[r]; H += hess[r]; }
  const leafVal = -GBM.lr * G / (H + GBM.l2);
  if (depth === 0 || rows.length < 2 * GBM.minLeaf) return { leaf: true, val: leafVal };
  let best = null;
  for (let f = 0; f < FCOUNT; f++) {
    const hg = new Float64Array(BINS), hh = new Float64Array(BINS), hn = new Int32Array(BINS);
    for (const r of rows) { const b = binAll[rowBase[r] + f]; hg[b] += grad[r]; hh[b] += hess[r]; hn[b]++; }
    let gl = 0, hl = 0, nl = 0;
    for (let b = 0; b < BINS - 1; b++) {
      gl += hg[b]; hl += hh[b]; nl += hn[b];
      if (nl < GBM.minLeaf || rows.length - nl < GBM.minLeaf) continue;
      const gr = G - gl, hr = H - hl;
      const gain = gl * gl / (hl + GBM.l2) + gr * gr / (hr + GBM.l2) - G * G / (H + GBM.l2);
      if (!best || gain > best.gain) best = { f, b, gain };
    }
  }
  if (!best) return { leaf: true, val: leafVal };
  const left = [], right = [];
  for (const r of rows) { if (binAll[rowBase[r] + best.f] <= best.b) left.push(r); else right.push(r); }
  if (left.length < GBM.minLeaf || right.length < GBM.minLeaf) return { leaf: true, val: leafVal };
  return { leaf: false, f: best.f, b: best.b, left: buildNode(Int32Array.from(left), grad, hess, depth - 1), right: buildNode(Int32Array.from(right), grad, hess, depth - 1) };
}
const grad = new Float32Array(nLearnRows), hess = new Float32Array(nLearnRows);
for (let t = 0; t < GBM.trees; t++) {
  for (let r = 0; r < nLearnRows; r++) { const p = sigmoid(F[r]); grad[r] = p - trainY[r]; hess[r] = Math.max(1e-6, p * (1 - p)); }
  const tree = buildNode(trainRows, grad, hess, GBM.depth);
  trees.push(tree);
  // cập nhật F
  function apply(node, rows) {
    if (node.leaf) { for (const r of rows) F[r] += node.val; return; }
    const l = [], rr = [];
    for (const r of rows) { if (binAll[rowBase[r] + node.f] <= node.b) l.push(r); else rr.push(r); }
    apply(node.left, l); apply(node.right, rr);
  }
  apply(tree, trainRows);
}
function predictTree(node, base) {
  while (!node.leaf) node = binAll[base + node.f] <= node.b ? node.left : node.right;
  return node.val;
}
function gbmTop10(idx) {
  const base0 = idx * 100 * FCOUNT;
  const scores = new Float64Array(100).fill(logit(baseRate));
  for (let v = 0; v < 100; v++) { const base = base0 + v * FCOUNT; for (const tr of trees) scores[v] += predictTree(tr, base); }
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => scores[b] - scores[a] || a - b).slice(0, 10);
}

// ---------- Mô hình chuyển tiếp từ giải ĐB kỳ trước (học 2005–2016) ----------
const nSpecPrev = Array(100).fill(0), nSpecJoint = Array.from({ length: 100 }, () => Array(100).fill(0));
for (let t = 1; t < N; t++) {
  if (!(periodOf(asc[t].date) === 'learn' && periodOf(asc[t - 1].date) === 'learn')) continue;
  const s = asc[t - 1].special; nSpecPrev[s]++;
  for (let v = 0; v < 100; v++) if (asc[t].presence[v]) nSpecJoint[s][v]++;
}
const A_SPEC = 50;
function specialTransitionTop10(prevSpecial) {
  const p = Array.from({ length: 100 }, (_, v) => (nSpecJoint[prevSpecial][v] + A_SPEC * P27) / (nSpecPrev[prevSpecial] + A_SPEC));
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => p[b] - p[a] || a - b).slice(0, 10);
}

// ---------- Mô hình trạng thái "nháy": số xuất hiện 0 / 1 / >=2 lần ở kỳ trước ----------
let nMultPrev = 0; const nMultHit = [0, 0, 0], nMultCount = [0, 0, 0];
for (let t = 1; t < N; t++) {
  if (!(periodOf(asc[t].date) === 'learn' && periodOf(asc[t - 1].date) === 'learn')) continue;
  for (let v = 0; v < 100; v++) {
    const c = Math.min(2, asc[t - 1].mult[v]); nMultPrev++; nMultCount[c]++;
    if (asc[t].presence[v]) nMultHit[c]++;
  }
}
const A_MULT = 200;
const multRate = [0, 1, 2].map(c => (nMultHit[c] + A_MULT * P27) / (nMultCount[c] + A_MULT));
function multiplicityTop10(prevMult) {
  const score = v => multRate[Math.min(2, prevMult[v])];
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => score(b) - score(a) || a - b).slice(0, 10);
}

const fixedTop10 = () => Array.from({ length: 10 }, (_, i) => i);
function normCdf(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; }
function summarize(arr) {
  const n = arr.length, avg = arr.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(arr.reduce((a, b) => a + (b - avg) ** 2, 0) / Math.max(1, n - 1));
  const diff = avg - 10 * P27, half = 1.96 * sd / Math.sqrt(n), se = sd / Math.sqrt(n);
  return { draws: n, avgHits: +avg.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)], hitRate: +(avg / 10).toFixed(4), z: +(diff / se).toFixed(2), pTwoSided: +(2 * (1 - normCdf(Math.abs(diff / se)))).toFixed(4) };
}

const stats = { gbm_trees: { valid: [], holdout: [] }, special_transition: { valid: [], holdout: [] }, multiplicity: { valid: [], holdout: [] }, fixed_00_09: { valid: [], holdout: [] } };
const gbmBrier = { valid: [], holdout: [] };
for (let t = 1; t < N; t++) {
  const per = periodOf(asc[t].date);
  if (per === 'learn') continue;
  const target = asc[t].presence;
  const count = top => top.filter(v => target[v]).length;
  stats.gbm_trees[per].push(count(gbmTop10(t)));
  stats.special_transition[per].push(count(specialTransitionTop10(asc[t - 1].special)));
  stats.multiplicity[per].push(count(multiplicityTop10(asc[t - 1].mult)));
  stats.fixed_00_09[per].push(count(fixedTop10()));
  // Brier của GBM cho từng số
  const base0 = t * 100 * FCOUNT;
  let b = 0;
  for (let v = 0; v < 100; v++) {
    const base = base0 + v * FCOUNT;
    let s = logit(baseRate);
    for (const tr of trees) s += predictTree(tr, base);
    const p = sigmoid(s);
    b += (p - target[v]) ** 2;
  }
  gbmBrier[per].push(b / 100);
}
const avg = a => a.reduce((x, y) => x + y, 0) / a.length;

const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: +P27.toFixed(6), topK: 10, chancePerDraw: +(10 * P27).toFixed(4) },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date, learnDraws: learnIdx.length },
  models: Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, { valid: summarize(v.valid), holdout: summarize(v.holdout) }])),
  gbm: {
    params: GBM, bins: BINS, featureNames: FEATURE_NAMES, baseRate: +baseRate.toFixed(5),
    brier: { valid: +avg(gbmBrier.valid).toFixed(6), holdout: +avg(gbmBrier.holdout).toFixed(6), constantBrier: +(baseRate * (1 - baseRate)).toFixed(6) }
  },
  specialTransitionRates: { smooth: A_SPEC, learnSpecialDrawsMin: Math.min(...nSpecPrev), learnSpecialDrawsMax: Math.max(...nSpecPrev) },
  multiplicityRates: { learnCounts: nMultCount, nextDrawRates: multRate.map(x => +x.toFixed(4)), base: +P27.toFixed(4) },
  notes: [
    'Tham số cây cố định trước: 60 cây, độ sâu 2, học suất 0,1, tối thiểu 500 dòng mỗi lá, L2 = 1; 16 mức lượng tử lấy từ phân vị giai đoạn học.',
    'Không dùng giai đoạn kiểm tra hay chốt để chọn tham số; mỗi kỳ chỉ dùng đặc trưng từ các kỳ trước.',
    'special_transition: P(số v xuất hiện kỳ sau | giải ĐB kỳ trước = s), làm trơn 50 quan sát tương đương về tỷ lệ nền, học trên 2005–2016.',
    'multiplicity: tỷ lệ trúng kỳ sau theo số lần xuất hiện ở kỳ trước (0 / 1 / >=2), làm trơn 200 quan sát tương đương.'
  ]
};
console.log(JSON.stringify(out, null, 2));
