#!/usr/bin/env node
// Cluster dispersion vs next-draw recurrence.
// Usage: node research/cluster-dispersion-recurrence.js path/to/xsmb-2-digits.csv [bootstrap_reps=1000]
// G1-G7 only (26 values); special prize excluded. Thresholds learned before 2023,
// then frozen for the 2023+ chronological holdout.
const fs = require("node:fs");
const file=process.argv[2], reps=Math.max(200,Number(process.argv[3]||1000));
if(!file) throw new Error("Usage: node research/cluster-dispersion-recurrence.js <csv> [bootstrap_reps]");
const rows=fs.readFileSync(file,"utf8").trim().split(/\r?\n/).slice(1).map(line=>{
  const c=line.split(","); return {date:c[0],values:c.slice(2).map(Number)};
}).filter(x=>x.values.length===26&&x.values.every(v=>Number.isInteger(v)&&v>=0&&v<=99));
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const distance=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
const quantile=(a,p)=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.floor(p*(s.length-1))];};

// Fit two contiguous circular segments by exhaustive cut and split search.
function fit(values){
  const s=values.slice().sort((a,b)=>a-b),n=s.length;let best=Infinity,result=null;
  for(let r=0;r<n;r++){
    const u=Array.from({length:n},(_,k)=>s[(r+k)%n]+(k>=n-r?100:0));
    for(let k=2;k<=n-2;k++){
      const groups=[u.slice(0,k),u.slice(k)],centers=groups.map(g=>mean(g)%100);
      const cost=groups.reduce((sum,g,j)=>sum+g.reduce((z,x)=>z+(x-mean(g))**2,0),0);
      if(cost<best){
        best=cost;
        result=groups.map((g,j)=>{
          const ds=g.map(x=>distance(x%100,centers[j]));
          return {values:g.map(x=>x%100),center:centers[j],
            width:Math.sqrt(mean(ds.map(d=>d*d))),maxRadius:Math.max(...ds)};
        });
      }
    }
  }
  return result.sort((a,b)=>a.width-b.width); // narrow/wide labels per draw
}
const clusters=rows.map(x=>fit(x.values)),obs=[];
for(let t=1;t<rows.length-1;t++){
  const next=new Set(rows[t+1].values);
  for(let j=0;j<2;j++){
    const g=clusters[t][j],prev=clusters[t-1][j];
    for(const num of new Set(g.values)){
      const normalized=g.maxRadius?distance(num,g.center)/g.maxRadius:0;
      obs.push({date:rows[t].date,num,width:g.width,deltaWidth:g.width-prev.width,
        position:normalized>=.5?"outer":"inner",hit:next.has(num)?1:0});
    }
  }
}
const train=obs.filter(x=>x.date<"2023-01-01"),hold=obs.filter(x=>x.date>="2023-01-01");
const widthCuts=[quantile(train.map(x=>x.width),.25),quantile(train.map(x=>x.width),.75)];
const changeCuts=[quantile(train.map(x=>x.deltaWidth),.25),quantile(train.map(x=>x.deltaWidth),.75)];
const widthBand=x=>x.width<=widthCuts[0]?"narrow":x.width>=widthCuts[1]?"wide":"middle";
const changeBand=x=>x.deltaWidth<=changeCuts[0]?"contracting":x.deltaWidth>=changeCuts[1]?"expanding":"middle";
function summarize(data,fn,labels){
  return Object.fromEntries(labels.map(label=>{
    const a=data.filter(x=>fn(x)===label);
    return [label,{n:a.length,hits:a.reduce((s,x)=>s+x.hit,0),hitRate:a.length?mean(a.map(x=>x.hit)):null}];
  }));
}
// Equal-weight per-number contrast reduces confounding by each number's baseline rate.
function perNumberContrast(data,key,low,high){
  const byNumber=new Map();
  for(const x of data){
    if(!byNumber.has(x.num))byNumber.set(x.num,{low:[0,0],high:[0,0]});
    const z=byNumber.get(x.num);
    if(x[key]===low){z.low[0]++;z.low[1]+=x.hit;}
    if(x[key]===high){z.high[0]++;z.high[1]+=x.hit;}
  }
  const diffs=[];
  for(const z of byNumber.values())if(z.low[0]>=10&&z.high[0]>=10)
    diffs.push(z.high[1]/z.high[0]-z.low[1]/z.low[0]);
  return {numbers:diffs.length,meanDifference:diffs.length?mean(diffs):null};
}
const holdBuckets=[...new Set(hold.map(x=>x.date))].sort().map(date=>hold.filter(x=>x.date===date));
const comparisons=[
  {key:"widthBand",low:"narrow",high:"wide"},
  {key:"changeBand",low:"contracting",high:"expanding"},
  {key:"position",low:"inner",high:"outer"}
];
for(const x of hold){x.widthBand=widthBand(x);x.changeBand=changeBand(x);}
const observed=Object.fromEntries(comparisons.map(c=>[c.key,perNumberContrast(hold,c.key,c.low,c.high)]));
function rng(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
const random=rng(20261209),blockDays=30,boot=Object.fromEntries(comparisons.map(c=>[c.key,[]]));
for(let b=0;b<reps;b++){
  const sample=[];let sampledDays=0;
  while(sampledDays<holdBuckets.length){
    const start=Math.floor(random()*holdBuckets.length);
    for(let j=0;j<blockDays&&sampledDays<holdBuckets.length;j++,sampledDays++)
      sample.push(...holdBuckets[(start+j)%holdBuckets.length]);
  }
  for(const c of comparisons)boot[c.key].push(perNumberContrast(sample,c.key,c.low,c.high).meanDifference);
}
const intervals={};
for(const c of comparisons){
  const a=boot[c.key].filter(Number.isFinite).sort((x,y)=>x-y);
  intervals[c.key]={...observed[c.key],blockBootstrap95CI:a.length?
    [a[Math.floor(.025*a.length)],a[Math.floor(.975*a.length)]]:null,validReplicates:a.length};
}
const result={
 source:{draws:rows.length,firstDate:rows[0]?.date,lastDate:rows.at(-1)?.date,positionsPerDraw:26,specialPrizeExcluded:true},
 split:{trainingBefore:"2023-01-01",holdoutFrom:"2023-01-01",trainingObservations:train.length,holdoutObservations:hold.length},
 thresholdsLearnedOnTraining:{widthQ25:widthCuts[0],widthQ75:widthCuts[1],deltaWidthQ25:changeCuts[0],deltaWidthQ75:changeCuts[1]},
 training:{byWidth:summarize(train,widthBand,["narrow","middle","wide"]),
   byWidthChange:summarize(train,changeBand,["contracting","middle","expanding"]),
   byPosition:summarize(train,x=>x.position,["inner","outer"])},
 holdout:{byWidth:summarize(hold,widthBand,["narrow","middle","wide"]),
   byWidthChange:summarize(hold,changeBand,["contracting","middle","expanding"]),
   byPosition:summarize(hold,x=>x.position,["inner","outer"])},
 holdoutPerNumberAdjustedContrast:intervals,
 bootstrap:{method:"circular moving-block bootstrap over chronological holdout days",blockDays,repetitions:reps,seed:20261209},
 interpretation:"Contrasts are high-category minus low-category hit rate, averaged equally across numbers with at least 10 observations in both categories. These are exploratory associations, not calibrated probabilities or causal effects."
};
console.log(JSON.stringify(result,null,2));
