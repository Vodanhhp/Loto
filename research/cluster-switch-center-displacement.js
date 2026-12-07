#!/usr/bin/env node
// Temporal validation of center-distance improvement after cluster switching.
// Usage: node research/cluster-switch-center-displacement.js <csv> [repetitions>=100]
// Positive delta means the number is closer to its newly assigned center at t+1
// than to its previously assigned center at t.
const fs = require("node:fs");
const file = process.argv[2];
const repetitions = Number(process.argv[3] || 3000);
if (!file || !Number.isInteger(repetitions) || repetitions < 100) {
  throw new Error("Usage: node research/cluster-switch-center-displacement.js <csv> [repetitions>=100]");
}
const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
lines.shift();
const draws = lines.map(line => {
  const c = line.split(",");
  return { date: c[0], values: c.slice(2).map(Number) };
}).filter(d => d.values.length === 26 && d.values.every(Number.isFinite));
const distance = (a, b) => {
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
  const previous = centers[t - 1];
  const current = fits[t].centers;
  const flip =
    distance(previous[0], current[1]) + distance(previous[1], current[0]) <
    distance(previous[0], current[0]) + distance(previous[1], current[1]);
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
const holdoutStart = draws.findIndex(d => d.date >= "2017-01-01");
const validationStart = draws.findIndex(d => d.date >= "2023-01-01");
if (holdoutStart < 0 || validationStart < 0) throw new Error("Missing temporal holdout");
const horizons = [2, 3, 4, 5];
const events = [];
for (let t = holdoutStart; t < draws.length - Math.max(...horizons); t++) {
  for (let number = 0; number < 100; number++) {
    if (!present[t][number] || !present[t + 1][number]) continue;
    const oldLabel = labels[t][number];
    const newLabel = labels[t + 1][number];
    if (oldLabel < 0 || newLabel < 0) continue;
    const oldCenter = centers[t][oldLabel];
    const newCenter = centers[t + 1][newLabel];
    events.push({
      t,
      number,
      switched: oldLabel !== newLabel,
      delta: distance(number, oldCenter) - distance(number, newCenter)
    });
  }
}
// Freeze quartile boundaries using switched events from 2017-2022 only.
const trainingDeltas = events
  .filter(e => e.switched && e.t < validationStart)
  .map(e => e.delta)
  .sort((a, b) => a - b);
const cuts = [0.25, 0.5, 0.75].map(p =>
  trainingDeltas[Math.floor(p * (trainingDeltas.length - 1))]
);
const quartile = delta =>
  delta <= cuts[0] ? 0 : delta <= cuts[1] ? 1 : delta <= cuts[2] ? 2 : 3;
const validation = events
  .filter(e => e.t >= validationStart)
  .map(e => ({ ...e, q: quartile(e.delta) }));
const metrics = ["pooled", "perNumber"];
function evaluate(offset, horizon, metric) {
  const result = [];
  for (let q = 0; q < 4; q++) {
    const perNumber = Array.from({ length: 100 }, () => [0, 0, 0, 0]);
    for (const event of validation) {
      if (event.q !== q) continue;
      const futureIndex = validationStart +
        ((event.t - validationStart + horizon + offset) % (draws.length - validationStart));
      const row = perNumber[event.number];
      const appeared = present[futureIndex][event.number];
      if (event.switched) {
        row[0]++;
        row[1] += appeared;
      } else {
        row[2]++;
        row[3] += appeared;
      }
    }
    if (metric === "pooled") {
      let switchN = 0, switchY = 0, stableN = 0, stableY = 0;
      for (const row of perNumber) {
        switchN += row[0]; switchY += row[1];
        stableN += row[2]; stableY += row[3];
      }
      result.push({
        difference: switchY / switchN - stableY / stableN,
        switchedN: switchN, stableN,
        switchedRate: switchY / switchN, stableRate: stableY / stableN
      });
    } else {
      let sum = 0, eligibleNumbers = 0;
      for (const row of perNumber) {
        if (row[0] && row[2]) {
          sum += row[1] / row[0] - row[3] / row[2];
          eligibleNumbers++;
        }
      }
      result.push({
        difference: eligibleNumbers ? sum / eligibleNumbers : null,
        eligibleNumbers
      });
    }
  }
  return result;
}
function makeRandom(seed) {
  return () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
}
const observed = {};
const nulls = {};
for (const metric of metrics) {
  for (const horizon of horizons) {
    observed[`${metric}_${horizon}`] = evaluate(0, horizon, metric);
    for (let q = 0; q < 4; q++) nulls[`${metric}_${horizon}_${q}`] = [];
  }
}
const random = makeRandom(20261207);
const validationLength = draws.length - validationStart;
for (let i = 0; i < repetitions; i++) {
  const offset = 30 + Math.floor(random() * (validationLength - 60));
  for (const metric of metrics) {
    for (const horizon of horizons) {
      const shifted = evaluate(offset, horizon, metric);
      for (let q = 0; q < 4; q++) {
        if (shifted[q].difference !== null) {
          nulls[`${metric}_${horizon}_${q}`].push(shifted[q].difference);
        }
      }
    }
  }
}
const results = [];
for (const metric of metrics) {
  for (const horizon of horizons) {
    for (let q = 0; q < 4; q++) {
      const key = `${metric}_${horizon}_${q}`;
      const values = nulls[key].sort((a, b) => a - b);
      const result = observed[`${metric}_${horizon}`][q];
      const lower = (values.filter(x => x <= result.difference).length + 1) / (values.length + 1);
      const upper = (values.filter(x => x >= result.difference).length + 1) / (values.length + 1);
      results.push({
        metric, horizon, quartile: q + 1,
        ...result,
        twoSidedP: Math.min(1, 2 * Math.min(lower, upper)),
        repetitions: values.length
      });
    }
  }
}
// Conservative Holm correction across all 32 metric × horizon × quartile tests.
const ranked = results.slice().sort((a, b) => a.twoSidedP - b.twoSidedP);
let previousAdjusted = 0;
ranked.forEach((result, i) => {
  previousAdjusted = Math.max(previousAdjusted,
    Math.min(1, (ranked.length - i) * result.twoSidedP));
  result.holmAdjustedP32 = previousAdjusted;
});
const counts = {
  events2017Plus: events.length,
  switched2017Plus: events.filter(e => e.switched).length,
  stable2017Plus: events.filter(e => !e.switched).length,
  trainingSwitched2017To2022: events.filter(e => e.switched && e.t < validationStart).length,
  validationEvents2023Plus: validation.length,
  validationSwitched2023Plus: validation.filter(e => e.switched).length,
  validationStable2023Plus: validation.filter(e => !e.switched).length
};
console.log(JSON.stringify({
  draws: draws.length,
  firstDate: draws[0]?.date,
  lastDate: draws.at(-1)?.date,
  holdoutStart: draws[holdoutStart]?.date,
  validationStart: draws[validationStart]?.date,
  counts,
  deltaDefinition: "distance(number, old assigned center at t) minus distance(number, new assigned center at t+1); positive means closer to the new center",
  trainingQuartileCuts: cuts,
  repetitions,
  seed: 20261207,
  null: "Circularly shift complete daily 100-number presence vectors within 2023+ by offsets >=30 days; two-sided random-shift diagnostic",
  results
}, null, 2));
