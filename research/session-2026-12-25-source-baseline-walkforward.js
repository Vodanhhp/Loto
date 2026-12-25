// LotoLab reproducible source/baseline/walk-forward refresh (2026-12-25).
// Usage: node research/session-2026-12-25-source-baseline-walkforward.js data/xsmb-2-digits.csv
const fs = require("node:fs");
const crypto = require("node:crypto");
const raw = fs.readFileSync(process.argv[2], "utf8");
const lines = raw.trimEnd().split(/\r?\n/);
const header = lines.shift().split(",");
const ix = Object.fromEntries(header.map((v,i)=>[v,i]));
const prizeKeys = header.filter(v=>/^prize[1-7]/.test(v));
if(header.length!==28 || prizeKeys.length!==26) throw new Error("Unexpected schema");
const rows=lines.map((line,i)=>{const c=line.split(",");return {line:i+2,date:c[ix.date],values:[Number(c[ix.special]),...prizeKeys.map(k=>Number(c[ix[k]]))]};});
for(let i=0;i<rows.length;i++){const r=rows[i];if(!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||r.values.length!==27||r.values.some(v=>!Number.isInteger(v)||v<0||v>99))throw new Error("Invalid row "+r.line);if(i&&r.date<=rows[i-1].date)throw new Error("Duplicate/unordered date "+r.line);}
const presence=hist=>{const a=Array(100).fill(0);for(const r of hist)for(const v of new Set(r.values))a[v]++;return a;};
const top=(hist,w)=>presence(hist.slice(-w)).map((count,number)=>({number,count})).sort((a,b)=>b.count-a.count||a.number-b.number).slice(0,10);
const windows=[30,60,120,365,730,1825,rows.length];
const top10=windows.map(window=>({window,top10:top(rows,window)}));
const overlap=top10.slice(0,-1).map((x,i)=>{const y=top10[i+1];const n=x.top10.filter(a=>y.top10.some(b=>a.number===b.number)).length;return {windows:[x.window,y.window],intersection:n,jaccard:n/(20-n)};});
const gaps=[];for(let i=1;i<rows.length;i++){const d=(Date.parse(rows[i].date+"T00:00:00Z")-Date.parse(rows[i-1].date+"T00:00:00Z"))/86400000;if(d>1)gaps.push(d-1);}
const baseline=10*(1-Math.pow(.99,27)), start=rows.length-1000, walk={};
for(const w of [30,60,120,365,730,1825,"all"]){let total=0;for(let t=start;t<rows.length;t++){const candidates=new Set(top(rows.slice(0,t),w==="all"?t:w).map(x=>x.number));const outcome=new Set(rows[t].values);for(const v of candidates)if(outcome.has(v))total++;}walk[w]={total_hits:total,mean_hits_per_draw:total/1000,excess_vs_theoretical_baseline:total/1000-baseline};}
const blob=crypto.createHash("sha1").update("blob "+Buffer.byteLength(raw)+"\0").update(raw).digest("hex");
console.log(JSON.stringify({blob_sha1:blob,bytes:Buffer.byteLength(raw),rows:rows.length,first_date:rows[0].date,last_date:rows.at(-1).date,columns:header.length,prize_positions:prizeKeys.length,invalid_rows:0,duplicate_dates:0,gap_intervals:gaps.length,missing_calendar_days:gaps.reduce((a,b)=>a+b,0),top10_by_window:top10,adjacent_window_overlap:overlap,theoretical_top10_presence_baseline:baseline,walk_forward:{from:rows[start].date,to:rows.at(-1).date,n:1000,results:walk}},null,2));
