// Walk-forward cho MÔ HÌNH TỔNG HỢP đang hiển thị tại mục Dự đoán (phiên bản 2.1):
// 85% điểm xếp hạng gốc (40% gần hai tâm cụm + 25% tâm ảo có điều chỉnh + 20% nhịp chu kỳ
// + 15% tần suất 30 kỳ) + 15% điểm EGM; số lượng bộ số theo điểm tổng hợp.
// Mỗi ngày chỉ dùng dữ liệu trước ngày đó. Outcome: số khác nhau trong bộ số xuất hiện
// trong 27 kết quả (ĐB + G1–G7) của kỳ mục tiêu.
// Chạy: node research/model-walkforward-2026-12-22.js path/to/xsmb-2-digits.csv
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
const circularDistance = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 100 - d); };
const average = arr => arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0;
function circularCenter(values) {
  let x = 0, y = 0;
  values.forEach(v => { const a = 2 * Math.PI * (+v) / 100; x += Math.cos(a); y += Math.sin(a); });
  if (Math.hypot(x, y) < 1e-8) return null;
  return (Math.round(Math.atan2(y, x) * 100 / (2 * Math.PI)) + 100) % 100;
}
function fitTwoCircularClusters(values) {
  const a = values.map(Number).filter(Number.isFinite).sort((x, y) => x - y), n = a.length;
  if (n < 4) return null;
  let best = null, bestSse = Infinity;
  for (let start = 0; start < n; start++) {
    const ring = Array.from({ length: n }, (_, i) => a[(start + i) % n] + (start + i >= n ? 100 : 0));
    for (let cut = 1; cut < n; cut++) {
      const groups = [ring.slice(0, cut).map(v => v % 100), ring.slice(cut).map(v => v % 100)];
      const centers = groups.map(circularCenter);
      if (centers.some(c => c === null)) continue;
      const sse = groups.reduce((sum, g, j) => sum + g.reduce((s, v) => s + Math.pow(circularDistance(v, centers[j]), 2), 0), 0);
      if (sse < bestSse) { bestSse = sse; best = { groups, centers, radii: groups.map((g, j) => average(g.map(v => circularDistance(v, centers[j])))), sse }; }
    }
  }
  if (!best) return null;
  best.separation = circularDistance(best.centers[0], best.centers[1]);
  return best;
}
function matchTwoClusters(prev, current) {
  if (!prev) return current;
  const direct = circularDistance(prev.centers[0], current.centers[0]) + circularDistance(prev.centers[1], current.centers[1]);
  const swap = circularDistance(prev.centers[0], current.centers[1]) + circularDistance(prev.centers[1], current.centers[0]);
  if (swap < direct) return { ...current, centers: [current.centers[1], current.centers[0]], groups: [current.groups[1], current.groups[0]], radii: [current.radii[1], current.radii[0]] };
  return current;
}

console.error('Đang fit hai cụm cho ' + N + ' kỳ...');
const fits = new Array(N);
let prevFit = null;
for (let i = 0; i < N; i++) {
  const f = fitTwoCircularClusters(asc[i].loto);
  if (f) { const m = matchTwoClusters(prevFit, f); fits[i] = { centers: m.centers, radii: m.radii, separation: m.separation }; prevFit = m; }
}

// Trạng thái tích lũy theo thời gian
const occCount = Array(100).fill(0), occGapSum = Array(100).fill(0), occGapSq = Array(100).fill(0), occLast = Array(100).fill(-1);
const recentWindow = []; // 30 kỳ gần nhất (mảng all 27 số)
let sepSum = 0, radSum = 0, fitCount = 0;
const sepHistory = [], radHistory = [];

function addDraw(idx) {
  const d = asc[idx];
  // nhịp chu kỳ: dùng 27 kết quả (kể cả ĐB, có lặp)
  d.all.forEach(v => {
    if (occLast[v] >= 0) { const g = idx - occLast[v]; occCount[v]++; occGapSum[v] += g; occGapSq[v] += g * g; }
    occLast[v] = idx;
  });
  recentWindow.push(d);
  if (recentWindow.length > 30) recentWindow.shift();
  if (fits[idx]) { sepSum += fits[idx].separation; radSum += average(fits[idx].radii); fitCount++; sepHistory.push(fits[idx].separation); radHistory.push(average(fits[idx].radii)); }
}

