// Tìm mô hình xếp hạng 10 số có độ chính xác cao nhất: chọn trên giai đoạn phát triển,
// kiểm định trên giai đoạn giữ lại theo thời gian. Chỉ dùng kỳ trước kỳ mục tiêu.
// Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả (ĐB + G1–G7) của kỳ mục tiêu.
// Chạy: node research/accuracy-search-2026-12-22.js path/to/xsmb-2-digits.csv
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
const N = seq.length;
const P27 = 1 - Math.pow(0.99, 27);
const TRAIN_START = '2017-01-01', TRAIN_END = '2023-01-01', HOLDOUT_START = '2023-01-01';

function makeFreq(window) {
  const state = {};
  return {
    minHistory: window === 'all' ? 100 : window,
    init() { state.cnt = Array(100).fill(0); state.queue = []; },
    update(draw, i) {
      for (const v of draw.set) state.cnt[v]++;
      state.queue.push(draw);
      if (window !== 'all' && state.queue.length > window) {
        for (const v of state.queue.shift().set) state.cnt[v]--;
      }
    },
    score() {
      const total = window === 'all' ? state.queue.length : Math.min(window, state.queue.length);
      return state.cnt.map(c => c / Math.max(1, total));
    }
  };
}
function makeContrarian(window) {
  const f = makeFreq(window);
  return { minHistory: f.minHistory, init: f.init, update: f.update, score() { return f.score().map(x => -x); } };
}
function makeEWM(halfLife, window) {
  const state = {};
  const decay = Math.pow(0.5, 1 / halfLife);
  return {
    minHistory: window === 'all' ? 100 : window,
    init() { state.score = Array(100).fill(0); state.queue = []; state.weight = 0; state.weights = []; },
    update(draw, i) {
      for (let v = 0; v < 100; v++) state.score[v] *= decay;
      for (const v of draw.set) state.score[v] += 1;
      state.queue.push(draw);
      if (window !== 'all' && state.queue.length > window) {
        // Khi cửa sổ trượt, trừ phần đóng góp đã suy giảm của kỳ cũ nhất
        const decays = Math.pow(decay, window);
        for (const v of state.queue.shift().set) state.score[v] -= decays;
      }
    },
    score() { const mx = Math.max(1e-9, ...state.score); return state.score.map(x => x / mx); }
  };
}
function makeEGM() {
  const ema = makeEWM(45, 365);
  const recent = makeFreq(10), gapState = { last: Array(100).fill(-1), i: 0 };
  return {
    minHistory: 365,
    init() { ema.init(); recent.init(); gapState.last.fill(-1); gapState.i = 0; },
    update(draw, i) {
      ema.update(draw, i); recent.update(draw, i);
      for (const v of draw.set) if (gapState.last[v] < 0) gapState.last[v] = i;
      gapState.i = i;
    },
    score() {
      const e = ema.score(), r = recent.score();
      const gaps = gapState.last.map((l, v) => l < 0 ? gapState.i + 1 : gapState.i - l);
      const mean = gaps.reduce((a, b) => a + b, 0) / 100;
      return e.map((v, idx) => .6 * v + .2 * r[idx] + .2 * Math.min(1, gaps[idx] / Math.max(1, mean * 3)));
    }
  };
}
function makeGapBoost(window, lambda) {
  const f = makeFreq(window), st = { last: Array(100).fill(-1), i: 0 };
  return {
    minHistory: f.minHistory,
    init() { f.init(); st.last.fill(-1); st.i = 0; },
    update(draw, i) { f.update(draw, i); for (const v of draw.set) st.last[v] = i; st.i = i; },
    score() {
      const fr = f.score();
      return fr.map((x, v) => { const gap = st.last[v] < 0 ? 100 : st.i - st.last[v]; return x + lambda * Math.min(gap, 100) / 100; });
    }
  };
}

function evaluate(model, k = 10) {
  model.init();
  const train = [], hold = [];
  for (let i = 0; i < N; i++) {
    const d = seq[i];
    const phase = d.date >= TRAIN_START && d.date < TRAIN_END ? 'train' : d.date >= HOLDOUT_START ? 'holdout' : null;
    if (phase && i >= model.minHistory) {
      const sc = model.score();
      const top = sc.map((s, v) => ({ s, v })).sort((a, b) => b.s - a.s || a.v - b.v).slice(0, k).map(x => x.v);
      const hits = top.filter(v => d.set.has(v)).length;
      (phase === 'train' ? train : hold).push(hits);
    }
    model.update(d, i);
  }
  const summarize = arr => {
    const n = arr.length, avg = arr.reduce((a, b) => a + b, 0) / n;
    const sd = Math.sqrt(arr.reduce((a, b) => a + (b - avg) ** 2, 0) / (n - 1));
    const diff = avg - k * P27, half = 1.96 * sd / Math.sqrt(n);
    return { draws: n, avgHits: +avg.toFixed(4), diff: +diff.toFixed(4), ci95: [+(diff - half).toFixed(4), +(diff + half).toFixed(4)], hitRate: +(avg / k).toFixed(4) };
  };
  return { train: summarize(train), holdout: summarize(hold) };
}

const candidates = [];
for (const w of [10, 20, 30, 60, 90, 120, 180, 365, 730, 1825, 'all']) candidates.push({ name: 'freq_' + w, model: makeFreq(w) });
for (const w of [30, 365]) candidates.push({ name: 'contrarian_' + w, model: makeContrarian(w) });
for (const h of [10, 20, 45, 90, 180]) candidates.push({ name: 'ewm_' + h + '_365', model: makeEWM(h, 365) });
for (const l of [0.02, 0.05, 0.1]) candidates.push({ name: 'freq365_gap_' + l, model: makeGapBoost(365, l) });
candidates.push({ name: 'egm_60_20_20', model: makeEGM() });

const results = candidates.map(c => ({ name: c.name, ...evaluate(c.model) }));
const best = results.slice().sort((a, b) => b.train.diff - a.train.diff)[0];
const out = {
  source: { draws: N, firstDate: seq[0].date, lastDate: seq[N - 1].date, resultsPerDraw: 27, pAppear27: P27, topK: 10, chancePerDraw: +(10 * P27).toFixed(4) },
  split: { train: TRAIN_START + ' → ' + TRAIN_END, holdout: HOLDOUT_START + ' → ' + seq[N - 1].date },
  note: 'Chọn mô hình theo train; holdout chỉ để đánh giá. Nhiều mô hình được so sánh nên cần thận trọng với đa kiểm định.',
  candidates: results,
  bestOnTrain: best
};
console.log(JSON.stringify(out, null, 2));
