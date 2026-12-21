#!/usr/bin/env node
// LotoLab two-center / membership follow-up, 2026-12-21.
// Reproduce: node research/session-2026-12-21-two-center-followup.js /path/to/xsmb-2-digits.csv
// G1-G7 only (26 values); special prize excluded. No prediction logic is changed.
const fs = require("node:fs");
const file = process.argv[2];
if (!file) throw new Error("Pass the exact XSMB CSV path.");
const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
const header = lines.shift().split(",");
const draws = lines.map((line, i) => {
  const c = line.split(",");
  return { line: i + 2, date: c[0], values: c.slice(2).map(Number) };
});
if (draws.some((d, i) => !/^\d{4}-\d{2}-\d{2}$/.test(d.date) ||
  d.values.length !== 26 || d.values.some(x => !Number.isInteger(x) || x < 0 || x > 99) ||
  (i && d.date <= draws[i - 1].date))) throw new Error("Invalid row, schema, or date order.");

const cd = (a, b) => Math.min(Math.abs(a - b), 100 - Math.abs(a - b));
const signed = (a, b) => { const x = ((b - a + 150) % 100) - 50; return x === -50 ? 50 : x; };
function fit(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  let best = null;
  for (let rotation = 0; rotation < 26; rotation++) {
    const u = Array.from({ length: 26 }, (_, k) =>
      sorted[(rotation + k) % 26] + (k >= 26 - rotation ? 100 : 0));
    const sum = [0], sumSq = [0];
    for (const x of u) { sum.push(sum.at(-1) + x); sumSq.push(sumSq.at(-1) + x * x); }
    for (let cut = 2; cut <= 24; cut++) {
      const e0 = sumSq[cut] - sum[cut] ** 2 / cut;
      const e1 = sumSq[26] - sumSq[cut] - (sum[26] - sum[cut]) ** 2 / (26 - cut);
      const cost = e0 + e1;
      if (!best || cost < best.cost) {
        const membership = new Map();
        u.slice(0, cut).forEach(x => membership.set(x % 100, 0));
        u.slice(cut).forEach(x => membership.set(x % 100, 1));
        best = {
          cost,
          centers: [sum[cut] / cut % 100, (sum[26] - sum[cut]) / (26 - cut) % 100],
          counts: [cut, 26 - cut],
          radii: [Math.sqrt(Math.max(0, e0 / cut)), Math.sqrt(Math.max(0, e1 / (26 - cut)))],
          membership
        };
      }
    }
  }
  return best;
}
const fits = draws.map(d => fit(d.values));
const centers = [fits[0].centers], labels = [fits[0].membership], radii = [fits[0].radii], counts = [fits[0].counts];
for (let t = 1; t < fits.length; t++) {
  const p = centers[t - 1], n = fits[t].centers;
  const flip = cd(p[0], n[1]) + cd(p[1], n[0]) < cd(p[0], n[0]) + cd(p[1], n[1]);
  centers.push(flip ? [n[1], n[0]] : n);
  const membership = new Map(fits[t].membership);
  if (flip) for (const [number, label] of membership) membership.set(number, 1 - label);
  labels.push(membership);
  radii.push(flip ? [fits[t].radii[1], fits[t].radii[0]] : fits[t].radii);
  counts.push(flip ? [fits[t].counts[1], fits[t].counts[0]] : fits[t].counts);
}
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
const sd = a => Math.sqrt(mean(a.map(x => (x - mean(a)) ** 2)));
const corr = (a, b) => {
  const ma = mean(a), mb = mean(b);
  let xy = 0, xx = 0, yy = 0;
  for (let i = 0; i < a.length; i++) {
    const x = a[i] - ma, y = b[i] - mb;
    xy += x * y; xx += x * x; yy += y * y;
  }
  return xy / Math.sqrt(xx * yy);
};
const quantile = (a, p) => a.slice().sort((x, y) => x - y)[Math.floor(p * (a.length - 1))];
const S = centers.map(c => cd(c[0], c[1]));
const move1 = [], move2 = [], turnover = [];
for (let t = 1; t < draws.length; t++) {
  move1.push(signed(centers[t - 1][0], centers[t][0]));
  move2.push(signed(centers[t - 1][1], centers[t][1]));
  let overlap = 0;
  for (const n of labels[t - 1].keys()) if (labels[t].has(n)) overlap++;
  turnover.push(1 - overlap / Math.max(labels[t - 1].size, labels[t].size));
}
const dS = S.slice(1).map((x, i) => x - S[i]);
const trainEnd = draws.findIndex(d => d.date >= "2023-01-01");
const dS3 = S.slice(3).map((x, i) => x - S[i]);
const q25 = quantile(dS3.slice(0, trainEnd - 3), 0.25);
const q75 = quantile(dS3.slice(0, trainEnd - 3), 0.75);
const daily = [], numberObs = [];
for (let t = trainEnd; t < draws.length - 5; t++) {
  const delta = S[t] - S[t - 3];
  const group = delta <= q25 ? -1 : delta >= q75 ? 1 : 0;
  const future = new Set(draws[t + 1].values);
  const members = [...labels[t].keys()];
  let hitRate = 0;
  for (const n of members) {
    const hit = Number(future.has(n));
    hitRate += hit;
    if (group) numberObs.push({ n, group, hit, date: draws[t].date });
  }
  daily.push({
    group, h1: S[t + 1] - S[t], h3: S[t + 3] - S[t], h5: S[t + 5] - S[t],
    hitRate: hitRate / members.length
  });
}
let seed = 20261222;
const random = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
function blockCI(field, reps = 5000, block = 30) {
  const values = [];
  for (let b = 0; b < reps; b++) {
    const sample = [];
    while (sample.length < daily.length) {
      const start = Math.floor(random() * daily.length);
      for (let j = 0; j < block && sample.length < daily.length; j++) sample.push(daily[(start + j) % daily.length]);
    }
    const a = sample.filter(x => x.group === -1), z = sample.filter(x => x.group === 1);
    values.push(mean(a.map(x => x[field])) - mean(z.map(x => x[field])));
  }
  values.sort((a, b) => a - b);
  return [values[Math.floor(0.025 * reps)], values[Math.floor(0.975 * reps)]];
}
const membership = {};
const present = draws.map(d => new Set(d.values));
for (const h of [2, 3, 4, 5, 10]) {
  let eligible = 0, switched = 0, stayNew = 0, returnOld = 0;
  for (let t = 0; t < draws.length - h; t++) {
    for (const n of present[t]) {
      if (!present[t + 1].has(n)) continue;
      const before = labels[t].get(n), after = labels[t + 1].get(n), future = labels[t + h].get(n);
      if (before === undefined || after === undefined || future === undefined) continue;
      eligible++;
      if (before !== after) {
        switched++;
        if (future === after) stayNew++;
        if (future === before) returnOld++;
      }
    }
  }
  membership[h] = { eligible, switched, stayNew, returnOld, stayNewRate: stayNew / switched, returnOldRate: returnOld / switched };
}
const byNumber = [];
for (let n = 0; n < 100; n++) {
  const a = numberObs.filter(x => x.n === n && x.group === -1);
  const b = numberObs.filter(x => x.n === n && x.group === 1);
  if (a.length >= 10 && b.length >= 10) byNumber.push(mean(a.map(x => x.hit)) - mean(b.map(x => x.hit)));
}
const moveObserved = {
  n: move1.length, correlation: corr(move1, move2),
  sameDirectionPct: 100 * move1.filter((x, i) => x * move2[i] > 0).length / move1.length,
  lagCorrelations: Array.from({ length: 11 }, (_, lag) => ({
    lag, r: corr(move1.slice(0, move1.length - lag), move2.slice(lag))
  }))
};
// Independent-uniform algorithmic control: same fit and label-matching code.
let nullSeed = 20261221;
const nullRandom = () => { nullSeed = (1664525 * nullSeed + 1013904223) >>> 0; return nullSeed / 4294967296; };
const null1 = [], null2 = [];
for (let i = 0; i < 1000; i++) {
  const a = Array.from({ length: 26 }, () => Math.floor(nullRandom() * 100));
  const b = Array.from({ length: 26 }, () => Math.floor(nullRandom() * 100));
  const ca = fit(a).centers, cb0 = fit(b).centers;
  const flip = cd(ca[0], cb0[1]) + cd(ca[1], cb0[0]) < cd(ca[0], cb0[0]) + cd(ca[1], cb0[1]);
  const cb = flip ? [cb0[1], cb0[0]] : cb0;
  null1.push(signed(ca[0], cb[0])); null2.push(signed(ca[1], cb[1]));
}
const nullSummary = {
  pairs: 1000, correlation: corr(null1, null2),
  sameDirectionPct: 100 * null1.filter((x, i) => x * null2[i] > 0).length / null1.length
};
const result = {
  data: { rows: draws.length, firstDate: draws[0].date, lastDate: draws.at(-1).date, columns: header.length },
  centers: { final: centers.at(-1), finalS: S.at(-1), meanS: mean(S), sdS: sd(S) },
  shape: {
    meanNarrowRadius: mean(radii.map(x => Math.min(...x))),
    meanWideRadius: mean(radii.map(x => Math.max(...x))),
    meanRadiusDifference: mean(radii.map(x => Math.abs(x[0] - x[1]))),
    meanImbalance: mean(counts.map(x => Math.abs(x[0] - x[1]) / 26)),
    meanTurnover: mean(turnover), meanDeltaS: mean(dS), sdDeltaS: sd(dS),
    acfDeltaSLag1: corr(dS.slice(1), dS.slice(0, -1))
  },
  motion: { observed: moveObserved, independentUniformAlgorithmicNull: nullSummary },
  convergenceDivergence: {
    trainingEnd: draws[trainEnd - 1].date, holdoutStart: draws[trainEnd].date,
    q25, q75, convergingDays: daily.filter(x => x.group === -1).length,
    divergingDays: daily.filter(x => x.group === 1).length,
    deltaS1Difference: mean(daily.filter(x => x.group === -1).map(x => x.h1)) - mean(daily.filter(x => x.group === 1).map(x => x.h1)),
    deltaS1CI30: blockCI("h1"), deltaS3CI30: blockCI("h3"), deltaS5CI30: blockCI("h5"),
    nextDrawMemberHitRateDifference: mean(daily.filter(x => x.group === -1).map(x => x.hitRate)) - mean(daily.filter(x => x.group === 1).map(x => x.hitRate)),
    nextDrawMemberHitRateCI30: blockCI("hitRate"),
    numberAdjustedMeanHitRateDifference: mean(byNumber), eligibleNumbers: byNumber.length
  },
  membership
};
console.log(JSON.stringify(result, null, 2));