// Mô phỏng đúng hàm egmScores trong trang với draws mới→cũ
function egmScoresUpTo(lastIdx) {
  const m = Math.min(365, lastIdx + 1), DECAY = Math.pow(.5, 1 / 45);
  const ewm = Array(100).fill(0), recent = Array(100).fill(0), lastSeen = Array(100).fill(-1);
  let totalWeight = 0, w = 1;
  for (let j = 0; j < m; j++) {
    const d = asc[lastIdx - j]; // mới → cũ
    // prizeNums: chỉ G1–G7 (26 vị trí)
    for (const v of new Set(d.loto)) ewm[v] += w;
    totalWeight += w; w *= DECAY;
    if (j < 10) for (const v of new Set(d.loto)) recent[v]++;
    for (const v of new Set(d.loto)) if (lastSeen[v] === -1) lastSeen[v] = j;
  }
  let sumGap = 0, seenCount = 0;
  lastSeen.forEach(s => { if (s >= 0) { sumGap += s; seenCount++; } });
  const avgGap = seenCount ? Math.max(1, sumGap / seenCount) : 1;
  return Array.from({ length: 100 }, (_, v) => {
    const gap = lastSeen[v] < 0 ? m : lastSeen[v];
    return { v, score: .6 * (totalWeight ? ewm[v] / totalWeight : 0) + .2 * (recent[v] / 10) + .2 * Math.min(1, gap / (avgGap * 3)) };
  }).sort((a, b) => b.score - a.score || a.v - b.v);
}

function predictAfter(lastIdx) {
  if (lastIdx < 30 || !fits[lastIdx]) return null;
  const latest = fits[lastIdx];
  const recentSep = average(sepHistory.slice(-7)), priorSep = average(sepHistory.slice(-14, -7));
  const delta = sepHistory.length > 7 ? recentSep - priorSep : 0;
  const longSep = sepSum / fitCount, longRadius = radSum / fitCount;
  const concentration = Math.max(0, Math.min(1, 1 - longRadius / 25));
  const convergence = Math.max(0, Math.min(1, .5 - delta / 50));
  const historicalPosition = Math.max(0, Math.min(1, .5 + (longSep - latest.separation) / 50));
  const score = Math.max(0, Math.min(1, .40 * concentration + .35 * convergence + .25 * historicalPosition));
  const count = Math.max(4, Math.min(27, 27 - Math.round(score * 23)));
  const centers = latest.centers;
  // tâm ảo: 7 kỳ gần nhất, mỗi kỳ 27 kết quả (nums trong trang gồm ĐB)
  const vh = [];
  for (let j = Math.max(0, lastIdx - 6); j <= lastIdx; j++) vh.push(...asc[j].all);
  const vc = circularCenter(vh);
  let vx = 0, vy = 0;
  vh.forEach(v => { const a2 = 2 * Math.PI * v / 100; vx += Math.cos(a2); vy += Math.sin(a2); });
  const vn = vh.length, vr = vn ? Math.hypot(vx, vy) / vn : 0, vz = vn * vr * vr;
  const rayleighP = vn ? Math.min(1, Math.exp(-vz) * (1 + (2 * vz - vz * vz) / (4 * vn) - (24 * vz - 132 * vz * vz + 76 * vz * vz * vz - 9 * vz * vz * vz * vz) / (288 * vn * vn))) : 1;
  const densityCounts = Array.from({ length: 100 }, (_, c) => vh.reduce((n, v) => n + (circularDistance(v, c) <= 5 ? 1 : 0), 0));
  const maxDensity = Math.max(0, ...densityCounts);
  let tail = 0, comb = Math.pow(.89, vn);
  for (let k = 0; k <= vn; k++) { if (k >= maxDensity) tail += comb; comb *= ((vn - k) / (k + 1)) * (.11 / .89); }
  const scanP = Math.min(1, tail * 100), virtualEvidence = Math.max(rayleighP, scanP);
  const virtualStrength = rayleighP < .05 && scanP < .05 ? Math.max(0, Math.min(1, (.05 - virtualEvidence) / .045)) : 0;
  // tần suất 30 kỳ (đếm lượt xuất hiện, gồm ĐB)
  const recentFreq = Array(100).fill(0);
  recentWindow.forEach(d => d.all.forEach(v => recentFreq[v]++));
  const maxFreq = Math.max(1, ...recentFreq);
  // nhịp chu kỳ
  const cycleScore = occLast.map((last, v) => {
    const n = occCount[v];
    if (n < 3) return 0; // hits.length < 4 tương đương số gap < 3
    const avg = occGapSum[v] / n, sd = Math.sqrt(Math.max(0, occGapSq[v] / n - avg * avg));
    if (avg <= 0) return 0;
    const cv = sd / avg, currentGap = lastIdx - last;
    const phase = Math.exp(-Math.abs(currentGap - avg) / Math.max(1, avg));
    return Math.max(0, Math.min(1, .6 * phase + .4 * Math.exp(-cv)));
  });
  let ranked = Array.from({ length: 100 }, (_, v) => {
    const dCluster = Math.min(circularDistance(v, centers[0]), circularDistance(v, centers[1]));
    const dVirtual = vc === null ? 50 : circularDistance(v, vc);
    const clusterScore = 1 - dCluster / 50, virtualScore = 1 - dVirtual / 50;
    const total = .40 * clusterScore + .25 * virtualScore * virtualStrength + .20 * cycleScore[v] + .15 * (recentFreq[v] / maxFreq);
    return { v, score: total };
  }).sort((a, b) => b.score - a.score || a.v - b.v).slice(0, count);
  const egm = egmScoresUpTo(lastIdx), egmTop = egm.slice(0, 10);
  const modelMax = Math.max(...ranked.map(x => x.score), 1e-9), egmMax = Math.max(...egm.map(x => x.score), 1e-9);
  const egmByV = new Map(egm.map(x => [x.v, x.score / egmMax]));
  ranked = ranked.map(x => ({ v: x.v, blended: .85 * (x.score / modelMax) + .15 * (egmByV.get(x.v) || 0) })).sort((a, b) => b.blended - a.blended || a.v - b.v);
  return { list: ranked.map(x => x.v), count, centers, score: +(score * 100).toFixed(1), egmTop: egmTop.map(x => x.v), virtualStrength };
}

