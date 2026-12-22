// Kiểm tra độ bền tín hiệu vừa thấy: nhóm phân kỳ có Top 10 gần hai tâm trúng cao hơn nhóm hội tụ?
// - Thử nhiều định nghĩa trạng thái (cửa sổ ΔS khác nhau), nhiều kích thước Top K.
// - Tách theo giai đoạn học / kiểm tra / holdout; tách theo từng năm.
// - Tách ảnh hưởng của "mức S" và "thay đổi ΔS" (bảng 2×2).
// - Đối chứng bằng hoán vị vòng tròn nhãn trạng thái (1.000 lần) và block permutation khối 30.
// Chạy: node research/convergence-robustness-2026-12-22.js path/to/xsmb-2-digits.csv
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
function circularCenter(values) { let x = 0, y = 0; values.forEach(v => { const a = 2 * Math.PI * (+v) / 100; x += Math.cos(a); y += Math.sin(a); }); if (Math.hypot(x, y) < 1e-8) return null; return (Math.round(Math.atan2(y, x) * 100 / (2 * Math.PI)) + 100) % 100; }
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
function match(prev, cur) { if (!prev) return cur; const direct = cd(prev.centers[0], cur.centers[0]) + cd(prev.centers[1], cur.centers[1]); const swap = cd(prev.centers[0], cur.centers[1]) + cd(prev.centers[1], cur.centers[0]); if (swap < direct) return { ...cur, centers: [cur.centers[1], cur.centers[0]], radii: [cur.radii[1], cur.radii[0]] }; return cur; }
console.error('Đang fit hai cụm ' + N + ' kỳ...');
const fits = new Array(N);
let prev = null;
for (let i = 0; i < N; i++) { const f = fitTwo(asc[i].loto); if (f) { const m = match(prev, f); fits[i] = { centers: m.centers, radii: m.radii, separation: m.separation }; prev = m; } }

function topNearest(centers, k) { return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => Math.min(cd(a, centers[0]), cd(a, centers[1])) - Math.min(cd(b, centers[0]), cd(b, centers[1])) || a - b).slice(0, k); }
// Precompute hit counts for K = 5, 10, 15, 20 for each day i predicting i+1
const Ks = [5, 10, 15, 20];
const hitK = Object.fromEntries(Ks.map(k => [k, new Array(N).fill(null)]));
for (let i = 0; i < N - 1; i++) {
  if (!fits[i]) continue;
  const nextSet = asc[i + 1].set;
  for (const k of Ks) hitK[k][i] = topNearest(fits[i].centers, k).reduce((s, v) => s + (nextSet.has(v) ? 1 : 0), 0);
}
const CUT = '2017-01-01', HOLDOUT = '2023-01-01';
const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// 1) Nhiều định nghĩa trạng thái theo cửa sổ ΔS khác nhau
const defs = [1, 2, 3, 5, 7, 10].map(w => {
  const dS = new Array(N).fill(null);
  for (let i = w; i < N; i++) if (fits[i] && fits[i - w]) dS[i] = fits[i].separation - fits[i - w].separation;
  const train = [];
  for (let i = w; i < N - 1; i++) if (asc[i].date < CUT && dS[i] !== null && hitK[10][i] !== null) train.push(dS[i]);
  train.sort((a, b) => a - b);
  const q25 = train[Math.floor(0.25 * (train.length - 1))], q75 = train[Math.floor(0.75 * (train.length - 1))];
  const conv = [], div = [], mid = [];
  const convH = [], divH = [], holdConv = [], holdDiv = [];
  for (let i = w; i < N - 1; i++) {
    if (dS[i] === null || hitK[10][i] === null) continue;
    const st = dS[i] <= q25 ? 'conv' : dS[i] >= q75 ? 'div' : 'mid';
    if (st === 'conv') { conv.push(hitK[10][i]); if (asc[i + 1].date >= HOLDOUT) holdConv.push(hitK[10][i]); }
    else if (st === 'div') { div.push(hitK[10][i]); if (asc[i + 1].date >= HOLDOUT) holdDiv.push(hitK[10][i]); }
    else mid.push(hitK[10][i]);
  }
  // Năm đầu/cuối để xem ổn định
  return {
    window: w, q25: +q25.toFixed(2), q75: +q75.toFixed(2),
    conv: { n: conv.length, avgTop10: +mean(conv).toFixed(4) },
    div: { n: div.length, avgTop10: +mean(div).toFixed(4) },
    mid: { n: mid.length, avgTop10: +mean(mid).toFixed(4) },
    diffDivMinusConv: +(mean(div) - mean(conv)).toFixed(4),
    holdoutConv: holdConv.length ? +mean(holdConv).toFixed(4) : null,
    holdoutDiv: holdDiv.length ? +mean(holdDiv).toFixed(4) : null,
    holdoutDiff: holdConv.length && holdDiv.length ? +(mean(holdDiv) - mean(holdConv)).toFixed(4) : null
  };
});

