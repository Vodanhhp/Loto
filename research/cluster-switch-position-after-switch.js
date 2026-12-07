#!/usr/bin/env node
// Exploratory test: does a switched number's position inside its new circular
// cluster relate to later appearance? Uses the same two-segment SSE fit and
// label matching as cluster-switch-reappearance.js.
// Usage: node research/cluster-switch-position-after-switch.js <csv> [repetitions]
const fs = require("node:fs");
const file = process.argv[2];
const repetitions = Number(process.argv[3] || 1500);
if (!file) throw new Error("CSV path required");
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
          cost, membership,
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
  const a = centers[t - 1], b = fits[t].centers;
  const flip =
    distance(a[0], b[1]) + distance(a[1], b[0]) <
    distance(a[0], b[0]) + distance(a[1], b[1]);
  const membership = fits[t].membership.slice();
  if (flip) for (let x = 0; x < 100; x++) if (membership[x] >= 0) membership[x] = 1 - membership[x];
  labels.push(membership);
  centers.push(flip ? [b[1], b[0]] : b);
}
const radii = draws.map((_, t) => {
  const result = [0, 0];
  for (let x = 0; x < 100; x++) {
    const group = labels[t][x];
    if (group >= 0) result[group] = Math.max(result[group], distance(x, centers[t][group]));
  }
  return result;
});
const present = draws.map(d => {
  const row = new Uint8Array(100);
  for (const x of d.values) row[x] = 1;
  return row;
});

const firstHoldout = draws.findIndex(d => d.date >= "2017-01-01");
const validationStart = draws.findIndex(d => d.date >= "2023-01-01");
if (firstHoldout < 0 || validationStart < 0) throw new Error("Required 2017+ and 2023+ periods not found");
const horizons = [2, 3, 4, 5];
const events = [];
for (let t = firstHoldout; t < draws.length - Math.max(...horizons); t++) {
  for (let number = 0; number < 100; number++) {
    if (!present[t][number] || !present[t + 1][number]) continue;
    const oldGroup = labels[t][number], newGroup = labels[t + 1][number];
    if (oldGroup < 0 || newGroup < 0) continue;
    const radius = radii[t + 1][newGroup];
    const normalizedDistance = radius > 0
      ? distance(number, centers[t + 1][newGroup]) / radius : 0;
    events.push({ t, number, switched: oldGroup !== newGroup, position: normalizedDistance });
  }
}
const quartileCuts = values => {
  const sorted = values.slice().sort((a, b) => a - b);
  return [0.25, 0.5, 0.75].map(p => sorted[Math.floor(p * (sorted.length - 1))]);
};
const bucket = (value, cuts) => value <= cuts[0] ? 0 : value <= cuts[1] ? 1 : value <= cuts[2] ? 2 : 3;
const trainSwitchPositions = events
  .filter(e => e.switched && e.t < validationStart)
  .map(e => e.position);
const validationCuts = quartileCuts(trainSwitchPositions);
const fullCuts = quartileCuts(events.filter(e => e.switched).map(e => e.position));
const withBuckets = cuts => events.map(e => ({ ...e, q: bucket(e.position, cuts) }));
const fullEvents = withBuckets(fullCuts);
const validationEvents = withBuckets(validationCuts).filter(e => e.t >= validationStart);

