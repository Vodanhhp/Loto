// Thu thập kết quả XSMB từ xskt.net để đối chiếu nội dung CSV.
// Dải ngày 2005-10-01 → 2026-12-23 (mỗi ngày một trang). Ghi JSONL.
// Chạy: node research/scrape-xskt-xsmb-2026-12-24.js /tmp/xskt-xsmb.jsonl
const fs = require('fs');
const outPath = process.argv[2];
if (!outPath) { console.error('Thiếu đường dẫn đầu ra'); process.exit(1); }
const START = '2005-10-01', END = '2026-12-23';
const dates = [];
for (let d = new Date(START + 'T00:00:00Z'); d <= new Date(END + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) {
  dates.push(d.toISOString().slice(0, 10));
}
const ddmmyyyy = iso => { const [y, m, d] = iso.split('-'); return `${d}-${m}-${y}`; };
const prizeRe = /class="txt-(?:special|normal)-prize"[^>]*>\s*(\d+)\s*</g;
function parseNums(html) {
  const m = [...html.matchAll(prizeRe)].map(x => x[1]);
  if (m.length !== 27) return null;
  const nums = m.map(v => v.slice(-2).padStart(2, '0'));
  if (!nums.every(v => /^\d{2}$/.test(v))) return null;
  const ti = html.match(/<title>[^<]*/);
  return { nums, title: ti ? ti[0] : '' };
}
async function fetchOne(iso, attempt = 0) {
  const url = `https://xskt.net/xsmb/${ddmmyyyy(iso)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (research; LotoLab)' }, signal: AbortSignal.timeout(25000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const html = await res.text();
    const parsed = parseNums(html);
    if (!parsed) throw new Error('parse failed');
    return { date: iso, url, ...parsed };
  } catch (e) {
    if (attempt < 3) { await new Promise(r => setTimeout(r, 800 * (attempt + 1))); return fetchOne(iso, attempt + 1); }
    return { date: iso, url, error: String(e && e.message || e) };
  }
}
let idx = 0, done = 0, fails = 0;
const out = fs.createWriteStream(outPath, { flags: 'w' });
async function worker() {
  while (true) {
    const i = idx++;
    if (i >= dates.length) break;
    const rec = await fetchOne(dates[i]);
    if (rec.error) fails++;
    out.write(JSON.stringify(rec) + '\n');
    done++;
    if (done % 250 === 0) console.error(`progress ${done}/${dates.length} fails ${fails}`);
  }
}
(async () => {
  const conc = 8;
  await Promise.all(Array.from({ length: conc }, () => worker()));
  out.end();
  console.error(`DONE ${done}/${dates.length} fails ${fails}`);
})();
