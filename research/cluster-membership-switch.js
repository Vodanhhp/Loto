#!/usr/bin/env node
// LotoLab: cluster membership switch persistence experiment
// Usage: node research/cluster-membership-switch.js path/to/xsmb-2-digits.csv
// Uses G1-G7 only (26 values); special prize is excluded.
const fs = require("node:fs");
const file = process.argv[2];
if (!file) throw new Error("Usage: node research/cluster-membership-switch.js <csv-file>");
const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
const header = lines.shift().split(",");
const indexes = header.slice(2).map((_, i) => i + 2);
const draws = lines.map(line => {
  const cells = line.split(",");
  return { date: cells[0], values: indexes.map(i => Number(cells[i])).filter(Number.isFinite) };
}).filter(d => d.values.length === 26);
const circularDistance = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 100 - d); };
function fitTwoCircularClusters(values) {
  const sorted = values.slice().sort((a,b) => a-b), n = sorted.length;
  let best = null;
  for (let rotation = 0; rotation < n; rotation++) {
    const unwrapped = Array.from({length:n}, (_,k) => sorted[(rotation+k)%n] + (k >= n-rotation ? 100 : 0));
    const sum=[0], sumSq=[0];
    for (const x of unwrapped) { sum.push(sum.at(-1)+x); sumSq.push(sumSq.at(-1)+x*x); }
    const sse = (a,b) => { const m=b-a, s=sum[b]-sum[a]; return sumSq[b]-sumSq[a]-s*s/m; };
    for (let cut=2; cut<=n-2; cut++) {
      const cost=sse(0,cut)+sse(cut,n);
      if (!best || cost < best.cost) {
        const membership = new Map();
        unwrapped.slice(0,cut).forEach(x => membership.set(x%100,0));
        unwrapped.slice(cut).forEach(x => membership.set(x%100,1));
        best={cost, centers:[sum[cut]/cut%100,(sum[n]-sum[cut])/(n-cut)%100], membership};
      }
    }
  }
  return best;
}
const fits=draws.map(d=>fitTwoCircularClusters(d.values));
const labels=[fits[0].membership], centers=[fits[0].centers];
for (let t=1;t<fits.length;t++) {
  const prev=centers[t-1], next=fits[t].centers;
  const direct=circularDistance(prev[0],next[0])+circularDistance(prev[1],next[1]);
  const swapped=circularDistance(prev[0],next[1])+circularDistance(prev[1],next[0]);
  const flip=swapped<direct, map=fits[t].membership;
  if (flip) for (const [number,label] of map) map.set(number,1-label);
  labels.push(map); centers.push(flip?[next[1],next[0]]:next);
}
const present=draws.map(d=>new Set(d.values));
const observations=[];
for (let t=0;t<draws.length-3;t++) {
  for (const number of present[t]) {
    if (!present[t+1].has(number)) continue;
    const before=labels[t].get(number), after=labels[t+1].get(number);
    if (before===undefined || after===undefined) continue;
    for (const horizon of [2,3]) if (present[t+horizon].has(number)) {
      const future=labels[t+horizon].get(number);
      observations.push({date:draws[t+1].date,t,horizon,switched:before!==after,kept:future===after});
    }
  }
}
const rate=a=>a.filter(x=>x.kept).length/a.length;
function seededRandom(seed) { return () => { seed|=0; seed=seed+0x6D2B79F5|0; let x=Math.imul(seed^seed>>>15,1|seed); x=x+Math.imul(x^x>>>7,61|x)^x; return ((x^x>>>14)>>>0)/4294967296; }; }
function permutationTest(data, reps=2000) {
  const groups=new Map();
  for (const row of data) { if(!groups.has(row.t)) groups.set(row.t,[]); groups.get(row.t).push(row); }
  const observed=rate(data.filter(x=>x.switched))-rate(data.filter(x=>!x.switched));
  const random=seededRandom(20261204); let extreme=0;
  for(let b=0;b<reps;b++) {
    let yes=0,yesN=0,no=0,noN=0;
    for(const group of groups.values()) {
      const flags=group.map(x=>x.switched);
      for(let i=flags.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[flags[i],flags[j]]=[flags[j],flags[i]];}
      group.forEach((x,i)=>{if(flags[i]){yes+=Number(x.kept);yesN++;}else{no+=Number(x.kept);noN++;}});
    }
    const delta=yes/yesN-no/noN;
    if(Math.abs(delta)>=Math.abs(observed)) extreme++;
  }
  return {difference:observed,permutationP:(extreme+1)/(reps+1),repetitions:reps};
}
function report(data) {
  const switched=data.filter(x=>x.switched), stable=data.filter(x=>!x.switched);
  return {n:data.length,switchedN:switched.length,switchedKeep:rate(switched),stableN:stable.length,stableKeep:rate(stable),...permutationTest(data)};
}
const result={draws:draws.length,firstDate:draws[0]?.date,lastDate:draws.at(-1)?.date,
  horizons:{},holdout2017Plus:{}};
for(const h of [2,3]) {
  const all=observations.filter(x=>x.horizon===h);
  result.horizons[h]=report(all);
  if(h===3) result.holdout2017Plus=report(all.filter(x=>x.date>="2017-01-01"));
}
console.log(JSON.stringify(result,null,2));
