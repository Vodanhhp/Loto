#!/usr/bin/env node
"use strict";
// Global max-statistic screening for the 7 prize-tier and 26 position Pearson tests.
// Usage: node research/maxT-stratified-null-2026-12-18.js path/to/xsmb-2-digits.csv
const fs=require("node:fs");
const lines=fs.readFileSync(process.argv[2],"utf8").trim().split(/\r?\n/);
const h=lines[0].split(","), rows=lines.slice(1).map(x=>x.split(","));
if(rows.length!==7647||h.length!==28) throw new Error("Unexpected snapshot: expected 7,647 rows and 28 columns.");
const groups=[[2],[3,4],[5,6,7,8,9,10],[11,12,13,14],[15,16,17,18,19,20],[21,22,23],[24,25,26,27]];
function pearson(a){const c=Array(100).fill(0);for(const v of a)c[+v]++;const e=a.length/100;return c.reduce((s,n)=>s+(n-e)**2/e,0);}
const tests=[];
for(let g=0;g<7;g++){const a=[];for(const r of rows)for(const j of groups[g])a.push(r[j]);tests.push({name:"G"+(g+1),n:a.length,chi2:pearson(a)});}
for(let j=2;j<28;j++){const a=rows.map(r=>r[j]);tests.push({name:h[j],n:a.length,chi2:pearson(a)});}
let seed=20261218;const u=()=>{seed=(1664525*seed+1013904223)>>>0;return (seed+1)/4294967297;};
function normal(){return Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u());}
const reps=3000,maxima=[];
for(let b=0;b<reps;b++){let m=0;for(let k=0;k<33;k++){let q=0;for(let j=0;j<99;j++){const z=normal();q+=z*z;}if(q>m)m=q;}maxima.push(m);}
maxima.sort((a,b)=>a-b);
const observedMax=Math.max(...tests.map(x=>x.chi2)), exceed=maxima.filter(x=>x>=observedMax).length;
console.log(JSON.stringify({snapshot:{rows:rows.length,first:rows[0][0],last:rows.at(-1)[0],columns:h.length},tests,globalMaxT:{tests:33,df:99,reps,seed:20261218,observedMax,exceed,pMonteCarlo:(exceed+1)/(reps+1),nullQ95:maxima[Math.floor(.95*reps)],nullQ99:maxima[Math.floor(.99*reps)]},caveat:"Asymptotic independent chi-square draws approximate the familywise maximum. This is not a row-level permutation, does not preserve within-draw dependence, and is only a screening correction. No predictive claim."},null,2));
