// Hướng nghiên cứu mới: (A) số rơi theo mốc kỳ cố định (lag k: số đã về đúng k kỳ trước),
// và (B) yếu tố âm lịch (ngày 1, ngày rằm 15, và tần suất từng số theo ngày âm lịch).
// Chia thời gian cố định: học 2005-2016, kiểm tra 2017-2022, chốt 2023-2026.
// Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả (ĐB + G1–G7) của kỳ mục tiêu.
// Chạy: node research/lag-lunar-2026-12-24.js path/to/xsmb-2-digits.csv
const fs = require('fs');
const csvPath = process.argv[2];
if (!csvPath) { console.error('Thiếu đường dẫn CSV'); process.exit(1); }
const rawCsv = fs.readFileSync(csvPath, 'utf8');
const lines = rawCsv.trim().split(/\r?\n/);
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
  const all = [special, ...loto];
  const uniq = [...new Set(all)];
  asc.push({ date: c[ix.date], all, uniq, set: new Set(all) });
}
asc.sort((a, b) => a.date < b.date ? -1 : 1);
const N = asc.length;
const P27 = 1 - Math.pow(0.99, 27);
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';

// ---------- Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, múi giờ +7) ----------
const PI = Math.PI;
function jdFromDate(dd, mm, yy) {
  const a = Math.floor((14 - mm) / 12), y = yy + 4800 - a, m = mm + 12 * a - 3;
  return dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}
function newMoon(k) {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 += -0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr) - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 += 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr)) - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 += -0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr)) + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  return Jd1 + C1;
}
function getNewMoonDay(k, tz) { return Math.floor(newMoon(k) + 0.5 + tz / 24); }
function sunLongitude(jdn) {
  const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
  const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L -= PI * 2 * Math.floor(L / (PI * 2));
  return L;
}
function getSunLongitude(dayNumber, tz) { return Math.floor(sunLongitude(dayNumber - 0.5 - tz / 24) / PI * 6); }
function getLunarMonth11(yy, tz) {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = Math.floor(off / 29.530588853);
  let nm = getNewMoonDay(k, tz);
  if (getSunLongitude(nm, tz) >= 9) nm = getNewMoonDay(k - 1, tz);
  return nm;
}
function getLeapMonthOffset(a11, tz) {
  const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let last = 0, i = 1, arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
  do { last = arc; i++; arc = getSunLongitude(getNewMoonDay(k + i, tz), tz); } while (arc !== last && i < 14);
  return i - 1;
}
function solarToLunar(dd, mm, yy, tz = 7) {
  const dayNumber = jdFromDate(dd, mm, yy);
  const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, tz);
  if (monthStart > dayNumber) monthStart = getNewMoonDay(k, tz);
  let a11 = getLunarMonth11(yy, tz), b11 = a11;
  if (a11 >= monthStart) a11 = getLunarMonth11(yy - 1, tz);
  else b11 = getLunarMonth11(yy + 1, tz);
  const lunarDay = dayNumber - monthStart + 1;
  const diff = Math.floor((monthStart - a11) / 29);
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, tz);
    if (diff >= leapMonthDiff) lunarMonth = diff + 10;
  }
  if (lunarMonth > 12) lunarMonth -= 12;
  return { lunarDay, lunarMonth };
}
// Kiểm tra ngày Tết (mùng 1 tháng Giêng) để xác nhận thuật toán âm lịch
const tetChecks = [['2022-02-01', 1, 1], ['2023-01-22', 1, 1], ['2024-02-10', 1, 1], ['2025-01-29', 1, 1], ['2026-02-17', 1, 1]];
const tetVerify = tetChecks.map(([date, m, d]) => {
  const [yy, mm, dd] = date.split('-').map(Number);
  const l = solarToLunar(dd, mm, yy);
  return { date, expected: d + '/' + m, got: l.lunarDay + '/' + l.lunarMonth, ok: l.lunarDay === d && l.lunarMonth === m };
});
const lunarOK = tetVerify.every(x => x.ok);
for (const d of asc) {
  const [yy, mm, dd] = d.date.split('-').map(Number);
  const l = solarToLunar(dd, mm, yy);
  d.lunarDay = l.lunarDay; d.lunarMonth = l.lunarMonth;
}

