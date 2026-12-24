// Thống kê nền bị ảnh hưởng bởi việc sửa 1 kỳ sai và bổ sung 3 kỳ thiếu trong CSV XSMB.
// So sánh trước/sau trên cùng một bản nguồn: số kỳ, chia học/kiểm tra/holdout,
// tần suất 27 kết quả, tần suất ĐB, tần suất 26 vị trí lô, phân bố chữ số theo vị trí,
// số khác nhau mỗi kỳ, gan hiện tại, và bảng xác suất nền (toàn bộ lịch sử / 365 kỳ).
// Chạy: node research/baseline-stats-2026-12-24.js <before.csv> <after.csv> [out.json]
const fs = require('fs');
const [beforePath, afterPath, outPath] = process.argv.slice(2);
if (!beforePath || !afterPath) { console.error('Thiếu đường dẫn CSV trước/sau'); process.exit(1); }

const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';

function readCsv(path) {
  const lines = fs.readFileSync(path, 'utf8').split(/\r?\n/).filter(l => l.trim().length > 0);
  const header = lines.shift().split(',');
  const rows = lines.map((line, i) => {
    const c = line.split(',');
    if (c.length !== 28) throw new Error(`${path}: dòng ${i + 2} có ${c.length} cột`);
    return { date: c[0].trim(), vals: c.slice(1).map(v => String(parseInt(v.trim(), 10)).padStart(2, '0')) };
  });
  return { header, rows };
}

