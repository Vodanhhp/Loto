// Hướng nghiên cứu mới: kết quả XSMN/XSMT cùng ngày có báo trước XSMB không.
// MN quay ~16h10, MT quay ~17h15, MB quay ~18h15 cùng ngày.
// Dữ liệu: XSMB CSV (khiemdoan) + XSMN/XSMT thu thập từ xskt.net (2024-01-01 → 2026-12-22).
// Chia thời gian cố định: học 2024, kiểm tra 2025, holdout 2026.
// Chạy: node research/cross-region-mnmt-2026-12-24.js xsmb.csv mnmt.jsonl [aloha-mn.csv aloha-mt.csv]
const fs = require('fs');
const [xsmbPath, mnmtPath, alohaMnPath, alohaMtPath] = process.argv.slice(2);
if (!xsmbPath || !mnmtPath) { console.error('Thiếu đường dẫn CSV hoặc JSONL'); process.exit(1); }
const P27 = 1 - Math.pow(0.99, 27);
const normCdf = x => { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; };

// ---------- XSMB ----------
const wm = {};
for (const line of fs.readFileSync(xsmbPath, 'utf8').trim().split(/\r?\n/).slice(1)) {
  const c = line.split(',');
  if (c.length < 28) continue;
  const vals = [];
  let ok = true;
  for (let i = 1; i < c.length; i++) {
    const t = (c[i] || '').trim();
    if (!/^\d+$/.test(t)) { ok = false; break; }
    vals.push(Number(t));
  }
  if (!ok || vals.length !== 27) continue;
  wm[c[0]] = new Set(vals);
}

// ---------- XSMN / XSMT JSONL ----------
const days = new Map(); // date -> { mn: {nums, provinces}, mt: ... }
let recCount = 0, errCount = 0;
for (const line of fs.readFileSync(mnmtPath, 'utf8').trim().split(/\r?\n/)) {
  if (!line.trim()) continue;
  const r = JSON.parse(line);
  recCount++;
  if (r.error) { errCount++; continue; }
  if (!Array.isArray(r.nums) || r.nums.length === 0 || r.nums.length % 18 !== 0) { errCount++; continue; }
  r.nums = r.nums.map(Number);
  if (!r.nums.every(v => Number.isInteger(v) && v >= 0 && v < 100)) { errCount++; continue; }
  if (!days.has(r.date)) days.set(r.date, {});
  days.get(r.date)[r.region] = r;
}

// ---------- Kiểm tra chéo dữ liệu với CSV aloha (khi có) ----------
function setKey(arr) { return [...new Set(arr)].sort((a, b) => a - b).join(','); }
function parseAloha(path) {
  const m = new Map();
  for (const line of fs.readFileSync(path, 'utf8').trim().split(/\r?\n/).slice(1)) {
    const c = line.split(',');
    if (c.length < 20) continue;
    const nums = c.slice(2).map(t => Number(t));
    const date = c[0];
    if (!m.has(date)) m.set(date, []);
    m.get(date).push(...nums);
  }
  return m;
}
let audit = null;
if (alohaMnPath && alohaMtPath && fs.existsSync(alohaMnPath) && fs.existsSync(alohaMtPath)) {
  audit = {};
  for (const [reg, ppath] of [['mn', alohaMnPath], ['mt', alohaMtPath]]) {
    const am = parseAloha(ppath);
    let compared = 0, exact = 0; const mismatches = [];
    for (const [date, arr] of am) {
      const d = days.get(date);
      if (!d || !d[reg]) continue;
      compared++;
      if (setKey(arr) === setKey(d[reg].nums)) exact++;
      else if (mismatches.length < 5) mismatches.push(date);
    }
    audit[reg] = { daysCompared: compared, exactMatch: exact, mismatchExamples: mismatches };
  }
}

