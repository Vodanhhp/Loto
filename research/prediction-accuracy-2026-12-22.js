// Đo độ chính xác thực tế của các bộ số dự đoán đã khóa theo ngày.
// - Đọc CSV XSMB 2 số cuối (27 kết quả/kỳ: ĐB + G1–G7).
// - Đọc các bản ghi `lotolab_daily_predictions` (chỉ đọc, không ghi).
// - Với mỗi ngày dự đoán có kỳ quay cùng ngày: đếm số bộ số dự đoán xuất hiện thật.
// - Walk-forward Top-10 tần suất (toàn bộ / 365 / 30 kỳ) trên 1.000 kỳ cuối.
// Chạy: node research/prediction-accuracy-2026-12-22.js /path/to/xsmb-2-digits.csv
const fs = require('fs');

const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const raw = fs.readFileSync(csvPath, 'utf8');
const lines = raw.trim().split(/\r?\n/);
const head = lines.shift().split(',');
const ix = Object.fromEntries(head.map((h, i) => [h, i]));
const posCols = head.filter(h => /^prize\d/.test(h));
const draws = [];
for (const line of lines) {
  const c = line.split(',');
  if (!c[ix.date]) continue;
  const loto = posCols.map(k => Number(c[ix[k]]));
  const special = Number(c[ix.special]);
  if (loto.length !== 26 || !loto.every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  if (!Number.isInteger(special) || special < 0 || special > 99) continue;
  draws.push({ date: c[ix.date], loto, special, all: [special, ...loto], set: new Set([special, ...loto]) });
}
const isoOf = d => d.date; // CSV đã ở dạng YYYY-MM-DD
const seq = draws.slice().sort((a, b) => a.date < b.date ? -1 : 1); // cũ -> mới
const byDate = new Map(seq.map(d => [d.date, d]));

const P_APPEAR_27 = 1 - Math.pow(0.99, 27); // xác suất một số xuất hiện ít nhất 1 lần trong 27 kết quả

async function readSnapshots() {
  const url = 'https://dwugmvuzmsclqxqlsldz.supabase.co/rest/v1/lotolab_daily_predictions?select=prediction_date,payload&order=prediction_date.desc&limit=500';
  const headers = {
    apikey: 'sb_publishable_iDAzLmHQC4wOVBFWoelfwA_ERQgGjrJ',
    Authorization: 'Bearer sb_publishable_iDAzLmHQC4wOVBFWoelfwA_ERQgGjrJ'
  };
  const r = await fetch(url, { headers });
  if (!r.ok) throw Error('HTTP ' + r.status);
  return r.json();
}

function evalSaved(rows) {
  const checked = [], pending = [];
  for (const row of rows) {
    const p = row.payload || {};
    const d = row.prediction_date || p.date;
    const draw = byDate.get(d);
    const nums = (p.ranked || []).map(x => Number(x.v));
    if (!draw || !nums.length) { pending.push({ date: d, count: nums.length }); continue; }
    const hits = nums.filter(v => draw.set.has(v));
    const lotoHits = nums.filter(v => draw.loto.includes(v));
    checked.push({
      date: d, count: nums.length, hits: hits.length, hitNumbers: hits,
      lotoHits: lotoHits.length, hitRate: hits.length / nums.length,
      expected: nums.length * P_APPEAR_27, atLeastOne: hits.length > 0,
      drawSpecial: draw.special
    });
  }
  checked.sort((a, b) => a.date < b.date ? -1 : 1);
  const n = checked.length;
  const avg = key => n ? checked.reduce((s, x) => s + x[key], 0) / n : 0;
  const avgCount = avg('count'), avgHits = avg('hits'), avgExp = avg('expected'), avgRate = avg('hitRate');
  const se = key => {
    if (n < 2) return 0;
    const m = avg(key);
    return Math.sqrt(checked.reduce((s, x) => s + (x[key] - m) ** 2, 0) / (n - 1)) / Math.sqrt(n);
  };
  const diff = avgHits - avgExp, diffSe = Math.sqrt(se('hits') ** 2 + se('expected') ** 2);
  return {
    checkedCount: n, pendingCount: pending.length,
    firstDate: checked[0]?.date, lastDate: checked.at(-1)?.date,
    avgCount, avgHits, avgExpectedChance: avgExp, diffVsChance: diff, diff95: [diff - 1.96 * diffSe, diff + 1.96 * diffSe],
    avgHitRate: avgCount ? avgHits / avgCount : 0, anyHitRate: avg('atLeastOne'),
    latest: checked.at(-1), checked
  };
}

function topKByFreq(history, k) {
  const cnt = Array(100).fill(0);
  for (const d of history) for (const v of d.set) cnt[v]++;
  return cnt.map((c, v) => ({ v, c })).sort((a, b) => b.c - a.c || a.v - b.v).slice(0, k).map(x => x.v);
}

function walkForward(window, k, lastN) {
  const rows = [];
  const minStart = window === 'all' ? 100 : window;
  for (let i = Math.max(minStart, seq.length - lastN); i < seq.length; i++) {
    const hist = window === 'all' ? seq.slice(0, i) : seq.slice(Math.max(0, i - window), i);
    const pick = topKByFreq(hist, k);
    const draw = seq[i];
    const hits = pick.filter(v => draw.set.has(v));
    rows.push({ date: draw.date, count: k, hits: hits.length, hitRate: hits.length / k, expected: k * P_APPEAR_27 });
  }
  const n = rows.length;
  const avg = key => rows.reduce((s, x) => s + x[key], 0) / n;
  const sd = key => { const m = avg(key); return Math.sqrt(rows.reduce((s, x) => s + (x[key] - m) ** 2, 0) / (n - 1)); };
  return {
    window, topK: k, draws: n, firstDate: rows[0].date, lastDate: rows[n - 1].date,
    avgHits: avg('hits'), sdHits: sd('hits'),
    avgExpectedChance: avg('expected'),
    diffCi95: [avg('hits') - avg('expected') - 1.96 * sd('hits') / Math.sqrt(n), avg('hits') - avg('expected') + 1.96 * sd('hits') / Math.sqrt(n)],
    avgHitRate: avg('hitRate'),
    anyHitRate: rows.filter(x => x.hits > 0).length / n,
    diffVsChance: avg('hits') - avg('expected'),
    maxHits: Math.max(...rows.map(x => x.hits)), minHits: Math.min(...rows.map(x => x.hits))
  };
}

(async () => {
  const out = { source: { draws: seq.length, firstDate: seq[0].date, lastDate: seq.at(-1).date, resultsPerDraw: 27, pAppear27: P_APPEAR_27 } };
  try {
    const snaps = await readSnapshots();
    out.savedSnapshots = evalSaved(snaps);
  } catch (e) { out.savedSnapshots = { error: e.message }; }
  out.walkForwardTop10 = [walkForward('all', 10, 1000), walkForward(365, 10, 1000), walkForward(30, 10, 1000)];
  console.log(JSON.stringify(out, null, 2));
})();
