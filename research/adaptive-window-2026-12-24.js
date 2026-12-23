// Hướng nghiên cứu mới: chọn thích nghi theo cửa sổ trượt — "theo phương pháp đang ăn".
// Tại mỗi kỳ t: tính hiệu số (trúng − kích thước × P27) của 10 phương pháp trong W kỳ ngay trước,
// chọn phương pháp có hiệu số trung bình cao nhất (follow), thấp nhất (anti), hoặc ngẫu nhiên (random),
// rồi áp dụng lựa chọn đó cho kỳ t. Chỉ dùng dữ liệu trước kỳ mục tiêu.
// Chia thời gian cố định: học 2005–2016, kiểm tra 2017–2022, holdout 2023–2026.
// Chạy: node research/adaptive-window-2026-12-24.js path/to/xsmb-2-digits.csv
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
const amMap = [7, 4, 9, 6, 8, 7, 3, 0, 5, 2];
const am = x => amMap[x];
const two = (x, y) => x * 10 + y;
const rev = v => (v % 10) * 10 + Math.floor(v / 10);
const uniq = arr => [...new Set(arr)];

// Phương pháp cầu dân gian: chỉ dùng kết quả kỳ liền trước.
const cauRules = {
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
  }
};
// Phương pháp tần suất / độ gan: chỉ dùng các kỳ trước t.
function hot10(t, win) {
  const cnt = Array(100).fill(0);
  for (let i = Math.max(0, t - win); i < t; i++) for (const v of asc[i].set) cnt[v]++;
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => cnt[b] - cnt[a] || a - b).slice(0, 10);
}
function gap10(t) {
  const last = Array(100).fill(-1);
  for (let i = 0; i < t; i++) for (const v of asc[i].set) last[v] = i;
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => last[a] - last[b] || a - b).slice(0, 10);
}
const METHOD_NAMES = [...Object.keys(cauRules), 'hot10_30', 'gap10'];
const M = METHOD_NAMES.length;
const fixed00 = Array.from({ length: 10 }, (_, i) => i);

// Bảng hiệu số từng phương pháp cho từng kỳ (chỉ dùng dữ liệu trước kỳ mục tiêu để tạo ứng viên).
const perf = Array.from({ length: N }, () => new Float64Array(M)); // excess = hits − size*P27
const sizes = Array.from({ length: N }, () => new Int16Array(M));
for (let t = 1; t < N; t++) {
  const prev = asc[t - 1], target = asc[t].set;
  const cands = [
    ...Object.values(cauRules).map(fn => fn(prev)),
    hot10(t, 30),
    gap10(t)
  ];
  for (let m = 0; m < M; m++) {
    const cand = cands[m];
    let hits = 0;
    for (const v of cand) if (target.has(v)) hits++;
    sizes[t][m] = cand.length;
    perf[t][m] = hits - cand.length * P27;
  }
}

function normCdf(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; }
function blockBoot(diffs, block = 30, reps = 2000, seed0 = 20261224) {
  const n = diffs.length; let seed = seed0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const nb = Math.ceil(n / block), out = [];
  for (let b = 0; b < reps; b++) {
    let sum = 0, cnt = 0;
    for (let k = 0; k < nb; k++) {
      const start = Math.floor(rnd() * n);
      for (let j = 0; j < block && cnt < n; j++) { sum += diffs[(start + j) % n]; cnt++; }
    }
    out.push(sum / cnt);
  }
  out.sort((a, b) => a - b);
  return [+out[Math.floor(reps * 0.025)].toFixed(4), +out[Math.floor(reps * 0.975)].toFixed(4)];
}
function summarize(rows) {
  const n = rows.length;
  const avg = rows.reduce((a, r) => a + r.diff, 0) / n;
  const sd = Math.sqrt(rows.reduce((a, r) => a + (r.diff - avg) ** 2, 0) / Math.max(1, n - 1));
  const se = sd / Math.sqrt(n), half = 1.96 * se, z = avg / se;
  return {
    draws: n,
    avgSize: +(rows.reduce((a, r) => a + r.size, 0) / n).toFixed(2),
    avgHits: +(rows.reduce((a, r) => a + r.hits, 0) / n).toFixed(4),
    expected: +(rows.reduce((a, r) => a + r.size * P27, 0) / n).toFixed(4),
    diff: +avg.toFixed(4),
    ci95: [+(avg - half).toFixed(4), +(avg + half).toFixed(4)],
    blockBootstrapCI95: blockBoot(rows.map(r => r.diff)),
    z: +z.toFixed(2),
    pTwoSided: +((2 * (1 - normCdf(Math.abs(z))))).toFixed(4)
  };
}

