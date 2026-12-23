// Đối chiếu phụ với xskt.net cho danh sách ngày được chọn (union các ngày lệch + mẫu ngẫu nhiên cố định).
// Chạy: node research/scrape-xskt-sample-2026-12-24.js /tmp/xosovnm-xsmb.jsonl /tmp/audit.json /tmp/xskt-sample.jsonl
const fs = require('fs');
const [apiPath, auditPath, outPath] = process.argv.slice(2);
if (!apiPath || !outPath) { console.error('Thiếu đường dẫn'); process.exit(1); }
const audit = auditPath && fs.existsSync(auditPath) ? JSON.parse(fs.readFileSync(auditPath, 'utf8')) : null;
const set = new Set();
if (audit) for (const m of audit.comparison.mismatchExamples) set.add(m.date);
// Mẫu cố định 120 ngày trải đều toàn lịch sử (mỗi 64 ngày lấy 1 ngày) từ danh sách API
const dates = [];
for (const line of fs.readFileSync(apiPath, 'utf8').trim().split(/\r?\n/)) {
  if (!line.trim()) continue;
  const r = JSON.parse(line);
  if (r.date && !r.error && !r.empty) dates.push(r.date);
}
dates.sort();
for (let i = 0; i < dates.length; i += 64) set.add(dates[i]);
// Thêm ngày 23/12/2026 (sau kỳ cuối CSV)
set.add('2026-12-23');
const list = [...set].sort();
const ddmmyyyy = iso => { const [y, m, d] = iso.split('-'); return `${d}-${m}-${y}`; };
const prizeRe = /class="txt-(?:special|normal)-prize"[^>]*>\s*(\d+)\s*</g;
async function fetchOne(iso, attempt = 0) {
  const url = `https://xskt.net/xsmb/${ddmmyyyy(iso)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (research; LotoLab)' }, signal: AbortSignal.timeout(25000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const html = await res.text();
    const m = [...html.matchAll(prizeRe)].map(x => x[1]);
    if (m.length !== 27) throw new Error('parse failed ' + m.length);
    const nums = m.map(v => v.slice(-2).padStart(2, '0'));
    return { date: iso, url, nums };
  } catch (e) {
    if (attempt < 3) { await new Promise(r => setTimeout(r, 800 * (attempt + 1))); return fetchOne(iso, attempt + 1); }
    return { date: iso, url, error: String(e && e.message || e) };
  }
}
(async () => {
  let idx = 0; const out = fs.createWriteStream(outPath, { flags: 'w' });
  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= list.length) break;
      out.write(JSON.stringify(await fetchOne(list[i])) + '\n');
    }
  }
  await Promise.all(Array.from({ length: 4 }, () => worker()));
  out.end();
  console.error('DONE ' + list.length);
})();
