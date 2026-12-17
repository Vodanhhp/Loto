#!/usr/bin/env node
// LotoLab descriptive frequency, cluster-shape and convergence diagnostics.
// Usage: node research/frequency-shape-null-2026-12-17.js path/to/xsmb-2-digits.csv [null-draws=4000]
// Uses the 26 G1-G7 positions; excludes the special prize.
"use strict";
const fs=require("node:fs");
const file=process.argv[2];
if(!file)throw new Error("Usage: node research/frequency-shape-null-2026-12-17.js <csv-file> [null-draws]");
const nullN=Math.max(100,Number(process.argv[3]||4000));
const lines=fs.readFileSync(file,"utf8").trim().split(/\r?\n/);
const draws=lines.slice(1).map(line=>{const c=line.split(",");return {date:c[0],v:c.slice(2).map(Number)};})
 .filter(d=>d.v.length===26&&d.v.every(x=>Number.isInteger(x)&&x>=0&&x<100));
const circularDistance=(a,b)=>{const d=Math.abs(a-b);return Math.min(d,100-d);};
function fit(v){
 const s=v.slice().sort((a,b)=>a-b),n=s.length;let best=null;
 for(let r=0;r<n;r++){
  const u=Array.from({length:n},(_,k)=>s[(r+k)%n]+(k>=n-r?100:0));
  const p=[0],q=[0];for(const x of u){p.push(p.at(-1)+x);q.push(q.at(-1)+x*x);}
  const cost=(a,b)=>{const m=b-a,z=p[b]-p[a];return q[b]-q[a]-z*z/m;};
  for(let k=2;k<=n-2;k++){const c=cost(0,k)+cost(k,n);if(!best||c<best.c)best={c,k,p,q};}
 }
 const {k,p,q}=best;
 const a=p[k]/k%100,b=(p[n]-p[k])/(n-k)%100;
 const radii=[Math.sqrt((q[k]-p[k]*p[k]/k)/k),Math.sqrt(((q[n]-q[k])-(p[n]-p[k])**2/(n-k))/(n-k))].sort((x,y)=>x-y);
 return {S:circularDistance(a,b),Rsmall:radii[0],Rlarge:radii[1],radiusGap:radii[1]-radii[0],imbalance:Math.abs(k-(n-k))/n};
}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const quant=(a,p)=>{const x=a.slice().sort((u,v)=>u-v);return x[Math.floor((x.length-1)*p)];};
const windows=[30,60,120,365,730,1825,draws.length];
const top10={};
for(const w of windows){const f=Array(100).fill(0);for(const d of draws.slice(-w))for(const x of d.v)f[x]++;top10[w]=f.map((n,x)=>({number:String(x).padStart(2,"0"),count:n})).sort((a,b)=>b.count-a.count||a.number.localeCompare(b.number)).slice(0,10);}
const overlap=[];
for(let i=0;i<windows.length;i++)for(let j=i+1;j<windows.length;j++){
 const a=new Set(top10[windows[i]].map(x=>x.number)),b=new Set(top10[windows[j]].map(x=>x.number));
 overlap.push({windows:[windows[i],windows[j]],top10Overlap:[...a].filter(x=>b.has(x)).length});
}
const fits=draws.map(d=>fit(d.v));
const unique=draws.map(d=>new Set(d.v));
const metrics=fits.map((f,i)=>({...f,date:draws[i].date,turnover:i?1-[...unique[i]].filter(x=>unique[i-1].has(x)).length/unique[i-1].size:null}));
const metricSummary={};
for(const key of ["S","Rsmall","Rlarge","radiusGap","imbalance","turnover"]){const a=metrics.map(x=>x[key]).filter(Number.isFinite);metricSummary[key]={n:a.length,mean:mean(a),median:quant(a,.5),q05:quant(a,.05),q95:quant(a,.95)};}
const recentWindows=[30,60,120,365,730,1825,3650,draws.length].map(w=>{const a=metrics.slice(-w);return {window:w,meanS:mean(a.map(x=>x.S)),meanRsmall:mean(a.map(x=>x.Rsmall)),meanRlarge:mean(a.map(x=>x.Rlarge)),meanRadiusGap:mean(a.map(x=>x.radiusGap)),meanImbalance:mean(a.map(x=>x.imbalance)),meanTurnover:mean(a.map(x=>x.turnover))};});
let seed=20261217;
const random=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return ((x^x>>>14)>>>0)/4294967296;};
const nullMetrics=[],nullTurnover=[];let previous=null;
for(let i=0;i<nullN;i++){
 const v=Array.from({length:26},()=>Math.floor(random()*100)),f=fit(v),current=new Set(v);
 nullMetrics.push(f);
 if(previous){let common=0;for(const x of current)if(previous.has(x))common++;nullTurnover.push(1-common/previous.size);}
 previous=current;
}
const nullSummary={draws:nullN,seed:20261217};
for(const key of ["S","radiusGap","imbalance"]){const a=nullMetrics.map(x=>x[key]);nullSummary[key]={mean:mean(a),median:quant(a,.5),q05:quant(a,.05),q95:quant(a,.95)};}
nullSummary.turnover={mean:mean(nullTurnover),median:quant(nullTurnover,.5),q05:quant(nullTurnover,.05),q95:quant(nullTurnover,.95)};
const observed={S:mean(metrics.map(x=>x.S)),radiusGap:mean(metrics.map(x=>x.radiusGap)),imbalance:mean(metrics.map(x=>x.imbalance)),turnover:mean(metrics.slice(1).map(x=>x.turnover))};
const empirical={S_ge_observed_mean:nullMetrics.filter(x=>x.S>=observed.S).length/nullN,radiusGap_ge_observed_mean:nullMetrics.filter(x=>x.radiusGap>=observed.radiusGap).length/nullN,imbalance_ge_observed_mean:nullMetrics.filter(x=>x.imbalance>=observed.imbalance).length/nullN,turnover_le_observed_mean:nullTurnover.filter(x=>x<=observed.turnover).length/nullTurnover.length};
// Three-draw change in S: train thresholds are frozen before 2023; evaluate only 2023+.
const ds=metrics.map((x,i)=>i>=3?{date:x.date,i,d:x.S-metrics[i-3].S}:null).filter(Boolean);
const train=ds.filter(x=>x.date<"2023-01-01").map(x=>x.d),hold=ds.filter(x=>x.date>="2023-01-01");
const sensitivity=[];
for(const tail of [.1,.2,.25,.3,.4]){
 const low=quant(train,tail),high=quant(train,1-tail);
 const lo=hold.filter(x=>x.d<=low),hi=hold.filter(x=>x.d>=high);
 const outcome=(g,h)=>{const a=g.filter(x=>x.i+h<metrics.length).map(x=>metrics[x.i+h].S-metrics[x.i].S);return {n:a.length,mean:mean(a)};};
 sensitivity.push({tail,thresholds:{convergence:low,divergence:high},n:{convergence:lo.length,divergence:hi.length},convergence:{plus1:outcome(lo,1),plus3:outcome(lo,3),plus5:outcome(lo,5)},divergence:{plus1:outcome(hi,1),plus3:outcome(hi,3),plus5:outcome(hi,5)}});
}
console.log(JSON.stringify({source:{validDraws:draws.length,firstDate:draws[0]?.date,lastDate:draws.at(-1)?.date,positionsPerDraw:26,specialExcluded:true},top10ByWindow:top10,top10Overlap:overlap,clusterMetricSummary:metricSummary,recentWindows,uniformIIDNull:nullSummary,observedMeans:observed,empiricalComparisons:empirical,deltaS3TrainHoldout:{trainingN:train.length,holdoutN:hold.length,thresholdSensitivity:sensitivity},caveat:"The IID null is an algorithmic geometry control, not a complete lottery null: it does not preserve position-specific or temporal dependence. These are descriptive/diagnostic results, not a prediction test."},null,2));