const WINDOWS = [60, 120, 250];
function trailingScore(t, W, m, mode) {
  let sum = 0;
  for (let i = t - W; i < t; i++) sum += perf[i][m];
  const mean = sum / W;
  if (mode === 'raw') return mean;
  // mode 'tstat': chuẩn hóa theo độ lệch chuẩn trong cửa sổ
  let ss = 0;
  for (let i = t - W; i < t; i++) ss += (perf[i][m] - mean) ** 2;
  const sd = Math.sqrt(ss / Math.max(1, W - 1));
  return sd > 0 ? mean / (sd / Math.sqrt(W)) : mean;
}
const results = {};
const picksLog = [];
for (const W of WINDOWS) {
  for (const scoreMode of ['raw', 'tstat']) {
    const key = `W${W}_${scoreMode}`;
    const stats = { follow: { learn: [], valid: [], holdout: [] }, anti: { learn: [], valid: [], holdout: [] }, random: { learn: [], valid: [], holdout: [] } };
    const pickCount = { learn: Object.fromEntries(METHOD_NAMES.map(n => [n, 0])), valid: Object.fromEntries(METHOD_NAMES.map(n => [n, 0])), holdout: Object.fromEntries(METHOD_NAMES.map(n => [n, 0])) };
    let seed = 20261224;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let t = W + 1; t < N; t++) {
      const per = periodOf(asc[t].date);
      let best = 0, worst = 0, bestS = -Infinity, worstS = Infinity;
      for (let m = 0; m < M; m++) {
        const s = trailingScore(t, W, m, scoreMode);
        if (s > bestS) { bestS = s; best = m; }
        if (s < worstS) { worstS = s; worst = m; }
      }
      const randM = Math.floor(rnd() * M);
      const mk = (m) => ({ size: sizes[t][m], hits: sizes[t][m] * P27 + perf[t][m], diff: perf[t][m] });
      stats.follow[per].push(mk(best));
      stats.anti[per].push(mk(worst));
      stats.random[per].push(mk(randM));
      pickCount[per][METHOD_NAMES[best]]++;
    }
    results[key] = {
      window: W, scoreMode,
      strategies: Object.fromEntries(['follow', 'anti', 'random'].map(s => [s, Object.fromEntries(['learn', 'valid', 'holdout'].map(p => [p, summarize(stats[s][p])]))])),
      followPickCounts: Object.fromEntries(['learn', 'valid', 'holdout'].map(p => {
        const total = Object.values(pickCount[p]).reduce((a, b) => a + b, 0);
        return [p, Object.fromEntries(METHOD_NAMES.map(n => [n, +(pickCount[p][n] / total).toFixed(3)]))];
      }))
    };
  }
}

// Đối chứng cố định 00–09 và từng phương pháp đơn lẻ (để so sánh mức chọn).
const single = {};
for (const name of METHOD_NAMES) {
  single[name] = {};
  for (const p of ['learn', 'valid', 'holdout']) {
    const rows = [];
    for (let t = 1; t < N; t++) {
      if (periodOf(asc[t].date) !== p) continue;
      const m = METHOD_NAMES.indexOf(name);
      rows.push({ size: sizes[t][m], hits: sizes[t][m] * P27 + perf[t][m], diff: perf[t][m] });
    }
    single[name][p] = summarize(rows);
  }
}
const controlRows = { learn: [], valid: [], holdout: [] };
for (let t = 1; t < N; t++) {
  const per = periodOf(asc[t].date);
  let hits = 0;
  for (const v of fixed00) if (asc[t].set.has(v)) hits++;
  controlRows[per].push({ size: 10, hits, diff: hits - 10 * P27 });
}
const control = Object.fromEntries(['learn', 'valid', 'holdout'].map(p => [p, summarize(controlRows[p])]));

// Kiểm định bổ sung: hiệu số cửa sổ trượt có dự báo hiệu số kỳ kế tiếp không (gộp mọi phương pháp và kỳ).
function corrPairs(pairs) {
  const n = pairs.length;
  const mx = pairs.reduce((a, p) => a + p[0], 0) / n, my = pairs.reduce((a, p) => a + p[1], 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (const [x, y] of pairs) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }
  const r = sxy / Math.sqrt(sxx * syy);
  const z = r * Math.sqrt(n - 2) / Math.sqrt(1 - r * r);
  return { r: +r.toFixed(4), z: +z.toFixed(2), pTwoSided: +((2 * (1 - normCdf(Math.abs(z))))).toFixed(4), pairs: n };
}
const lagCorr = {};
for (const W of WINDOWS) {
  lagCorr[`W${W}`] = {};
  for (const p of ['learn', 'valid', 'holdout']) {
    const pairs = [];
    for (let t = W + 1; t < N; t++) {
      if (periodOf(asc[t].date) !== p) continue;
      for (let m = 0; m < M; m++) {
        let s = 0;
        for (let i = t - W; i < t; i++) s += perf[i][m];
        pairs.push([s / W, perf[t][m]]);
      }
    }
    lagCorr[`W${W}`][p] = corrPairs(pairs);
  }
}

// Bonferroni trên các so sánh chính: 3 cửa sổ × 2 cách chấm × 3 chiến lược × 3 giai đoạn = 54.
const ps = [];
for (const r of Object.values(results)) for (const s of Object.values(r.strategies)) for (const p of ['learn', 'valid', 'holdout']) ps.push(s[p].pTwoSided);
const minP = Math.min(...ps);
const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: +P27.toFixed(6), methods: METHOD_NAMES },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date },
  adaptive: results,
  singleMethod: single,
  fixed_00_09: control,
  lagCorr,
  bonferroni: { comparisons: ps.length, alpha: +(0.05 / ps.length).toFixed(5), minP, minPBonferroni: +(Math.min(1, minP * ps.length)).toFixed(4) },
  notes: [
    'Mỗi kỳ t, hiệu số từng phương pháp = số trúng − kích thước × 0,237657; hiệu số trung bình trong W kỳ ngay trước được dùng để chọn phương pháp cho kỳ t.',
    'follow = chọn phương pháp có hiệu số cửa sổ cao nhất; anti = thấp nhất; random = chọn ngẫu nhiên (seed cố định).',
    'raw = hiệu số trung bình; tstat = hiệu số trung bình chia sai số chuẩn trong cửa sổ.',
    '10 phương pháp: 8 cầu dân gian khóa trước + hot10_30 (10 số xuất hiện nhiều nhất 30 kỳ trước) + gap10 (10 số lâu chưa xuất hiện nhất).',
    'Chỉ dùng dữ liệu trước kỳ mục tiêu; chia học/kiểm tra/holdout theo ngày mục tiêu.',
    'CI bootstrap khối vòng tròn 30 kỳ, 2.000 lần.'
  ]
};
console.log(JSON.stringify(out, null, 2));
