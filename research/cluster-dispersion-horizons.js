#!/usr/bin/env node
// Chronological holdout study of cluster dispersion at horizons +1..+5.
// Usage: node research/cluster-dispersion-horizons.js path/to/xsmb-2-digits.csv [bootstrap_reps=1000]
// Individual percentile CIs are exploratory; 15 comparisons are reported without
// pretending that unadjusted 95% intervals provide family-wise confirmation.
const fs=require("node:fs"),file=process.argv[2],reps=Math.max(200,Number(process.argv[3]||1000));
if(!file)throw new Error("Usage: node research/cluster-dispersion-horizons.js <csv> [bootstrap_reps]");
const rows=fs.readFileSync(file,"utf8").trim().split(/\r?\n/).slice(1).map(line=>{const c=line.split(",");return {date:c[0],v:c.slice(2).map(Number)}}).filter(x=>x.v.length===26&&x.v.every(n=>Number.isInteger(n)&&n>=0&&n<=99));
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length,dist=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
const q=(a,p)=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(p*(s.length-1))]};
function fit(v){const s=v.slice().sort((a,b)=>a-b),n=s.length;let best=Infinity,out=null;
 for(let r=0;r<n;r++){const u=Array.from({length:n},(_,k)=>s[(r+k)%n]+(k>=n-r?100:0));
  for(let k=2;k<=n-2;k++){const a=u.slice(0,k),b=u.slice(k),ma=mean(a),mb=mean(b),cost=a.reduce((z,x)=>z+(x-ma)**2,0)+b.reduce((z,x)=>z+(x-mb)**2,0);
   if(cost<best){best=cost;out=[a,b].map(g=>{const c=mean(g)%100,ds=g.map(x=>dist(x%100,c));return {values:g.map(x=>x%100),center:c,width:Math.sqrt(mean(ds.map(x=>x*x))),radius:Math.max(...ds)}})}
  }
 }
 return out.sort((a,b)=>a.width-b.width);
}
const clusters=rows.map(x=>fit(x.v)),base=[];
for(let t=1;t<rows.length-5;t++)for(let j=0;j<2;j++){const g=clusters[t][j],p=clusters[t-1][j];for(const num of new Set(g.values)){const z=g.radius?dist(num,g.center)/g.radius:0;base.push({t,date:rows[t].date,num,width:g.width,delta:g.width-p.width,position:z>=.5?"outer":"inner"})}}
const train=base.filter(x=>x.date<"2023-01-01"),holdBase=base.filter(x=>x.date>="2023-01-01");
const wc=[q(train.map(x=>x.width),.25),q(train.map(x=>x.width),.75)],dc=[q(train.map(x=>x.delta),.25),q(train.map(x=>x.delta),.75)];
for(const x of [...train,...holdBase]){x.widthBand=x.width<=wc[0]?"narrow":x.width>=wc[1]?"wide":"middle";x.changeBand=x.delta<=dc[0]?"contracting":x.delta>=dc[1]?"expanding":"middle";}
const features=[["widthBand","narrow","wide"],["changeBand","contracting","expanding"],["position","inner","outer"]];
function contrast(a,key,lo,hi){const m=new Map();for(const x of a){let z=m.get(x.num);if(!z){z={lo:[0,0],hi:[0,0]};m.set(x.num,z)}if(x[key]===lo){z.lo[0]++;z.lo[1]+=x.hit}if(x[key]===hi){z.hi[0]++;z.hi[1]+=x.hit}}const ds=[];for(const z of m.values())if(z.lo[0]>=10&&z.hi[0]>=10)ds.push(z.hi[1]/z.hi[0]-z.lo[1]/z.lo[0]);return ds.length?mean(ds):null;}
const days=[...new Set(holdBase.map(x=>x.date))].sort(),B=Array.from({length:5},(_,h)=>days.map(day=>holdBase.filter(x=>x.date===day).map(x=>({...x,hit:rows[x.t+h+1].v.includes(x.num)?1:0}))));
function rng(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}}
const random=rng(20261210),blockDays=30,boot=Array.from({length:5},()=>features.map(()=>[])),est=Array.from({length:5},()=>[]);
for(let h=0;h<5;h++){const data=B[h].flat();for(let j=0;j<features.length;j++){const [key,lo,hi]=features[j];est[h][j]=contrast(data,key,lo,hi)}}
for(let b=0;b<reps;b++){
 const sampled=[];let n=0;while(n<days.length){const start=Math.floor(random()*days.length);for(let j=0;j<blockDays&&n<days.length;j++,n++)sampled.push((start+j)%days.length)}
 for(let h=0;h<5;h++){const sample=sampled.flatMap(i=>B[h][i]);for(let j=0;j<features.length;j++){const [key,lo,hi]=features[j];boot[h][j].push(contrast(sample,key,lo,hi))}}
}
const results=[];
for(let h=0;h<5;h++)for(let j=0;j<features.length;j++){const a=boot[h][j].filter(Number.isFinite).sort((x,y)=>x-y);results.push({horizon:h+1,feature:features[j][0],highMinusLow:est[h][j],ci95:a.length?[a[Math.floor(.025*a.length)],a[Math.floor(.975*a.length)]]:null,validReplicates:a.length})}
console.log(JSON.stringify({source:{draws:rows.length,first:rows[0]?.date,last:rows.at(-1)?.date,blobSha:"6748aab81aa4ce41a4854cf308ee37e2197659cc"},split:"thresholds learned before 2023; chronological holdout 2023+",thresholds:{widthQ25:wc[0],widthQ75:wc[1],deltaWidthQ25:dc[0],deltaWidthQ75:dc[1]},holdoutOriginDays:days.length,bootstrap:{blockDays,repetitions:reps,seed:20261210},results,caution:"15 exploratory comparisons; individual CIs are not family-wise adjusted. Do not integrate a feature from this scan without a prespecified prospective replication."},null,2));