// ---------- Dựng danh sách ngày có đủ MN, MT, MB ----------
const dates = [...new Set([...days.keys()])].filter(d => wm[d] && days.get(d).mn && days.get(d).mt).sort();
const records = dates.map(date => {
  const mn = days.get(date).mn.nums, mt = days.get(date).mt.nums;
  const setMN = new Set(mn), setMT = new Set(mt);
  const y = wm[date];
  return { date, mn, mt, setMN, setMT, y };
});
const periodOf = d => d < '2025-01-01' ? 'learn' : d < '2026-01-01' ? 'valid' : 'holdout';
const periods = { learn: [], valid: [], holdout: [] };
for (const r of records) periods[periodOf(r.date)].push(r);

function summarizeLift(rows, sizeFn, hitFn, baseP) {
  const n = rows.length;
  const diffs = [], sizes = [], hits = [];
  let sumSize = 0, sumHits = 0;
  for (const r of rows) {
    const s = sizeFn(r), h = hitFn(r);
    sizes.push(s); hits.push(h);
    diffs.push(h - s * baseP);
    sumSize += s; sumHits += h;
  }
  const avg = diffs.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(diffs.reduce((a, b) => a + (b - avg) ** 2, 0) / Math.max(1, n - 1));
  const se = sd / Math.sqrt(n), half = 1.96 * se, z = avg / se;
  return { draws: n, avgSize: +(sumSize / n).toFixed(2), pooledRate: +(sumHits / sumSize).toFixed(4), baseline: +baseP.toFixed(4), diffPerDraw: +avg.toFixed(4), ci95: [+(avg - half).toFixed(4), +(avg + half).toFixed(4)], z: +z.toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(z))))).toFixed(4), _diffs: diffs };
}
function summarizeTop10(rows, scoreFn) {
  const diffs = [], hitList = [];
  for (const r of rows) {
    const top = scoreFn(r);
    let h = 0;
    for (const v of top) if (r.y.has(v)) h++;
    hitList.push(h);
    diffs.push(h - 10 * P27);
  }
  const n = rows.length, avg = hitList.reduce((a, b) => a + b, 0) / n;
  const dAvg = diffs.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(diffs.reduce((a, b) => a + (b - dAvg) ** 2, 0) / Math.max(1, n - 1));
  const se = sd / Math.sqrt(n), half = 1.96 * se, z = dAvg / se;
  return { draws: n, avgHits: +avg.toFixed(4), diff: +dAvg.toFixed(4), ci95: [+(dAvg - half).toFixed(4), +(dAvg + half).toFixed(4)], z: +z.toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(z))))).toFixed(4), _diffs: diffs };
}
// Block bootstrap vòng tròn, khối 30 ngày, 2000 lần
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
function countNums(nums) { const m = new Map(); for (const v of nums) m.set(v, (m.get(v) || 0) + 1); return m; }
function rankTop10(scoreMap) {
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => (scoreMap.get(b) || 0) - (scoreMap.get(a) || 0) || a - b).slice(0, 10);
}
const unionSet = r => new Set([...r.setMN, ...r.setMT]);
const intersectSet = r => new Set([...r.setMN].filter(v => r.setMT.has(v)));
const hitsIn = (r, set) => { let h = 0; for (const v of set) if (r.y.has(v)) h++; return h; };

const liftSpecs = {
  mn_same_day: r => r.setMN,
  mt_same_day: r => r.setMT,
  mn_union_mt: r => unionSet(r),
  mn_and_mt_both: r => intersectSet(r)
};
const top10Specs = {
  mn_top10: r => rankTop10(countNums(r.mn)),
  mt_top10: r => rankTop10(countNums(r.mt)),
  mnmt_combined_top10: r => {
    const m = countNums([...r.mn, ...r.mt]);
    return rankTop10(m);
  },
  both_present_top10: r => {
    const m = countNums([...r.mn, ...r.mt]);
    const inter = intersectSet(r);
    const inside = [...inter].sort((a, b) => m.get(b) - m.get(a) || a - b);
    if (inside.length >= 10) return inside.slice(0, 10);
    const rest = Array.from({ length: 100 }, (_, v) => v).filter(v => !inter.has(v)).sort((a, b) => (m.get(b) || 0) - (m.get(a) || 0) || a - b);
    return [...inside, ...rest].slice(0, 10);
  },
  fixed_00_09: () => Array.from({ length: 10 }, (_, i) => i)
};

