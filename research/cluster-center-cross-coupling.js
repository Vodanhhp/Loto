#!/usr/bin/env node
// Cross-coupling and lagged dependence between the two circular-cluster centers.
// Usage: node research/cluster-center-cross-coupling.js path/to/xsmb-2-digits.csv [repetitions=2000]
// G1-G7 only (26 positions); excludes the special prize. Circular-shift null
// offsets center-2 velocity by >=30 days, preserving its serial structure.
const fs = require("node:fs");
const file = process.argv[2];
const reps = Math.max(1000, Number(process.argv[3] || 2000));
if (!file) throw new Error("Usage: node research/cluster-center-cross-coupling.js <csv> [repetitions]");
const rows = fs.readFileSync(file, "utf8").trim().split(/\r?\n/).slice(1).map(line => {
  const c = line.split(",");
  return { date: c[0], values: c.slice(2).map(Number) };
}).filter(x => x.values.length === 26 && x.values.every(Number.isInteger) && x.values.every(v => v >= 0 && v <= 99));
const distance = (a,b) => Math.min(Math.abs(a-b),100-Math.abs(a-b));
const signedShift = (a,b) => { const d=((b-a+150)%100)-50; return d===-50?50:d; };
function fit(values) {
  const s=values.slice().sort((a,b)=>a-b),n=s.length; let best=Infinity,centers;
  for(let r=0;r<n;r++) {
    const u=Array.from({length:n},(_,k)=>s[(r+k)%n]+(k>=n-r?100:0)),sum=[0],sq=[0];
    for(const x of u){sum.push(sum.at(-1)+x);sq.push(sq.at(-1)+x*x);}
    for(let k=2;k<=n-2;k++){
      const x=sum[k],y=sum[n]-x,cost=sq[k]-x*x/k+sq[n]-sq[k]-y*y/(n-k);
      if(cost<best){best=cost;centers=[x/k%100,y/(n-k)%100];}
    }
  }
  return centers;
}
const centers=[fit(rows[0].values)];
for(let i=1;i<rows.length;i++){
  const next=fit(rows[i].values),prev=centers[i-1];
  centers.push(distance(prev[0],next[1])+distance(prev[1],next[0])<distance(prev[0],next[0])+distance(prev[1],next[1])?[next[1],next[0]]:next);
}
const v1=[],v2=[];
for(let i=0;i<centers.length-1;i++){v1.push(signedShift(centers[i][0],centers[i+1][0]));v2.push(signedShift(centers[i][1],centers[i+1][1]));}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
function corr(a,b){const x=mean(a),y=mean(b);let n=0,xx=0,yy=0;for(let i=0;i<a.length;i++){const p=a[i]-x,q=b[i]-y;n+=p*q;xx+=p*p;yy+=q*q;}return n/Math.sqrt(xx*yy);}
function pAdjustHolm(items){
  const sorted=items.slice().sort((a,b)=>a.p-b.p);let prev=0;
  sorted.forEach((x,i)=>{prev=Math.max(prev,Math.min(1,(sorted.length-i)*x.p));x.holmP=prev;});
}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296;};}
const random=rng(20261209),tests=[];
for(let lag=0;lag<=5;lag++){
  const x=v1.slice(0,v1.length-lag),y=v2.slice(lag);
  const signed=corr(x,y),magnitude=corr(x.map(Math.abs),y.map(Math.abs));
  let signedExtreme=0,magnitudeExtreme=0;
  for(let b=0;b<reps;b++){
    const offset=30+Math.floor(random()*(v2.length-60));
    const shifted=Array.from({length:y.length},(_,i)=>v2[(i+lag+offset)%v2.length]);
    if(Math.abs(corr(x,shifted))>=Math.abs(signed))signedExtreme++;
    if(Math.abs(corr(x.map(Math.abs),shifted.map(Math.abs)))>=Math.abs(magnitude))magnitudeExtreme++;
  }
  tests.push({lag,kind:"signed",correlation:signed,p:(signedExtreme+1)/(reps+1)});
  tests.push({lag,kind:"magnitude",correlation:magnitude,p:(magnitudeExtreme+1)/(reps+1)});
}
pAdjustHolm(tests);
const start2023=rows.findIndex(x=>x.date>="2023-01-01");
const holdout={};
for(const [name,series] of [["center1",v1],["center2",v2]]){
  const x=series.slice(start2023);
  holdout[name]={n:x.length,lag1Autocorrelation:corr(x.slice(0,-1),x.slice(1)),lag1MagnitudeAutocorrelation:corr(x.slice(0,-1).map(Math.abs),x.slice(1).map(Math.abs))};
}
console.log(JSON.stringify({
  source:{draws:rows.length,firstDate:rows[0].date,lastDate:rows.at(-1).date,positionsPerDraw:26,specialPrizeExcluded:true},
  method:"two contiguous circular segments minimizing within-segment SSE; labels matched by minimum total circular center distance; signed shortest center velocities",
  null:"circularly shift center-2 velocity by random offset >=30 days; two-sided; 2000 repetitions by default; Holm correction across 12 lag × metric tests",
  holdout2023Start:rows[start2023]?.date,holdout2023CenterVelocityAutocorrelation:holdout,
  tests,repetitions:reps,seed:20261209,
  caution:"Same-day cross-coupling is partly influenced by shared fitting geometry and label matching. Lagged correlations are small and exploratory; this is not evidence of a predictive edge."
},null,2));
