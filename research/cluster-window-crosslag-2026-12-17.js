#!/usr/bin/env node
// LotoLab pooled-window and cross-lag center-motion audit.
// Usage: node research/cluster-window-crosslag-2026-12-17.js path/to/xsmb-2-digits.csv
// Uses 26 G1-G7 values per draw; excludes the special prize.
const fs = require("node:fs");
const lines = fs.readFileSync(process.argv[2], "utf8").trim().split(/\r?\n/);
const header = lines.shift().split(",");
if (header.length !== 28) throw new Error("Expected 28 CSV columns");
const draws = lines.map(line => { const c=line.split(","); return {date:c[0],values:c.slice(2).map(Number)}; })
  .filter(d=>d.values.length===26&&d.values.every(x=>Number.isInteger(x)&&x>=0&&x<=99));
const distance=(a,b)=>{const d=Math.abs(a-b);return Math.min(d,100-d);};
function fit(values){
  const hist=Array(100).fill(0);for(const x of values)hist[x]++;
  const n=values.length;let best=Infinity,out=null;
  for(let r=0;r<100;r++){
    const N=[0],S=[0],Q=[0];
    for(let k=0;k<100;k++){const x=r+k,c=hist[x%100];N.push(N[k]+c);S.push(S[k]+x*c);Q.push(Q[k]+x*x*c);}
    for(let cut=1;cut<100;cut++){
      const n1=N[cut],n2=N[100]-n1;if(n1<2||n2<2)continue;
      const s1=S[cut],s2=S[100]-s1;
      const cost=Q[cut]-s1*s1/n1+Q[100]-Q[cut]-s2*s2/n2;
      if(cost<best){best=cost;out=[s1/n1%100,s2/n2%100];}
    }
  }
  return out;
}
function align(a,b){const direct=distance(a[0],b[0])+distance(a[1],b[1]),swap=distance(a[0],b[1])+distance(a[1],b[0]);return swap<direct?[b[1],b[0]]:b;}
function corr(a,b){
  const ma=a.reduce((s,x)=>s+x,0)/a.length,mb=b.reduce((s,x)=>s+x,0)/b.length;
  let num=0,va=0,vb=0;for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;num+=x*y;va+=x*x;vb+=y*y;}
  return num/Math.sqrt(va*vb);
}
const windows=[7,14,30,60,120,365,730,1825,3650,draws.length],pooled={};
for(const w of windows){const c=fit(draws.slice(-w).flatMap(d=>d.values));pooled[w]={centers:c,separation:distance(c[0],c[1])};}
const centers=draws.map(d=>fit(d.values)),aligned=[centers[0]];
for(let i=1;i<centers.length;i++)aligned.push(align(aligned[i-1],centers[i]));
const moves=[[],[]];
for(let i=0;i<aligned.length-1;i++)for(let j=0;j<2;j++){let x=((aligned[i+1][j]-aligned[i][j]+150)%100)-50;if(x===-50)x=50;moves[j].push(x);}
const crossLag={};
for(let lag=-10;lag<=10;lag++){
  const a=lag>=0?moves[0].slice(0,moves[0].length-lag):moves[0].slice(-lag);
  const b=lag>=0?moves[1].slice(lag):moves[1].slice(0,moves[1].length+lag);
  crossLag[lag]={r:corr(a,b),n:a.length};
}
console.log(JSON.stringify({rows:draws.length,firstDate:draws[0].date,lastDate:draws.at(-1).date,pooledWindows,crossLag},null,2));
