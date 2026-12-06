#!/usr/bin/env node
// LotoLab: temporal holdout test for projecting the motion of two circular centers.
// Usage: node research/temporal-holdout-center-motion.js path/to/xsmb-2-digits.csv [bootstrap-reps=10000]
// Protocol fixed for this diagnostic: train/development ends 2016-12-31;
// temporal holdout starts 2017-01-01; predict t+2 from the observed t->t+1
// center displacement; compare with stationary centers at t+1 and uniform coverage.
const fs=require("node:fs");
const file=process.argv[2];
if(!file)throw new Error("Usage: node research/temporal-holdout-center-motion.js <csv-file> [bootstrap-reps]");
const reps=Math.max(1000,Number(process.argv[3]||10000));
const rows=fs.readFileSync(file,"utf8").trim().split(/\r?\n/).slice(1).map(line=>{
  const c=line.split(",");
  return {date:c[0],values:c.slice(2).map(Number)};
}).filter(x=>x.values.length===26&&x.values.every(Number.isInteger)&&x.values.every(v=>v>=0&&v<=99));
const splitDate="2017-01-01";
const distance=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
const signedShift=(a,b)=>{const d=((b-a+150)%100)-50;return d===-50?50:d;};
function fitTwoCircularClusters(values){
  const sorted=values.slice().sort((a,b)=>a-b),n=sorted.length;let best=null;
  for(let rotation=0;rotation<n;rotation++){
    const u=Array.from({length:n},(_,k)=>sorted[(rotation+k)%n]+(k>=n-rotation?100:0));
    const sum=[0],sumSq=[0];
    for(const x of u){sum.push(sum.at(-1)+x);sumSq.push(sumSq.at(-1)+x*x);}
    const sse=(a,b)=>{const count=b-a,total=sum[b]-sum[a];return sumSq[b]-sumSq[a]-total*total/count;};
    for(let cut=2;cut<=n-2;cut++){
      const cost=sse(0,cut)+sse(cut,n);
      if(!best||cost<best.cost)best={cost,centers:[sum[cut]/cut%100,(sum[n]-sum[cut])/(n-cut)%100]};
    }
  }
  return best.centers;
}
function align(previous,next){
  const direct=distance(previous[0],next[0])+distance(previous[1],next[1]);
  const swapped=distance(previous[0],next[1])+distance(previous[1],next[0]);
  return swapped<direct?[next[1],next[0]]:next;
}
function score(values,centers){
  const covered=new Uint8Array(100);
  for(let x=0;x<100;x++)if(centers.some(c=>distance(x,c)<=5))covered[x]=1;
  let hits=0,coverage=0;
  for(const x of values)hits+=covered[x];
  for(const x of covered)coverage+=x;
  return {hits,uniformExpected:26*coverage/100,coveragePct:coverage};
}
const raw=rows.map(x=>fitTwoCircularClusters(x.values));
const centers=[raw[0]];
for(let i=1;i<raw.length;i++)centers.push(align(centers[i-1],raw[i]));
const firstHoldout=rows.findIndex(x=>x.date>=splitDate);
const evaluations=[];
for(let i=0;i<rows.length-2;i++){
  const target=i+2;
  if(rows[target].date<splitDate)continue;
  const delta=[signedShift(centers[i][0],centers[i+1][0]),signedShift(centers[i][1],centers[i+1][1])];
  const projected=[(centers[i+1][0]+delta[0]+100)%100,(centers[i+1][1]+delta[1]+100)%100];
  const p=score(rows[target].values,projected);
  const s=score(rows[target].values,centers[i+1]);
  evaluations.push({date:rows[target].date,projected:p.hits,stationary:s.hits,uniformExpected:p.uniformExpected,projectedCoveragePct:p.coveragePct});
}
const mean=a=>a.reduce((sum,x)=>sum+x,0)/a.length;
const differences=evaluations.map(x=>x.projected-x.stationary);
let seed=20261206;
const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
const boot=[];
const blockLength=30;
for(let b=0;b<reps;b++){
  let total=0,count=0;
  while(count<differences.length){
    const start=Math.floor(random()*differences.length);
    for(let j=0;j<blockLength&&count<differences.length;j++,count++)total+=differences[(start+j)%differences.length];
  }
  boot.push(total/differences.length);
}
boot.sort((a,b)=>a-b);
const positive=differences.filter(x=>x>0).length;
const negative=differences.filter(x=>x<0).length;
const ties=differences.length-positive-negative;
const result={
  source:{draws:rows.length,firstDate:rows[0]?.date,lastDate:rows.at(-1)?.date,positionsPerDraw:26,specialPrizeExcluded:true},
  split:{developmentStart:rows[0]?.date,developmentEnd:rows[firstHoldout-1]?.date,holdoutStart:rows[firstHoldout]?.date,holdoutEnd:rows.at(-1)?.date,holdoutTargets:evaluations.length,firstTarget:evaluations[0]?.date,lastTarget:evaluations.at(-1)?.date},
  lockedProtocol:{clusterMethod:"two contiguous circular segments; minimum within-segment SSE; at least 2 values per segment",labelMatching:"minimum total circular distance",prediction:"repeat the previous one-step signed center displacement once",radius:5,score:"count among 26 G1-G7 positions within circular distance 5 of either projected center",baseline:"stationary centers at t+1",randomBaseline:"26 independent uniform positions; expected hits from the exact projected coverage on each target day",bootstrap:"30-target circular moving-block bootstrap of paired projected-minus-stationary hit counts",bootstrapReplicates:reps},
  holdout:{meanProjectedHits:mean(evaluations.map(x=>x.projected)),meanStationaryHits:mean(evaluations.map(x=>x.stationary)),meanUniformExpectedHits:mean(evaluations.map(x=>x.uniformExpected)),meanProjectedMinusStationary:mean(differences),blockBootstrap95:[boot[Math.floor(reps*.025)],boot[Math.floor(reps*.975)]],projectedBetterDays:positive,projectedWorseDays:negative,ties,n:evaluations.length},
  caveat:"Temporal holdout is retrospective. The method family and analysis idea were explored before this split was formalized, so this is not a fully preregistered prospective trial. Treat the result as a temporal validation diagnostic, not evidence of a usable lottery prediction edge.",
  evaluations
};
console.log(JSON.stringify(result,null,2));
