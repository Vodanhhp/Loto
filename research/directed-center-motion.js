#!/usr/bin/env node
// LotoLab: directed motion of the two circular-cluster centers.
// Usage: node research/directed-center-motion.js path/to/xsmb-2-digits.csv [null-pairs]
// Uses G1-G7 (26 positions), excludes the special prize.
// The independent-pair null is an algorithmic control: two independent
// uniform 26-number draws are clustered and their centers matched by the
// same minimum-total-circular-distance rule as the observed series.

const fs = require("node:fs");
const file = process.argv[2];
if (!file) throw new Error("Usage: node research/directed-center-motion.js <csv-file> [null-pairs]");
const nullPairs = Math.max(100, Number(process.argv[3] || 3000));
const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
const header = lines.shift().split(",");
const draws = lines.map(line => {
  const cells = line.split(",");
  return { date: cells[0], values: cells.slice(2).map(Number) };
}).filter(d => d.values.length === 26 && d.values.every(Number.isInteger) && d.values.every(x => x >= 0 && x <= 99));

const circularDistance = (a, b) => {
  const d = Math.abs(a - b);
  return Math.min(d, 100 - d);
};
const signedShift = (from, to) => {
  const d = ((to - from + 150) % 100) - 50;
  return d === -50 ? 50 : d;
};

function fitTwoCircularClusters(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  const n = sorted.length;
  let best = null;
  for (let rotation = 0; rotation < n; rotation++) {
    const unwrapped = Array.from({ length: n }, (_, k) =>
      sorted[(rotation + k) % n] + (k >= n - rotation ? 100 : 0)
    );
    const sum = [0], sumSq = [0];
    for (const x of unwrapped) {
      sum.push(sum.at(-1) + x);
      sumSq.push(sumSq.at(-1) + x * x);
    }
    const sse = (a, b) => {
      const count = b - a;
      const total = sum[b] - sum[a];
      return sumSq[b] - sumSq[a] - total * total / count;
    };
    for (let cut = 2; cut <= n - 2; cut++) {
      const cost = sse(0, cut) + sse(cut, n);
      if (!best || cost < best.cost) {
        best = {
          cost,
          centers: [
            (sum[cut] / cut) % 100,
            ((sum[n] - sum[cut]) / (n - cut)) % 100
          ]
        };
      }
    }
  }
  return best.centers;
}

function alignCenters(previous, next) {
  const direct = circularDistance(previous[0], next[0]) + circularDistance(previous[1], next[1]);
  const swapped = circularDistance(previous[0], next[1]) + circularDistance(previous[1], next[0]);
  return swapped < direct ? [next[1], next[0]] : next;
}
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
function correlation(a, b) {
  const ma = mean(a), mb = mean(b);
  let numerator = 0, va = 0, vb = 0;
  for (let i = 0; i < a.length; i++) {
    const x = a[i] - ma, y = b[i] - mb;
    numerator += x * y; va += x * x; vb += y * y;
  }
  return numerator / Math.sqrt(va * vb);
}
const summarize = (a, b) => ({
  n: a.length,
  signedCorrelation: correlation(a, b),
  absoluteMagnitudeCorrelation: correlation(a.map(Math.abs), b.map(Math.abs)),
  sameDirectionPct: 100 * a.filter((x, i) => x * b[i] > 0).length / a.length,
  oppositeDirectionPct: 100 * a.filter((x, i) => x * b[i] < 0).length / a.length,
  meanAbsoluteShiftCenter1: mean(a.map(Math.abs)),
  meanAbsoluteShiftCenter2: mean(b.map(Math.abs))
});
function seededRandom(seed) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
}

const fitted = draws.map(d => fitTwoCircularClusters(d.values));
const centers = [fitted[0]];
for (let t = 1; t < fitted.length; t++) centers.push(alignCenters(centers[t - 1], fitted[t]));
const movement1 = [], movement2 = [], daily = [];
for (let t = 0; t < centers.length - 1; t++) {
  const d1 = signedShift(centers[t][0], centers[t + 1][0]);
  const d2 = signedShift(centers[t][1], centers[t + 1][1]);
  movement1.push(d1); movement2.push(d2);
  daily.push({ date: draws[t + 1].date, center1: centers[t + 1][0], center2: centers[t + 1][1], delta1: d1, delta2: d2 });
}

// Independent-pair algorithmic null. Each pair is two independent draws
// with replacement from 00-99; apply the exact same fitting and label matching.
const random = seededRandom(20261206);
const null1 = [], null2 = [];
for (let i = 0; i < nullPairs; i++) {
  const a = Array.from({ length: 26 }, () => Math.floor(random() * 100));
  const b = Array.from({ length: 26 }, () => Math.floor(random() * 100));
  const ca = fitTwoCircularClusters(a);
  const cb = alignCenters(ca, fitTwoCircularClusters(b));
  null1.push(signedShift(ca[0], cb[0]));
  null2.push(signedShift(ca[1], cb[1]));
}

const result = {
  method: "two contiguous circular clusters; minimize within-cluster SSE; match labels by minimum total circular center distance; signed shortest shifts in [-50,50)",
  source: { draws: draws.length, firstDate: draws[0]?.date, lastDate: draws.at(-1)?.date, positionsPerDraw: 26, specialPrizeExcluded: true },
  observed: summarize(movement1, movement2),
  independentUniformPairNull: { pairs: nullPairs, seed: 20261206, ...summarize(null1, null2) },
  interpretation: "Compare observed statistics with the algorithmic null before assigning meaning to shared direction. This null tests the fitting/matching geometry, not every temporal property of the lottery process.",
  daily
};
console.log(JSON.stringify(result, null, 2));
