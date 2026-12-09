#!/usr/bin/env node
// Cluster dispersion vs next-draw recurrence; exploratory, no model integration.
// Usage: node research/cluster-dispersion-recurrence.js path/to/xsmb-2-digits.csv
// Uses G1-G7 (26 positions), excludes special prize. Thresholds are learned
// only before 2023; 2023+ is a chronological holdout.
const fs = require("node:fs");
const file = process.argv[2];
if (!file) throw new Error("Usage: node research/cluster-dispersion-recurrence.js <csv>");
const rows = fs.readFileSync(file,"utf8").trim().split(/\r?\n/).slice(1).map(line=>{
  const c=line.split(",");
  return {date:c[0], values:c.slice(2).map(Number)};
}).filter(x=>x.values.length===26&&x.values.every(v=>Number.isInteger(v)&&v>=0&&v<=99));
const dist=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const quantile=(a,q)=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(q*(s.length-1)))];};

// Find the optimal circular cut and two contiguous segments, minimum 2 values each.
function fit(values){
  const s=values.slice().sort((a,b)=>a-b),n=s.length;
  let best=Infinity,result=null;
  for(let r=0;r<n;r++){
    const u=Array.from({length:n},(_,k)=>s[(r+k)%n]+(k>=n-r?100:0));
    const sum=[0],sq=[0];
    for(const x of u){sum.push(sum.at(-1)+x);sq.push(sq.at(-1)+x*x);}
    for(let k=2;k<=n-2;k++){
      const groups=[u.slice(0,k),u.slice(k)];
      const centers=groups.map(g=>mean(g)%100);
      const cost=groups.reduce((z,g,j)=>z+g.reduce((a,x)=>a+(x-(j===0?mean(groups[0]):mean(groups[1])))**2,0),0);
      if(cost<best){
        best=cost;
        result=groups.map((g,j)=>{
          const c=centers[j],ds=g.map(x=>dist(x%100,c));
          return {values:g.map(x=>x%100),center:c,width:Math.sqrt(mean(ds.map(d=>d*d))),maxRadius:Math.max(...ds)};
        });
      }
    }
  }
  return result.sort((a,b)=>a.width-b.width);
}
const days=rows.map(x=>fit(x.values));
const observations=[];
for(let t=1;t<rows.length-1;t++){
  const next=new Set(rows[t+1].values);
  for(let c=0;c<2;c++){
    const g=days[t][c],prev=days[t-1][c];
    for(const n of new Set(g.values)){
      const radius=dist(n,g.center), normalized=g.maxRadius?radius/g.maxRadius:0;
      observations.push({
        date:rows[t].date,cluster:c,width:g.width,deltaWidth:g.width-prev.width,
        normalizedRadius:normalized,edge:normalized>=0.5? "outer":"inner",
        hit:next.has(n)?1:0,period:rows[t].date<"2023-01-01"?"train":"holdout"
      });
    }
  }
}
const train=observations.filter(x=>x.period==="train");
const hold=observations.filter(x=>x.period==="holdout");
const widthCuts=[quantile(train.map(x=>x.width),.25),quantile(train.map(x=>x.width),.75)];
const changeCuts=[quantile(train.map(x=>x.deltaWidth),.25),quantile(train.map(x=>x.deltaWidth),.75)];
function widthBand(x){return x<=widthCuts[0]?"narrow":x>=widthCuts[1]?"wide":"middle";}
function changeBand(x){return x<=changeCuts[0]?"contracting":x>=changeCuts[1]?"expanding":"stable";}
function summarize(data,key,labels){
  return Object.fromEntries(labels.map(label=>{
    const a=data.filter(x=>key(x)===label);
    return [label,{candidateObservations:a.length,hitRate:a.length?mean(a.map(x=>x.hit)):null,hitCount:a.reduce((s,x)=>s+x.hit,0)}];
  }));
}
const labels=["narrow","middle","wide"],changes=["contracting","stable","expanding"];
const result={
 source:{draws:rows.length,firstDate:rows[0]?.date,lastDate:rows.at(-1)?.date,positionsPerDraw:26,specialPrizeExcluded:true},
 method:"two contiguous circular segments minimizing within-segment SSE; per-cluster RMS circular distance to center as width; next-draw hit means number appears at least once among 26 G1-G7 values",
 split:"thresholds learned on dates before 2023-01-01; chronological holdout starts 2023-01-01",
 trainingThresholds:{widthQ25:widthCuts[0],widthQ75:widthCuts[1],deltaWidthQ25:changeCuts[0],deltaWidthQ75:changeCuts[1]},
 train:{n:train.length,byWidth:summarize(train,widthBand,labels),byWidthChange:summarize(train,changeBand,changes),byPosition:summarize(train,x=>x.edge,["inner","outer"])},
 holdout:{n:hold.length,byWidth:summarize(hold,widthBand,labels),byWidthChange:summarize(hold,changeBand,changes),byPosition:summarize(hold,x=>x.edge,["inner","outer"])},
 caveats:"Descriptive candidate-level rates are dependent within draw and across numbers/days. This script does not compute inferential p-values or establish predictive value. Follow with date-block resampling and compare against frequency-aware baselines before any model change."
};
console.log(JSON.stringify(result,null,2));