function chi2Uniform(counts) {
  const k = counts.length;
  const total = counts.reduce((a, b) => a + b, 0);
  const exp = total / k;
  let chi2 = 0;
  for (const c of counts) chi2 += (c - exp) ** 2 / exp;
  return { chi2, df: k - 1, expected: exp };
}
// Xấp xỉ p-value chi-square bằng chuỗi gamma (đủ cho báo cáo mô tả).
function regularizedGammaP(a, x) {
  if (x < 0 || a <= 0) return NaN;
  if (x === 0) return 0;
  const gln = lgamma(a);
  if (x < a + 1) {
    let ap = a, sum = 1 / a, del = sum;
    for (let n = 1; n <= 300; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-14) break; }
    return sum * Math.exp(-x + a * Math.log(x) - gln);
  }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i <= 300; i++) {
    const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300;
    c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300;
    d = 1 / d; const del = d * c; h *= del;
    if (Math.abs(del - 1) < 1e-14) break;
  }
  return 1 - Math.exp(-x + a * Math.log(x) - gln) * h;
}
function lgamma(x) {
  const cof = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x, tmp = x + 5.5;
  tmp -= (x + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (let j = 0; j < 6; j++) ser += cof[j] / ++y;
  return -tmp + Math.log(2.5066282746310005 * ser / x);
}
const chi2P = (chi2, df) => regularizedGammaP(df / 2, chi2 / 2);

function freqBlock(rows, pick) {
  const counts = Array(100).fill(0);
  for (const r of rows) for (const v of pick(r)) counts[parseInt(v, 10)]++;
  const total = counts.reduce((a, b) => a + b, 0);
  const sorted = counts.map((c, n) => ({ n: String(n).padStart(2, '0'), c })).sort((a, b) => b.c - a.c || a.n.localeCompare(b.n));
  const ch = chi2Uniform(counts);
  return {
    totalValues: total,
    counts,
    min: { num: sorted.at(-1).n, count: sorted.at(-1).c },
    max: { num: sorted[0].n, count: sorted[0].c },
    top10: sorted.slice(0, 10).map(x => `${x.n}:${x.c}`),
    bottom10: sorted.slice(-10).map(x => `${x.n}:${x.c}`),
    chi2: +ch.chi2.toFixed(3),
    df: ch.df,
    p: +chi2P(ch.chi2, ch.df).toFixed(4),
    expectedPerNumber: + (total / 100).toFixed(2)
  };
}

function stats(data) {
  const rows = data.rows;
  const byPeriod = {};
  for (const p of ['learn', 'valid', 'holdout']) {
    const sub = rows.filter(r => periodOf(r.date) === p);
    byPeriod[p] = {
      draws: sub.length,
      firstDate: sub[0] ? sub[0].date : null,
      lastDate: sub.at(-1) ? sub.at(-1).date : null,
      overall27: sub.length ? freqBlock(sub, r => r.vals) : null,
      special: sub.length ? freqBlock(sub, r => [r.vals[0]]) : null
    };
  }
  const all = freqBlock(rows, r => r.vals);
  const special = freqBlock(rows, r => [r.vals[0]]);
  const loto = freqBlock(rows, r => r.vals.slice(1));

  // Số khác nhau trong 27 kết quả mỗi kỳ
  const distinctCounts = rows.map(r => new Set(r.vals).size);
  const meanDistinct = distinctCounts.reduce((a, b) => a + b, 0) / rows.length;
  const expectedDistinct = 100 * (1 - Math.pow(0.99, 27));

  // Phân bố chữ số: hàng chục và hàng đơn vị của từng vị trí (27 vị trí × 2 = 54 phép thử)
  const positionDigit = [];
  for (let pos = 0; pos < 27; pos++) {
    for (let place = 0; place < 2; place++) {
      const counts = Array(10).fill(0);
      for (const r of rows) counts[parseInt(r.vals[pos][place], 10)]++;
      const ch = chi2Uniform(counts);
      positionDigit.push({ pos, place: place === 0 ? 'tens' : 'units', counts, chi2: +ch.chi2.toFixed(3), p: +chi2P(ch.chi2, 9).toFixed(4) });
    }
  }
  const sigPositions = positionDigit.filter(x => x.p < 0.05).map(x => `pos${x.pos}_${x.place}(chi2=${x.chi2},p=${x.p})`);
  const maxChi = positionDigit.slice().sort((a, b) => b.chi2 - a.chi2)[0];

  // Gan hiện tại (số kỳ kể từ lần xuất hiện gần nhất), tính từ kỳ cuối
  const n = rows.length;
  function lags(pick) {
    const last = Array(100).fill(-1);
    rows.forEach((r, i) => { for (const v of pick(r)) last[parseInt(v, 10)] = i; });
    return Array.from({ length: 100 }, (_, num) => ({
      n: String(num).padStart(2, '0'),
      lag: last[num] < 0 ? null : n - 1 - last[num],
      lastDate: last[num] < 0 ? null : rows[last[num]].date
    })).sort((a, b) => (b.lag ?? 1e9) - (a.lag ?? 1e9) || a.n.localeCompare(b.n));
  }
  const lagLoto = lags(r => r.vals.slice(1));
  const lagDb = lags(r => [r.vals[0]]);

  // Bảng xác suất nền: outcome = số xuất hiện ít nhất 1 lần trong 27 kết quả; prior strength 30
  function dailyBaseline(window) {
    const sub = window >= rows.length ? rows : rows.slice(-window);
    const hit = Array(100).fill(0);
    for (const r of sub) { const seen = new Set(r.vals.map(v => parseInt(v, 10))); for (const num of seen) hit[num]++; }
    const nDraw = sub.length;
    const totalHit = hit.reduce((a, b) => a + b, 0);
    const pPool = totalHit / (100 * nDraw);
    const scored = hit.map((h, num) => ({
      n: String(num).padStart(2, '0'), hit: h,
      p: (h + 30 * pPool) / (nDraw + 30)
    })).sort((a, b) => b.p - a.p || b.hit - a.hit || a.n.localeCompare(b.n));
    return {
      draws: nDraw, firstDate: sub[0].date, lastDate: sub.at(-1).date,
      pPool: +pPool.toFixed(6),
      top10: scored.slice(0, 10).map(x => `${x.n}:${x.p.toFixed(5)}(hit ${x.hit})`)
    };
  }

  return {
    draws: rows.length,
    firstDate: rows[0].date,
    lastDate: rows.at(-1).date,
    lastDraw: rows.at(-1),
    splits: { learn: '2005-10-01 → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → cuối CSV' },
    byPeriod,
    overall27: all,
    special,
    loto26: loto,
    distinctPerDraw: { mean: +meanDistinct.toFixed(4), expected: +expectedDistinct.toFixed(4), min: Math.min(...distinctCounts), max: Math.max(...distinctCounts) },
    positionDigit: { tests: 54, significantAt005: sigPositions.length, significantPositions: sigPositions, maxChi2: { pos: maxChi.pos, place: maxChi.place, chi2: maxChi.chi2, p: maxChi.p } },
    lags: { lotoTop10: lagLoto.slice(0, 10).map(x => `${x.n}:${x.lag}kỳ(${x.lastDate})`), dbTop10: lagDb.slice(0, 10).map(x => `${x.n}:${x.lag}kỳ(${x.lastDate})`) },
    dailyProbabilityBaseline: { allHistory: dailyBaseline(rows.length), window365: null },
    _raw: { rows }
  };
}

const before = readCsv(beforePath);
const after = readCsv(afterPath);
const sb = stats(before), sa = stats(after);
// 365 kỳ: tính sau khi có rows (hàm dailyBaseline nội bộ); tính lại gọn ở đây.
function dailyBaseline365(rows) {
  const sub = rows.slice(-365);
  const hit = Array(100).fill(0);
  for (const r of sub) { const seen = new Set(r.vals.map(v => parseInt(v, 10))); for (const num of seen) hit[num]++; }
  const nDraw = sub.length, pPool = hit.reduce((a, b) => a + b, 0) / (100 * nDraw);
  const scored = hit.map((h, num) => ({ n: String(num).padStart(2, '0'), hit: h, p: (h + 30 * pPool) / (nDraw + 30) }))
    .sort((a, b) => b.p - a.p || b.hit - a.hit || a.n.localeCompare(b.n));
  return { draws: nDraw, firstDate: sub[0].date, lastDate: sub.at(-1).date, pPool: +pPool.toFixed(6), top10: scored.slice(0, 10).map(x => `${x.n}:${x.p.toFixed(5)}(hit ${x.hit})`) };
}
sb.dailyProbabilityBaseline.window365 = dailyBaseline365(before.rows);
sa.dailyProbabilityBaseline.window365 = dailyBaseline365(after.rows);

// ---------- So sánh trước/sau ----------
function deltaFreq(a, b, label) {
  let maxAbs = 0, changed = 0, topNum = null;
  const diffs = [];
  for (let i = 0; i < 100; i++) {
    const d = b.counts[i] - a.counts[i];
    if (d !== 0) { changed++; diffs.push({ n: String(i).padStart(2, '0'), before: a.counts[i], after: b.counts[i], delta: d }); }
    if (Math.abs(d) > maxAbs) { maxAbs = Math.abs(d); topNum = String(i).padStart(2, '0'); }
  }
  diffs.sort((x, y) => Math.abs(y.delta) - Math.abs(x.delta) || x.n.localeCompare(y.n));
  return {
    label,
    beforeTotal: a.totalValues, afterTotal: b.totalValues,
    numbersChanged: changed,
    maxAbsDelta: maxAbs, maxDeltaNumber: topNum,
    topDiffs: diffs.slice(0, 12),
    chi2Before: a.chi2, pBefore: a.p, chi2After: b.chi2, pAfter: b.p,
    minBefore: a.min, minAfter: b.min, maxBefore: a.max, maxAfter: b.max,
    top10Before: a.top10, top10After: b.top10,
    top10Changed: JSON.stringify(a.top10.map(x => x.split(':')[0])) !== JSON.stringify(b.top10.map(x => x.split(':')[0]))
  };
}

// Các kỳ thêm/sửa
const bMap = new Map(before.rows.map(r => [r.date, r.vals.join(',')]));
const aMap = new Map(after.rows.map(r => [r.date, r.vals.join(',')]));
const inserted = [], replaced = [];
for (const [d, v] of aMap) { if (!bMap.has(d)) inserted.push(d); else if (bMap.get(d) !== v) replaced.push(d); }
const removed = [...bMap.keys()].filter(d => !aMap.has(d));

const report = {
  files: { before: beforePath, after: afterPath },
  changedRows: { inserted, replaced, removed },
  summary: {
    drawsBefore: sb.draws, drawsAfter: sa.draws,
    firstDateBefore: sb.firstDate, firstDateAfter: sa.firstDate,
    lastDateBefore: sb.lastDate, lastDateAfter: sa.lastDate,
    learnBefore: sb.byPeriod.learn.draws, learnAfter: sa.byPeriod.learn.draws,
    validBefore: sb.byPeriod.valid.draws, validAfter: sa.byPeriod.valid.draws,
    holdoutBefore: sb.byPeriod.holdout.draws, holdoutAfter: sa.byPeriod.holdout.draws
  },
  delta: {
    overall27: deltaFreq(sb.overall27, sa.overall27, '27 kết quả/kỳ'),
    special: deltaFreq(sb.special, sa.special, 'Giải Đặc biệt'),
    loto26: deltaFreq(sb.loto26, sa.loto26, '26 vị trí G1–G7'),
    learnOverall27: deltaFreq(sb.byPeriod.learn.overall27, sa.byPeriod.learn.overall27, '27 kết quả — giai đoạn học'),
    distinctPerDraw: { before: sb.distinctPerDraw, after: sa.distinctPerDraw },
    positionDigit: {
      beforeSignificantAt005: sb.positionDigit.significantAt005,
      beforePositions: sb.positionDigit.significantPositions,
      afterSignificantAt005: sa.positionDigit.significantAt005,
      afterPositions: sa.positionDigit.significantPositions,
      maxChi2Before: sb.positionDigit.maxChi2,
      maxChi2After: sa.positionDigit.maxChi2
    },
    lagsChanged: {
      lotoTop10Same: JSON.stringify(sb.lags.lotoTop10) === JSON.stringify(sa.lags.lotoTop10),
      dbTop10Same: JSON.stringify(sb.lags.dbTop10) === JSON.stringify(sa.lags.dbTop10),
      lotoTop10: sa.lags.lotoTop10,
      dbTop10: sa.lags.dbTop10
    },
    dailyProbabilityBaseline: {
      allHistoryBefore: sb.dailyProbabilityBaseline.allHistory,
      allHistoryAfter: sa.dailyProbabilityBaseline.allHistory,
      allHistoryTop10SameSet: JSON.stringify(sb.dailyProbabilityBaseline.allHistory.top10.map(x => x.split(':')[0]).sort()) === JSON.stringify(sa.dailyProbabilityBaseline.allHistory.top10.map(x => x.split(':')[0]).sort()),
      window365Before: sb.dailyProbabilityBaseline.window365,
      window365After: sa.dailyProbabilityBaseline.window365,
      window365Same: JSON.stringify(sb.dailyProbabilityBaseline.window365) === JSON.stringify(sa.dailyProbabilityBaseline.window365)
    }
  },
  before: { ...sb, _raw: undefined },
  after: { ...sa, _raw: undefined }
};

if (outPath) fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
console.log(JSON.stringify(report, null, 2));
