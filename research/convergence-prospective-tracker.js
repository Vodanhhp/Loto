// Sổ theo dõi xác nhận tiến cứu cho tín hiệu hội tụ–phân kỳ (khóa trước, không tinh chỉnh).
// Quy tắc khóa: tại kỳ t có ΔS3 ≥ +3 (khoảng cách hai tâm rộng ra so với 3 kỳ trước),
// chọn 10 số gần một trong hai tâm nhất; đo số số khác nhau trúng trong 27 kết quả kỳ t+1.
// Chỉ ghi các kỳ mục tiêu có ngày SAU mốc 2026-12-22. Mốc ngẫu nhiên: 10 × (1 − 0,99^27) = 2,3766.
// Chạy: node research/convergence-prospective-tracker.js path/to/xsmb-2-digits.csv [đường dẫn sổ JSON]
const fs = require('fs');
const path = require('path');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const ledgerPath = process.argv[3] || path.join(__dirname, 'convergence-prospective-ledger.json');
const CUTOFF = '2026-12-22', Q25 = -3, Q75 = 3, TARGET_DRAWS = 300;
const P27 = 1 - Math.pow(0.99, 27);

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

const fits = new Array(N);
let prev = null;
for (let i = 0; i < N; i++) { const f = fitTwo(asc[i].loto); if (f) { const m = match(prev, f); fits[i] = { centers: m.centers, radii: m.radii, separation: m.separation }; prev = m; } }

const records = [];
for (let i = 3; i < N - 1; i++) {
  if (!fits[i] || !fits[i - 3]) continue;
  const targetDate = asc[i + 1].date;
  if (targetDate <= CUTOFF) continue; // chỉ kỳ phát sinh sau mốc khóa
  const dS3 = fits[i].separation - fits[i - 3].separation;
  const state = dS3 <= Q25 ? 'conv' : dS3 >= Q75 ? 'div' : 'mid';
  const { centers } = fits[i];
  const top10 = Array.from({ length: 100 }, (_, v) => v).sort((a, b) => Math.min(cd(a, centers[0]), cd(a, centers[1])) - Math.min(cd(b, centers[0]), cd(b, centers[1])) || a - b).slice(0, 10);
  const nextSet = asc[i + 1].set;
  const hits = top10.filter(v => nextSet.has(v));
  records.push({ sourceDate: asc[i].date, targetDate, dS3: +dS3.toFixed(2), S: +fits[i].separation.toFixed(2), centers, state, top10, hits: hits.length, hitNumbers: hits });
}

// Gộp với sổ cũ nếu có (theo targetDate, không ghi đè bản ghi đã có)
let ledger = { lockedRule: { cutoff: CUTOFF, condition: 'dS3 >= +3', q25: Q25, q75: Q75, selection: '10 số gần một trong hai tâm nhất', metric: 'số khác nhau trúng trong 27 kết quả (ĐB + G1–G7) của kỳ kế tiếp', chancePerDraw: +(10 * P27).toFixed(4), targetDraws: TARGET_DRAWS, source: 'khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv' }, records: [], summary: null };
if (fs.existsSync(ledgerPath)) { try { const old = JSON.parse(fs.readFileSync(ledgerPath, 'utf8')); ledger.lockedRule = { ...ledger.lockedRule, ...(old.lockedRule || {}) }; ledger.records = Array.isArray(old.records) ? old.records : []; } catch (e) { console.error('Không đọc được sổ cũ, tạo mới:', e.message); } }
const known = new Set(ledger.records.map(r => r.targetDate));
for (const r of records) if (!known.has(r.targetDate)) ledger.records.push(r);
ledger.records.sort((a, b) => a.targetDate < b.targetDate ? -1 : 1);

const div = ledger.records.filter(r => r.state === 'div');
const mean = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0;
if (div.length) {
  const avg = mean(div.map(r => r.hits)), sd = Math.sqrt(div.reduce((s, r) => s + (r.hits - avg) ** 2, 0) / Math.max(1, div.length - 1));
  const diff = avg - 10 * P27, half = div.length > 1 ? 1.96 * sd / Math.sqrt(div.length) : null;
  ledger.summary = { divDays: div.length, avgHitsDiv: +avg.toFixed(4), diffVsChance: +diff.toFixed(4), ci95: half === null ? null : [+(diff - half).toFixed(4), +(diff + half).toFixed(4)], anyHitRateDiv: +(div.filter(r => r.hits > 0).length / div.length).toFixed(4), progressToTarget: +(div.length / TARGET_DRAWS).toFixed(3) };
}
fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2));
console.log(JSON.stringify({ ledgerPath, newRecords: records.length, totalRecords: ledger.records.length, summary: ledger.summary, latest: ledger.records.slice(-3) }, null, 2));