// ---------- Mô hình ----------
const fixedTop10 = () => Array.from({ length: 10 }, (_, i) => i);
function lagTop10(k) {
  return t => {
    if (t - k < 0) return fixedTop10();
    const base = asc[t - k].uniq;
    const out = base.slice(0, 10);
    for (let v = 0; out.length < 10 && v < 100; v++) if (!out.includes(v)) out.push(v);
    return out;
  };
}
// Nhóm âm lịch: ngày 1, ngày 15, còn lại — học tỷ lệ trúng kỳ sau theo từng số trong nhóm
const lunarGroupOf = day => day === 1 ? 0 : day === 15 ? 1 : 2;
const nLunar = [0, 0, 0], lunarHits = Array.from({ length: 3 }, () => Array(100).fill(0));
for (let t = 1; t < N; t++) {
  if (!(periodOf(asc[t].date) === 'learn' && periodOf(asc[t - 1].date) === 'learn')) continue;
  const g = lunarGroupOf(asc[t].lunarDay); nLunar[g]++;
  for (const v of asc[t].uniq) lunarHits[g][v]++;
}
const A_LUNAR = 300;
const lunarRate = [0, 1, 2].map(g => Array.from({ length: 100 }, (_, v) => (lunarHits[g][v] + A_LUNAR * P27) / (nLunar[g] + A_LUNAR)));
function lunarGroupTop10(targetLunarDay) {
  const g = lunarGroupOf(targetLunarDay), p = lunarRate[g];
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => p[b] - p[a] || a - b).slice(0, 10);
}
// Mô hình ngày âm lịch riêng (1..30): học trên learn
const nLD = Array(31).fill(0), ldHits = Array.from({ length: 31 }, () => Array(100).fill(0));
for (let t = 1; t < N; t++) {
  if (!(periodOf(asc[t].date) === 'learn' && periodOf(asc[t - 1].date) === 'learn')) continue;
  const ld = asc[t].lunarDay; nLD[ld]++;
  for (const v of asc[t].uniq) ldHits[ld][v]++;
}
const A_LD = 1000;
function lunarDayTop10(targetLunarDay) {
  const p = Array.from({ length: 100 }, (_, v) => (ldHits[targetLunarDay][v] + A_LD * P27) / (nLD[targetLunarDay] + A_LD));
  return Array.from({ length: 100 }, (_, v) => v).sort((a, b) => p[b] - p[a] || a - b).slice(0, 10);
}

function normCdf(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)); const d = 0.3989423 * Math.exp(-x * x / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; }
function summarize(arr) {
  const n = arr.length, avg = arr.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(arr.reduce((a, b) => a + (b - avg) ** 2, 0) / Math.max(1, n - 1));
  const diff = avg - 10 * P27, half = 1.96 * sd / Math.sqrt(n), se = sd / Math.sqrt(n);
  return { draws: n, avgHits: +avg.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)], hitRate: +(avg / 10).toFixed(4), z: +(diff / se).toFixed(2), pTwoSided: +(2 * (1 - normCdf(Math.abs(diff / se)))).toFixed(4) };
}

// ---------- Đánh giá lag k: tất cả trên learn (chỉ để chọn k), valid, holdout ----------
const LAGS = [2, 3, 4, 5, 7, 10, 14, 30, 60, 365];
const lagResult = {};
const evalByPeriod = (top10Fn) => {
  const acc = { learn: [], valid: [], holdout: [] };
  for (let t = 1; t < N; t++) {
    const per = periodOf(asc[t].date);
    if (t < 365) continue; // bỏ giai đoạn khởi động cho mọi mô hình
    const top = top10Fn(t), target = asc[t].set;
    acc[per].push(top.filter(v => target.has(v)).length);
  }
  return { learn: summarize(acc.learn), valid: summarize(acc.valid), holdout: summarize(acc.holdout) };
};
for (const k of LAGS) lagResult['lag_' + k] = evalByPeriod(lagTop10(k));
// Chọn k có trúng/kỳ học cao nhất (chỉ nhìn learn)
let bestK = LAGS[0];
for (const k of LAGS) if (lagResult['lag_' + k].learn.avgHits > lagResult['lag_' + bestK].learn.avgHits) bestK = k;

const models = {};
for (const k of LAGS) models['lag_' + k] = { valid: lagResult['lag_' + k].valid, holdout: lagResult['lag_' + k].holdout };
models.lag_best_learn = { chosenK: bestK, learn: lagResult['lag_' + bestK].learn, valid: lagResult['lag_' + bestK].valid, holdout: lagResult['lag_' + bestK].holdout };
models.lunar_group = evalByPeriod(t => lunarGroupTop10(asc[t].lunarDay));
models.lunar_day = evalByPeriod(t => lunarDayTop10(asc[t].lunarDay));
models.fixed_00_09 = evalByPeriod(() => fixedTop10());

