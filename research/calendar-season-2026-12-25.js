// Nghiên cứu mới 25/12/2026 — hai hướng chưa thử:
// (A) Khoảng trống lịch (ngày nghỉ/Tết): kỳ sau khoảng nghỉ dài có khác kỳ thường không?
//     Đo tỷ lệ lặp từ kỳ trước, số khác nhau mỗi kỳ, Top-10 lặp từ kỳ trước theo nhóm khoảng cách ngày.
// (B) Tính mùa theo tháng dương lịch: bảng độc lập tháng × số, độ ổn định học–chốt,
//     mô hình month_top10 (tần suất cùng tháng các năm trước, chỉ dùng dữ liệu trước kỳ mục tiêu).
// Chia học 2005–2016 / kiểm tra 2017–2022 / holdout 2023–2026. Mốc ngẫu nhiên mỗi số P27 = 1 − 0,99^27.
// Chạy: node research/calendar-season-2026-12-25.js data/xsmb-2-digits.csv [out.json]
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
  const loto = posCols.map(k => Number(c[ix[k]]));
  const special = Number(c[ix.special]);
  if (loto.length !== 26 || !loto.every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  if (!Number.isInteger(special) || special < 0 || special > 99) continue;
  const all = [special, ...loto];
  const [y, m, d] = c[ix.date].split('-').map(Number);
  asc.push({ date: c[ix.date], y, m, d, all, set: new Set(all), uniq: [...new Set(all)], dayNum: Date.UTC(y, m - 1, d) / 86400000 });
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
function blockBoot(diffs, block = 30, reps = 2000, seed0 = 20261225) {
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
  if (!nl || !nh) return { nLow: nl, nHigh: nh };
  const ml = low.reduce((a, v) => a + v, 0) / nl, mh = high.reduce((a, v) => a + v, 0) / nh;
  const vl = low.reduce((a, v) => a + (v - ml) ** 2, 0) / Math.max(1, nl - 1);
  const vh = high.reduce((a, v) => a + (v - mh) ** 2, 0) / Math.max(1, nh - 1);
  const se = Math.sqrt(vl / nl + vh / nh), diff = mh - ml, z = se > 0 ? diff / se : 0;
  return {
    nLow: nl, nHigh: nh, meanLow: +ml.toFixed(4), meanHigh: +mh.toFixed(4), diffHighMinusLow: +diff.toFixed(4),
    ci95: [+(diff - 1.96 * se).toFixed(4), +(diff + 1.96 * se).toFixed(4)], z: +z.toFixed(2), pTwoSided: +pNormTwo(z).toFixed(4)
  };
}

// ===== (A) Khoảng trống lịch =====
const GB = [[1, 1], [2, 2], [3, 4], [5, Infinity]];
const gName = g => g[0] === g[1] ? String(g[0]) : g[1] === Infinity ? `${g[0]}+` : `${g[0]}-${g[1]}`;
const gIdx = gap => { for (let i = 0; i < GB.length; i++) if (gap >= GB[i][0] && gap <= GB[i][1]) return i; return GB.length - 1; };
const gapRows = [];
for (let t = 2; t < N; t++) {
  const gap = Math.round(asc[t].dayNum - asc[t - 1].dayNum);
  const prevUniq = asc[t - 1].uniq;
  const rep = prevUniq.filter(v => asc[t].set.has(v)).length;
  const top10 = prevUniq.slice(0, 10);
  const rep10 = top10.filter(v => asc[t].set.has(v)).length;
  gapRows.push({ t, date: asc[t].date, gap, per: periodOf(asc[t].date), distinct: asc[t].set.size, repN: rep, repDen: prevUniq.length, rep10 });
}
const gapStats = {};
for (const p of [...periods, 'all']) {
  const rows = p === 'all' ? gapRows : gapRows.filter(r => r.per === p);
  gapStats[p] = GB.map((g, gi) => {
    const rs = rows.filter(r => gIdx(r.gap) === gi);
    const nRep = rs.reduce((s, r) => s + r.repN, 0), dRep = rs.reduce((s, r) => s + r.repDen, 0);
    const rate = dRep ? nRep / dRep : 0;
    const se = dRep ? Math.sqrt(P27 * (1 - P27) / dRep) : 0;
    const z = se ? (rate - P27) / se : 0;
    const diffs10 = rs.map(r => r.rep10 - 10 * P27);
    return {
      gap: gName(g), draws: rs.length,
      repeatHitRate: +rate.toFixed(4), repeatLift: +(rate - P27).toFixed(4),
      repeatZ: +z.toFixed(2), repeatP: +pNormTwo(z).toFixed(4),
      meanDistinct: +(rs.length ? rs.reduce((s, r) => s + r.distinct, 0) / rs.length : 0).toFixed(3),
      rep10: summarizeDiff(diffs10)
    };
  });
}
function homog(rows) {
  let chi2 = 0;
  for (let gi = 0; gi < GB.length; gi++) {
    const rs = rows.filter(r => gIdx(r.gap) === gi);
    const n = rs.reduce((s, r) => s + r.repDen, 0), h = rs.reduce((s, r) => s + r.repN, 0);
    if (n) chi2 += (h - n * P27) ** 2 / (n * P27 * (1 - P27));
  }
  return { chi2: +chi2.toFixed(2), df: GB.length - 1, p: +chi2sf(chi2, GB.length - 1).toFixed(4) };
}
const gapHomog = Object.fromEntries([...periods, 'all'].map(p => [p, homog(p === 'all' ? gapRows : gapRows.filter(r => r.per === p))]));
const gapHi = {}, gapLo = {};
for (const p of periods) {
  gapHi[p] = gapRows.filter(r => r.per === p && r.gap >= 3).map(r => r.rep10 - 10 * P27);
  gapLo[p] = gapRows.filter(r => r.per === p && r.gap === 1).map(r => r.rep10 - 10 * P27);
}
const gapModel = Object.fromEntries(periods.map(p => [p, { gapGE3: summarizeDiff(gapHi[p]), gap1: summarizeDiff(gapLo[p]), diff: twoGroupDiff(gapLo[p], gapHi[p]) }]));

// ===== (B) Tính mùa theo tháng dương lịch =====
const M = 12;
function monthCounts(rows) {
  const tab = Array.from({ length: M }, () => new Array(100).fill(0));
  const nByMonth = new Array(M).fill(0);
  for (const r of rows) { nByMonth[r.m - 1]++; for (const v of r.all) tab[r.m - 1][v]++; }
  return { tab, nByMonth };
}
const byPer = Object.fromEntries(periods.map(p => [p, monthCounts(asc.filter(r => periodOf(r.date) === p))]));
const allM = monthCounts(asc);
function chi2Indep({ tab, nByMonth }) {
  const total = nByMonth.reduce((a, b) => a + b, 0) * 27;
  const col = new Array(100).fill(0);
  for (let m = 0; m < M; m++) for (let v = 0; v < 100; v++) col[v] += tab[m][v];
  let chi2 = 0;
  for (let m = 0; m < M; m++) for (let v = 0; v < 100; v++) {
    const exp = nByMonth[m] * 27 * col[v] / total;
    if (exp > 0) chi2 += (tab[m][v] - exp) ** 2 / exp;
  }
  return { chi2: +chi2.toFixed(1), df: (M - 1) * 99, p: +chi2sf(chi2, (M - 1) * 99).toFixed(4) };
}
function monthResiduals({ tab, nByMonth }) {
  const total = nByMonth.reduce((a, b) => a + b, 0) * 27;
  const col = new Array(100).fill(0);
  for (let m = 0; m < M; m++) for (let v = 0; v < 100; v++) col[v] += tab[m][v];
  const res = [];
  for (let m = 0; m < M; m++) for (let v = 0; v < 100; v++) res.push(tab[m][v] - nByMonth[m] * 27 * col[v] / total);
  return res;
}
const corr = (a, b) => {
  const ma = a.reduce((s, v) => s + v, 0) / a.length, mb = b.reduce((s, v) => s + v, 0) / b.length;
  let num = 0, da = 0, db = 0;
  for (let i = 0; i < a.length; i++) { num += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; }
  return num / Math.sqrt(da * db);
};
const rLearn = monthResiduals(byPer.learn), rValid = monthResiduals(byPer.valid), rHold = monthResiduals(byPer.holdout);
const monthStability = {
  learnVsValid: +corr(rLearn, rValid).toFixed(4),
  learnVsHoldout: +corr(rLearn, rHold).toFixed(4),
  validVsHoldout: +corr(rValid, rHold).toFixed(4),
  cells: rLearn.length
};
const monthTop10 = { learn: [], valid: [], holdout: [] };
let skippedEarly = 0;
for (let t = 0; t < N; t++) {
  const cur = asc[t];
  const firstYearOfMonth = asc.find(r => r.m === cur.m);
  if (!firstYearOfMonth || cur.y - firstYearOfMonth.y < 2) { skippedEarly++; continue; }
  const cnt = new Array(100).fill(0);
  for (let i = 0; i < t; i++) {
    const r = asc[i];
    if (r.m !== cur.m) continue;
    for (const v of r.all) cnt[v]++;
  }
  const pick = Array.from({ length: 100 }, (_, v) => v).sort((a, b) => cnt[b] - cnt[a] || a - b).slice(0, 10);
  const hits = pick.filter(v => cur.set.has(v)).length;
  monthTop10[periodOf(cur.date)].push(hits - 10 * P27);
}
const monthTop10Summary = Object.fromEntries(periods.map(p => [p, summarizeDiff(monthTop10[p])]));

const dGroup = d => d <= 10 ? 0 : d <= 20 ? 1 : 2;
const dNames = ['1-10', '11-20', '21-31'];
const CH_DISTINCT = 100 * (1 - Math.pow(0.99, 27));
const dayGroups = dNames.map((name, gi) => {
  const rows = asc.filter(r => dGroup(r.d) === gi);
  const vals = rows.map(r => r.set.size);
  const n = vals.length, avg = vals.reduce((a, v) => a + v, 0) / n;
  const sd = Math.sqrt(vals.reduce((a, v) => a + (v - avg) ** 2, 0) / Math.max(1, n - 1));
  const se = sd / Math.sqrt(n), z = (avg - CH_DISTINCT) / se;
  return { group: name, draws: n, meanDistinct: +avg.toFixed(4), chanceDistinct: +CH_DISTINCT.toFixed(4), lift: +(avg - CH_DISTINCT).toFixed(4), z: +z.toFixed(2), p: +pNormTwo(z).toFixed(4) };
});

const pvals = [];
for (const p of ['valid', 'holdout']) for (const g of gapStats[p]) pvals.push({ p: g.repeatP, label: `repeat|${g.gap}|${p}` });
for (const p of ['valid', 'holdout']) pvals.push({ p: gapHomog[p].p, label: `homog|${p}` });
for (const p of ['valid', 'holdout']) pvals.push({ p: gapModel[p].diff.pTwoSided, label: `rep10_gap3|${p}` });
for (const p of ['valid', 'holdout']) pvals.push({ p: monthTop10Summary[p].pTwoSided, label: `month_top10|${p}` });
for (const p of ['valid', 'holdout']) pvals.push({ p: chi2Indep(byPer[p]).p, label: `month_indep|${p}` });
for (let gi = 0; gi < 3; gi++) pvals.push({ p: dayGroups[gi].p, label: `daygroup|${dNames[gi]}|all` });
pvals.sort((a, b) => a.p - b.p);
const family = { testsCounted: pvals.length, minP: pvals[0], bonferroni: +Math.min(1, pvals[0].p * pvals.length).toFixed(4) };

const result = {
  data: { csv: csvPath, draws: N, first: asc[0].date, last: asc[N - 1].date, splits: { learnEnd: LEARN_END, validEnd: VALID_END }, chancePerNumber: +P27.toFixed(6) },
  calendarGap: {
    definition: 'gap = số ngày lịch từ kỳ trước; nhóm 1, 2, 3-4, 5+',
    byPeriod: gapStats, homogeneity: gapHomog,
    rep10TopFromPrevByGap: gapModel
  },
  monthSeasonality: {
    independence: { all: chi2Indep(allM), learn: chi2Indep(byPer.learn), valid: chi2Indep(byPer.valid), holdout: chi2Indep(byPer.holdout) },
    profileStabilityCorr: monthStability,
    monthTop10Model: { rule: 'tần suất cùng tháng các năm trước (chỉ dữ liệu trước kỳ mục tiêu), Top 10', skippedEarly, byPeriod: monthTop10Summary },
    dayOfMonthGroups: dayGroups
  },
  family
};
if (outPath) fs.writeFileSync(outPath, JSON.stringify(result, null, 2));
console.log(JSON.stringify({
  data: result.data,
  gap: {
    homogeneity: gapHomog,
    stats: Object.fromEntries(['valid', 'holdout', 'all'].map(p => [p, gapStats[p].map(g => ({ gap: g.gap, draws: g.draws, repeatHitRate: g.repeatHitRate, repeatLift: g.repeatLift, repeatP: g.repeatP, meanDistinct: g.meanDistinct, rep10: g.rep10.meanDiff !== undefined ? { meanDiff: g.rep10.meanDiff, ci95: g.rep10.ci95, p: g.rep10.pTwoSided } : null }))])),
    rep10Gap: gapModel
  },
  month: {
    independence: result.monthSeasonality.independence,
    stability: monthStability,
    monthTop10: monthTop10Summary,
    dayGroups
  },
  family
}, null, 2));
