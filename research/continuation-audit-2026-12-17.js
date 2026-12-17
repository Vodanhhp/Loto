#!/usr/bin/env node
// Reproducible continuation audit for LotoLab, 2026-12-17.
// Usage: node research/continuation-audit-2026-12-17.js path/to/xsmb-2-digits.csv
// G1-G7 only (26 positions); special prize excluded from all analyses.
const fs = require("node:fs");
const raw = fs.readFileSync(process.argv[2], "utf8");
const lines = raw.trim().split(/\r?\n/);
const header = lines.shift().split(",");
const rows = lines.map(line => { const c=line.split(","); return {date:c[0],v:c.slice(2).map(Number)}; })
  .filter(x=>x.v.length===26&&x.v.every(n=>Number.isInteger(n)&&n>=0&&n<=99));
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const dist=(a,b)=>{const z=Math.abs(a-b);return Math.min(z,100-z);};
const signed=(a,b)=>{const z=((b-a+150)%100)-50;return z===-50?50:z;};
function fit(v){
  const s=v.slice().sort((a,b)=>a-b),n=s.length;let best=Infinity,out=null;
  for(let r=0;r<n;r++){
    const u=Array.from({length:n},(_,k)=>s[(r+k)%n]+(k>=n-r?100:0)),p=[0],q=[0];
    for(const x of u){p.push(p.at(-1)+x);q.push(q.at(-1)+x*x);}
    for(let k=2;k<=n-2;k++){
      const a=p[k],b=p[n]-a,c=q[k]-a*a/k+q[n]-q[k]-b*b/(n-k);
      if(c<best){best=c;out=[p[k]/k%100,(p[n]-p[k])/(n-k)%100];}
    }
  }
  return out;
}
function corr(a,b){
  const ma=mean(a),mb=mean(b);let n=0,va=0,vb=0;
  for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;n+=x*y;va+=x*x;vb+=y*y;}
  return n/Math.sqrt(va*vb);
}
function rng(seed){return()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};}
const duplicateDates=rows.length-new Set(rows.map(x=>x.date)).size;
const gaps=rows.slice(1).filter((x,i)=>(Date.parse(x.date)-Date.parse(rows[i].date))/86400000>1).length;
const freqTop={};
for(const w of [30,60,120,365,730,1825,rows.length]){
  const counts=Array(100).fill(0);
  for(let t=Math.max(0,rows.length-w);t<rows.length;t++)for(const x of rows[t].v)counts[x]++;
  freqTop[w]=counts.map((count,number)=>({number,count})).sort((a,b)=>b.count-a.count||a.number-b.number).slice(0,15);
}
const centers=rows.map(x=>fit(x.v)),S=centers.map(c=>dist(c[0],c[1]));
const move=[[],[]];
for(let t=0;t<centers.length-1;t++)for(let j=0;j<2;j++)move[j].push(signed(centers[t][j],centers[t+1][j]));
const dS=S.slice(1).map((x,i)=>x-S[i]);
const acf={};for(let lag=1;lag<=10;lag++)acf[lag]=corr(dS.slice(lag),dS.slice(0,-lag));
const observedMotionCorr=corr(move[0],move[1]);
const shiftRng=rng(121217);let shiftExtreme=0;const shiftNull=[];
for(let b=0;b<2000;b++){const off=1+Math.floor(shiftRng()*(move[1].length-1)),z=move[1].slice(off).concat(move[1].slice(0,off)),r=corr(move[0],z);shiftNull.push(r);if(Math.abs(r)>=Math.abs(observedMotionCorr))shiftExtreme++;}
shiftNull.sort((a,b)=>a-b);
const blockNull={},blockRng=rng(778899);
for(const size of [7,14,30]){
  const blocks=[];for(let i=0;i<move[1].length;i+=size)blocks.push(move[1].slice(i,i+size));
  const sims=[];
  for(let b=0;b<500;b++){const ix=blocks.map((_,i)=>i);for(let i=ix.length-1;i>0;i--){const j=Math.floor(blockRng()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]];}sims.push(corr(move[0],ix.flatMap(i=>blocks[i]).slice(0,move[0].length)));}
  sims.sort((a,b)=>a-b);blockNull[size]={ci95:[sims[12],sims[487]],pTwoSided:(sims.filter(x=>Math.abs(x)>=Math.abs(observedMotionCorr)).length+1)/501,reps:500};
}
// Temporal holdout: t->t+1 displacement projected once to t+2; radius 5;
// compare with stationary centers at t+1 and exact coverage-based uniform expectation.
const score=(values,c)=>{let hits=0,coverage=0;for(let x=0;x<100;x++)if(c.some(z=>dist(x,z)<=5))coverage++;for(const x of values)if(c.some(z=>dist(x,z)<=5))hits++;return {hits,uniform:26*coverage/100};};
const evals=[];
for(let i=0;i<rows.length-2;i++){
  if(rows[i+2].date<"2017-01-01")continue;
  const delta=[signed(centers[i][0],centers[i+1][0]),signed(centers[i][1],centers[i+1][1])];
  const projected=centers[i+1].map((c,j)=>(c+delta[j]+100)%100);
  const p=score(rows[i+2].v,projected),s=score(rows[i+2].v,centers[i+1]);
  evals.push({diff:p.hits-s.hits,projected:p.hits,stationary:s.hits,uniform:p.uniform});
}
const diffs=evals.map(x=>x.diff),n=diffs.length,bootRng=rng(20261217),boot=[];
for(let b=0;b<5000;b++){let sum=0,count=0;while(count<n){const start=Math.floor(bootRng()*n);for(let j=0;j<30&&count<n;j++,count++)sum+=diffs[(start+j)%n];}boot.push(sum/n);}
boot.sort((a,b)=>a-b);
const prospective=[];
for(let i=0;i<rows.length-4;i++)if(rows[i].date>"2026-12-09")prospective.push({anchor:rows[i].date,target:rows[i+4].date});
console.log(JSON.stringify({
 source:{rows:rows.length,columns:header.length,first:rows[0].date,last:rows.at(-1).date,duplicateDates,calendarGaps:gaps},
 frequencyTop15:freqTop,
 cluster:{latestCenters:centers.at(-1),meanDistanceLast730:mean(S.slice(-730)),minDistanceLast730:Math.min(...S.slice(-730)),maxDistanceLast730:Math.max(...S.slice(-730)),acfDeltaS:acf,centerMovementCorrelation:observedMotionCorr,circularShift:{reps:2000,seed:121217,pTwoSided:(shiftExtreme+1)/2001,null95:[shiftNull[49],shiftNull[1949]]},blockPermutation:blockNull},
 holdoutProjection:{start:"2017-01-01",end:rows.at(-1).date,targets:n,meanProjectedHits:mean(evals.map(x=>x.projected)),meanStationaryHits:mean(evals.map(x=>x.stationary)),meanUniformExpectedHits:mean(evals.map(x=>x.uniform)),meanDifference:mean(diffs),better:diffs.filter(x=>x>0).length,worse:diffs.filter(x=>x<0).length,ties:diffs.filter(x=>x===0).length,blockBootstrap:{blockTargets:30,reps:5000,seed:20261217,ci95:[boot[Math.floor(.025*boot.length)],boot[Math.floor(.975*boot.length)]]}},
 prospectivePlus4:{eligibleAnchors:prospective.length,anchors:prospective,required:500,calibration:200,confirmation:300}
},null,2));