// ---------- Mô tả: ngày 1 và ngày rằm có tỷ lệ trúng khác ngày thường không ----------
function hitRateBy(pred) {
  let cnt = 0, sum = 0, n = 0;
  for (const d of asc) {
    if (!pred(d)) continue;
    n++; sum += d.uniq.length;
  }
  return { draws: n, avgDistinctHits: +(sum / n).toFixed(4), diffVsBase: +(sum / n - 100 * P27).toFixed(4) };
}
const lunarDesc = {
  all: hitRateBy(() => true),
  ngay1: hitRateBy(d => d.lunarDay === 1),
  ngay15: hitRateBy(d => d.lunarDay === 15),
  ngay1or15: hitRateBy(d => d.lunarDay === 1 || d.lunarDay === 15),
  other: hitRateBy(d => d.lunarDay !== 1 && d.lunarDay !== 15)
};
const seBase = Math.sqrt(100 * P27 * (1 - P27) / lunarDesc.ngay1or15.draws + 100 * P27 * (1 - P27) / lunarDesc.other.draws);
const lunarZ = +(((lunarDesc.ngay1or15.avgDistinctHits - lunarDesc.other.avgDistinctHits) / seBase)).toFixed(2);

// ---------- Kiểm tra độ bền lag_10 (tín hiệu danh nghĩa ở giai đoạn chốt) ----------
const lag10ByYear = {}, lag10Valid = [], lag10Hold = [];
for (let t = 1; t < N; t++) {
  if (t < 365) continue;
  const per = periodOf(asc[t].date);
  if (per === 'learn') continue;
  const h = lagTop10(10)(t).filter(v => asc[t].set.has(v)).length;
  const y = asc[t].date.slice(0, 4);
  (lag10ByYear[y] = lag10ByYear[y] || []).push(h);
  if (per === 'holdout') lag10Hold.push(h); else lag10Valid.push(h);
}
const lag10YearMeans = Object.fromEntries(Object.entries(lag10ByYear).map(([y, a]) => [y, { draws: a.length, avgHits: +(a.reduce((x, z) => x + z, 0) / a.length).toFixed(4) }]));
function blockBootstrap(arr, block = 30, reps = 5000, seed = 20261224) {
  let s = seed >>> 0;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const n = arr.length, nb = Math.ceil(n / block), means = [];
  for (let r = 0; r < reps; r++) {
    let sum = 0, cnt = 0;
    for (let b = 0; b < nb; b++) { const st = Math.floor(rnd() * n); for (let j = 0; j < block && cnt < n; j++) { sum += arr[(st + j) % n]; cnt++; } }
    means.push(sum / cnt);
  }
  means.sort((a, b) => a - b);
  return { lo: +means[Math.floor(reps * 0.025)].toFixed(4), hi: +means[Math.floor(reps * 0.975)].toFixed(4), mean: +(means.reduce((a, b) => a + b, 0) / reps).toFixed(4) };
}
const lag10BootHold = blockBootstrap(lag10Hold);
const lag10BootValid = blockBootstrap(lag10Valid);
const NUM_TESTS = LAGS.length + 2; // 10 lag + lunar_group + lunar_day
const pLag10 = lagResult.lag_10.holdout.avgHits !== undefined ? summarize(lag10Hold).pTwoSided : null;
const lag10Robust = {
  byYear: lag10YearMeans,
  validBlockBootHits: lag10BootValid, holdoutBlockBootHits: lag10BootHold,
  chanceHits: +(10 * P27).toFixed(4),
  holdoutDiffBlockCI: [+(lag10BootHold.lo - 10 * P27).toFixed(4), +(lag10BootHold.hi - 10 * P27).toFixed(4)],
  validDiffBlockCI: [+(lag10BootValid.lo - 10 * P27).toFixed(4), +(lag10BootValid.hi - 10 * P27).toFixed(4)],
  nominalP: pLag10, comparisons: NUM_TESTS, bonferroniP: pLag10 === null ? null : +Math.min(1, pLag10 * NUM_TESTS).toFixed(4)
};

const out = {
  source: { draws: N, firstDate: asc[0].date, lastDate: asc[N - 1].date, pAppear27: +P27.toFixed(6), topK: 10, chancePerDraw: +(10 * P27).toFixed(4) },
  split: { learn: asc[0].date + ' → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + asc[N - 1].date, note: 'Mô hình lag/lunar không cần tham số học; riêng lunar_day và lunar_group học trên 2005–2016.' },
  lunarCalendar: { tetVerify, lunarOK },
  models,
  lag10Robust,
  lunarDescriptive: { lunarDesc, z: lunarZ, note: 'Trung bình số khác nhau trúng trong 27 kết quả; mốc ngẫu nhiên 100 × 0,237657 = 23,77.' },
  notes: [
    'lag_k: Top 10 gồm các số đã xuất hiện đúng k kỳ trước (kỳ mục tiêu t dùng kỳ t−k); thiếu thì bù từ 00 tăng dần.',
    'lunar_group: tỷ lệ trúng kỳ sau theo từng số, điều kiện ngày âm lịch của kỳ mục tiêu là mùng 1, ngày 15 hoặc ngày khác; học trên 2005–2016, làm trơn 300 quan sát tương đương.',
    'lunar_day: như trên nhưng chia riêng 30 ngày âm lịch, làm trơn 1.000 quan sát tương đương.'
  ]
};
console.log(JSON.stringify(out, null, 2));
