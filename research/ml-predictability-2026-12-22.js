// Kiểm tra khả năng dự đoán bằng mô hình học máy đơn giản (hồi quy logistic)
// và kiểm tra tính đều của dữ liệu nguồn.
// - Features cho từng số 00–99 chỉ lấy từ các kỳ TRƯỚC kỳ mục tiêu.
// - Train 2017–2022, holdout 2023–2026 (theo thời gian). Không dùng holdout để chọn tham số.
// Chạy: node research/ml-predictability-2026-12-22.js path/to/xsmb-2-digits.csv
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
  const presence = new Uint8Array(100);
  for (const v of all) presence[v] = 1;
  asc.push({ date: c[ix.date], all, presence });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);

// ---------- Kiểm tra phân bố nguồn ----------
function chiSquareUniform() {
  const occ = Array(100).fill(0), pres = Array(100).fill(0);
  for (const d of asc) { for (const v of d.all) occ[v]++; for (let v = 0; v < 100; v++) if (d.presence[v]) pres[v]++; }
  const total = N * 27, exp = total / 100;
  const chiOcc = occ.reduce((s, o) => s + (o - exp) ** 2 / exp, 0);
  const expPres = N * P27;
  const chiPres = pres.reduce((s, o) => s + (o - expPres) ** 2 / expPres, 0);
  return { totalOccurrences: total, expectedPerNumber: +exp.toFixed(2), chiSquareOccurrences: +chiOcc.toFixed(2), df: 99, chiSquarePresenceDays: +chiPres.toFixed(2), minOcc: Math.min(...occ), maxOcc: Math.max(...occ) };
}

// ---------- Features ----------
const WINDOWS = [10, 30, 90, 365];
const counts = Object.fromEntries(WINDOWS.map(w => [w, Array(100).fill(0)]));
const queues = Object.fromEntries(WINDOWS.map(w => [w, []]));
const lastSeen = Array(100).fill(-1);
const ewm = Array(100).fill(0);
const DECAY = Math.pow(0.5, 1 / 45);
let prevPresence = new Uint8Array(100);
const NF = 16; // bias, f10, f30, f90, f365, gap, ewm, lastDraw, 6 weekday, gap^2, ewm^2

