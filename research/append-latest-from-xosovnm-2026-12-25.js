// Bổ sung các kỳ còn thiếu sau kỳ cuối CSV từ API xosovnm (đối chiếu 27 ô, giữ LF).
// Chạy: node research/append-latest-from-xosovnm-2026-12-25.js data/xsmb-2-digits.csv
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const tail2 = s => { const v = String(s).padStart(5, '0'); return Number(v.slice(-2)); };
function toRow(r) {
  const [dd, mm, yy] = r.date.split('/');
  const date = `${yy}-${mm}-${dd}`;
  const d = r.data;
  const groups = [d.g1, d.g2, d.g3, d.g4, d.g5, d.g6, d.g7];
  const expect = [1, 2, 6, 4, 6, 3, 4];
  groups.forEach((g, i) => { if (!Array.isArray(g) || g.length !== expect[i]) throw new Error('Sai số lượng giải ' + r.date); });
  const special = tail2(d.db[0]);
  const nums = groups.flat().map(tail2);
  if (nums.length !== 26 || nums.some(v => !Number.isInteger(v) || v < 0 || v > 99)) throw new Error('Số không hợp lệ ' + r.date);
  return { date, special, line: [date, special, ...nums].join(',') };
}
(async () => {
  const res = await fetch('https://api.xosovnm.net/api/lottery/region/mien-bac?limit=10');
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const json = await res.json();
  const raw = fs.readFileSync(csvPath, 'utf8');
  const lines = raw.replace(/\r/g, '').trimEnd().split('\n');
  const lastDate = lines[lines.length - 1].split(',')[0];
  const rows = json.data.map(toRow).filter(r => r.date > lastDate).sort((a, b) => a.date < b.date ? -1 : 1);
  const existing = new Set(lines.slice(1).map(l => l.split(',')[0]));
  const added = [];
  for (const r of rows) {
    if (existing.has(r.date)) continue;
    lines.push(r.line);
    added.push({ date: r.date, special: r.special });
  }
  fs.writeFileSync(csvPath, lines.join('\n') + '\n');
  const sha = require('crypto').createHash('sha256').update(fs.readFileSync(csvPath)).digest('hex');
  console.log(JSON.stringify({ previousLast: lastDate, added, totalDraws: lines.length - 1, newLast: lines[lines.length - 1].split(',')[0], sha256: sha }, null, 2));
})().catch(e => { console.error(e.message); process.exit(1); });
