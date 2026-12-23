// Hướng nghiên cứu mới: họ "cầu" dân gian, khóa trước một lần.
// Mỗi quy tắc sinh một tập ứng viên 00–99 từ kỳ liền trước, không học tham số.
// Chia thời gian cố định: học 2005–2016, kiểm tra 2017–2022, holdout 2023–2026.
// Outcome: số khác nhau trong tập ứng viên xuất hiện trong 27 kết quả (ĐB + G1–G7) kỳ mục tiêu.
// Mốc ngẫu nhiên từng kỳ: |S| × P27, P27 = 1 − 0,99^27.
// Chạy: node research/folk-cau-2026-12-24.js path/to/xsmb-2-digits.csv
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const raw = fs.readFileSync(csvPath, 'utf8');
const lines = raw.trim().split(/\r?\n/);
const head = lines.shift().split(',');
const ix = Object.fromEntries(head.map((h, i) => [h, i]));
const asc = [];
for (const line of lines) {
  const c = line.split(',');
  if (!c[ix.date]) continue;
  const special = Number(c[ix.special]), prize1 = Number(c[ix.prize1]);
  const loto = Object.keys(ix).filter(k => /^prize\d/.test(k)).map(k => Number(c[ix[k]]));
  if (![special, prize1].every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  if (loto.length !== 26 || !loto.every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  asc.push({ date: c[ix.date], special, prize1, loto, set: new Set([special, ...loto]) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';

const mirror = x => (x + 5) % 10;
const amMap = [7, 4, 9, 6, 8, 7, 3, 0, 5, 2]; // bóng âm: 0↔7, 1↔4, 2↔9, 3↔6, 5↔8
const am = x => amMap[x];
const two = (x, y) => x * 10 + y;
const rev = v => (v % 10) * 10 + Math.floor(v / 10);
const uniq = arr => [...new Set(arr)];

// Mỗi hàm nhận kỳ trước { special, prize1 } và trả mảng số ứng viên.
const rules = {
  de_dao: p => { const a = Math.floor(p.special / 10), b = p.special % 10; return uniq([two(a, b), two(b, a)]); },
  de_bo: p => { const a = Math.floor(p.special / 10), b = p.special % 10; return uniq([two(a, b), two(b, a), two(mirror(a), mirror(b)), two(mirror(b), mirror(a))]); },
  de_bong_am: p => { const a = Math.floor(p.special / 10), b = p.special % 10; return uniq([two(a, b), two(b, a), two(am(a), am(b)), two(am(b), am(a))]); },
  de_tong_bo: p => { const a = Math.floor(p.special / 10), b = p.special % 10, t = (a + b) % 10; const out = []; for (let v = 0; v < 100; v++) if ((Math.floor(v / 10) + v % 10) % 10 === t) out.push(v); return out; },
  de_cham: p => { const a = Math.floor(p.special / 10), b = p.special % 10; const out = []; for (let v = 0; v < 100; v++) if ([a, b].includes(Math.floor(v / 10)) || [a, b].includes(v % 10)) out.push(v); return out; },
  de_dau_duoi: p => { const a = Math.floor(p.special / 10), b = p.special % 10; const out = []; for (let v = 0; v < 100; v++) if (Math.floor(v / 10) === a || v % 10 === b) out.push(v); return out; },
  tong_db_g1: p => { const s = (p.special + p.prize1) % 100; return uniq([s, rev(s)]); },
  pascal_db_g1: p => {
    const a = Math.floor(p.special / 10), b = p.special % 10, c = Math.floor(p.prize1 / 10), d = p.prize1 % 10;
    const r1 = [(a + b) % 10, (b + c) % 10, (c + d) % 10];
    const r2 = [(r1[0] + r1[1]) % 10, (r1[1] + r1[2]) % 10];
    return uniq([two(r2[0], r2[1]), two(r2[1], r2[0])]);
  },
  fixed_00_09: () => Array.from({ length: 10 }, (_, i) => i)
};

function normCdf(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; }
function summarize(rows) {
  const n = rows.length;
  const avgSize = rows.reduce((a, r) => a + r.size, 0) / n;
  const avgHits = rows.reduce((a, r) => a + r.hits, 0) / n;
  const expected = avgSize * P27;
  const avgDiff = rows.reduce((a, r) => a + r.diff, 0) / n;
  const sd = Math.sqrt(rows.reduce((a, r) => a + (r.diff - avgDiff) ** 2, 0) / Math.max(1, n - 1));
  const se = sd / Math.sqrt(n), half = 1.96 * se;
  const z = avgDiff / se;
  return { draws: n, avgSize: +avgSize.toFixed(2), avgHits: +avgHits.toFixed(4), expected: +expected.toFixed(4), diff: +avgDiff.toFixed(4), ci95: [+(avgDiff - half).toFixed(4), +(avgDiff + half).toFixed(4)], z: +z.toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(z))))).toFixed(4) };
}

const stats = {};
for (const name of Object.keys(rules)) stats[name] = { learn: [], valid: [], holdout: [] };
for (let t = 1; t < N; t++) {
  const per = periodOf(asc[t].date);
  const target = asc[t].set;
  for (const [name, fn] of Object.entries(rules)) {
    const cand = fn(asc[t - 1]);
    const hits = cand.filter(v => target.has(v)).length;
    stats[name][per].push({ size: cand.length, hits, diff: hits - cand.length * P27 });
  }
}
const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: +P27.toFixed(6), outcome: 'số khác nhau trong 27 kết quả (ĐB + G1–G7)' },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date },
  models: Object.fromEntries(Object.entries(rules).map(([name]) => [name, {
    learn: summarize(stats[name].learn), valid: summarize(stats[name].valid), holdout: summarize(stats[name].holdout)
  }])),
  notes: [
    'Tất cả quy tắc khóa trước, chỉ dùng kết quả kỳ liền trước (giải ĐB và giải Nhất 2 chữ số cuối). Không học tham số nên cả 3 giai đoạn đều là ngoài mẫu.',
    'de_tong_bo = bộ tổng đề (10 số có tổng hai chữ số mod 10 bằng tổng đề kỳ trước); de_cham = các số có mặt chữ số hàng chục hoặc hàng đơn vị bằng một trong hai chữ số đề.',
    'pascal_db_g1 là bản rút gọn của cầu Pascal dùng 4 chữ số cuối của giải ĐB và giải Nhất; CSV chỉ có 2 chữ số cuối mỗi giải.',
    'Mốc ngẫu nhiên có điều kiện theo kích thước tập ứng viên: |S| × P27.'
  ]
};
console.log(JSON.stringify(out, null, 2));
