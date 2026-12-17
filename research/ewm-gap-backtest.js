// Phương pháp EWM–Gap–Momentum (EGM): kiểm định walk-forward.
// Cách dùng: node research/ewm-gap-backtest.js /tmp/xsmb.csv [số_kỳ_kiểm_định=1000]
// Chỉ dùng dữ liệu có trước ngày dự đoán. Mỗi kỳ chọn Top 10 theo điểm EGM.
// Điểm = w1 * tần suất suy giảm theo thời gian (EWM, bán rã 45 kỳ)
//      + w2 * nhịp ngắn (tỉ lệ xuất hiện trong 10 kỳ gần nhất)
//      + w3 * áp lực gan (gan hiện tại / gan trung bình lịch sử, giới hạn 0..1)
// Đối chứng: mốc đều 26 * 10 / 100 = 2,60 lượt/kỳ.

const fs = require("fs");
const file = process.argv[2];
if (!file) throw new Error("Cần đường dẫn CSV xsmb-2-digits.csv");
const evalN = Math.max(200, Number(process.argv[3]) || 1000);

const KEYS = ["prize1", "prize2_1", "prize2_2", "prize3_1", "prize3_2", "prize3_3", "prize3_4", "prize3_5", "prize3_6",
  "prize4_1", "prize4_2", "prize4_3", "prize4_4", "prize5_1", "prize5_2", "prize5_3", "prize5_4", "prize5_5", "prize5_6",
  "prize6_1", "prize6_2", "prize6_3", "prize7_1", "prize7_2", "prize7_3", "prize7_4"];

const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
const head = lines.shift().split(",");
const idx = Object.fromEntries(head.map((h, i) => [h, i]));
const draws = lines.map(line => {
  const cols = line.split(",");
  const present = new Set();
  for (const key of KEYS) {
    const raw = cols[idx[key]];
    if (raw !== undefined && raw !== "") present.add(Number(String(raw).padStart(2, "0").slice(-2)));
  }
  return { date: cols[idx.date], present: [...present] };
});
if (draws.length !== lines.length) throw new Error("Số dòng CSV không khớp");
draws.sort((a, b) => a.date.localeCompare(b.date)); // cũ -> mới

const HALF_LIFE = 45;
const DECAY = Math.pow(0.5, 1 / HALF_LIFE);
const CONFIGS = [
  { name: "EWM 100%", w: [1, 0, 0] },
  { name: "Gap 100%", w: [0, 0, 1] },
  { name: "Nhịp ngắn 100%", w: [0, 1, 0] },
  { name: "EGM 50/25/25", w: [0.5, 0.25, 0.25] },
  { name: "EGM 60/20/20", w: [0.6, 0.2, 0.2] },
];

function scoreAll(history, w) {
  const m = history.length;
  const ewm = Array(100).fill(0);
  let totalWeight = 0;
  for (let i = 0; i < m; i++) {
    const weight = Math.pow(DECAY, m - 1 - i);
    totalWeight += weight;
    for (const n of history[i].present) ewm[n] += weight;
  }
  const ewmRate = ewm.map(v => totalWeight ? v / totalWeight : 0);
  const recent = Array(100).fill(0);
  for (let i = Math.max(0, m - 10); i < m; i++) for (const n of history[i].present) recent[n]++;
  const lastSeen = Array(100).fill(-1);
  history.forEach((d, i) => { for (const n of d.present) lastSeen[n] = i; });
  const gaps = Array(100).fill(m);
  let avgGap = 1;
  let sumGap = 0, seenCount = 0;
  lastSeen.forEach((seen, n) => {
    if (seen >= 0) { gaps[n] = m - 1 - seen; sumGap += gaps[n]; seenCount++; }
    else gaps[n] = m;
  });
  if (seenCount) avgGap = Math.max(1, sumGap / seenCount);
  return Array.from({ length: 100 }, (_, v) => {
    const f = ewmRate[v];
    const mom = recent[v] / 10;
    const gapPressure = Math.min(1, gaps[v] / (avgGap * 3));
    return { v, score: w[0] * f + w[1] * mom + w[2] * gapPressure };
  });
}

const start = draws.length - evalN;
const results = [];
for (const cfg of CONFIGS) {
  let hits = 0;
  const perDraw = [];
  for (let t = Math.max(60, start); t < draws.length; t++) {
    const history = draws.slice(0, t);
    const top = scoreAll(history, cfg.w).sort((a, b) => b.score - a.score || a.v - b.v).slice(0, 10);
    const actual = new Set(draws[t].present);
    const h = top.reduce((s, x) => s + (actual.has(x.v) ? 1 : 0), 0);
    hits += h;
    perDraw.push(h);
  }
  const n = perDraw.length;
  const mean = hits / n;
  const sd = Math.sqrt(perDraw.reduce((s, x) => s + (x - mean) ** 2, 0) / Math.max(1, n - 1));
  const se = sd / Math.sqrt(n);
  results.push({ method: cfg.name, draws: n, meanHits: mean, liftVsBaseline: mean - 2.6, ci95: [mean - 1.96 * se, mean + 1.96 * se] });
}

console.log(JSON.stringify({
  source: "khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv",
  drawsTotal: draws.length,
  firstDate: draws[0].date,
  lastDate: draws[draws.length - 1].date,
  evaluatedDraws: draws.length - Math.max(60, start),
  from: draws[Math.max(60, start)].date,
  to: draws[draws.length - 1].date,
  baselinePerDraw: 2.6,
  note: "Top 10 theo điểm EGM, walk-forward, chỉ dùng dữ liệu trước kỳ dự đoán. Khoảng tin cậy 95% xấp xỉ theo phân phối chuẩn. Đây là kiểm định khám phá trên nhiều cấu hình; cần xác nhận tiến cứu trước khi coi là lợi thế.",
  results: results.map(r => ({ ...r, meanHits: +r.meanHits.toFixed(4), liftVsBaseline: +r.liftVsBaseline.toFixed(4), ci95: r.ci95.map(x => +x.toFixed(4)) }))
}, null, 2));
