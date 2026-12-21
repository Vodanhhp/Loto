#!/usr/bin/env node
// LotoLab block-permutation null for cluster membership, 2026-12-21.
// Run: node research/session-2026-12-21-block-permutation-followup.js <xsmb-2-digits.csv>
const fs=require("node:fs"),file=process.argv[2];
if(!file)throw new Error("CSV path required.");
const lines=fs.readFileSync(file,"utf8").trim().split(/\r?\n/);
const rows=lines.slice(1).map(line=>{const c=line.split(",");return{date:c[0],v:c.slice(2).map(Number)}});
if(rows.some((r,i)=>r.v.length!==26||r.v.some(x=>!Number.isInteger(x)||x<0||x>99)||(i&&r.date<=rows[i-1].date)))throw new Error("CSV validation failed.");
const dist=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
function fit(v){const s=v.slice().sort((a,b)=>a-b);let best=null;for(let r=0;r<26;r++){const u=Array.from({length:26},(_,k)=>s[(r+k)%26]+(k>=26-r?100:0)),p=[0],q=[0];for(const x of u){p.push(p.at(-1)+x);q.push(q.at(-1)+x*x)}for(let k=2;k<=24;k++){const cost=q[k]-p[k]*p[k]/k+q[26]-q[k]-(p[26]-p[k])**2/(26-k);if(!best||cost<best.cost){const m=new Map();u.slice(0,k).forEach(x=>m.set(x%100,0));u.slice(k).forEach(x=>m.set(x%100,1));best={centers:[p[k]/k%100,(p[26]-p[k])/(26-k)%100],membership:m,cost}}}}return best}
const fits=rows.map(r=>fit(r.v)),labels=[fits[0].membership],centers=[fits[0].centers];
for(let t=1;t<fits.length;t++){const a=centers[t-1],b=fits[t].centers,flip=dist(a[0],b[1])+dist(a[1],b[0])<dist(a[0],b[0])+dist(a[1],b[1]),m=new Map(fits[t].membership);if(flip)for(const[n,z]of m)m.set(n,1-z);labels.push(m);centers.push(flip?[b[1],b[0]]:b)}
const present=rows.map(r=>new Set(r.v)),start=rows.findIndex(r=>r.date>="2017-01-01"),length=rows.length-start,horizons=[2,3,4,5,7,10],events=[];
for(let t=start;t<rows.length-Math.max(...horizons);t++)for(const n of present[t])if(present[t+1].has(n)){const old=labels[t].get(n),next=labels[t+1].get(n);if(old!==undefined&&next!==undefined)events.push({i:t-start,n,switched:old!==next,old,next})}
function evaluate(permutation,h){let sy=0,sr=0,st=0,sk=0;for(const e of events){const source=start+permutation[e.i+h];if(!present[source].has(e.n))continue;const future=labels[source].get(e.n);if(future===undefined)continue;if(e.switched){sy++;if(future===e.old)sr++}else{st++;if(future===e.next)sk++}}return sr/sy-sk/st}
const identity=Array.from({length},(_,i)=>i),observed=horizons.map(h=>evaluate(identity,h));
let seed=20261224;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
const blockDays=30,repetitions=500,blocks=[];for(let i=0;i<length;i+=blockDays)blocks.push(Array.from({length:Math.min(blockDays,length-i)},(_,j)=>i+j));
const nulls=horizons.map(()=>[]);
for(let b=0;b<repetitions;b++){const order=blocks.slice();for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}const permutation=order.flat();for(let k=0;k<horizons.length;k++)nulls[k].push(evaluate(permutation,horizons[k]))}
const results=horizons.map((h,k)=>{const a=nulls[k].sort((x,y)=>x-y),p=(a.filter(x=>x<=observed[k]).length+1)/(repetitions+1);return{horizon:h,observedDifference:observed[k],nullQ025:a[Math.floor(.025*repetitions)],nullMedian:a[Math.floor(.5*repetitions)],nullQ975:a[Math.floor(.975*repetitions)],lowerTailP:p}});
const ranked=results.slice().sort((a,b)=>a.lowerTailP-b.lowerTailP);let prior=0;ranked.forEach((x,i)=>{prior=Math.max(prior,Math.min(1,(ranked.length-i)*x.lowerTailP));x.holmP=prior});
console.log(JSON.stringify({holdoutStart:rows[start].date,holdoutDraws:length,predictorEvents:events.length,blockDays,repetitions,seed:20261224,results},null,2));