// 2) Theo K, với định nghĩa ΔS3 chuẩn
const dS3 = new Array(N).fill(null);
for (let i = 3; i < N; i++) if (fits[i] && fits[i - 3]) dS3[i] = fits[i].separation - fits[i - 3].separation;
const train3 = [];
for (let i = 3; i < N - 1; i++) if (asc[i].date < CUT && dS3[i] !== null) train3.push(dS3[i]);
train3.sort((a, b) => a - b);
const q25 = train3[Math.floor(0.25 * (train3.length - 1))], q75 = train3[Math.floor(0.75 * (train3.length - 1))];
const byK = Ks.map(k => {
  const conv = [], div = [];
  for (let i = 3; i < N - 1; i++) {
    if (dS3[i] === null || hitK[k][i] === null) continue;
    if (dS3[i] <= q25) conv.push(hitK[k][i]); else if (dS3[i] >= q75) div.push(hitK[k][i]);
  }
  return { k, convN: conv.length, convAvg: +mean(conv).toFixed(4), divN: div.length, divAvg: +mean(div).toFixed(4), chance: +(k * P27).toFixed(4), diff: +(mean(div) - mean(conv)).toFixed(4) };
});

// 3) Theo giai đoạn và theo năm (K=10)
const byPeriod = [['2005–2016 (học)', d => d < CUT], ['2017–2022 (kiểm tra)', d => d >= CUT && d < HOLDOUT], ['2023–2026 (holdout)', d => d >= HOLDOUT]].map(([name, f]) => {
  const conv = [], div = [];
  for (let i = 3; i < N - 1; i++) {
    if (dS3[i] === null || hitK[10][i] === null) continue;
    if (!f(asc[i + 1].date)) continue;
    if (dS3[i] <= q25) conv.push(hitK[10][i]); else if (dS3[i] >= q75) div.push(hitK[10][i]);
  }
  return { period: name, convN: conv.length, convAvg: +mean(conv).toFixed(4), divN: div.length, divAvg: +mean(div).toFixed(4), diff: +(mean(div) - mean(conv)).toFixed(4) };
});
const years = {};
for (let i = 3; i < N - 1; i++) {
  if (dS3[i] === null || hitK[10][i] === null) continue;
  const y = asc[i + 1].date.slice(0, 4), st = dS3[i] <= q25 ? 'conv' : dS3[i] >= q75 ? 'div' : null;
  if (!st) continue;
  if (!years[y]) years[y] = { conv: [], div: [] };
  years[y][st].push(hitK[10][i]);
}
const byYear = Object.entries(years).map(([y, v]) => ({ year: y, convN: v.conv.length, convAvg: v.conv.length ? +mean(v.conv).toFixed(3) : null, divN: v.div.length, divAvg: v.div.length ? +mean(v.div).toFixed(3) : null, diff: v.conv.length && v.div.length ? +(mean(v.div) - mean(v.conv)).toFixed(3) : null }));

// 4) Bảng 2×2: mức S (thấp/cao theo trung vị toàn chuỗi) × thay đổi ΔS3 (hội tụ/phân kỳ)
const sVals = [];
for (let i = 3; i < N - 1; i++) if (fits[i] && dS3[i] !== null) sVals.push(fits[i].separation);
sVals.sort((a, b) => a - b);
const medS = sVals[Math.floor(sVals.length / 2)];
const cells = { lowConv: [], lowDiv: [], highConv: [], highDiv: [] };
for (let i = 3; i < N - 1; i++) {
  if (dS3[i] === null || hitK[10][i] === null) continue;
  const high = fits[i].separation > medS;
  if (dS3[i] <= q25) cells[high ? 'highConv' : 'lowConv'].push(hitK[10][i]);
  else if (dS3[i] >= q75) cells[high ? 'highDiv' : 'lowDiv'].push(hitK[10][i]);
}
const byLevel = Object.fromEntries(Object.entries(cells).map(([k, v]) => [k, { n: v.length, avgTop10: +mean(v).toFixed(4) }]));
byLevel.medianS = medS;

