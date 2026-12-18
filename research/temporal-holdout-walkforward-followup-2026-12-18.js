#!/usr/bin/env node
"use strict";
// Reproducible follow-up: temporal center-motion holdout + top-10 walk-forward block bootstrap.
// Usage: node research/temporal-holdout-walkforward-followup-2026-12-18.js path/to/xsmb-2-digits.csv
const fs=require("node:fs");
const rows=fs.readFileSync(process.argv[2],"utf8").trim().split(/\r?\n/).slice(1).map(line=>{const c=line.split(",");return {date:c[0],v:c.slice(2).map(Number)};});
if(rows.length!==7647||rows.some(r=>r.v.length!==26||r.v.some(x=>!Number.isInteger(x)||x<0||x>99)))throw Error("Unexpected or invalid CSV snapshot; update the locked snapshot before running.");
const dist=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
const signed=(a,b)=>{const z=((b-a+150)%100)-50;return z===-50?50:z;};
function fit(v){const s=v.slice().sort((a,b)=>a-b),n=s.length;let best=null;
 for(let rot=0;rot<n;rot++){const u=Array.from({length:n},(_,k)=>s[(rot+k)%n]+(k>=n-rot?100:0)),sm=[0],sq=[0];for(const x of u){sm.push(sm.at(-1)+x);sq.push(sq.at(-1)+x*x);}
 const cost=(a,b)=>{const k=b-a,t=sm[b]-sm[a];return sq[b]-sq[a]-t*t/k;};
 for(let cut=2;cut<=n-2;cut++){const z=cost(0,cut)+cost(cut,n);if(!best||z<best.cost)best={cost:z,c:[sm[cut]/cut%100,(sm[n]-sm[cut])/(n-cut)%100]};}}
 return best.c;}
function align(a,b){return dist(a[0],b[0])+dist(a[1],b[1])<=dist(a[0],b[1])+dist(a[1],b[0])?b:[b[1],b[0]];}
function score(v,c,r=5){let coverage=0,hits=0;for(let x=0;x<100;x++)if(c.some(y=>dist(x,y)<=r))coverage++;for(const x of v)if(c.some(y=>dist(x,y)<=r))hits++;return {hits,uniform:26*coverage/100,coverage};}
const centers=[];for(let i=0;i<rows.length;i++){const c=fit(rows[i].v);centers.push(i?align(centers[i-1],c):c);}
const hold=[];for(let i=0;i<rows.length-2;i++){if(rows[i+2].date<"2017-01-01")continue;const delta=centers[i].map((x,j)=>signed(x,centers[i+1][j]));const projected=centers[i+1].map((x,j)=>(x+delta[j]+100)%100);const p=score(rows[i+2].v,projected),s=score(rows[i+2].v,centers[i+1]);hold.push({date:rows[i+2].date,diff:p.hits-s.hits,p:p.hits,s:s.hits,u:p.uniform});}
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
function blockCI(values,seed0){let seed=seed0;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};const reps=10000,L=30,out=new Array(reps);for(let b=0;b<reps;b++){let sum=0,n=0;while(n<values.length){const st=Math.floor(rand()*values.length);for(let j=0;j<L&&n<values.length;j++,n++)sum+=values[(st+j)%values.length];}out[b]=sum/values.length;}out.sort((a,b)=>a-b);return [out[250],out[9749]];}
const holdDiff=hold.map(x=>x.diff);
const wf=[];for(const w of [30,60,120,365,730,1825]){const dif=[];for(let i=rows.length-365;i<rows.length;i++){const c=Array(100).fill(0);for(let j=i-w;j<i;j++)for(const x of rows[j].v)c[x]++;const top=Array.from({length:100},(_,x)=>x).sort((a,b)=>c[b]-c[a]||a-b).slice(0,10),set=new Set(top);let hits=0;for(const x of rows[i].v)if(set.has(x))hits++;dif.push(hits-2.6);}wf.push({window:w,meanHits:2.6+mean(dif),delta:mean(dif),ci95:blockCI(dif,20261218+w),positive:dif.filter(x=>x>0).length,negative:dif.filter(x=>x<0).length});}
console.log(JSON.stringify({snapshot:{draws:rows.length,first:rows[0].date,last:rows.at(-1).date},centerMotionHoldout:{split:"2017-01-01",n:hold.length,meanProjected:mean(hold.map(x=>x.p)),meanStationary:mean(hold.map(x=>x.s)),meanUniform:mean(hold.map(x=>x.u)),meanDifference:mean(holdDiff),blockBootstrap95:blockCI(holdDiff,20261206),better:holdDiff.filter(x=>x>0).length,worse:holdDiff.filter(x=>x<0).length,ties:holdDiff.filter(x=>x===0).length},top10WalkForward365:wf,limitations:"Retrospective holdout, not a prospective randomized trial; block bootstrap quantifies paired temporal uncertainty but does not correct prior model-family selection. Top-10 scores are hit counts, not calibrated probabilities."},null,2));
