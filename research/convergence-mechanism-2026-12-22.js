// Phân tích cơ chế tín hiệu phân kỳ: số gần hai tâm trúng nhỉnh hơn khi ΔS3 ≥ +3.
// - Phần vượt theo bán kính r = 1..8 quanh một trong hai tâm, tách theo trạng thái hội tụ/phân kỳ.
// - Tách theo từng cụm (cụm hẹp hơn / cụm rộng hơn).
// - Top 10 gần hai tâm chia theo mức S và theo độ lệch bán kính hai cụm.
// - Kiểm tra ngưỡng theo phân vị liên tục (tránh hiệu ứng biên do ΔS là số nguyên).
// Chạy: node research/convergence-mechanism-2026-12-22.js path/to/xsmb-2-digits.csv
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

const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function blockBootDiff(A, B, block, reps, seed) {
  const rnd = mulberry32(seed);
  const meanBlocks = arr => { const n = arr.length, need = Math.ceil(n / block); let total = 0, count = 0; for (let k = 0; k < need; k++) { const st = Math.floor(rnd() * n); for (let j = 0; j < block && count < n; j++, count++) total += arr[(st + j) % n]; } return total / count; };
  const diffs = [];
  for (let r = 0; r < reps; r++) diffs.push(meanBlocks(A) - meanBlocks(B));
  diffs.sort((a, b) => a - b);
  const obs = mean(A) - mean(B);
  return { observed: +obs.toFixed(4), ci95: [+diffs[Math.floor(.025 * reps)].toFixed(4), +diffs[Math.floor(.975 * reps)].toFixed(4)] };
}

// ΔS3 và trạng thái theo ngưỡng khóa từ trước 2017
const dS3 = new Array(N).fill(null);
for (let i = 3; i < N; i++) if (fits[i] && fits[i - 3]) dS3[i] = fits[i].separation - fits[i - 3].separation;
const trainDS = [];
for (let i = 3; i < N - 1; i++) if (asc[i].date < '2017-01-01' && dS3[i] !== null) trainDS.push(dS3[i]);
trainDS.sort((a, b) => a - b);
const q25 = trainDS[Math.floor(.25 * (trainDS.length - 1))], q75 = trainDS[Math.floor(.75 * (trainDS.length - 1))];
// Phân vị liên tục: thay vì so ngưỡng nguyên, tính tỷ lệ ngày trong train có ΔS ≤ giá trị
const rankOf = new Map(); // giá trị nguyên -> tỷ lệ tích lũy trong train
{ const uniq = [...new Set(trainDS)]; let count = 0; for (const v of uniq) { let c = 0; while (count < trainDS.length && trainDS[count] === v) { count++; c++; } rankOf.set(v, count / trainDS.length); } }

