#!/usr/bin/env node
// Circular-shift null test for cluster-switch return-to-old-label.
// Usage: node research/cluster-switch-circular-shift-null.js path/to/xsmb-2-digits.csv [repetitions]
// The entire daily outcome sequence (membership + presence) is shifted together
// within the 2017+ holdout, preserving cross-number daily structure and temporal order.
const fs = require("node:fs");
const file = process.argv[2];
const reps = Number(process.argv[3] || 2500);
if (!file) throw new Error("Usage: node research/cluster-switch-circular-shift-null.js <csv-file> [repetitions]");
if (!Number.isInteger(reps) || reps < 100) throw new Error("repetitions must be an integer >= 100");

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
function fit(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  const n = sorted.length;
  let best = null;
  for (let r = 0; r < n; r++) {
    const unwrapped = Array.from({ length: n }, (_, k) =>
      sorted[(r + k) % n] + (k >= n - r ? 100 : 0)
    );
    const sum = [0], square = [0];
    for (const x of unwrapped) {
      sum.push(sum.at(-1) + x);
      square.push(square.at(-1) + x * x);
    }
    for (let cut = 2; cut <= n - 2; cut++) {
      const cost =
        square[cut] - sum[cut] * sum[cut] / cut +
        square[n] - square[cut] -
        (sum[n] - sum[cut]) ** 2 / (n - cut);
      if (!best || cost < best.cost) {
        const membership = new Map();
        unwrapped.slice(0, cut).forEach(x => membership.set(x % 100, 0));
        unwrapped.slice(cut).forEach(x => membership.set(x % 100, 1));
        best = {
          cost,
          centers: [
            sum[cut] / cut % 100,
            (sum[n] - sum[cut]) / (n - cut) % 100
          ],
          membership
        };
      }
    }
  }
  return best;
}

const fits = draws.map(d => fit(d.values));
const labels = [fits[0].membership];
const centers = [fits[0].centers];
for (let t = 1; t < fits.length; t++) {
  const previous = centers[t - 1];
  const current = fits[t].centers;
  const flip =
    circularDistance(previous[0], current[1]) +
    circularDistance(previous[1], current[0]) <
    circularDistance(previous[0], current[0]) +
    circularDistance(previous[1], current[1]);
  const membership = new Map(fits[t].membership);
  if (flip) for (const [number, label] of membership) membership.set(number, 1 - label);
  labels.push(membership);
  centers.push(flip ? [current[1], current[0]] : current);
}

const present = draws.map(d => new Set(d.values));
const holdoutStart = draws.findIndex(d => d.date >= "2017-01-01");
if (holdoutStart < 0) throw new Error("No 2017+ holdout found");
const holdoutLength = draws.length - holdoutStart;
if (holdoutLength <= 100) throw new Error("Holdout is too short for circular shifts");
const horizons = [4, 5, 7, 10];

// Predictor is fixed at t: number occurs at t and t+1; compare switched vs stable.
const events = [];
for (let t = holdoutStart; t < draws.length - Math.max(...horizons); t++) {
  for (const number of present[t]) {
    if (!present[t + 1].has(number)) continue;
    const oldLabel = labels[t].get(number);
    const nextLabel = labels[t + 1].get(number);
    if (oldLabel === undefined || nextLabel === undefined) continue;
    events.push({ t, number, switched: oldLabel !== nextLabel, oldLabel, nextLabel });
  }
}

function evaluate(offset) {
  return horizons.map(horizon => {
    let switchedN = 0, switchedReturn = 0, stableN = 0, stableStay = 0;
    for (const event of events) {
      const futureIndex = holdoutStart +
        ((event.t - holdoutStart + horizon + offset) % holdoutLength);
      if (!present[futureIndex].has(event.number)) continue;
      const futureLabel = labels[futureIndex].get(event.number);
      if (futureLabel === undefined) continue;
      if (event.switched) {
        switchedN++;
        if (futureLabel === event.oldLabel) switchedReturn++;
      } else {
        stableN++;
        if (futureLabel === event.nextLabel) stableStay++;
      }
    }
    const switchedRate = switchedReturn / switchedN;
    const stableRate = stableStay / stableN;
    return {
      switchedN, switchedReturnRate: switchedRate,
      stableN, stableStayRate: stableRate,
      difference: switchedRate - stableRate
    };
  });
}

function random(seed) {
  return () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
}
const rng = random(20261207);
const observed = evaluate(0);
const nullDifferences = horizons.map(() => []);
for (let i = 0; i < reps; i++) {
  // Exclude offsets within 30 days of zero to avoid overlapping the tested horizon.
  const offset = 30 + Math.floor(rng() * (holdoutLength - 60));
  const shifted = evaluate(offset);
  for (let k = 0; k < horizons.length; k++) {
    if (Number.isFinite(shifted[k].difference)) {
      nullDifferences[k].push(shifted[k].difference);
    }
  }
}

const results = horizons.map((horizon, k) => {
  const values = nullDifferences[k].slice().sort((a, b) => a - b);
  const observedDifference = observed[k].difference;
  const lowerTail = (values.filter(x => x <= observedDifference).length + 1) / (values.length + 1);
  const quantile = p => values[Math.floor(p * (values.length - 1))];
  return {
    horizon,
    observed: observed[k],
    nullShiftQ025: quantile(0.025),
    nullShiftMedian: quantile(0.5),
    nullShiftQ975: quantile(0.975),
    oneSidedLowerTail: lowerTail,
    replicates: values.length
  };
});

// Holm adjustment across the four predeclared horizons.
const ranked = results.slice().sort((a, b) => a.oneSidedLowerTail - b.oneSidedLowerTail);
let previousAdjusted = 0;
ranked.forEach((result, i) => {
  previousAdjusted = Math.max(previousAdjusted,
    Math.min(1, (ranked.length - i) * result.oneSidedLowerTail));
  result.holmAdjustedLowerTail = previousAdjusted;
});

console.log(JSON.stringify({
  draws: draws.length,
  firstDate: draws[0]?.date,
  lastDate: draws.at(-1)?.date,
  holdoutStart: draws[holdoutStart]?.date,
  holdoutDays: holdoutLength,
  predictorEvents: events.length,
  repetitions: reps,
  seed: 20261207,
  method: "Circularly shift the complete daily outcome sequence (number presence and cluster membership together) within the 2017+ holdout. This preserves cross-number daily vectors and temporal order/autocorrelation while breaking alignment with fixed switch/stable predictor events. Offsets are sampled uniformly from 30 to holdoutLength-31. One-sided lower-tail test; Holm adjustment across four horizons.",
  caveats: [
    "This is a circular-shift randomization diagnostic, not a randomized experiment or proof of causality.",
    "The outcome is conditional on the number reappearing at the shifted evaluation date.",
    "Cluster labels are algorithm-derived and may change due to the fitted partition geometry.",
    "The holdout is retrospective and the hypothesis was explored before this test; independent prospective confirmation is still required."
  ],
  results
}, null, 2));
