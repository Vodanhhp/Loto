#!/usr/bin/env node
"use strict";
// LotoLab 2026-12-19 snapshot audit. Run: node research/session-2026-12-19-100-rounds.js xsmb-2-digits.csv
const fs=require("node:fs");
const file=process.argv[2];
if(!file) throw Error("Pass the exact xsmb-2-digits.csv snapshot as argv[2]");
const raw=fs.readFileSync(file,"utf8"), lines=raw.trim().split(/\r?\n/), header=lines[0].split(",");
const rows=lines.slice(1).map(x=>x.split(","));
const expected={rows:7648,columns:28,last:"2026-12-18"};
if(rows.length!==expected.rows||header.length!==expected.columns||rows.at(-1)[0]!==expected.last) throw Error("Snapshot mismatch; do not silently update expected values.");
const bad=rows.filter(r=>r.length!==28||r.slice(2).some(x=>!/^\d{1,2}$/.test(x)||+x>99));
const dates=rows.map(r=>r[0]), unique=new Set(dates);
const gaps=[];for(let i=1;i<dates.length;i++){const d=(Date.parse(dates[i]+"T00:00:00Z")-Date.parse(dates[i-1]+"T00:00:00Z"))/86400000;if(d>1)gaps.push([dates[i-1],dates[i]]);}
const v=rows.map(r=>r.slice(2).map(Number));
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length,sd=a=>Math.sqrt(mean(a.map(x=>(x-mean(a))**2)));
const freq=a=>{const c=Array(100).fill(0);for(const r of a)for(const x of r)c[x]++;return c;};
const windows=[30,60,120,365,730,1825,rows.length];
const baseline=windows.map(w=>{const c=freq(v.slice(-w));return {window:w,total:c.reduce((a,b)=>a+b,0),top10:Array.from({length:100},(_,i)=>i).sort((a,b)=>c[b]-c[a]||a-b).slice(0,10)};});
const dist=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
function fit(a){const s=a.slice().sort((x,y)=>x-y),n=s.length;let best=null;for(let rot=0;rot<n;rot++){const u=Array.from({length:n},(_,k)=>s[(rot+k)%n]+(k>=n-rot?100:0)),sm=[0],sq=[0];for(const x of u){sm.push(sm.at(-1)+x);sq.push(sq.at(-1)+x*x);}const cost=(i,j)=>{const k=j-i,t=sm[j]-sm[i];return sq[j]-sq[i]-t*t/k;};for(let cut=2;cut<=n-2;cut++){const z=cost(0,cut)+cost(cut,n);if(!best||z<best.cost)best={cost:z,c:[sm[cut]/cut%100,(sm[n]-sm[cut])/(n-cut)%100],groups:[u.slice(0,cut).map(x=>x%100),u.slice(cut).map(x=>x%100)]};}}return best;}
const signed=(a,b)=>{const z=((b-a+150)%100)-50;return z===-50?50:z;};
const centers=[],shapes=[];for(const row of v){const f=fit(row);let c=f.c;if(centers.length){const p=centers.at(-1);if(dist(p[0],c[0])+dist(p[1],c[1])>dist(p[0],c[1])+dist(p[1],c[0]))c=[c[1],c[0]];}centers.push(c);const rs=c.map((x,j)=>Math.sqrt(mean(f.groups[j].map(y=>dist(y,x)**2)))).sort((a,b)=>a-b);shapes.push({S:dist(c[0],c[1]),r1:rs[0],r2:rs[1],imb:Math.abs(f.groups[0].length-f.groups[1].length)/26});}
const dx=[],dy=[];for(let i=1;i<centers.length;i++){dx.push(signed(centers[i-1][0],centers[i][0]));dy.push(signed(centers[i-1][1],centers[i][1]));}
const corr=(a,b)=>{const ma=mean(a),mb=mean(b);return mean(a.map((x,i)=>(x-ma)*(b[i]-mb)))/(sd(a)*sd(b));};
const lag=[];for(let k=0;k<=10;k++)lag.push({lag:k,r:corr(dx.slice(0,dx.length-k||undefined),dy.slice(k))});
const deltaS=shapes.slice(1).map((x,i)=>x.S-shapes[i].S);
const wf=[];for(const w of [30,60,120,365,730,1825]){const hits=[];for(let i=rows.length-365;i<rows.length;i++){const c=freq(v.slice(i-w,i)),top=Array.from({length:100},(_,x)=>x).sort((a,b)=>c[b]-c[a]||a-b).slice(0,10),set=new Set(top);hits.push(v[i].filter(x=>set.has(x)).length);}wf.push({window:w,n:hits.length,meanHits:mean(hits),sd:sd(hits),aboveUniform:mean(hits)-2.6});}
const groups=[[2],[3,4],[5,6,7,8,9,10],[11,12,13,14],[15,16,17,18,19,20],[21,22,23],[24,25,26,27]];
const chi=a=>{const n=a.reduce((x,y)=>x+y,0),e=n/100;return a.reduce((s,x)=>s+(x-e)**2/e,0);};
const tiers=groups.map((g,i)=>{const a=Array(100).fill(0);for(const row of rows)for(const j of g)a[+row[j]]++;return {tier:i+1,n:a.reduce((x,y)=>x+y,0),chi2:chi(a)};});
console.log(JSON.stringify({snapshot:{rows:rows.length,columns:header.length,first:dates[0],last:dates.at(-1),badRows:bad.length,duplicateDates:rows.length-unique.size,calendarGaps:gaps.length},baseline,clusters:{lastCenters:centers.at(-1),meanS:mean(shapes.map(x=>x.S)),sdS:sd(shapes.map(x=>x.S)),meanRadiusSmall:mean(shapes.map(x=>x.r1)),meanRadiusLarge:mean(shapes.map(x=>x.r2)),meanImbalance:mean(shapes.map(x=>x.imb)),meanDeltaS:mean(deltaS),acfDeltaS1:corr(deltaS.slice(0,-1),deltaS.slice(1)),movementLagCorrelation:lag},tiers,walkForwardTop10:wf},null,2));
