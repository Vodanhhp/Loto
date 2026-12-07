#!/usr/bin/env node
// Test whether cluster switching predicts the same number's later appearance.
// Usage: node research/cluster-switch-reappearance.js path/to/xsmb-2-digits.csv [repetitions]
const fs = require("node:fs");
const file = process.argv[2];
const repetitions = Number(process.argv[3] || 2500);
if (!file) throw new Error("Usage: node research/cluster-switch-reappearance.js <csv-file> [repetitions]");
if (!Number.isInteger(repetitions) || repetitions < 100) throw new Error("repetitions must be >= 100");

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
if (holdoutStart < 0) throw new Error("No 2017+ holdout found");
const holdoutLength = draws.length - holdoutStart;
const horizons = [2, 3, 4, 5, 7, 10];

// At t and t+1, number must appear on both days. Outcome is appearance at t+h,
// without conditioning on whether it reappears. The +1 horizon is tautological.
const events = [];
for (let t = holdoutStart; t < draws.length - Math.max(...horizons); t++) {
  for (let number = 0; number < 100; number++) {
    if (!present[t][number] || !present[t + 1][number]) continue;
    const oldLabel = labels[t][number];
    const newLabel = labels[t + 1][number];
    if (oldLabel < 0 || newLabel < 0) continue;
    events.push({ t, number, switched: oldLabel !== newLabel });
  }
}

function evaluate(offset) {
  return horizons.map(horizon => {
    let switchedN = 0, switchedPresent = 0, stableN = 0, stablePresent = 0;
    for (const event of events) {
      const futureIndex = holdoutStart +
        ((event.t - holdoutStart + horizon + offset) % holdoutLength);
      if (event.switched) {
        switchedN++;
        switchedPresent += present[futureIndex][event.number];
      } else {
        stableN++;
        stablePresent += present[futureIndex][event.number];
      }
    }
    const switchedRate = switchedPresent / switchedN;
    const stableRate = stablePresent / stableN;
    return {
      switchedN, switchedAppearanceRate: switchedRate,
      stableN, stableAppearanceRate: stableRate,
      difference: switchedRate - stableRate
    };
  });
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
const rng = makeRandom(20261207);
const observed = evaluate(0);
const nulls = horizons.map(() => []);
for (let i = 0; i < repetitions; i++) {
  const offset = 30 + Math.floor(rng() * (holdoutLength - 60));
  const shifted = evaluate(offset);
  for (let k = 0; k < horizons.length; k++) nulls[k].push(shifted[k].difference);
}
const results = horizons.map((horizon, k) => {
  const values = nulls[k].slice().sort((a, b) => a - b);
  const difference = observed[k].difference;
  const lower = (values.filter(x => x <= difference).length + 1) / (values.length + 1);
  const upper = (values.filter(x => x >= difference).length + 1) / (values.length + 1);
  const quantile = p => values[Math.floor(p * (values.length - 1))];
  return {
    horizon,
    observed: observed[k],
    nullQ025: quantile(0.025),
    nullMedian: quantile(0.5),
    nullQ975: quantile(0.975),
    twoSidedP: Math.min(1, 2 * Math.min(lower, upper)),
    repetitions: values.length
  };
});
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
  holdoutStart: draws[holdoutStart]?.date,
  holdoutDays: holdoutLength,
  predictorEvents: events.length,
  repetitions,
  seed: 20261207,
  method: "At t and t+1 require the number to appear; classify switch/stable using matched two-segment circular clusters; outcome is whether the same number appears at t+h, without conditioning on future appearance. Circularly shift complete daily presence vectors within 2017+ holdout by offsets >=30 days; two-sided random-shift tests with Holm correction across six horizons.",
  caveats: [
    "The +1 horizon is omitted because appearance is guaranteed by event definition.",
    "Circular-shift test is a diagnostic, not a randomized experiment or causal proof.",
    "This is retrospective; the hypothesis has been explored on this dataset and needs prospective confirmation.",
    "A difference in conditional appearance rates is not automatically a useful improvement to the full prediction model."
  ],
  results
}, null, 2));