const radii = [1, 2, 3, 4, 5, 6, 8];
const recs = [];
for (let i = 3; i < N - 1; i++) {
  if (!fits[i] || dS3[i] === null) continue;
  const st = dS3[i] <= q25 ? 'conv' : dS3[i] >= q75 ? 'div' : 'mid';
  const rank = rankOf.get(dS3[i]) ?? (dS3[i] < trainDS[0] ? 0 : 1);
  const nextSet = asc[i + 1].set;
  const { centers, radii: rad, separation } = fits[i];
  const rec = { i, date: asc[i + 1].date, st, rank, sep: separation, imbalance: Math.abs(rad[0] - rad[1]),
    overlapR5: null };
  for (const r of radii) {
    const reg = []; for (let v = 0; v < 100; v++) if (cd(v, centers[0]) <= r || cd(v, centers[1]) <= r) reg.push(v);
    rec['excess_r' + r] = reg.reduce((s, v) => s + (nextSet.has(v) ? 1 : 0), 0) - reg.length * P27;
    rec['reg_r' + r] = reg.length;
    if (r === 3) {
      const near0 = [], near1 = [];
      for (let v = 0; v < 100; v++) {
        const d0 = cd(v, centers[0]), d1 = cd(v, centers[1]);
        if (d0 <= 3 && d0 < d1) near0.push(v);
        if (d1 <= 3 && d1 < d0) near1.push(v);
      }
      const narrowIdx = rad[0] <= rad[1] ? 0 : 1;
      rec.narrowExcess = (narrowIdx === 0 ? near0 : near1).reduce((s, v) => s + (nextSet.has(v) ? 1 : 0), 0) - (narrowIdx === 0 ? near0 : near1).length * P27;
      rec.wideExcess = (narrowIdx === 0 ? near1 : near0).reduce((s, v) => s + (nextSet.has(v) ? 1 : 0), 0) - (narrowIdx === 0 ? near1 : near0).length * P27;
      rec.nearShared = (near0.length + near1.length) === 0 ? 0 : 1;
    }
  }
  const top10 = Array.from({ length: 100 }, (_, v) => v).sort((a, b) => Math.min(cd(a, centers[0]), cd(a, centers[1])) - Math.min(cd(b, centers[0]), cd(b, centers[1])) || a - b).slice(0, 10);
  rec.top10 = top10.reduce((s, v) => s + (nextSet.has(v) ? 1 : 0), 0);
  rec.top10CountR2 = top10.filter(v => Math.min(cd(v, centers[0]), cd(v, centers[1])) <= 2).length;
  rec.top10CountR3 = top10.filter(v => Math.min(cd(v, centers[0]), cd(v, centers[1])) <= 3).length;
  recs.push(rec);
}
const P17 = recs.filter(r => r.date >= '2017-01-01');
const PH = recs.filter(r => r.date >= '2023-01-01');
const summary = (rows, key) => {
  const conv = rows.filter(r => r.st === 'conv').map(r => r[key]), div = rows.filter(r => r.st === 'div').map(r => r[key]);
  return { convN: conv.length, convAvg: +mean(conv).toFixed(4), divN: div.length, divAvg: +mean(div).toFixed(4), diff: +(mean(div) - mean(conv)).toFixed(4) };
};
const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, q25_dS3: q25, q75_dS3: q75, pAppear27: P27 },
  byRadiusExcess: radii.map(r => ({ radius: r, meanRegionSize: +mean(recs.map(x => x['reg_r' + r])).toFixed(2), ...summary(recs, 'excess_r' + r), outOfSample2017: summary(P17, 'excess_r' + r), holdout2023: summary(PH, 'excess_r' + r) })),
  byClusterAtR3: {
    narrow: { all: summary(recs, 'narrowExcess'), oos2017: summary(P17, 'narrowExcess'), holdout: summary(PH, 'narrowExcess') },
    wide: { all: summary(recs, 'wideExcess'), oos2017: summary(P17, 'wideExcess'), holdout: summary(PH, 'wideExcess') }
  },
  geometry: {
    meanS: { conv: +mean(recs.filter(r => r.st === 'conv').map(r => r.sep)).toFixed(2), mid: +mean(recs.filter(r => r.st === 'mid').map(r => r.sep)).toFixed(2), div: +mean(recs.filter(r => r.st === 'div').map(r => r.sep)).toFixed(2) },
    top10ItemsWithinR2: { conv: +mean(recs.filter(r => r.st === 'conv').map(r => r.top10CountR2)).toFixed(2), div: +mean(recs.filter(r => r.st === 'div').map(r => r.top10CountR2)).toFixed(2) },
    top10ItemsWithinR3: { conv: +mean(recs.filter(r => r.st === 'conv').map(r => r.top10CountR3)).toFixed(2), div: +mean(recs.filter(r => r.st === 'div').map(r => r.top10CountR3)).toFixed(2) }
  },
  continuousThreshold: (() => {
    // Hội tụ/phân kỳ theo phân vị liên tục của ΔS3 trong train: ≤ 25% và ≥ 75%
    const conv = recs.filter(r => r.rank <= 0.25), div = recs.filter(r => r.rank >= 0.75);
    const b = blockBootDiff(div.map(r => r.top10), conv.map(r => r.top10), 30, 3000, 20261228);
    return { convN: conv.length, convAvg: +mean(conv.map(r => r.top10)).toFixed(4), divN: div.length, divAvg: +mean(div.map(r => r.top10)).toFixed(4), diff: b.observed, ci95: b.ci95 };
  })(),
  divergenceSplitByLevel: (() => {
    const div = recs.filter(r => r.st === 'div');
    const medS = 46, medImb = (() => { const v = div.map(r => r.imbalance).sort((a, b) => a - b); return v[Math.floor(v.length / 2)]; })();
    const grp = (name, f) => { const arr = div.filter(f); return { group: name, n: arr.length, avgTop10: arr.length ? +mean(arr.map(r => r.top10)).toFixed(4) : null }; };
    return [grp('S ≤ 46', r => r.sep <= medS), grp('S > 46', r => r.sep > medS), grp('lệch bán kính ≤ ' + medImb, r => r.imbalance <= medImb), grp('lệch bán kính > ' + medImb, r => r.imbalance > medImb)];
  })()
};
console.log(JSON.stringify(out, null, 2));
