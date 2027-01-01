// LotoLab two-center/null follow-up — 2027-01-01
// Run: node research/session-2027-01-01-two-center-null-followup.js /path/to/xsmb-2-digits.csv
// Reproduces source audit, two-center fit/matching, lag circular-shift null,
// IID fit+matching algorithmic null, membership turnover, and walk-forward.
// Does not modify model weights, production data, UI, or canonical CSV.
const fs=require("fs"),file=process.argv[2];
if(!file)throw Error("Pass the exact XSMB CSV path.");
const lines=fs.readFileSync(file,"utf8").trim().split(/\r?\n/),header=lines.shift().split(",");
const keys=header.slice(2);
const rows=lines.map((line,i)=>{const c=line.split(",");return {line:i+2,date:c[0],special:Number(c[1]),v:c.slice(2).map(Number)};});
const valid=rows.filter(r=>/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&r.v.length===26&&r.v.every(x=>Number.isInteger(x)&&x>=0&&x<=99)&&Number.isInteger(r.special)&&r.special>=0&&r.special<=99);
if(valid.length!==rows.length)throw Error("Invalid row; stop without filtering.");
for(let i=1;i<valid.length;i++)if(valid[i].date<=valid[i-1].date)throw Error("Dates not strictly increasing.");
const gaps=[];for(let i=1;i<valid.length;i++){const d=(Date.parse(valid[i].date+"T00:00:00Z")-Date.parse(valid[i-1].date+"T00:00:00Z"))/86400000;if(d>1)gaps.push(d-1);}
const dist=(a,b)=>Math.min(Math.abs(a-b),100-Math.abs(a-b));
const signedShift=(a,b)=>{const d=((b-a+150)%100)-50;return d===-50?50:d;};
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const corr=(a,b)=>{const ma=mean(a),mb=mean(b);let n=0,aa=0,bb=0;for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;n+=x*y;aa+=x*x;bb+=y*y;}return n/Math.sqrt(aa*bb);};
function fit(v){const s=v.slice().sort((a,b)=>a-b),n=s.length;let best=Infinity,out=null;for(let r=0;r<n;r++){const u=Array.from({length:n},(_,k)=>s[(r+k)%n]+(k>=n-r?100:0)),sum=[0],sq=[0];for(const x of u){sum.push(sum.at(-1)+x);sq.push(sq.at(-1)+x*x);}for(let k=2;k<=n-2;k++){const a=sum[k],b=sum[n]-a,cost=sq[k]-a*a/k+sq[n]-sq[k]-b*b/(n-k);if(cost<best){best=cost;out=[u.slice(0,k),u.slice(k)].map(g=>{const c=g.reduce((z,x)=>z+x,0)/g.length%100,ds=g.map(x=>dist(x%100,c));return {center:c,width:Math.sqrt(mean(ds.map(x=>x*x))),radius:Math.max(...ds),members:g.map(x=>x%100)};});}}}return out.sort((a,b)=>a.width-b.width);}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296;};}
const fits=valid.map(r=>fit(r.v)),centers=[fits[0]];
for(let i=1;i<fits.length;i++){const p=centers[i-1],n=fits[i],direct=dist(p[0].center,n[0].center)+dist(p[1].center,n[1].center),swapped=dist(p[0].center,n[1].center)+dist(p[1].center,n[0].center);centers.push(swapped<direct?[n[1],n[0]]:n);}
const v1=[],v2=[],S=[],widths=[],radii=[],turnover=[];
for(let i=0;i<centers.length;i++){for(const c of centers[i]){widths.push(c.width);radii.push(c.radius);}if(i){const p=centers[i-1],n=centers[i];v1.push(signedShift(p[0].center,n[0].center));v2.push(signedShift(p[1].center,n[1].center));S.push(dist(n[0].center,n[1].center));for(let j=0;j<2;j++){const A=new Set(p[j].members),B=new Set(n[j].members),inter=[...A].filter(x=>B.has(x)).length,union=new Set([...A,...B]).size;turnover.push(1-inter/union);}}}
const lag=[];for(let k=0;k<=10;k++){const a=v1.slice(0,v1.length-k),b=v2.slice(k);lag.push({lag:k,n:a.length,signed:corr(a,b),magnitude:corr(a.map(Math.abs),b.map(Math.abs))});}
const random=rng(20270101),reps=1000,exceed=Array(22).fill(0);
for(let b=0;b<reps;b++){const off=30+Math.floor(random()*(v2.length-60));for(let k=0;k<=10;k++){const a=v1.slice(0,v1.length-k),y=v2.slice(k),z=Array.from({length:y.length},(_,i)=>v2[(i+k+off)%v2.length]);if(Math.abs(corr(a,z))>=Math.abs(lag[k].signed))exceed[k*2]++;if(Math.abs(corr(a.map(Math.abs),z.map(Math.abs)))>=Math.abs(lag[k].magnitude))exceed[k*2+1]++;}}
const tests=lag.flatMap((x,i)=>[{lag:i,metric:"signed",p:(exceed[i*2]+1)/(reps+1)},{lag:i,metric:"magnitude",p:(exceed[i*2+1]+1)/(reps+1)}]).sort((a,b)=>a.p-b.p);let adj=0;tests.forEach((x,i)=>{adj=Math.max(adj,Math.min(1,(tests.length-i)*x.p));x.holmP=adj;});
const iid=rng(20261206),N=2000,nullA=[],nullB=[],same=[];for(let i=0;i<N;i++){const a=Array.from({length:26},()=>Math.floor(iid()*100)),b=Array.from({length:26},()=>Math.floor(iid()*100)),ca=fit(a),cb=fit(b);const d=dist(ca[0].center,cb[0].center)+dist(ca[1].center,cb[1].center),s=dist(ca[0].center,cb[1].center)+dist(ca[1].center,cb[0].center);if(s<d)cb.reverse();const x=signedShift(ca[0].center,cb[0].center),y=signedShift(ca[1].center,cb[1].center);nullA.push(x);nullB.push(y);same.push(x*y>0);}
const windows=[30,60,120,365,730,1825,valid.length],tops=windows.map(w=>{const c=Array(100).fill(0);for(const r of valid.slice(-w))for(const x of r.v)c[x]++;return c.map((n,v)=>({n,v})).sort((a,b)=>b.n-a.n||a.v-b.v).slice(0,10).map(x=>x.v);});
const walk={};for(const w of [30,60,120,365,730,1825]){const hits=[];for(let t=valid.length-1000;t<valid.length;t++){const c=Array(100).fill(0);for(let j=Math.max(0,t-w);j<t;j++)for(const x of valid[j].v)c[x]++;const top=c.map((n,v)=>({n,v})).sort((a,b)=>b.n-a.n||a.v-b.v).slice(0,10).map(x=>x.v),set=new Set(top);hits.push(valid[t].v.filter(x=>set.has(x)).length);}walk[w]={meanHits:mean(hits),excess:mean(hits)-2.6};}
const result={source:{rows:rows.length,valid:valid.length,first:valid[0].date,last:valid.at(-1).date,columns:header.length,positions:keys.length,invalid:rows.length-valid.length,duplicateDates:valid.length-new Set(valid.map(r=>r.date)).size,gapCount:gaps.length,missingCalendarDays:gaps.reduce((a,b)=>a+b,0)},twoCenter:{lastCenters:centers.at(-1).map(x=>x.center),meanDistance:mean(S),sdDistance:Math.sqrt(mean(S.map(x=>(x-mean(S))**2))),meanAbsVelocity1:mean(v1.map(Math.abs)),meanAbsVelocity2:mean(v2.map(Math.abs)),sameDirectionPct:100*sameDirection(v1,v2),sameDayCorrelation:corr(v1,v2),meanWidth:mean(widths),meanRadius:mean(radii),meanTurnover:mean(turnover),lag,holm:tests},iidFitMatchNull:{pairs:N,correlation:corr(nullA,nullB),magnitudeCorrelation:corr(nullA.map(Math.abs),nullB.map(Math.abs)),sameDirectionPct:100*same.filter(Boolean).length/N},top10ByWindow:Object.fromEntries(windows.map((w,i)=>[w,tops[i]])),walkForward:walk};
function sameDirection(a,b){return a.filter((x,i)=>x*b[i]>0).length/a.length;}
console.log(JSON.stringify(result,null,2));