function evaluate(eventSet, start, offset, horizon, quartile, perNumber) {
  const per = Array.from({ length: 100 }, () => ({ sn: 0, sy: 0, tn: 0, ty: 0 }));
  for (const e of eventSet) {
    if (e.q !== quartile) continue;
    const future = start + ((e.t - start + horizon + offset) % (draws.length - start));
    const p = per[e.number], y = present[future][e.number];
    if (e.switched) { p.sn++; p.sy += y; }
    else { p.tn++; p.ty += y; }
  }
  if (perNumber) {
    let sum = 0, n = 0;
    for (const p of per) if (p.sn && p.tn) {
      sum += p.sy / p.sn - p.ty / p.tn;
      n++;
    }
    return { difference: n ? sum / n : null, numbersWithBothGroups: n };
  }
  let sn = 0, sy = 0, tn = 0, ty = 0;
  for (const p of per) { sn += p.sn; sy += p.sy; tn += p.tn; ty += p.ty; }
  return {
    switchedN: sn, switchedRate: sy / sn,
    stableN: tn, stableRate: ty / tn,
    difference: sy / sn - ty / tn
  };
}
function random(seed) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
}
function runFamily(eventSet, start, cutsLabel) {
  const output = [];
  const rng = random(20261207);
  const nulls = Array.from({ length: horizons.length }, () =>
    Array.from({ length: 4 }, () => []));
  const observed = horizons.map(h => Array.from({ length: 4 }, (_, q) => ({
    pooled: evaluate(eventSet, start, 0, h, q, false),
    perNumber: evaluate(eventSet, start, 0, h, q, true)
  })));
  const periodLength = draws.length - start;
  for (let i = 0; i < repetitions; i++) {
    const offset = 30 + Math.floor(rng() * (periodLength - 60));
    for (let k = 0; k < horizons.length; k++) for (let q = 0; q < 4; q++) {
      nulls[k][q].push({
        pooled: evaluate(eventSet, start, offset, horizons[k], q, false).difference,
        perNumber: evaluate(eventSet, start, offset, horizons[k], q, true).difference
      });
    }
  }
  for (let k = 0; k < horizons.length; k++) for (let q = 0; q < 4; q++) {
    for (const metric of ["pooled", "perNumber"]) {
      const values = nulls[k][q].map(x => x[metric]).filter(Number.isFinite).sort((a, b) => a - b);
      const difference = observed[k][q][metric].difference;
      const lower = (values.filter(x => x <= difference).length + 1) / (values.length + 1);
      const upper = (values.filter(x => x >= difference).length + 1) / (values.length + 1);
      output.push({
        horizon: horizons[k], quartile: q + 1, metric,
        ...observed[k][q][metric],
        twoSidedP: Math.min(1, 2 * Math.min(lower, upper))
      });
    }
  }
  for (const metric of ["pooled", "perNumber"]) {
    const adjusted = output.filter(r => r.metric === metric).sort((a, b) => a.twoSidedP - b.twoSidedP);
    let previous = 0;
    adjusted.forEach((r, i) => {
      previous = Math.max(previous, Math.min(1, (adjusted.length - i) * r.twoSidedP));
      r.holmAdjustedP = previous;
    });
  }
  return { cutsLabel, repetitions, results: output };
}

const fullResult = runFamily(fullEvents, firstHoldout, "quartiles estimated on all 2017+ switched events; exploratory");
const validationResult = runFamily(validationEvents, validationStart, "quartiles fixed from 2017-2022 switched events; validation on 2023+");
const count = set => ({
  events: set.length,
  switched: set.filter(e => e.switched).length,
  stable: set.filter(e => !e.switched).length
});
console.log(JSON.stringify({
  data: {
    draws: draws.length, firstDate: draws[0]?.date, lastDate: draws.at(-1)?.date,
    fullHoldoutStart: draws[firstHoldout]?.date,
    validationTrainEnd: draws[validationStart - 1]?.date,
    validationStart: draws[validationStart]?.date
  },
  positionMetric: "Circular distance from the number to its assigned cluster center at t+1, divided by the maximum such distance among numbers assigned to that cluster at t+1. Quartiles are defined from switched events and applied to stable events.",
  fullHoldout: {
    counts: count(fullEvents),
    quartileCuts: fullCuts,
    analysis: fullResult
  },
  temporalValidation: {
    trainingSwitchedEvents: events.filter(e => e.switched && e.t < validationStart).length,
    counts: count(validationEvents),
    quartileCutsFixedFromTraining: validationCuts,
    analysis: validationResult
  },
  method: "For events where a number appears at t and t+1, classify switch/stable by matched cluster labels. Outcome is appearance of the same number at t+h, without conditioning on future appearance. Compare switched and stable events within position quartiles; per-number metric equally averages the within-number switched-minus-stable rate among numbers with both groups. Circularly shift complete daily presence vectors within each analysis period by offsets >=30 days. Two-sided random-shift diagnostics with Holm correction separately across 16 tests for each metric per analysis family.",
  caveats: [
    "The position metric measures distance from cluster center, not explicit distance to the boundary between clusters.",
    "The quartile thresholds are exploratory; the temporal split reduces but does not eliminate selection bias.",
    "Circular shifts are diagnostics, not randomized experiments or causal proof.",
    "The analysis is retrospective and requires prospective replication before any model use."
  ]
}, null, 2));
