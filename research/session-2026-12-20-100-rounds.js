#!/usr/bin/env node
"use strict";
// LotoLab 2026-12-20 reproducible snapshot audit + baseline + stratified diagnostics + WF bootstrap.
// Usage: node research/session-2026-12-20-100-rounds.js path/to/xsmb-2-digits.csv
const fs=require("node:fs"),crypto=require("node:crypto");
const file=process.argv[2]; if(!file) throw Error("Pass the exact CSV snapshot path.");
const raw=fs.readFileSync(file,"utf8").replace(/^\\uFEFF/,"").trim();
const lines=raw.split(/\\r?\\n/),header=lines[0].split(",");
const rows=lines.slice(1).map(s=>s.split(","));
const expected=["date","special","prize1","prize2_1","prize2_2","prize3_1","prize3_2","prize3_3","prize3_4","prize3_5","prize3_6","prize4_1","prize4_2","prize4_3","prize4_4","prize5_1","prize5_2","prize5_3","prize5_4","prize5_5","prize5_6","prize6_1","prize6_2","prize6_3","prize7_1","prize7_2","prize7_3","prize7_4"];
if(JSON.stringify(header)!==JSON.stringify(expected)) throw Error("Schema mismatch; stop.");
const dates=rows.map(r=>r[0]), vals=rows.map(r=>r.slice(2).map(Number));
const bad=rows.filter(r=>r.length!==28||!/^\\d{4}-\\d{2}-\\d{2}$/.test(r[0])||r.slice(1).some(x=>!/^\\d+$/.test(x)||+x>99));
if(bad.length) throw Error("Invalid rows: "+bad.length);
const duplicateDates=dates.length-new Set(dates).size;
const gaps=[];for(let i=1;i<dates.length;i++){const d=(Date.parse(dates[i]+"T00:00:00Z")-Date.parse(dates[i-1]+"T00:00:00Z"))/86400000;if(d>1)gaps.push([dates[i-1],dates[i],d]);}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length, sd=a=>Math.sqrt(mean(a.map(x=>(x-mean(a))**2)));
const freq=a=>{const c=Array(100).fill(0);for(const r of a)for(const x of r)c[x]++;return c;};
const top=c=>Array.from({length:100},(_,i)=>i).sort((a,b)=>c[b]-c[a]||a-b).slice(0,10);
const windows=[30,60,120,365,730,1825,rows.length].map(w=>{const c=freq(vals.slice(-w));return {window:w,observations:c.reduce((a,b)=>a+b,0),top10:top(c).map(x=>String(x).padStart(2,"0")),topCounts:top(c).map(x=>c[x])};});
const weekdays=Array.from({length:7},()=>Array(100).fill(0)),tiers=Array.from({length:7},()=>Array(100).fill(0));
for(let i=0;i<rows.length;i++){const day=new Date(dates[i]+"T00:00:00Z").getUTCDay();for(let j=0;j<26;j++){weekdays[day][vals[i][j]]++;const t=j===0?0:j<=2?1:j<=8?2:j<=12?3:j<=18?4:j<=21?5:6;tiers[t][vals[i][j]]++;}}
const chi2=a=>{const n=a.reduce((x,y)=>x+y,0),e=n/100;return a.reduce((s,x)=>s+(x-e)**2/e,0);};
const tierStats=tiers.map((a,i)=>({tier:i+1,n:a.reduce((x,y)=>x+y,0),chi2:chi2(a)}));\nconst ranked=windows.map(x=>new Set(x.top10.map(Number)));\nconst top10Overlap=ranked.slice(0,-1).map((set,i)=>{const next=ranked[i+1],intersection=[...set].filter(x=>next.has(x)).length;return {windows:[windows[i].window,windows[i+1].window],intersection,jaccard:intersection/(20-intersection)};});
const weekdayStats=weekdays.map((a,i)=>({weekdayUTC0Sunday:i,n:a.reduce((x,y)=>x+y,0),chi2:chi2(a)}));
let seed=20261220;const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
const wf=[];
for(const w of [30,60,120,365,730,1825]){
 const dif=[];
 for(let i=rows.length-365;i<rows.length;i++){const c=freq(vals.slice(i-w,i)),s=new Set(top(c));dif.push(vals[i].filter(x=>s.has(x)).length-2.6);}
 const boot=new Array(10000),L=30;
 for(let b=0;b<boot.length;b++){let sum=0,n=0;while(n<dif.length){const st=Math.floor(rnd()*dif.length);for(let j=0;j<L&&n<dif.length;j++,n++)sum+=dif[(st+j)%dif.length];}boot[b]=sum/dif.length;}
 boot.sort((a,b)=>a-b);
 wf.push({window:w,n:dif.length,meanHits:2.6+mean(dif),excess:mean(dif),ci95:[boot[249],boot[9749]],positive:dif.filter(x=>x>0).length,negative:dif.filter(x=>x<0).length});
}
const cutoff="2026-12-09";let plus4=0;for(let i=0;i<dates.length;i++)if(dates[i]>cutoff&&i+4<dates.length)plus4++;
const out={source:{sha256:crypto.createHash("sha256").update(raw).digest("hex"),rows:rows.length,columns:header.length,first:dates[0],last:dates.at(-1),invalidRows:bad.length,duplicateDates,calendarGaps:gaps.length,gapExamples:gaps.slice(0,8)},baseline:windows,top10Overlap,tierStats,weekdayStats,walkForward365:{targetStart:dates[rows.length-365],targetEnd:dates.at(-1),baselineExpectedHits:2.6,blockLength:30,bootstrapReplicates:10000,seed:20261220,results:wf},prospectivePlus4:{cutoffExclusive:cutoff,postCutoffDraws:dates.filter(d=>d>cutoff).length,eligibleAnchorsWithFourFutureDraws:plus4,required:500,confirmationOpened:false}};
console.log(JSON.stringify(out,null,2));