const out = {
  source: {
    xsmbDraws: Object.keys(wm).length,
    mnmtRecords: recCount, mnmtErrors: errCount,
    daysMatched: records.length,
    firstDate: dates[0], lastDate: dates[dates.length - 1],
    pAppear27: +P27.toFixed(6), chanceTop10: +(10 * P27).toFixed(4)
  },
  split: { learn: '2024-01-01 → 2024-12-31', valid: '2025-01-01 → 2025-12-31', holdout: '2026-01-01 → ' + dates[dates.length - 1] },
  dataAudit: audit,
  lift: {},
  models: {},
  byYearPrimary: {}
};
for (const [name, fn] of Object.entries(liftSpecs)) {
  out.lift[name] = {};
  for (const p of ['learn', 'valid', 'holdout']) {
    const s = summarizeLift(periods[p], r => fn(r).size, r => hitsIn(r, fn(r)), P27);
    const diffs = s._diffs; delete s._diffs;
    s.blockBootstrapCI95 = blockBoot(diffs);
    out.lift[name][p] = s;
  }
}
for (const [name, fn] of Object.entries(top10Specs)) {
  out.models[name] = {};
  for (const p of ['learn', 'valid', 'holdout']) {
    const s = summarizeTop10(periods[p], fn);
    const diffs = s._diffs; delete s._diffs;
    s.blockBootstrapCI95 = blockBoot(diffs);
    out.models[name][p] = s;
  }
}
// Theo năm cho 2 chỉ số chính
for (const year of ['2024', '2025', '2026']) {
  const rows = records.filter(r => r.date.startsWith(year));
  const entry = {};
  for (const name of ['mn_same_day', 'mt_same_day', 'mn_union_mt']) {
    const fn = liftSpecs[name];
    const s = summarizeLift(rows, r => fn(r).size, r => hitsIn(r, fn(r)), P27);
    delete s._diffs; entry[name] = s;
  }
  const sTop = summarizeTop10(rows, top10Specs.mnmt_combined_top10); delete sTop._diffs; entry.mnmt_combined_top10 = sTop;
  out.byYearPrimary[year] = entry;
}
// Hiệu chỉnh Bonferroni cho 4 kiểm định lift + 4 mô hình Top10, mỗi cái 3 giai đoạn = 24 so sánh
const allP = [];
for (const grp of [out.lift, out.models]) for (const t of Object.values(grp)) for (const p of ['learn', 'valid', 'holdout']) allP.push(t[p].pTwoSided);
out.bonferroni = { comparisons: allP.length, alpha: +(0.05 / allP.length).toFixed(5), minP: Math.min(...allP), minPBonferroni: +(Math.min(1, Math.min(...allP) * allP.length)).toFixed(4) };
out.notes = [
  'MN và MT quay cùng ngày, trước XSMB tối cùng ngày; chỉ dùng kết quả đã có trước giờ quay MB.',
  'Lift: tỷ lệ số trong tập nguồn xuất hiện trong 27 kết quả MB so với mốc 23,7657% mỗi số; chênh lệch/kỳ = số trúng − kích thước tập × 0,237657.',
  'Top10: chọn 10 số theo tần suất trong kết quả MN/MT cùng ngày (hoà theo số nhỏ trước); mốc 2,3766 số/kỳ.',
  'CI bootstrap khối vòng tròn 30 ngày, 2.000 lần.'
];
console.log(JSON.stringify(out, null, 2));
