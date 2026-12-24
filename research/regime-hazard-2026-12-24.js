// Nghiên cứu mới 24/12/2026 — hai hướng chưa thử:
// (A) Đường nguy cơ theo độ gan: xác suất một số xuất hiện ở kỳ t theo số kỳ đã vắng mặt (gap),
//     chia thời gian học 2005–2016 / kiểm tra 2017–2022 / holdout 2023–2026; thử mô hình
//     "hazard_top10": xếp hạng 10 số theo nhóm gap có tỷ lệ trúng cao nhất ở giai đoạn học.
// (B) Trạng thái kỳ trước dự báo độ tập trung / độ trúng kỳ sau: 6 đặc trưng của kỳ t−1
//     (số khác nhau, số lặp từ kỳ t−2, cặp kề, số lẻ, tổng mod 10, số kép) tách theo trung vị
//     học; đo (1) số khác nhau kỳ t, (2) số trúng của Top-10 tần suất 30 kỳ trước tại kỳ t.
// Chỉ dùng dữ liệu trước kỳ mục tiêu. Mốc ngẫu nhiên mỗi số 23,7657% (27 kết quả/kỳ).
// Chạy: node research/regime-hazard-2026-12-24.js data/xsmb-2-digits.csv [out.json]
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const outPath = process.argv[3] || null;

