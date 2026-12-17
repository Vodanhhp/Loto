#!/usr/bin/env node
// Stratified XSMB 2-digit frequency audit by prize tier and position.
// Usage: node research/stratified-prize-position-2026-12-17.js path/to/xsmb-2-digits.csv
"use strict";
const fs=require("node:fs");
const file=process.argv[2];
if(!file)throw new Error("Usage: node research/stratified-prize-position-2026-12-17.js <csv-file>");
const lines=fs.readFileSync(file,"utf8").trim().split(/\r?\n/);
const header=lines[0].split(",");
const names=header.slice(2);
const rows=lines.slice(1).map(line=>{const c=line.split(",");return {date:c[0],v:c.slice(2).map(Number)};})
 .filter(r=>r.v.length===26&&r.v.every(x=>Number.isInteger(x)&&x>=0&&x<100));
function gammaQ(a,x){
 const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.001208650973866179,-.000005395239384953];
 let y=a,t=a+5.5;t-=(a+.5)*Math.log(t);let s=1.000000000190015;for(let j=0;j<6;j++)s+=c[j]/++y;
 const gln=-t+Math.log(2.5066282746310005*s/a);
 if(x<a+1){let ap=a,sum=1/a,del=sum;for(let n=1;n<10000;n++){ap++;del*=x/ap;sum+=del;if(Math.abs(del)<Math.abs(sum)*1e-14)break;}return 1-sum*Math.exp(-x+a*Math.log(x)-gln);}
 let b=x+1-a,cc=1/1e-300,dd=1/b,h=dd;
 for(let i=1;i<10000;i++){let an=-i*(i-a);b+=2;dd=an*dd+b;if(Math.abs(dd)<1e-300)dd=1e-300;cc=b+an/cc;if(Math.abs(cc)<1e-300)cc=1e-300;dd=1/dd;const de=dd*cc;h*=de;if(Math.abs(de-1)<1e-14)break;}
 return Math.exp(-x+a*Math.log(x)-gln)*h;
}
function test(counts){const n=counts.reduce((a,b)=>a+b,0),e=n/100,chi=counts.reduce((s,x)=>s+(x-e)**2/e,0);return {n,chi2:chi,p:gammaQ(49.5,chi/2)};}
function holm(items){const s=items.map((x,i)=>({...x,i})).sort((a,b)=>a.p-b.p);let max=0;for(let j=0;j<s.length;j++){max=Math.max(max,(s.length-j)*s[j].p);s[j].holm=Math.min(1,max);}return s.sort((a,b)=>a.i-b.i).map(x=>x.holm);}
const tiers=["prize1","prize2","prize3","prize4","prize5","prize6","prize7"].map(t=>({tier:t,idx:names.map((n,i)=>n===t||n.startsWith(t+"_")?i:-1).filter(i=>i>=0)}));
function tierTests(selected){const items=tiers.map(t=>{const c=Array(100).fill(0);for(const r of selected)for(const j of t.idx)c[r.v[j]]++;return {tier:t.tier,positions:t.idx.length,...test(c)};});const adj=holm(items);return items.map((x,i)=>({...x,holm:adj[i]}));}
const allTier=tierTests(rows);
const pre=tierTests(rows.filter(r=>r.date<"2023-01-01"));
const post=tierTests(rows.filter(r=>r.date>="2023-01-01"));
const pos=names.map((name,j)=>{const c=Array(100).fill(0);for(const r of rows)c[r.v[j]]++;return {position:name,...test(c),top3:c.map((n,k)=>({number:String(k).padStart(2,"0"),count:n})).sort((a,b)=>b.count-a.count||a.number.localeCompare(b.number)).slice(0,3)};});
const posAdj=holm(pos);
for(let i=0;i<pos.length;i++)pos[i].holm=posAdj[i];
const windows=[{name:"all",rows},{name:"pre2023",rows:rows.filter(r=>r.date<"2023-01-01")},{name:"2023plus",rows:rows.filter(r=>r.date>="2023-01-01")},{name:"recent365",rows:rows.slice(-365)},{name:"previous3650",rows:rows.slice(-4015,-365)}];
const topByWindow=windows.map(w=>({window:w.name,tiers:tierTests(w.rows).map(x=>({tier:x.tier,holm:x.holm,p:x.p}))}));
console.log(JSON.stringify({source:{validDraws:rows.length,firstDate:rows[0]?.date,lastDate:rows.at(-1)?.date,positions:names},tierUniformity:{all:allTier,pre2023:pre,2023plus:post},positionUniformity:pos,windowSensitivity:topByWindow,limitations:"Nominal Pearson chi-square assumes independent categorical observations. Positions within a draw may be dependent; p-values are screening diagnostics, not causal effects or prediction evidence. Holm correction is applied separately to the 7 tier tests and 26 position tests. Temporal replication is reported separately; no prospective forecast is tested."},null,2));
