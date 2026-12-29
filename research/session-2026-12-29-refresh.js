// Reproducible audit + frequency walk-forward refresh for 2026-12-29.
// Run: node research/session-2026-12-29-refresh.js data/xsmb-2-digits.csv
// G1-G7 only (26 values); special prize excluded from ranking and hits.
const fs=require("node:fs");
const raw=fs.readFileSync(process.argv[2],"utf8").trim();
const lines=raw.split(/\r?\n/), header=lines.shift().split(",");
const ix=Object.fromEntries(header.map((x,i)=>[x,i]));
const keys=header.filter(x=>/^prize[1-7]/.test(x));
if(header.length!==28||keys.length!==26)throw Error("Unexpected schema");
const rows=lines.map((line,i)=>{const c=line.split(",");if(c.length!==28)throw Error("Column error "+(i+2));return {date:c[ix.date],v:keys.map(k=>Number(c[ix[k]])),special:Number(c[ix.special])};});
for(let i=0;i<rows.length;i++){const r=rows[i];if(!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||r.v.some(x=>!Number.isInteger(x)||x<0||x>99)||!Number.isInteger(r.special)||r.special<0||r.special>99)throw Error("Invalid row "+(i+2));if(i&&r.date<=rows[i-1].date)throw Error("Duplicate/unordered date");}
const gaps=[];for(let i=1;i<rows.length;i++){const d=(Date.parse(rows[i].date+"T00:00:00Z")-Date.parse(rows[i-1].date+"T00:00:00Z"))/86400000;if(d>1)gaps.push(d-1);}
function top(a,w){const f=Array(100).fill(0);for(const r of a.slice(-w))for(const v of new Set(r.v))f[v]++;return f.map((n,v)=>({n,v})).sort((a,b)=>b.n-a.n||a.v-b.v).slice(0,10).map(x=>x.v);}
const windows=[30,60,120,365,730,1825,rows.length];
const rankings=windows.map(w=>({window:w,top10:top(rows,w)}));
const start=rows.length-1000, walk={};
for(const w of [30,60,120,365,730,1825]){let hits=0;for(let t=start;t<rows.length;t++){const s=new Set(top(rows.slice(0,t),w));hits+=rows[t].v.filter(v=>s.has(v)).length;}walk[w]={hits,meanHits:hits/1000,excessVs2_60:hits/1000-2.6};}
console.log(JSON.stringify({rows:rows.length,first:rows[0].date,last:rows.at(-1).date,columns:header.length,valueColumns:keys.length,invalidRows:0,duplicateDates:0,calendarGapCount:gaps.length,missingCalendarDays:gaps.reduce((a,b)=>a+b,0),rankings,walkForward:{from:rows[start].date,to:rows.at(-1).date,n:1000,referenceHitsPerDraw:2.6,results:walk}},null,2));