// Kiểm tra tái lập với các bản ghi đã khóa trên máy chủ (chỉ với ngày có tâm cụm trùng CSV)
async function readSnapshots() {
  const url = 'https://dwugmvuzmsclqxqlsldz.supabase.co/rest/v1/lotolab_daily_predictions?select=prediction_date,payload&order=prediction_date.asc&limit=500';
  const headers = { apikey: 'sb_publishable_iDAzLmHQC4wOVBFWoelfwA_ERQgGjrJ', Authorization: 'Bearer sb_publishable_iDAzLmHQC4wOVBFWoelfwA_ERQgGjrJ' };
  const r = await fetch(url, { headers });
  if (!r.ok) throw Error('HTTP ' + r.status);
  return r.json();
}
async function main(){
const verify = [];
const snaps = await readSnapshots();
const checkedDays = ['2026-12-12', '2026-12-14', '2026-12-23'];
for (const predDate of checkedDays) {
  const snap = snaps.find(x => x.prediction_date === predDate);
  const di = asc.findIndex(d => d.date === predDate);
  if (!snap) continue;
  const lastIdx = di > 0 ? di - 1 : N - 1; // ngày chưa có kỳ quay thì dự đoán cho kỳ kế tiếp
  occCount.fill(0); occGapSum.fill(0); occGapSq.fill(0); occLast.fill(-1); recentWindow.length = 0;
  sepSum = 0; radSum = 0; fitCount = 0; sepHistory.length = 0; radHistory.length = 0;
  for (let i = 0; i <= lastIdx; i++) addDraw(i);
  const p = predictAfter(lastIdx);
  const exp = (snap.payload.ranked || []).map(x => Number(x.v));
  verify.push({ predDate, gotCenters: p.centers, snapCenters: snap.payload.centers, gotCount: p.count, snapCount: snap.payload.count, gotScore: p.score, snapScore: snap.payload.score, got: p.list, expected: exp, listEqual: JSON.stringify(p.list) === JSON.stringify(exp) });
}

// Walk-forward trên train và holdout
const TRAIN_START = '2017-01-01', HOLDOUT_START = '2023-01-01';
occCount.fill(0); occGapSum.fill(0); occGapSq.fill(0); occLast.fill(-1); recentWindow.length = 0;
sepSum = 0; radSum = 0; fitCount = 0; sepHistory.length = 0; radHistory.length = 0;
const train = [], hold = [];
console.error('Đang walk-forward...');
for (let i = 0; i < N; i++) {
  const d = asc[i];
  if (i >= 30 && d.date >= TRAIN_START) {
    const p = predictAfter(i - 1);
    if (p) {
      const hits = p.list.filter(v => d.set.has(v)).length;
      const rec = { date: d.date, count: p.count, hits, expected: p.count * P27, hitsLoto: p.list.filter(v => d.loto.includes(v)).length };
      if (d.date < HOLDOUT_START) train.push(rec); else hold.push(rec);
    }
  }
  addDraw(i);
}
function summarize(rows, lastN) {
  let arr = rows;
  if (lastN && rows.length > lastN) arr = rows.slice(-lastN);
  const n = arr.length;
  const avg = k => arr.reduce((s, x) => s + x[k], 0) / n;
  const avgHits = avg('hits'), avgExp = avg('expected'), avgCount = avg('count');
  const sd = Math.sqrt(arr.reduce((s, x) => s + (x.hits - avgHits) ** 2, 0) / (n - 1));
  const diff = avgHits - avgExp, half = 1.96 * sd / Math.sqrt(n);
  return {
    from: arr[0].date, to: arr[n - 1].date, draws: n, avgCount: +avgCount.toFixed(2),
    avgHits: +avgHits.toFixed(4), avgExpectedChance: +avgExp.toFixed(4),
    diff: +diff.toFixed(4), diffCi95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)],
    hitRate: +(avgHits / avgCount).toFixed(4), anyHitRate: +(arr.filter(x => x.hits > 0).length / n).toFixed(4),
    minHits: Math.min(...arr.map(x => x.hits)), maxHits: Math.max(...arr.map(x => x.hits))
  };
}
const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, resultsPerDraw: 27, pAppear27: P27 },
  verify,
  train: summarize(train), holdout: summarize(hold), holdoutLast365: summarize(hold, 365)
};
console.log(JSON.stringify(out, null, 2));
}
main();
