#!/usr/bin/env node
"use strict";
// LotoLab rounds 57 and 67: position-level cluster turnover and
// frequency-decile-adjusted membership persistence.
// Run: node research/session-2026-12-21-turnover-frequency-adjustment.js <xsmb-2-digits.csv>
const fs=require("node:fs"),file=process.argv[2];
if(!file)throw new Error("CSV path required");
const lines=fs.readFileSync(file,"utf8").trim().split(/\r?\n/),header=lines.shift().split(",");
const rows=lines.map(line=>{const c=line.split(",");return{date:c[0],v:c.slice(2).map(Number)}});
if(header.length!==28||rows.some((r,i)=>r.v.length!==26||r.v.some(x=>!Number.isInteger(x)||x<0||x>99)||(i&&r.date<=rows[i-1].date)))throw new Error("CSV validation failed");
const cd=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
function fit(v){
 const s=v.slice().sort((a,b)=>a-b);let best=null;
 for(let r=0;r<26;r++){
  const u=Array.from({length:26},(_,k)=>s[(r+k)%26]+(k>=26-r?100:0)),p=[0],q=[0];
  for(const x of u){p.push(p.at(-1)+x);q.push(q.at(-1)+x*x);}
  for(let k=2;k<=24;k++){
   const cost=q[k]-p[k]*p[k]/k+q[26]-q[k]-(p[26]-p[k])**2/(26-k);
   if(!best||cost<best.cost){const m=new Int8Array(100).fill(-1);u.slice(0,k).forEach(x=>m[x%100]=0);u.slice(k).forEach(x=>m[x%100]=1);best={cost,centers:[p[k]/k%100,(p[26]-p[k])/(26-k)%100],m};}
  }
 }
 return best;
}
const fits=rows.map(r=>fit(r.v)),labels=[fits[0].m],centers=[fits[0].centers];
for(let t=1;t<fits.length;t++){
 const a=centers[t-1],b=fits[t].centers,flip=cd(a[0],b[1])+cd(a[1],b[0])<cd(a[0],b[0])+cd(a[1],b[1]),m=fits[t].m.slice();
 if(flip)for(let n=0;n<100;n++)if(m[n]>=0)m[n]=1-m[n];
 labels.push(m);centers.push(flip?[b[1],b[0]]:b);
}
// Round 57: compare cluster labels of the same prize-column slot on adjacent draws.
// Count every slot (including duplicate number values); do not deduplicate by number.
const turnover=Array.from({length:26},()=>({n:0,changed:0}));
for(let t=0;t<rows.length-1;t++)for(let j=0;j<26;j++){
 const a=labels[t][rows[t].v[j]],b=labels[t+1][rows[t+1].v[j]];
 if(a<0||b<0)throw new Error("Unexpected missing membership");
 turnover[j].n++;if(a!==b)turnover[j].changed++;
}
const total=turnover.reduce((a,x)=>({n:a.n+x.n,changed:a.changed+x.changed}),{n:0,changed:0});
const positionTurnover=turnover.map((x,j)=>({position:header[j+2],n:x.n,changed:x.changed,rate:x.changed/x.n}));
// Round 67: frequency strata frozen from pre-2023 training; holdout starts 2023.
// Rolling frequency uses the preceding 365 completed draws only.
const holdout=rows.findIndex(r=>r.date>="2023-01-01"),counts=new Int32Array(100),freq=Array.from({length:rows.length},()=>new Float64Array(100));
for(let t=0;t<rows.length;t++){
 if(t>0){for(const n of rows[t-1].v)counts[n]++;if(t>365)for(const n of rows[t-366].v)counts[n]--;}
 for(let n=0;n<100;n++)freq[t][n]=counts[n]/365;
}
const training=[];for(let t=365;t<holdout;t++)for(let n=0;n<100;n++)training.push(freq[t][n]);
training.sort((a,b)=>a-b);
const cuts=Array.from({length:9},(_,i)=>training[Math.floor((i+1)*training.length/10)]);
const decile=x=>{let d=0;while(d<9&&x>cuts[d])d++;return d;};
const present=rows.map(r=>new Set(r.v)),events=[];
for(let t=holdout;t<rows.length-10;t++)for(const n of present[t])if(present[t+1].has(n)){
 const before=labels[t][n],after=labels[t+1][n];if(before<0||after<0)continue;
 events.push({t,n,switched:before!==after,old:before,next:after,decile:decile(freq[t][n])});
}
const horizons=[2,3,4,5,7,10],daily=horizons.map(()=>Array.from({length:rows.length-holdout},()=>Array.from({length:10},()=>[0,0,0,0])));
for(const e of events)for(let k=0;k<horizons.length;k++){
 const future=labels[e.t+horizons[k]][e.n],cell=daily[k][e.t-holdout][e.decile];
 if(e.switched){cell[0]++;if(future===e.old)cell[1]++;}
 else{cell[2]++;if(future===e.next)cell[3]++;}
}
function metric(days){
 const bins=Array.from({length:10},()=>[0,0,0,0]);
 for(const day of days)for(let d=0;d<10;d++)for(let k=0;k<4;k++)bins[d][k]+=day[d][k];
 let sn=0,sy=0,tn=0,ty=0,num=0,den=0;
 for(const z of bins){sn+=z[0];sy+=z[1];tn+=z[2];ty+=z[3];if(z[0]&&z[2]){const w=Math.min(z[0],z[2]);num+=w*(z[1]/z[0]-z[3]/z[2]);den+=w;}}
 return{pooledDifference:sy/sn-ty/tn,frequencyDecileAdjustedDifference:num/den,switchedN:sn,stableN:tn};
}
let seed=20261225;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
const reps=5000,blockDays=30,adjusted=[];
for(let k=0;k<horizons.length;k++){
 const observed=metric(daily[k]),samples=[];
 for(let b=0;b<reps;b++){
  const sample=[];let filled=0;
  while(filled<daily[k].length){const start=Math.floor(random()*daily[k].length),take=Math.min(blockDays,daily[k].length-filled);for(let j=0;j<take;j++)sample.push(daily[k][(start+j)%daily[k].length]);filled+=take;}
  samples.push(metric(sample).frequencyDecileAdjustedDifference);
 }
 samples.sort((a,b)=>a-b);
 const lower=(samples.filter(x=>x<=observed.frequencyDecileAdjustedDifference).length+1)/(reps+1);
 const upper=(samples.filter(x=>x>=observed.frequencyDecileAdjustedDifference).length+1)/(reps+1);
 adjusted.push({horizon:horizons[k],...observed,ci95:[samples[Math.floor(.025*reps)],samples[Math.floor(.975*reps)]],twoSidedBootstrapTail:Math.min(1,2*Math.min(lower,upper))});
}
const ranked=adjusted.slice().sort((a,b)=>a.twoSidedBootstrapTail-b.twoSidedBootstrapTail);let previous=0;
ranked.forEach((x,i)=>{previous=Math.max(previous,Math.min(1,(ranked.length-i)*x.twoSidedBootstrapTail));x.holmAdjustedBootstrapTail=previous;});
const adjMap=new Map(ranked.map(x=>[x.horizon,x.holmAdjustedBootstrapTail]));for(const x of adjusted)x.holmAdjustedBootstrapTail=adjMap.get(x.horizon);
console.log(JSON.stringify({
 snapshot:{draws:rows.length,first:rows[0].date,last:rows.at(-1).date,columns:header.length},
 round57:{drawTransitions:rows.length-1,observationSlots:total.n,changed:total.changed,turnoverRate:total.changed/total.n,byPosition:positionTurnover},
 round67:{holdoutStart:rows[holdout].date,holdoutDraws:rows.length-holdout,trainingFrequencyObservations:training.length,frequencyDecileCuts:cuts,predictorEvents:events.length,bootstrap:{blockDays,repetitions:reps,seed:20261225},results:adjusted,
 interpretation:"Descriptive membership-state persistence conditional on previous-day presence, not lottery-hit probability. Frequency adjustment uses pre-2023 frozen rolling-frequency deciles; block-bootstrap tails are exploratory."}
},null,2));
