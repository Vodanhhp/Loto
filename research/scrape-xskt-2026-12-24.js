// Thu thập kết quả XSMN và XSMT 2024-01-01 → 2026-12-22 từ xskt.net (mỗi ngày một trang).
// Lưu mỗi kỳ {date, region, nums[]} (2 chữ số cuối của tất cả giải), ghi JSONL.
// Chạy: node research/scrape-xskt.js /tmp/xskt-mnmt.jsonl
const fs = require('fs');
const outPath = process.argv[2];
if (!outPath) { console.error('Thiếu đường dẫn đầu ra'); process.exit(1); }
const START = '2024-01-01', END = '2026-12-22';
const dates = [];
for (let d = new Date(START + 'T00:00:00Z'); d <= new Date(END + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) {
  dates.push(d.toISOString().slice(0, 10));
}
const ddmmyyyy = iso => { const [y, m, d] = iso.split('-'); return `${d}-${m}-${y}`; };
const numRe = /<div class="number[^"]*">\s*(\d+)\s*<\/div>/g;
function parseNums(html) {
  const m = [...html.matchAll(numRe)].map(x => x[1]);
  const base = html.split('ĐB')[0].match(/<title>[^<]*/);
  if (m.length < 18 || m.length % 18 !== 0) return null;
  const nums = m.map(v => v.slice(-2).padStart(2, '0'));
  if (!nums.every(v => /^\d{2}$/.test(v))) return null;
  return { nums, provinces: m.length / 18, title: base ? base[0] : '' };
}
async function fetchOne(region, iso, attempt = 0) {
  const url = `https://xskt.net/xs${region}/${ddmmyyyy(iso)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (research; LotoLab)' }, signal: AbortSignal.timeout(25000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const html = await res.text();
    const parsed = parseNums(html);
    if (!parsed) throw new Error('parse failed');
    return { date: iso, region, url, ...parsed };
  } catch (e) {
    if (attempt < 3) { await new Promise(r => setTimeout(r, 800 * (attempt + 1))); return fetchOne(region, iso, attempt + 1); }
    return { date: iso, region, url, error: String(e && e.message || e) };
  }
}
const tasks = [];
for (const iso of dates) for (const region of ['mn', 'mt']) tasks.push([region, iso]);
let idx = 0, done = 0, fails = 0;
const out = fs.createWriteStream(outPath, { flags: 'w' });
async function worker() {
  while (true) {
    const i = idx++;
    if (i >= tasks.length) break;
    const [region, iso] = tasks[i];
    const rec = await fetchOne(region, iso);
    if (rec.error) fails++;
    out.write(JSON.stringify(rec) + '\n');
    done++;
    if (done % 100 === 0) console.error(`progress ${done}/${tasks.length} fails ${fails}`);
  }
}
(async () => {
  const conc = 6;
  await Promise.all(Array.from({ length: conc }, () => worker()));
  out.end();
  console.error(`DONE ${done}/${tasks.length} fails ${fails}`);
})();
