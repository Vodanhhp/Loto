// Thu thập kết quả XSMB từ API xosovnm theo từng ngày để đối chiếu nội dung CSV.
// Dải ngày 2005-10-01 → 2026-12-23. Ghi JSONL {date, url, prizes, nums, error}.
// Chạy: node research/scrape-xosovnm-xsmb-2026-12-24.js /tmp/xosovnm-xsmb.jsonl
const fs = require('fs');
const outPath = process.argv[2];
if (!outPath) { console.error('Thiếu đường dẫn đầu ra'); process.exit(1); }
const START = '2005-10-01', END = '2026-12-23';
const dates = [];
for (let d = new Date(START + 'T00:00:00Z'); d <= new Date(END + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) {
  dates.push(d.toISOString().slice(0, 10));
}
const ddmmyyyy = iso => { const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
const KEYS = ['db', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7'];
const EXPECT = { db: 1, g1: 1, g2: 2, g3: 6, g4: 4, g5: 6, g6: 3, g7: 4 };
async function fetchOne(iso, attempt = 0) {
  const url = `https://api.xosovnm.net/api/lottery/region/mien-bac?date=${ddmmyyyy(iso)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (research; LotoLab)' }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    if (!j || !Array.isArray(j.data) || j.data.length === 0) return { date: iso, url, empty: true };
    const row = j.data[0];
    const prizes = {};
    for (const k of KEYS) prizes[k] = Array.isArray(row.data[k]) ? row.data[k].map(String) : [];
    const shapeOk = KEYS.every(k => prizes[k].length === EXPECT[k] && prizes[k].every(v => /^\d+$/.test(v)));
    const nums = KEYS.flatMap(k => prizes[k].map(v => v.slice(-2).padStart(2, '0')));
    if (!shapeOk || nums.length !== 27) throw new Error('shape mismatch ' + KEYS.map(k => k + ':' + prizes[k].length).join(' '));
    return { date: iso, url, prizes, nums };
  } catch (e) {
    if (attempt < 3) { await new Promise(r => setTimeout(r, 700 * (attempt + 1))); return fetchOne(iso, attempt + 1); }
    return { date: iso, url, error: String(e && e.message || e) };
  }
}
let idx = 0, done = 0, fails = 0, empties = 0;
const out = fs.createWriteStream(outPath, { flags: 'w' });
async function worker() {
  while (true) {
    const i = idx++;
    if (i >= dates.length) break;
    const rec = await fetchOne(dates[i]);
    if (rec.error) fails++;
    if (rec.empty) empties++;
    out.write(JSON.stringify(rec) + '\n');
    done++;
    if (done % 250 === 0) console.error(`progress ${done}/${dates.length} fails ${fails} empty ${empties}`);
  }
}
(async () => {
  const conc = 6;
  await Promise.all(Array.from({ length: conc }, () => worker()));
  out.end();
  console.error(`DONE ${done}/${dates.length} fails ${fails} empty ${empties}`);
})();