const raw = fs.readFileSync(csvPath, 'utf8');
const lines = raw.trim().split(/\r?\n/);
const head = lines.shift().split(',');
const ix = Object.fromEntries(head.map((h, i) => [h, i]));
const posCols = head.filter(h => /^prize\d/.test(h));
const asc = [];
for (const line of lines) {
  const c = line.split(',');
  if (!c[ix.date]) continue;
  const special = Number(c[ix.special]);
  const prize1 = Number(c[ix.prize1]);
  const loto = posCols.map(k => Number(c[ix[k]]));
  if (![special, prize1].every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  if (loto.length !== 26 || !loto.every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  const all = [special, ...loto];
  asc.push({ date: c[ix.date], special, prize1, loto, all, set: new Set(all) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';
const periods = ['learn', 'valid', 'holdout'];

function normCdf(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; }
const pNormTwo = z => 2 * (1 - normCdf(Math.abs(z)));
function gammaQ(a, x) {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.23173957240155, .001208650973866179, -.000005395239384953];
  let y = a, t = a + 5.5; t -= (a + .5) * Math.log(t); let s = 1.000000000190015;
  for (let j = 0; j < 6; j++) s += c[j] / ++y;
  const gln = -t + Math.log(2.5066282746310005 * s / a);
  if (x < a + 1) {
    let ap = a, sum = 1 / a, del = sum;
    for (let n = 1; n < 10000; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-14) break; }
    return 1 - sum * Math.exp(-x + a * Math.log(x) - gln);
  }
  let b = x + 1 - a, cc = 1 / 1e-300, dd = 1 / b, h = dd;
  for (let i = 1; i < 10000; i++) {
    const an = -i * (i - a); b += 2; dd = an * dd + b; if (Math.abs(dd) < 1e-300) dd = 1e-300;
    cc = b + an / cc; if (Math.abs(cc) < 1e-300) cc = 1e-300;
    dd = 1 / dd; const de = dd * cc; h *= de; if (Math.abs(de - 1) < 1e-14) break;
  }
  return Math.exp(-x + a * Math.log(x) - gln) * h;
}
const chi2sf = (x, df) => gammaQ(df / 2, x / 2);
function median(a) { const s = a.slice().sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
function blockBoot(diffs, block = 30, reps = 2000, seed0 = 20261224) {
  const n = diffs.length; let seed = seed0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const nb = Math.ceil(n / block), out = [];
  for (let b = 0; b < reps; b++) {
    let sum = 0, cnt = 0;
    for (let k = 0; k < nb; k++) {
      const start = Math.floor(rnd() * n);
      for (let j = 0; j < block && cnt < n; j++) { sum += diffs[(start + j) % n]; cnt++; }
    }
    out.push(sum / cnt);
  }
  out.sort((a, b) => a - b);
  return [+out[Math.floor(reps * 0.025)].toFixed(4), +out[Math.floor(reps * 0.975)].toFixed(4)];
}
function summarizeDiff(diffs) {
  const n = diffs.length;
  if (!n) return { draws: 0 };
  const avg = diffs.reduce((a, v) => a + v, 0) / n;
  const sd = Math.sqrt(diffs.reduce((a, v) => a + (v - avg) ** 2, 0) / Math.max(1, n - 1));
  const se = sd / Math.sqrt(n), half = 1.96 * se, z = se > 0 ? avg / se : 0;
  return {
    draws: n, meanDiff: +avg.toFixed(4), ci95: [+(avg - half).toFixed(4), +(avg + half).toFixed(4)],
    blockBootstrapCI95: n > 5 ? blockBoot(diffs) : null, z: +z.toFixed(2), pTwoSided: +pNormTwo(z).toFixed(4)
  };
}
function twoGroupDiff(low, high) {
  const nl = low.length, nh = high.length;
  const ml = low.reduce((a, v) => a + v, 0) / nl, mh = high.reduce((a, v) => a + v, 0) / nh;
  const vl = low.reduce((a, v) => a + (v - ml) ** 2, 0) / Math.max(1, nl - 1);
  const vh = high.reduce((a, v) => a + (v - mh) ** 2, 0) / Math.max(1, nh - 1);
  const se = Math.sqrt(vl / nl + vh / nh), diff = mh - ml, z = se > 0 ? diff / se : 0;
  return {
    nLow: nl, nHigh: nh, meanLow: +ml.toFixed(4), meanHigh: +mh.toFixed(4), diffHighMinusLow: +diff.toFixed(4),
    ci95: [+(diff - 1.96 * se).toFixed(4), +(diff + 1.96 * se).toFixed(4)], z: +z.toFixed(2), pTwoSided: +pNormTwo(z).toFixed(4)
  };
}

// ===== (A) Độ gan (gap) =====
const BUCKETS = [[1, 1], [2, 3], [4, 7], [8, 15], [16, 30], [31, 60], [61, 120], [121, 240], [241, Infinity]];
const BNAMES = BUCKETS.map(b => b[0] === b[1] ? String(b[0]) : b[1] === Infinity ? `${b[0]}+` : `${b[0]}-${b[1]}`);
const bucketOf = g => { for (let i = 0; i < BUCKETS.length; i++) if (g >= BUCKETS[i][0] && g <= BUCKETS[i][1]) return i; return BUCKETS.length - 1; };
const gapAgg = {};
for (const p of periods) gapAgg[p] = BUCKETS.map(() => ({ n: 0, hits: 0 }));
const allAgg = BUCKETS.map(() => ({ n: 0, hits: 0 }));
const lastSeen = Array(100).fill(-1);
const gapDraws = []; // {t, gap: Int16Array(100), period}
let started = false;
for (let t = 0; t < N; t++) {
  if (lastSeen.every(v => v >= 0)) started = true;
  if (started) {
    const gap = new Int16Array(100);
    const per = periodOf(asc[t].date);
    const set = asc[t].set;
    for (let v = 0; v < 100; v++) {
      const g = t - lastSeen[v];
      gap[v] = g;
      const b = bucketOf(g);
      gapAgg[per][b].n++; allAgg[b].n++;
      if (set.has(v)) { gapAgg[per][b].hits++; allAgg[b].hits++; }
    }
    gapDraws.push({ t, gap, period: per });
  }
  for (const v of asc[t].set) lastSeen[v] = t;
}
function gapStats(agg) {
  const rows = BNAMES.map((name, b) => {
    const { n, hits } = agg[b];
    const rate = n ? hits / n : 0;
    const se = n ? Math.sqrt(P27 * (1 - P27) / n) : 0;
    const z = se > 0 ? (rate - P27) / se : 0;
    return { bucket: name, n, hits, hitRate: +rate.toFixed(4), liftVsChance: +(rate - P27).toFixed(4), z: +z.toFixed(2), pTwoSided: +pNormTwo(z).toFixed(4) };
  });
  const chi2 = agg.reduce((s, { n, hits }) => s + (n ? (hits - n * P27) ** 2 / (n * P27 * (1 - P27)) : 0), 0);
  return { buckets: rows, homogeneityChi2Df8: +chi2.toFixed(2), homogeneityP: +chi2sf(chi2, BUCKETS.length - 1).toFixed(4) };
}
const gapByPeriod = {};
for (const p of periods) gapByPeriod[p] = gapStats(gapAgg[p]);
gapByPeriod.all = gapStats(allAgg);

// Xếp hạng nhóm gap theo tỷ lệ trúng ở giai đoạn HỌC (chỉ dùng học để chọn)
const learnRate = BNAMES.map((_, b) => gapAgg.learn[b].n ? gapAgg.learn[b].hits / gapAgg.learn[b].n : 0);
const bucketOrder = BNAMES.map((_, b) => b).sort((a, b) => learnRate[b] - learnRate[a] || a - b);
const bucketRank = Array(BUCKETS.length);
bucketOrder.forEach((b, rank) => { bucketRank[b] = rank; });
const hazardModel = {};
for (const p of periods) hazardModel[p] = [];
for (const { t, gap, period } of gapDraws) {
  const cand = Array.from({ length: 100 }, (_, v) => v)
    .sort((a, b) => bucketRank[bucketOf(gap[a])] - bucketRank[bucketOf(gap[b])] || a - b)
    .slice(0, 10);
  const set = asc[t].set;
  const hits = cand.filter(v => set.has(v)).length;
  hazardModel[period].push(hits - 10 * P27);
}
const hazardSummary = {
  bucketOrderByLearnRate: bucketOrder.map(b => BNAMES[b]),
  learnRateOfChosenBuckets: bucketOrder.slice(0, 3).map(b => +learnRate[b].toFixed(4)),
  byPeriod: Object.fromEntries(periods.map(p => [p, summarizeDiff(hazardModel[p])])),
  chancePerDraw: +(10 * P27).toFixed(4)
};

// ===== (B) Trạng thái kỳ trước dự báo kỳ sau =====
function hot10(t, win) {
  const cnt = Array(100).fill(0);
  for (let i = Math.max(0, t - win); i < t; i++) for (const v of asc[i].set) cnt[v]++;
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => cnt[b] - cnt[a] || a - b).slice(0, 10);
}
const FEATS = {
  distinct_prev: i => asc[i].set.size,
  repeats_prev: i => { let c = 0; for (const v of asc[i].set) if (asc[i - 1].set.has(v)) c++; return c; },
  adjacent_pairs_prev: i => { let c = 0; for (let v = 0; v < 99; v++) if (asc[i].set.has(v) && asc[i].set.has(v + 1)) c++; return c; },
  odd_count_prev: i => asc[i].all.filter(v => v % 2 === 1).length,
  sum_mod10_prev: i => asc[i].all.reduce((a, v) => a + v, 0) % 10,
  doubles_count_prev: i => asc[i].all.filter(v => Math.floor(v / 10) === v % 10).length
};
const fnames = Object.keys(FEATS);
const recs = Object.fromEntries(fnames.map(f => [f, []]));
const hotOverall = { learn: [], valid: [], holdout: [] };
for (let t = 2; t < N; t++) {
  const i = t - 1;
  const per = periodOf(asc[t].date);
  const dNorm = asc[t].set.size;
  let hotHits = null;
  if (t >= 30) {
    const hp = hot10(t, 30);
    hotHits = hp.filter(v => asc[t].set.has(v)).length;
    hotOverall[per].push(hotHits - 10 * P27);
  }
  for (const f of fnames) recs[f].push({ per, value: FEATS[f](i), dNorm, hotHits });
}
const regimeOut = {};
let regimeTestCount = 0, regimeMinP = { p: 1, label: null };
const regimeByPeriodPVals = [];
for (const f of fnames) {
  const learnVals = recs[f].filter(r => r.per === 'learn').map(r => r.value);
  const th = median(learnVals);
  const split = r => r.value > th ? 'high' : 'low';
  const outRow = { learnMedian: th };
  for (const p of ['learn', 'valid', 'holdout']) {
    const rows = recs[f].filter(r => r.per === p);
    const lowD = rows.filter(r => split(r) === 'low').map(r => r.dNorm);
    const highD = rows.filter(r => split(r) === 'high').map(r => r.dNorm);
    const dRes = twoGroupDiff(lowD, highD);
    const lowH = rows.filter(r => split(r) === 'low' && r.hotHits !== null).map(r => r.hotHits);
    const highH = rows.filter(r => split(r) === 'high' && r.hotHits !== null).map(r => r.hotHits);
    const hRes = twoGroupDiff(lowH, highH);
    outRow[p] = { nextDistinct: dRes, hot10Hits: hRes };
    for (const [label, res] of [[`${f}|distinct|${p}`, dRes], [`${f}|hot10|${p}`, hRes]]) {
      regimeTestCount++;
      if (res.pTwoSided < regimeMinP.p) regimeMinP = { p: res.pTwoSided, label };
      if (p !== 'learn') regimeByPeriodPVals.push({ p: res.pTwoSided, label, period: p });
    }
  }
  regimeOut[f] = outRow;
}
const hotSummary = {
  chancePerDraw: +(10 * P27).toFixed(4),
  byPeriod: Object.fromEntries(periods.map(p => [p, summarizeDiff(hotOverall[p])]))
};
const outOfSampleMin = regimeByPeriodPVals.slice().sort((a, b) => a.p - b.p)[0] || null;
const regimeBonf = {
  testsCounted: regimeTestCount, minP: regimeMinP,
  minOutOfSampleP: outOfSampleMin,
  bonferroniOverOutOfSample: outOfSampleMin ? +Math.min(1, outOfSampleMin.p * regimeTestCount).toFixed(4) : null
};

// Tổng hợp p nhỏ nhất phần A ngoài mẫu
const gapPs = [];
for (const p of ['valid', 'holdout']) for (const row of gapByPeriod[p].buckets) gapPs.push({ p: row.pTwoSided, label: `${row.bucket}|${p}` });
gapPs.push({ p: gapByPeriod.valid.homogeneityP, label: 'homogeneity|valid' }, { p: gapByPeriod.holdout.homogeneityP, label: 'homogeneity|holdout' });
gapPs.sort((a, b) => a.p - b.p);
const gapCount = gapByPeriod.holdout.buckets.length * 2 + 2;
const gapBonf = { testsCounted: gapCount, minOutOfSample: gapPs[0], bonferroni: +Math.min(1, gapPs[0].p * gapCount).toFixed(4) };

const result = {
  data: { csv: csvPath, draws: N, first: asc[0].date, last: asc[N - 1].date, splits: { learnEnd: LEARN_END, validEnd: VALID_END }, chancePerNumber: +P27.toFixed(6) },
  gapAnalysis: {
    definition: 'gap = số kỳ kể từ lần cuối số xuất hiện trong 27 kết quả (gap 1 = xuất hiện kỳ liền trước); phân tích bắt đầu khi cả 100 số đã từng xuất hiện',
    analysisDraws: gapDraws.length, firstAnalysisDate: gapDraws.length ? asc[gapDraws[0].t].date : null,
    byPeriod: gapByPeriod, familyMinOutOfSample: gapBonf,
    hazardTop10Model: hazardSummary
  },
  regimeAnalysis: {
    features: fnames,
    thresholdRule: 'trung vị giai đoạn học; high = giá trị > trung vị',
    byFeature: regimeOut, hot10_30Overall: hotSummary, family: regimeBonf
  }
};
if (outPath) fs.writeFileSync(outPath, JSON.stringify(result, null, 2));
console.log(JSON.stringify({
  data: result.data,
  gap: {
    analysisDraws: gapDraws.length, firstAnalysisDate: result.gapAnalysis.firstAnalysisDate,
    homogeneity: Object.fromEntries(['learn', 'valid', 'holdout', 'all'].map(p => [p, { chi2: gapByPeriod[p].homogeneityChi2Df8, p: gapByPeriod[p].homogeneityP }])),
    bucketsHoldout: gapByPeriod.holdout.buckets.map(b => ({ bucket: b.bucket, n: b.n, hitRate: b.hitRate, lift: b.liftVsChance, p: b.pTwoSided })),
    bucketsValid: gapByPeriod.valid.buckets.map(b => ({ bucket: b.bucket, n: b.n, hitRate: b.hitRate, lift: b.liftVsChance, p: b.pTwoSided })),
    familyMinOutOfSample: gapBonf, hazardTop10Model: hazardSummary
  },
  regime: {
    hot10_30Overall: hotSummary,
    features: Object.fromEntries(fnames.map(f => [f, Object.fromEntries(['valid', 'holdout'].map(p => [p, {
      medianLearn: regimeOut[f].learnMedian,
      distinctDiff: regimeOut[f][p].nextDistinct.diffHighMinusLow, distinctP: regimeOut[f][p].nextDistinct.pTwoSided,
      hot10Diff: regimeOut[f][p].hot10Hits.diffHighMinusLow, hot10P: regimeOut[f][p].hot10Hits.pTwoSided
    }]))])),
    family: regimeBonf
  }
}, null, 2));