// 5) Đối chứng hoán vị: xoay vòng nhãn trạng thái (1.000 lần)
const valid = [];
for (let i = 3; i < N - 1; i++) if (dS3[i] !== null && hitK[10][i] !== null) valid.push({ i, st: dS3[i] <= q25 ? 'conv' : dS3[i] >= q75 ? 'div' : 'mid', hits: hitK[10][i] });
const labels = valid.map(v => v.st), hits = valid.map(v => v.hits);
const observedDiff = (() => { let sc = 0, nc = 0, sd = 0, nd = 0; for (let j = 0; j < labels.length; j++) { if (labels[j] === 'conv') { sc += hits[j]; nc++; } else if (labels[j] === 'div') { sd += hits[j]; nd++; } } return sd / nd - sc / nc; })();
const rnd = mulberry32(20261222);
const shifts = [];
const L = labels.length;
for (let r = 0; r < 1000; r++) {
  const off = 1 + Math.floor(rnd() * (L - 1));
  let sc = 0, nc = 0, sd = 0, nd = 0;
  for (let j = 0; j < L; j++) { const st = labels[(j + off) % L]; if (st === 'conv') { sc += hits[j]; nc++; } else if (st === 'div') { sd += hits[j]; nd++; } }
  shifts.push(sd / nd - sc / nc);
}
shifts.sort((a, b) => a - b);
const pShift = (shifts.filter(x => x >= observedDiff).length + 1) / 1001;

// 6) Đối chứng block permutation: xáo nhãn theo khối 30
const blocks = [];
for (let s = 0; s < L; s += 30) blocks.push({ labels: labels.slice(s, s + 30), hits: hits.slice(s, s + 30) });
const permDiffs = [];
for (let r = 0; r < 1000; r++) {
  const order = blocks.map((_, j) => j);
  for (let j = order.length - 1; j > 0; j--) { const t = Math.floor(rnd() * (j + 1)); [order[j], order[t]] = [order[t], order[j]]; }
  let sc = 0, nc = 0, sd = 0, nd = 0;
  for (const bi of order) { const b = blocks[bi]; for (let j = 0; j < b.labels.length; j++) { if (b.labels[j] === 'conv') { sc += b.hits[j]; nc++; } else if (b.labels[j] === 'div') { sd += b.hits[j]; nd++; } } }
  permDiffs.push(sd / nd - sc / nc);
}
permDiffs.sort((a, b) => a - b);
const pBlock = (permDiffs.filter(x => x >= observedDiff).length + 1) / 1001;