function weekdayOf(dateStr) { const [y, m, d] = dateStr.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); }
function makeFeatures(idx) {
  const wd = weekdayOf(asc[idx].date);
  const x = new Float32Array(100 * NF);
  const maxW = WINDOWS[WINDOWS.length - 1];
  let maxEwm = 1e-9;
  for (let v = 0; v < 100; v++) if (ewm[v] > maxEwm) maxEwm = ewm[v];
  for (let v = 0; v < 100; v++) {
    const o = v * NF;
    const gap = lastSeen[v] < 0 ? maxW : Math.min(maxW, idx - lastSeen[v]);
    const g = gap / maxW, e = ewm[v] / maxEwm;
    x[o] = 1;
    x[o + 1] = counts[10][v] / 10;
    x[o + 2] = counts[30][v] / 30;
    x[o + 3] = counts[90][v] / 90;
    x[o + 4] = counts[365][v] / 365;
    x[o + 5] = g;
    x[o + 6] = e;
    x[o + 7] = prevPresence[v];
    for (let k = 0; k < 6; k++) x[o + 8 + k] = (wd === k + 1) ? 1 : 0; // Mon..Sat, Sun = mốc
    x[o + 14] = g * g;
    x[o + 15] = e * e;
  }
  return x;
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

// ---------- Thu thập dữ liệu train/holdout ----------
const TRAIN_START = '2017-01-01', HOLDOUT_START = '2023-01-01';
const trainX = [], trainY = [], holdX = [], holdY = [], holdDates = [];
for (let i = 0; i < N; i++) {
  if (i >= 365 && asc[i].date >= TRAIN_START) {
    const x = makeFeatures(i);
    const y = asc[i].presence;
    if (asc[i].date < HOLDOUT_START) { trainX.push(x); trainY.push(y); }
    else { holdX.push(x); holdY.push(y); holdDates.push(asc[i].date); }
  }
  addDay(i);
}
const nTrain = trainX.length, nHold = holdX.length;
const baseRate = (() => { let s = 0; for (const y of trainY) { for (let v = 0; v < 100; v++) s += y[v]; } return s / (nTrain * 100); })();

// ---------- Hồi quy logistic (gradient descent batch, L2) ----------
function sigmoid(z) { return z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z)); }
function trainLogistic(epochs, lr, l2) {
  const w = new Float64Array(NF);
  const grad = new Float64Array(NF);
  for (let ep = 0; ep < epochs; ep++) {
    grad.fill(0);
    let loss = 0;
    for (let d = 0; d < nTrain; d++) {
      const x = trainX[d], y = trainY[d];
      for (let v = 0; v < 100; v++) {
        const o = v * NF;
        let z = 0;
        for (let j = 0; j < NF; j++) z += w[j] * x[o + j];
        const p = sigmoid(z);
        const err = p - y[v];
        for (let j = 0; j < NF; j++) grad[j] += err * x[o + j];
        loss -= y[v] ? Math.log(Math.max(1e-12, p)) : Math.log(Math.max(1e-12, 1 - p));
      }
    }
    for (let j = 0; j < NF; j++) { w[j] -= lr * (grad[j] / (nTrain * 100) + l2 * w[j]); }
    if (ep % 50 === 0 || ep === epochs - 1) console.error('epoch ' + ep + ' loss ' + (loss / (nTrain * 100)).toFixed(6));
  }
  return w;
}
function evalModel(w) {
  function run(X, Y) {
    let brier = 0, logloss = 0, top10 = [], baseBrier = 0;
    const n = X.length;
    for (let d = 0; d < n; d++) {
      const x = X[d], y = Y[d];
      const probs = new Float64Array(100);
      for (let v = 0; v < 100; v++) {
        let z = 0; const o = v * NF;
        for (let j = 0; j < NF; j++) z += w[j] * x[o + j];
        const p = sigmoid(z); probs[v] = p;
        brier += (p - y[v]) ** 2;
        logloss -= y[v] ? Math.log(Math.max(1e-12, p)) : Math.log(Math.max(1e-12, 1 - p));
        baseBrier += (baseRate - y[v]) ** 2;
      }
      const top = Array.from({ length: 100 }, (_, v) => v).sort((a, b) => probs[b] - probs[a] || a - b).slice(0, 10);
      let hits = 0; for (const v of top) hits += y[v];
      top10.push(hits);
    }
    const mean = top10.reduce((a, b) => a + b, 0) / n;
    const sd = Math.sqrt(top10.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1));
    const diff = mean - 10 * P27, half = 1.96 * sd / Math.sqrt(n);
    return {
      days: n, brier: +(brier / (n * 100)).toFixed(6), baseBrier: +(baseBrier / (n * 100)).toFixed(6),
      brierImprovement: +((baseBrier - brier) / (n * 100)).toFixed(6),
      logloss: +(logloss / (n * 100)).toFixed(6),
      constantLogloss: +(-(baseRate * Math.log(baseRate) + (1 - baseRate) * Math.log(1 - baseRate))).toFixed(6),
      top10AvgHits: +mean.toFixed(4), top10DiffVsChance: +diff.toFixed(4), top10Ci95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)]
    };
  }
  return { train: run(trainX, trainY), holdout: run(holdX, holdY) };
}

const out = { source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: P27, baseRate: +baseRate.toFixed(5) }, uniformity: chiSquareUniform() };
console.error('Huấn luyện...');
const w = trainLogistic(300, 1.0, 1e-4);
out.model = { type: 'logistic', features: NF, epochs: 300, learningRate: 1.0, l2: 1e-4, weights: Array.from(w).map(x => +x.toFixed(6)) };
out.results = evalModel(w);
out.featureNames = ['bias', 'freq10', 'freq30', 'freq90', 'freq365', 'gap', 'ewm45', 'lastDraw', 'wd_1', 'wd_2', 'wd_3', 'wd_4', 'wd_5', 'wd_6', 'gapSq', 'ewmSq'];
console.log(JSON.stringify(out, null, 2));
