#!/usr/bin/env node
// Test whether a number that switches cluster returns to its prior cluster.
// Usage: node research/cluster-switch-return-old.js path/to/xsmb-2-digits.csv [bootstrap-reps]
// Uses G1-G7 only (26 values); special prize excluded.
const fs=require("node:fs"), file=process.argv[2], reps=Number(process.argv[3]||2000);
if(!file) throw new Error("Usage: node research/cluster-switch-return-old.js <csv-file> [bootstrap-reps]");
const lines=fs.readFileSync(file,"utf8").trim().split(/\r?\n/);lines.shift();
const draws=lines.map(line=>{const c=line.split(",");return{date:c[0],values:c.slice(2).map(Number)}}).filter(d=>d.values.length===26&&d.values.every(Number.isFinite));
const cd=(a,b)=>{const d=Math.abs(a-b);return Math.min(d,100-d)};
function fit(values){const sorted=values.slice().sort((a,b)=>a-b),n=sorted.length;let best=null;
 for(let r=0;r<n;r++){const u=Array.from({length:n},(_,k)=>sorted[(r+k)%n]+(k>=n-r?100:0)),s=[0],q=[0];for(const x of u){s.push(s.at(-1)+x);q.push(q.at(-1)+x*x)}
  const sse=(a,b)=>{const m=b-a,z=s[b]-s[a];return q[b]-q[a]-z*z/m};
  for(let c=2;c<=n-2;c++){const cost=sse(0,c)+sse(c,n);if(!best||cost<best.cost){const membership=new Map();u.slice(0,c).forEach(x=>membership.set(x%100,0));u.slice(c).forEach(x=>membership.set(x%100,1));best={cost,centers:[s[c]/c%100,(s[n]-s[c])/(n-c)%100],membership}}}
 }return best}
const fits=draws.map(d=>fit(d.values)),labels=[fits[0].membership],centers=[fits[0].centers];
for(let t=1;t<fits.length;t++){const p=centers[t-1],n=fits[t].centers,flip=cd(p[0],n[1])+cd(p[1],n[0])<cd(p[0],n[0])+cd(p[1],n[1]),m=fits[t].membership;if(flip)for(const [x,l] of m)m.set(x,1-l);labels.push(m);centers.push(flip?[n[1],n[0]]:n)}
const present=draws.map(d=>new Set(d.values)),horizons=[4,5,7,10];
const daily=Object.fromEntries(horizons.map(h=>[h,Array.from({length:draws.length},()=>({swN:0,swReturn:0,stableN:0,stableStay:0}))]));
for(let t=0;t<draws.length-Math.max(...horizons);t++)for(const x of present[t]){if(!present[t+1].has(x))continue;const old=labels[t].get(x),next=labels[t+1].get(x);if(old===undefined||next===undefined)continue;const switched=old!==next;
 for(const h of horizons)if(present[t+h].has(x)){const future=labels[t+h].get(x);if(future===undefined)continue;const d=daily[h][t];if(switched){d.swN++;if(future===old)d.swReturn++}else{d.stableN++;if(future===next)d.stableStay++}}}
function aggregate(days,start){let a=0,b=0,c=0,d=0;for(let i=start;i<days.length;i++){const x=days[i];a+=x.swN;b+=x.swReturn;c+=x.stableN;d+=x.stableStay}return{switchedN:a,returnOldRate:b/a,stableN:c,staySameRate:d/c,difference:b/a-d/c}}
function random(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
function bootstrap(days,start,block,seed){const sample=days.slice(start),n=sample.length,r=random(seed),values=[];for(let b=0;b<reps;b++){let sn=0,sr=0,tn=0,ts=0,filled=0;while(filled<n){const offset=Math.floor(r()*n),take=Math.min(block,n-filled);for(let j=0;j<take;j++){const d=sample[(offset+j)%n];sn+=d.swN;sr+=d.swReturn;tn+=d.stableN;ts+=d.stableStay}filled+=take}values.push(sr/sn-ts/tn)}values.sort((a,b)=>a-b);const q=p=>values[Math.floor(p*(values.length-1))];return{blockDays:block,ci95:[q(.025),q(.975)],probabilityReturnExceedsStable:values.filter(x=>x>0).length/reps,repetitions:reps}}
const holdout=draws.findIndex(d=>d.date>="2017-01-01"),result={draws:draws.length,firstDate:draws[0]?.date,lastDate:draws.at(-1)?.date,holdoutStart:draws[holdout]?.date,repetitions:reps,results:{}};
for(const h of horizons)result.results[h]={full:aggregate(daily[h],0),holdout2017Plus:aggregate(daily[h],holdout),holdoutBootstrap:[7,14,30].map((b,i)=>bootstrap(daily[h],holdout,b,20261206+h*100+b))};
console.log(JSON.stringify(result,null,2));
