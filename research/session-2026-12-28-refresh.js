#!/usr/bin/env node
// Reproducible LotoLab audit/baseline/walk-forward refresh for 2026-12-28.
// Usage: node research/session-2026-12-28-refresh.js data/xsmb-2-digits.csv
// No model weights, production data, or UI are changed.
const fs=require("node:fs"),crypto=require("node:crypto");
const raw=fs.readFileSync(process.argv[2],"utf8");
const lines=raw.trimEnd().split(/\r?\n/),header=lines.shift().split(",");
const ix=Object.fromEntries(header.map((v,i)=>[v,i]));
const keys=header.filter(v=>/^prize[1-7]/.test(v));
if(header.length!==28||keys.length!==26)throw Error("Unexpected CSV schema");
const rows=lines.map((line,i)=>{const c=line.split(",");if(c.length!==28)throw Error("Bad column count at line "+(i+2));return {line:i+2,date:c[ix.date],v:[Number(c[ix.special]),...keys.map(k=>Number(c[ix[k]]))]};});
for(let i=0;i<rows.length;i++){const r=rows[i];if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||r.v.length!==27||r.v.some(v=>!Number.isInteger(v)||v<0||v>99))throw Error("Invalid row "+r.line);if(i&&r.date<=rows[i-1].date)throw Error("Duplicate/unordered date "+r.line);}
const freq=a=>{const f=Array(100).fill(0);for(const r of a)for(const v of new Set(r.v))f[v]++;return f;};
const top=a=>freq(a).map((n,v)=>({n,v})).sort((x,y)=>y.n-x.n||x.v-y.v).slice(0,10).map(x=>x.v);
const windows=[30,60,120,365,730,1825,rows.length];
const tops=windows.map(w=>({window:w,top10:top(rows.slice(-w))}));
const overlap=tops.slice(0,-1).map((x,i)=>{const n=x.top10.filter(v=>tops[i+1].top10.includes(v)).length;return {windows:[x.window,tops[i+1].window],intersection:n,jaccard:n/(20-n)};});
const baseline=10*(1-Math.pow(.99,27)),start=rows.length-1000,walk={};
for(const w of [30,60,120,365,730,1825,"all"]){let sum=0;for(let t=start;t<rows.length;t++){const candidates=new Set(top(rows.slice(Math.max(0,t-(w==="all"?t:w)),t)));sum+=Array.from(new Set(rows[t].v)).filter(v=>candidates.has(v)).length;}walk[w]=sum/1000;}
const gaps=[];for(let i=1;i<rows.length;i++){const d=(Date.parse(rows[i].date+"T00:00:00Z")-Date.parse(rows[i-1].date+"T00:00:00Z"))/86400000;if(d>1)gaps.push(d-1);}
const blob=crypto.createHash("sha1").update("blob "+Buffer.byteLength(raw)+"\0").update(raw).digest("hex");
console.log(JSON.stringify({blob,bytes:Buffer.byteLength(raw),rows:rows.length,first:rows[0].date,last:rows.at(-1).date,columns:header.length,prizePositions:keys.length,invalidRows:0,duplicateDates:0,gapIntervals:gaps.length,missingCalendarDays:gaps.reduce((a,b)=>a+b,0),baseline,top10:tops,overlap,walkForward:{from:rows[start].date,to:rows.at(-1).date,n:1000,results:walk}},null,2));