// 7) Mức S: ngưỡng lấy từ giai đoạn học (trước 2017), đánh giá ngoài mẫu từ 2017 trở đi
const trainS = [], trainDS = [];
for (let i = 3; i < N - 1; i++) if (asc[i].date < CUT && fits[i] && dS3[i] !== null) { trainS.push(fits[i].separation); trainDS.push(dS3[i]); }
trainS.sort((a, b) => a - b); trainDS.sort((a, b) => a - b);
const sCut = [0.1, 0.25, 0.5, 0.75, 0.9].map(f => trainS[Math.floor(f * (trainS.length - 1))]);
const dsCut = [0.1, 0.25, 0.5, 0.75, 0.9].map(f => trainDS[Math.floor(f * (trainDS.length - 1))]);
const post = [];
for (let i = 3; i < N - 1; i++) if (dS3[i] !== null && fits[i] && hitK[10][i] !== null && asc[i + 1].date >= CUT) post.push({ S: fits[i].separation, dS: dS3[i], hits: hitK[10][i], date: asc[i + 1].date });
const bucket = (x, cuts) => x <= cuts[0] ? '0–10%' : x <= cuts[1] ? '10–25%' : x <= cuts[2] ? '25–50%' : x <= cuts[3] ? '50–75%' : x <= cuts[4] ? '75–90%' : '90–100%';
const byS = {}, byDS = {};
for (const p of post) {
  const bs = bucket(p.S, sCut), bd = bucket(p.dS, dsCut);
  (byS[bs] ||= []).push(p.hits); (byDS[bd] ||= []).push(p.hits);
}
const orderB = ['0–10%', '10–25%', '25–50%', '50–75%', '75–90%', '90–100%'];
const Sbucket = orderB.map(b => ({ bucket: b, n: byS[b]?.length || 0, avgTop10: byS[b] ? +mean(byS[b]).toFixed(4) : null }));
const DSbucket = orderB.map(b => ({ bucket: b, n: byDS[b]?.length || 0, avgTop10: byDS[b] ? +mean(byDS[b]).toFixed(4) : null }));
// Nhóm S cao (≥ trung vị train) so với S thấp (< trung vị train), ngoài mẫu 2017+
const sMedTrain = sCut[2];
const labelHigh = post.map(p => p.S > sMedTrain ? 'high' : 'low'), hitsPost = post.map(p => p.hits);
const obsHighLow = (() => { let sh = 0, nh = 0, sl = 0, nl = 0; for (let j = 0; j < post.length; j++) if (labelHigh[j] === 'high') { sh += hitsPost[j]; nh++; } else { sl += hitsPost[j]; nl++; } return sh / nh - sl / nl; })();
const L2 = post.length, shiftHL = [];
for (let r = 0; r < 1000; r++) {
  const off = 1 + Math.floor(rnd() * (L2 - 1));
  let sh = 0, nh = 0, sl = 0, nl = 0;
  for (let j = 0; j < L2; j++) { if (labelHigh[(j + off) % L2] === 'high') { sh += hitsPost[j]; nh++; } else { sl += hitsPost[j]; nl++; } }
  shiftHL.push(sh / nh - sl / nl);
}
shiftHL.sort((a, b) => a - b);
const pHL = (shiftHL.filter(x => x >= obsHighLow).length + 1) / 1001;
const postHold = post.filter(p => p.date >= HOLDOUT);
const hlHold = (() => { let sh = 0, nh = 0, sl = 0, nl = 0; for (const p of postHold) if (p.S > sMedTrain) { sh += p.hits; nh++; } else { sl += p.hits; nl++; } return { highN: nh, highAvg: +(sh / nh).toFixed(4), lowN: nl, lowAvg: +(sl / nl).toFixed(4), diff: +(sh / nh - sl / nl).toFixed(4) }; })();
const hlAll = (() => { let sh = 0, nh = 0, sl = 0, nl = 0; for (let j = 0; j < L2; j++) if (labelHigh[j] === 'high') { sh += hitsPost[j]; nh++; } else { sl += hitsPost[j]; nl++; } return { highN: nh, highAvg: +(sh / nh).toFixed(4), lowN: nl, lowAvg: +(sl / nl).toFixed(4), diff: +(sh / nh - sl / nl).toFixed(4) }; })();

console.log(JSON.stringify({
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: P27, chanceTop10: +(10 * P27).toFixed(4) },
  levelOutOfSample: {
    trainCutsS: sCut.map(x => +x.toFixed(2)), trainCutsDS3: dsCut.map(x => +x.toFixed(2)),
    bySeparationBucket: Sbucket, byDeltaS3Bucket: DSbucket,
    highSepVsLowSep: { all2017plus: hlAll, holdout2023plus: hlHold, circularShiftNull: { mean: +mean(shiftHL).toFixed(4), q025: +shiftHL[25].toFixed(4), q975: +shiftHL[975].toFixed(4), pOneSided: +pHL.toFixed(4) } }
  },
  stateDefinitions: defs,
  byK,
  byPeriod,
  byYear,
  byLevelVsChange: byLevel,
  nullTests: {
    observedDiffDivMinusConv: +observedDiff.toFixed(4),
    circularShiftNull: { mean: +mean(shifts).toFixed(4), q025: +shifts[25].toFixed(4), q975: +shifts[975].toFixed(4), pOneSided: +pShift.toFixed(4), reps: 1000 },
    blockPermutation30: { mean: +mean(permDiffs).toFixed(4), q025: +permDiffs[25].toFixed(4), q975: +permDiffs[975].toFixed(4), pOneSided: +pBlock.toFixed(4), reps: 1000 }
  }
}, null, 2));
