#!/usr/bin/env node
// LotoLab holdout circular-shift and stratified-null follow-up, 2026-12-21.
// Run: node research/session-2026-12-21-null-stratified-followup.js <xsmb-2-digits.csv>
const fs = require("node:fs");
const file = process.argv[2];
if (!file) throw new Error("CSV path required.");
const lines = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
const header = lines.shift().split(",");
const rows = lines.map(line => { const c = line.split(","); return { date: c[0], values: c.slice(2).map(Number), cells: c }; });
if (rows.some((r, i) => r.values.length !== 26 || r.values.some(x => !Number.isInteger(x) || x < 0 || x > 99) || (i && r.date <= rows[i-1].date))) throw new Error("CSV validation failed.");
const dist = (a,b) => Math.min(Math.abs(a-b),100-Math.abs(a-b));
function fit(v) {
  const s=v.slice().sort((a,b)=>a-b); let best=null;
  for(let r=0;r<26;r++) {
    const u=Array.from({length:26},(_,k)=>s[(r+k)%26]+(k>=26-r?100:0)),p=[0],q=[0];
    for(const x of u){p.push(p.at(-1)+x);q.push(q.at(-1)+x*x);}
    for(let k=2;k<=24;k++){
      const cost=q[k]-p[k]*p[k]/k+q[26]-q[k]-(p[26]-p[k])**2/(26-k);
      if(!best||cost<best.cost){const m=new Map();u.slice(0,k).forEach(x=>m.set(x%100,0));u.slice(k).forEach(x=>m.set(x%100,1));best={cost,centers:[p[k]/k%100,(p[26]-p[k])/(26-k)%100],membership:m};}
    }
  }
  return best;
}
const fits=rows.map(r=>fit(r.values)),labels=[fits[0].membership],centers=[fits[0].centers];
for(let t=1;t<fits.length;t++){
  const a=centers[t-1],b=fits[t].centers,flip=dist(a[0],b[1])+dist(a[1],b[0])<dist(a[0],b[0])+dist(a[1],b[1]),m=new Map(fits[t].membership);
  if(flip)for(const [n,z] of m)m.set(n,1-z);
  labels.push(m);centers.push(flip?[b[1],b[0]]:b);
}
const present=rows.map(r=>new Set(r.values)),start=rows.findIndex(r=>r.date>="2017-01-01"),holdout=rows.length-start;
const horizons=[2,3,4,5,7,10],events=[];
for(let t=start;t<rows.length-Math.max(...horizons);t++)for(const n of present[t])if(present[t+1].has(n)){
  const old=labels[t].get(n),next=labels[t+1].get(n);
  if(old!==undefined&&next!==undefined)events.push({t,n,switched:old!==next,old,next});
}
function evaluate(offset,h){
  let sy=0,sr=0,st=0,sk=0;
  for(const e of events){
    const j=start+((e.t-start+h+offset)%holdout);
    if(!present[j].has(e.n))continue;
    const f=labels[j].get(e.n);if(f===undefined)continue;
    if(e.switched){sy++;if(f===e.old)sr++;}else{st++;if(f===e.next)sk++;}
  }
  return {switchN:sy,returnRate:sr/sy,stableN:st,stayRate:sk/st,difference:sr/sy-sk/st};
}
let seed=20261223;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
const observed=horizons.map(h=>evaluate(0,h)),nulls=horizons.map(()=>[]);
for(let i=0;i<1000;i++){const offset=30+Math.floor(random()*(holdout-60));for(let k=0;k<horizons.length;k++)nulls[k].push(evaluate(offset,horizons[k]).difference);}
const membershipNull=horizons.map((h,k)=>{
  const a=nulls[k].filter(Number.isFinite).sort((x,y)=>x-y),o=observed[k].difference;
  return {horizon:h,observed:observed[k],nullQ025:a[Math.floor(.025*a.length)],nullMedian:a[Math.floor(.5*a.length)],nullQ975:a[Math.floor(.975*a.length)],lowerTailP:(a.filter(x=>x<=o).length+1)/(a.length+1),replicates:a.length};
});
const ranked=membershipNull.slice().sort((a,b)=>a.lowerTailP-b.lowerTailP);let last=0;
ranked.forEach((x,i)=>{last=Math.max(last,Math.min(1,(ranked.length-i)*x.lowerTailP));x.holmP=last;});
function gammaQ(a,x){
 const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.23173957240155,.001208650973866179,-.000005395239384953];
 let y=a,t=a+5.5;t-=(a+.5)*Math.log(t);let s=1.000000000190015;for(let j=0;j<6;j++)s+=c[j]/++y;
 const gln=-t+Math.log(2.5066282746310005*s/a);
 if(x<a+1){let ap=a,sum=1/a,del=sum;for(let n=1;n<10000;n++){ap++;del*=x/ap;sum+=del;if(Math.abs(del)<Math.abs(sum)*1e-14)break;}return 1-sum*Math.exp(-x+a*Math.log(x)-gln);}
 let b=x+1-a,cc=1/1e-300,dd=1/b,h=dd;
 for(let i=1;i<10000;i++){let an=-i*(i-a);b+=2;dd=an*dd+b;if(Math.abs(dd)<1e-300)dd=1e-300;cc=b+an/cc;if(Math.abs(cc)<1e-300)cc=1e-300;dd=1/dd;const de=dd*cc;h*=de;if(Math.abs(de-1)<1e-14)break;}
 return Math.exp(-x+a*Math.log(x)-gln)*h;
}
function uniformTest(values){const c=Array(100).fill(0);for(const x of values)c[Number(x)]++;const n=values.length,e=n/100,chi2=c.reduce((s,x)=>s+(x-e)**2/e,0);return{n,chi2,p:gammaQ(49.5,chi2/2)};}
const tiers=Array.from({length:7},(_,g)=>{const ix=header.map((x,i)=>new RegExp("^prize"+(g+1)+"(?:_|$)").test(x)?i:-1).filter(i=>i>=0);return{name:"G"+(g+1),...uniformTest(rows.flatMap(r=>ix.map(i=>r.cells[i])))};});
const positions=header.slice(2).map((name,j)=>({name,...uniformTest(rows.map(r=>r.cells[j+2]))}));
const family=[...tiers,...positions].sort((a,b)=>a.p-b.p);let max=0;
family.forEach((x,i)=>{max=Math.max(max,Math.min(1,(family.length-i)*x.p));x.holm=max;});
const weekday=Array.from({length:7},(_,day)=>{
 const selected=rows.filter(r=>new Date(r.date+"T00:00:00Z").getUTCDay()===day);
 return{day,draws:selected.length,...uniformTest(selected.flatMap(r=>r.cells.slice(2)))};
});
const wdSorted=weekday.slice().sort((a,b)=>a.p-b.p);max=0;
wdSorted.forEach((x,i)=>{max=Math.max(max,Math.min(1,(wdSorted.length-i)*x.p));x.holm=max;});
console.log(JSON.stringify({
 data:{draws:rows.length,first:rows[0].date,last:rows.at(-1).date,columns:header.length},
 membershipCircularShift:{holdoutStart:rows[start].date,holdoutDraws:holdout,predictorEvents:events.length,repetitions:1000,seed:20261223,results:membershipNull},
 prizePositionUniformity:{familySize:family.length,tiers,smallestPositionP:positions.slice().sort((a,b)=>a.p-b.p).slice(0,5),familyMinimumHolm:Math.min(...family.map(x=>x.holm))},
 weekdayUniformity:weekday
},null,2));
