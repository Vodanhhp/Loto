#!/usr/bin/env node
// Continuous center-displacement association with future reappearance.
// Usage: node research/cluster-switch-center-displacement-continuous.js <csv> [repetitions>=100]
const fs = require("node:fs");
const file = process.argv[2];
const repetitions = Number(process.argv[3] || 3000);
if (!file || !Number.isInteger(repetitions) || repetitions < 100) {
  throw new Error("Usage: node research/cluster-switch-center-displacement-continuous.js <csv> [repetitions>=100]");
}
const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
lines.shift();
const draws = lines.map(line => {
  const c = line.split(",");
  return { date: c[0], values: c.slice(2).map(Number) };
}).filter(d => d.values.length === 26 && d.values.every(Number.isFinite));
const circularDistance = (a, b) => {
  const d = Math.abs(a - b);
  return Math.min(d, 100 - d);
};
function fitTwoCircularSegments(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  const n = sorted.length;
  let best = null;
  for (let rotation = 0; rotation < n; rotation++) {
    const unwrapped = Array.from({ length: n }, (_, k) =>
      sorted[(rotation + k) % n] + (k >= n - rotation ? 100 : 0)
    );
    const sums = [0], squares = [0];
    for (const x of unwrapped) {
      sums.push(sums.at(-1) + x);
      squares.push(squares.at(-1) + x * x);
    }
    for (let cut = 2; cut <= n - 2; cut++) {
      const cost =
        squares[cut] - sums[cut] * sums[cut] / cut +
        squares[n] - squares[cut] -
        (sums[n] - sums[cut]) ** 2 / (n - cut);
      if (!best || cost < best.cost) {
        const membership = new Int8Array(100);
        membership.fill(-1);
        for (let k = 0; k < cut; k++) membership[unwrapped[k] % 100] = 0;
        for (let k = cut; k < n; k++) membership[unwrapped[k] % 100] = 1;
        best = {
          cost,
          membership,
          centers: [
            sums[cut] / cut % 100,
            (sums[n] - sums[cut]) / (n - cut) % 100
          ]
        };
      }
    }
  }
  return best;
}
const fits = draws.map(d => fitTwoCircularSegments(d.values));
const labels = [fits[0].membership];
const centers = [fits[0].centers];
for (let t = 1; t < fits.length; t++) {
  const prev = centers[t - 1], current = fits[t].centers;
  const flip =
    circularDistance(prev[0], current[1]) + circularDistance(prev[1], current[0]) <
    circularDistance(prev[0], current[0]) + circularDistance(prev[1], current[1]);
  const membership = fits[t].membership.slice();
  if (flip) {
    for (let number = 0; number < 100; number++) {
      if (membership[number] >= 0) membership[number] = 1 - membership[number];
    }
  }
  labels.push(membership);
  centers.push(flip ? [current[1], current[0]] : current);
}
const present = draws.map(d => {
  const row = new Uint8Array(100);
  for (const number of d.values) row[number] = 1;
  return row;
});
const validationStart = draws.findIndex(d => d.date >= "2023-01-01");
if (validationStart < 0) throw new Error("No 2023+ validation data");
const validationLength = draws.length - validationStart;
const events = [];
for (let t = validationStart; t < draws.length - 5; t++) {
  for (let number = 0; number < 100; number++) {
    if (!present[t][number] || !present[t + 1][number]) continue;
    const oldLabel = labels[t][number], newLabel = labels[t + 1][number];
    if (oldLabel < 0 || newLabel < 0) continue;
    events.push({
      t, number,
      switched: oldLabel !== newLabel,
      // Positive: number is closer to the new assigned center at t+1.
      delta: circularDistance(number, centers[t][oldLabel]) -
        circularDistance(number, centers[t + 1][newLabel])
    });
  }
}
const groups = ["switched", "stable"];
const horizons = [2, 3, 4, 5];
const prepared = {};
for (const group of groups) {
  const rows = events.filter(e => group === "switched" ? e.switched : !e.switched);
  const count = Array(100).fill(0), sum = Array(100).fill(0);
  for (const e of rows) {
    count[e.number]++;
    sum[e.number] += e.delta;
  }
  const xResidual = rows.map(e => e.delta - sum[e.number] / count[e.number]);
  let xx = 0;
  for (const x of xResidual) xx += x * x;
  prepared[group] = {
    rows, xResidual, xx,
    sdDelta: Math.sqrt(xx / rows.length)
  };
}
function slope(group, horizon, offset) {
  const { rows, xResidual, xx } = prepared[group];
  const count = Array(100).fill(0), sum = Array(100).fill(0);
  const outcomes = new Uint8Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    const e = rows[i];
    const target = validationStart +
      ((e.t - validationStart + horizon + offset) % validationLength);
    const y = present[target][e.number];
    outcomes[i] = y;
    count[e.number]++;
    sum[e.number] += y;
  }
  let xy = 0;
  for (let i = 0; i < rows.length; i++) {
    xy += xResidual[i] * (outcomes[i] - sum[rows[i].number] / count[rows[i].number]);
  }
  return xy / xx;
}
function randomGenerator(seed) {
  return () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
}
const observed = {}, nulls = {};
for (const group of groups) {
  for (const horizon of horizons) {
    const key = `${group}_${horizon}`;
    observed[key] = slope(group, horizon, 0);
    nulls[key] = [];
  }
}
const random = randomGenerator(20261207);
for (let b = 0; b < repetitions; b++) {
  const offset = 30 + Math.floor(random() * (validationLength - 60));
  for (const group of groups) {
    for (const horizon of horizons) {
      nulls[`${group}_${horizon}`].push(slope(group, horizon, offset));
    }
  }
}
const results = [];
for (const group of groups) {
  for (const horizon of horizons) {
    const key = `${group}_${horizon}`;
    const values = nulls[key].sort((a, b) => a - b);
    const beta = observed[key];
    const lower = (values.filter(x => x <= beta).length + 1) / (values.length + 1);
    const upper = (values.filter(x => x >= beta).length + 1) / (values.length + 1);
    results.push({
      group, horizon, n: prepared[group].rows.length,
      beta, percentagePointsPerSD: 100 * beta * prepared[group].sdDelta,
      sdDelta: prepared[group].sdDelta,
      twoSidedP: Math.min(1, 2 * Math.min(lower, upper)),
      repetitions: values.length
    });
  }
}
// Holm correction across all 8 group × horizon tests.
const ranked = results.slice().sort((a, b) => a.twoSidedP - b.twoSidedP);
let previousAdjusted = 0;
ranked.forEach((result, i) => {
  previousAdjusted = Math.max(previousAdjusted,
    Math.min(1, (ranked.length - i) * result.twoSidedP));
  result.holmAdjustedP = previousAdjusted;
});
console.log(JSON.stringify({
  draws: draws.length,
  firstDate: draws[0]?.date,
  lastDate: draws.at(-1)?.date,
  validationStart: draws[validationStart]?.date,
  events: {
    total: events.length,
    switched: events.filter(e => e.switched).length,
    stable: events.filter(e => !e.switched).length
  },
  deltaDefinition: "distance(number, old assigned center at t) minus distance(number, new assigned center at t+1); positive means closer to new center",
  model: "linear probability slope after removing per-number means (number fixed effects); effect expressed in percentage points per 1 SD delta",
  null: "Circular shifts of complete daily 100-number presence vectors within validation; offsets >=30 days; two-sided diagnostic",
  repetitions,
  seed: 20261207,
  results
}, null, 2));
