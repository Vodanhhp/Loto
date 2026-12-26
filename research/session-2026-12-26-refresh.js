// LotoLab 26/12/2026 reproducible refresh; no network or model writes.
// Usage: node research/session-2026-12-26-refresh.js data/xsmb-2-digits.csv
const fs=require("node:fs"),crypto=require("node:crypto");
const raw=fs.readFileSync(process.argv[2],"utf8"),lines=raw.trimEnd().split(/\r?\n/),header=lines.shift().split(",");
const ix=Object.fromEntries(header.map((v,i)=>[v,i])),keys=header.filter(v=>/^prize[1-7]/.test(v));
if(header.length!==28||keys.length!==26)throw Error("Unexpected CSV schema");
const rows=lines.map((line,i)=>{const c=line.split(",");return {line:i+2,date:c[ix.date],v:[Number(c[ix.special]),...keys.map(k=>Number(c[ix[k]]))]};});
for(let i=0;i<rows.length;i++){const r=rows[i];if(!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||r.v.length!==27||r.v.some(v=>!Number.isInteger(v)||v<0||v>99))throw Error("Invalid row "+r.line);if(i&&r.date<=rows[i-1].date)throw Error("Duplicate/unordered date "+r.line);}
const freq=h=>{const a=Array(100).fill(0);for(const r of h)for(const v of new Set(r.v))a[v]++;return a;};
const top=(h,w)=>freq(h.slice(-w)).map((n,v)=>({n,v})).sort((a,b)=>b.n-a.n||a.v-b.v).slice(0,10);
const windows=[30,60,120,365,730,1825,rows.length],tops=windows.map(w=>({window:w,top10:top(rows,w)}));
const overlap=tops.slice(0,-1).map((x,i)=>{const n=x.top10.filter(a=>tops[i+1].top10.some(b=>b.v===a.v)).length;return {windows:[x.window,tops[i+1].window],intersection:n,jaccard:n/(20-n)};});
const baseline=10*(1-Math.pow(.99,27)),start=rows.length-1000,walk={};let seed=20261226;
const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
for(const w of [30,60,120,365,730,1825,"all"]){const hits=[];for(let t=start;t<rows.length;t++){const s=new Set(top(rows.slice(0,t),w==="all"?t:w).map(x=>x.v));hits.push([...new Set(rows[t].v)].filter(v=>s.has(v)).length);}const mean=hits.reduce((a,b)=>a+b,0)/hits.length,boot=[];for(let b=0;b<10000;b++){let sum=0,n=0;while(n<hits.length){const st=Math.floor(random()*hits.length);for(let j=0;j<30&&n<hits.length;j++,n++)sum+=hits[(st+j)%hits.length];}boot.push(sum/hits.length-baseline);}boot.sort((a,b)=>a-b);walk[w]={hits:hits.reduce((a,b)=>a+b,0),mean,excess:mean-baseline,ci95:[boot[250],boot[9749]],bootstrapSharePositive:boot.filter(x=>x>0).length/10000};}
const gaps=[];for(let i=1;i<rows.length;i++){const d=(Date.parse(rows[i].date+"T00:00:00Z")-Date.parse(rows[i-1].date+"T00:00:00Z"))/86400000;if(d>1)gaps.push(d-1);}
const blob=crypto.createHash("sha1").update("blob "+Buffer.byteLength(raw)+"\0").update(raw).digest("hex");
console.log(JSON.stringify({blob,bytes:Buffer.byteLength(raw),rows:rows.length,first:rows[0].date,last:rows.at(-1).date,columns:header.length,prizePositions:keys.length,invalidRows:0,duplicateDates:0,gapIntervals:gaps.length,missingCalendarDays:gaps.reduce((a,b)=>a+b,0),baseline,top10:tops,overlap,walkForward:{from:rows[start].date,to:rows.at(-1).date,n:1000,results:walk}},null,2));
