// Sổ theo dõi xác nhận tiến cứu cho mốc kỳ 10 (lag_10) — khóa trước, không tinh chỉnh.
// Quy tắc khóa: tại kỳ mục tiêu t có ngày SAU mốc 2026-12-22, chọn 10 số khác nhau đã xuất hiện
// đúng ở kỳ t−10 (thiếu thì bù từ 00 tăng dần); đo số số khác nhau trúng trong 27 kết quả (ĐB + G1–G7) của kỳ t.
// Mốc ngẫu nhiên: 10 × (1 − 0,99^27) = 2,3766. Mục tiêu: ≥ 300 kỳ; chỉ chấp nhận khi CI95% phần chênh nằm trên 0.
// Chạy: node research/lag10-prospective-tracker.js path/to/xsmb-2-digits.csv [đường dẫn sổ JSON]
const fs = require('fs');
const path = require('path');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const ledgerPath = process.argv[3] || path.join(__dirname, 'lag10-prospective-ledger.json');
const CUTOFF = '2026-12-22', LAG = 10, TARGET_DRAWS = 300;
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
  asc.push({ date: c[ix.date], uniq: [...new Set([special, ...loto])], set: new Set([special, ...loto]) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;

const records = [];
for (let t = LAG; t < N; t++) {
  if (asc[t].date <= CUTOFF) continue; // chỉ kỳ phát sinh sau mốc khóa
  const top10 = asc[t - LAG].uniq.slice(0, 10);
  for (let v = 0; top10.length < 10 && v < 100; v++) if (!top10.includes(v)) top10.push(v);
  const hits = top10.filter(v => asc[t].set.has(v));
  records.push({ sourceDate: asc[t - LAG].date, targetDate: asc[t].date, top10, hits: hits.length, hitNumbers: hits });
}

let ledger = {
  lockedRule: {
    cutoff: CUTOFF, lag: LAG, condition: 'Top 10 số khác nhau đã xuất hiện ở kỳ t−10',
    selection: '10 số khác nhau của kỳ t−10; thiếu thì bù từ 00 tăng dần',
    metric: 'số khác nhau trúng trong 27 kết quả (ĐB + G1–G7) của kỳ mục tiêu',
    chancePerDraw: +(10 * P27).toFixed(4), targetDraws: TARGET_DRAWS,
    source: 'khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv',
    note: 'Tín hiệu danh nghĩa ở holdout 2023–2026 (2,456 so với 2,377; p 0,019; Bonferroni 12 so sánh p 0,224) nhưng âm ở kiểm tra 2017–2022; sổ này để xác nhận hoặc bác bỏ trước dữ liệu mới.'
  },
  records: [],
  summary: null
};
if (fs.existsSync(ledgerPath)) {
  try {
    const old = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
    ledger.lockedRule = { ...ledger.lockedRule, ...(old.lockedRule || {}) };
    ledger.records = Array.isArray(old.records) ? old.records : [];
  } catch (e) { console.error('Không đọc được sổ cũ, tạo mới:', e.message); }
}
const known = new Set(ledger.records.map(r => r.targetDate));
let added = 0;
for (const r of records) if (!known.has(r.targetDate)) { ledger.records.push(r); added++; }
ledger.records.sort((a, b) => a.targetDate < b.targetDate ? -1 : 1);

const mean = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0;
if (ledger.records.length) {
  const hs = ledger.records.map(r => r.hits);
  const avg = mean(hs), sd = Math.sqrt(hs.reduce((s, h) => s + (h - avg) ** 2, 0) / Math.max(1, hs.length - 1));
  const diff = avg - 10 * P27, half = hs.length > 1 ? 1.96 * sd / Math.sqrt(hs.length) : null;
  ledger.summary = {
    draws: hs.length, avgHits: +avg.toFixed(4), diffVsChance: +diff.toFixed(4),
    ci95: half === null ? null : [+(diff - half).toFixed(4), +(diff + half).toFixed(4)],
    anyHitRate: +(hs.filter(h => h > 0).length / hs.length).toFixed(4),
    progressToTarget: +(hs.length / TARGET_DRAWS).toFixed(3)
  };
}
fs.writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2));
console.log(JSON.stringify({ ledgerPath, newRecords: added, totalRecords: ledger.records.length, summary: ledger.summary, latest: ledger.records.slice(-3) }, null, 2));
