// Tiếp nối nghiên cứu độ chính xác dự đoán (22/12/2026).
// 1) Kiểm định đối chứng ngẫu nhiên cho 17 bộ số dự đoán đã khóa (mô phỏng 10.000 lần).
// 2) Walk-forward Top-10 tần suất: tách nửa đầu/nửa cuối của 1.000 kỳ gần nhất để xem
//    chênh lệch so mốc ngẫu nhiên của cửa sổ 30 kỳ có ổn định không.
// 3) Tỷ lệ trúng theo nhóm thứ hạng trong bộ số dự đoán (mô tả, mẫu ngắn).
// Chạy: node research/prediction-accuracy-followup-2026-12-22.js path/to/xsmb-2-digits.csv
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const raw = fs.readFileSync(csvPath, 'utf8');
const lines = raw.trim().split(/\r?\n/);
const head = lines.shift().split(',');
const ix = Object.fromEntries(head.map((h, i) => [h, i]));
const posCols = head.filter(h => /^prize\d/.test(h));
const seq = [];
for (const line of lines) {
  const c = line.split(',');
  if (!c[ix.date]) continue;
  const loto = posCols.map(k => Number(c[ix[k]]));
  const special = Number(c[ix.special]);
  if (loto.length !== 26 || !loto.every(v => Number.isInteger(v) && v >= 0 && v < 100)) continue;
  if (!Number.isInteger(special) || special < 0 || special > 99) continue;
  seq.push({ date: c[ix.date], set: new Set([special, ...loto]) });
}
seq.sort((a, b) => a.date < b.date ? -1 : 1);
const byDate = new Map(seq.map(d => [d.date, d]));
const P27 = 1 - Math.pow(0.99, 27);

// PRNG có seed cố định để tái lập
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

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

function topKByFreq(history, k) {
  const cnt = Array(100).fill(0);
  for (const d of history) for (const v of d.set) cnt[v]++;
  return cnt.map((c, v) => ({ v, c })).sort((a, b) => b.c - a.c || a.v - b.v).slice(0, k).map(x => x.v);
}

function walkForwardRange(window, k, from, to) {
  const rows = [];
  for (let i = from; i < to; i++) {
    const hist = window === 'all' ? seq.slice(0, i) : seq.slice(Math.max(0, i - window), i);
    const pick = topKByFreq(hist, k);
    const hits = pick.filter(v => seq[i].set.has(v)).length;
    rows.push({ date: seq[i].date, hits, expected: k * P27 });
  }
  const n = rows.length, avg = rows.reduce((s, x) => s + x.hits, 0) / n;
  const exp = rows.reduce((s, x) => s + x.expected, 0) / n;
  const sd = Math.sqrt(rows.reduce((s, x) => s + (x.hits - avg) ** 2, 0) / (n - 1));
  const diff = avg - exp, half = 1.96 * sd / Math.sqrt(n);
  return { from: rows[0].date, to: rows[n - 1].date, draws: n, avgHits: +avg.toFixed(4), expectedChance: +exp.toFixed(4), diff: +diff.toFixed(4), diffCi95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)], hitRate: +(avg / k).toFixed(4) };
}

(async () => {
  const out = { source: { draws: seq.length, firstDate: seq[0].date, lastDate: seq.at(-1).date, pAppear27: P27 } };
  const snaps = await readSnapshots();

  // --- Phần 1: đối chứng ngẫu nhiên cho bộ số đã khóa ---
  const checked = [];
  for (const row of snaps) {
    const p = row.payload || {}, d = row.prediction_date || p.date, draw = byDate.get(d);
    const ranked = (p.ranked || []).map(x => Number(x.v)).filter(v => Number.isInteger(v) && v >= 0 && v < 100);
    if (!draw || !ranked.length) continue;
    checked.push({ date: d, ranked, hits: ranked.filter(v => draw.set.has(v)), draw });
  }
  checked.sort((a, b) => a.date < b.date ? -1 : 1);
  const observedTotal = checked.reduce((s, x) => s + x.hits.length, 0);
  const totalPredicted = checked.reduce((s, x) => s + x.ranked.length, 0);
  const rnd = mulberry32(20261222), REPS = 10000, sims = [];
  for (let r = 0; r < REPS; r++) {
    let h = 0;
    for (const x of checked) {
      const k = x.ranked.length, picked = new Set();
      while (picked.size < k) picked.add(Math.floor(rnd() * 100));
      for (const v of picked) if (x.draw.set.has(v)) h++;
    }
    sims.push(h);
  }
  sims.sort((a, b) => a - b);
  const simMean = sims.reduce((a, b) => a + b, 0) / REPS;
  const le = sims.filter(v => v <= observedTotal).length, ge = sims.filter(v => v >= observedTotal).length;
  out.savedVsRandom = {
    draws: checked.length, totalPredicted, observedHits: observedTotal,
    observedPerDraw: +(observedTotal / checked.length).toFixed(3),
    expectedHits: +(totalPredicted * P27).toFixed(3),
    randomMeanHits: +simMean.toFixed(3),
    randomQ2_5: sims[Math.floor(0.025 * REPS)], randomQ97_5: sims[Math.floor(0.975 * REPS)],
    pOneSidedBetter: +((ge + 1) / (REPS + 1)).toFixed(4),
    pOneSidedWorse: +((le + 1) / (REPS + 1)).toFixed(4),
    pTwoSided: +((2 * Math.min(ge, le) + 1) / (REPS + 1)).toFixed(4),
    reps: REPS
  };

  // --- Phần 2: độ ổn định walk-forward theo hai nửa ---
  const n = seq.length, start = n - 1000, mid = start + 500;
  out.walkForwardSplit = [];
  for (const w of ['all', 365, 30]) {
    out.walkForwardSplit.push({ window: w, full: walkForwardRange(w, 10, start, n), firstHalf: walkForwardRange(w, 10, start, mid), secondHalf: walkForwardRange(w, 10, mid, n) });
  }

  // --- Phần 3: tỷ lệ trúng theo nhóm thứ hạng ---
  const groups = [{ name: 'Hạng 1–5', lo: 0, hi: 5 }, { name: 'Hạng 6–10', lo: 5, hi: 10 }, { name: 'Hạng 11 trở đi', lo: 10, hi: 99 }];
  out.byRankGroup = groups.map(g => {
    let pred = 0, hit = 0, drawsWith = 0;
    for (const x of checked) {
      const part = x.ranked.slice(g.lo, g.hi);
      if (!part.length) continue;
      pred += part.length;
      const h = part.filter(v => x.draw.set.has(v)).length;
      hit += h; if (h > 0) drawsWith++;
    }
    return { group: g.name, predicted: pred, hits: hit, hitRate: +(pred ? hit / pred : 0).toFixed(4), expectedRate: +P27.toFixed(4), drawsWithHit: drawsWith, draws: checked.length };
  });

  console.log(JSON.stringify(out, null, 2));
})();
