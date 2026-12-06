#!/usr/bin/env node
// Block-bootstrap validation for cluster-membership switching persistence.
// Usage: node research/cluster-membership-switch-block-bootstrap.js path/to/xsmb-2-digits.csv [repetitions]
// Uses G1-G7 only (26 values); special prize is excluded.
const fs = require("node:fs");
const file = process.argv[2];
const reps = Number(process.argv[3] || 1000);
if (!file) throw new Error("Usage: node research/cluster-membership-switch-block-bootstrap.js <csv-file> [repetitions]");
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
const daily={2:Array.from({length:draws.length},()=>({sy:0,sn:0,ky:0,kn:0})),3:Array.from({length:draws.length},()=>({sy:0,sn:0,ky:0,kn:0}))};
for (let t=0;t<draws.length-3;t++) {
  for (const number of present[t]) {
    if (!present[t+1].has(number)) continue;
    const before=labels[t].get(number), after=labels[t+1].get(number);
    if (before===undefined || after===undefined) continue;
    for (const h of [2,3]) if (present[t+h].has(number)) {
      const future=labels[t+h].get(number), switched=before!==after, kept=future===after, d=daily[h][t];
      if (switched) { d.sy++; if (kept) d.ky++; }
      else { d.sn++; if (kept) d.kn++; }
    }
  }
}
function aggregate(days, start=0) {
  let sy=0,sn=0,ky=0,kn=0;
  for(let i=start;i<days.length;i++){const d=days[i];sy+=d.sy;sn+=d.sn;ky+=d.ky;kn+=d.kn;}
  return {n:sy+sn,switchedN:sy,switchedKeep:ky/sy,stableN:sn,stableKeep:kn/sn,difference:ky/sy-kn/sn};
}
function seededRandom(seed) {
  return () => { seed|=0; seed=seed+0x6D2B79F5|0; let x=Math.imul(seed^seed>>>15,1|seed); x=x+Math.imul(x^x>>>7,61|x)^x; return ((x^x>>>14)>>>0)/4294967296; };
}
function blockBootstrap(days, start, blockDays, seed) {
  const sample=days.slice(start), n=sample.length, random=seededRandom(seed), diffs=[];
  for(let b=0;b<reps;b++) {
    let sy=0,sn=0,ky=0,kn=0,filled=0;
    while(filled<n) {
      const offset=Math.floor(random()*n), take=Math.min(blockDays,n-filled);
      for(let j=0;j<take;j++) { const d=sample[(offset+j)%n]; sy+=d.sy;sn+=d.sn;ky+=d.ky;kn+=d.kn; }
      filled+=take;
    }
    diffs.push(ky/sy-kn/sn);
  }
  diffs.sort((a,b)=>a-b);
  const q=p=>diffs[Math.floor(p*(diffs.length-1))];
  return {blockDays,ci95:[q(.025),q(.975)],probabilityDifferenceAtOrBelowZero:diffs.filter(x=>x<=0).length/reps,repetitions:reps};
}
const holdoutStart=draws.findIndex(d=>d.date>="2017-01-01");
const result={draws:draws.length,firstDate:draws[0]?.date,lastDate:draws.at(-1)?.date,holdoutStartDate:draws[holdoutStart]?.date,repetitions:reps,results:{}};
for(const h of [2,3]) {
  const days=daily[h];
  result.results[h]={full:aggregate(days),holdout2017Plus:aggregate(days,holdoutStart),
    bootstrapFull:[7,14,30].map((b,i)=>blockBootstrap(days,0,b,20261206+h*100+b)),
    bootstrapHoldout:[7,14,30].map((b,i)=>blockBootstrap(days,holdoutStart,b,20261256+h*100+b))};
}
console.log(JSON.stringify(result,null,2));
