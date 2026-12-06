#!/usr/bin/env node
// Multiplicity screening for cluster-switch return by prize group.
// Usage: node research/cluster-switch-prize-group-holm.js path/to/xsmb-2-digits.csv [bootstrap-reps]
// IMPORTANT: block-bootstrap tail proportions are exploratory screening statistics,
// not exact randomization p-values. They must not be treated as confirmatory evidence.
const fs=require("node:fs"),file=process.argv[2],reps=Number(process.argv[3]||5000);
if(!file)throw new Error("Usage: node research/cluster-switch-prize-group-holm.js <csv-file> [bootstrap-reps]");
const lines=fs.readFileSync(file,"utf8").trim().split(/\r?\n/);lines.shift();
const cols={G1:[2,3],G2:[3,5],G3:[5,11],G4:[11,15],G5:[15,21],G6:[21,24],G7:[24,28]},groups=Object.keys(cols),hs=[4,5,7,10],blocks=[7,14,30];
const draws=lines.map(line=>{const c=line.split(",");return{date:c[0],v:c.slice(2).map(Number),g:Object.fromEntries(groups.map(k=>[k,new Set(c.slice(cols[k][0],cols[k][1]).map(Number))]))}}).filter(d=>d.v.length===26&&d.v.every(Number.isFinite));
const cd=(a,b)=>{const z=Math.abs(a-b);return Math.min(z,100-z)};
function fit(v){const z=v.slice().sort((a,b)=>a-b),n=z.length;let best=null;for(let r=0;r<n;r++){const u=Array.from({length:n},(_,k)=>z[(r+k)%n]+(k>=n-r?100:0)),s=[0],q=[0];for(const x of u){s.push(s.at(-1)+x);q.push(q.at(-1)+x*x)}for(let c=2;c<=n-2;c++){const cost=q[c]-s[c]*s[c]/c+(q[n]-q[c])-(s[n]-s[c])**2/(n-c);if(!best||cost<best.cost){const m=new Map();u.slice(0,c).forEach(x=>m.set(x%100,0));u.slice(c).forEach(x=>m.set(x%100,1));best={cost,centers:[s[c]/c%100,(s[n]-s[c])/(n-c)%100],m}}}}return best}
const fits=draws.map(d=>fit(d.v)),labels=[fits[0].m],centers=[fits[0].centers];
for(let t=1;t<fits.length;t++){const a=centers[t-1],b=fits[t].centers,flip=cd(a[0],b[1])+cd(a[1],b[0])<cd(a[0],b[0])+cd(a[1],b[1]),m=new Map(fits[t].m);if(flip)for(const [x,y]of m)m.set(x,1-y);labels.push(m);centers.push(flip?[b[1],b[0]]:b)}
const present=draws.map(d=>new Set(d.v)),hold=draws.findIndex(d=>d.date>="2017-01-01"),daily={};
for(const g of groups)for(const h of hs)daily[g+"_"+h]=Array.from({length:draws.length},()=>[0,0,0,0]);
for(let t=0;t<draws.length-Math.max(...hs);t++)for(const x of present[t])if(present[t+1].has(x)){const a=labels[t].get(x),b=labels[t+1].get(x);if(a===undefined||b===undefined)continue;for(const g of groups)if(draws[t+1].g[g].has(x))for(const h of hs)if(present[t+h].has(x)){const z=labels[t+h].get(x);if(z===undefined)continue;const d=daily[g+"_"+h][t];if(a!==b){d[0]++;if(z===a)d[1]++}else{d[2]++;if(z===b)d[3]++}}}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const results=[];
for(const g of groups)for(const h of hs){const key=g+"_"+h,a=daily[key],n=a.length-hold;let A=0,B=0,C=0,D=0;for(let i=hold;i<a.length;i++){A+=a[i][0];B+=a[i][1];C+=a[i][2];D+=a[i][3]}const diff=B/A-D/C,br=[];
for(const bl of blocks){const r=rng(20261206+groups.indexOf(g)*100+h*3+bl),samples=[];for(let k=0;k<reps;k++){let x=0,y=0,z=0,w=0,filled=0;while(filled<n){const start=Math.floor(r()*n),take=Math.min(bl,n-filled);for(let j=0;j<take;j++){const v=a[hold+(start+j)%n];x+=v[0];y+=v[1];z+=v[2];w+=v[3]}filled+=take}if(x&&z)samples.push(y/x-w/z)}samples.sort((u,v)=>u-v);const q=p=>samples[Math.floor(p*(samples.length-1))],p=Math.min(1,2*Math.min((samples.filter(v=>v<=0).length+1)/(samples.length+1),(samples.filter(v=>v>=0).length+1)/(samples.length+1)));br.push({blockDays:bl,ci95:[q(.025),q(.975)],bootstrapTail:p})}
results.push({group:g,horizon:h,switchedN:A,switchedReturnRate:B/A,stableN:C,stableStayRate:D/C,difference:B/A-D/C,blockBootstrap:br,conservativeTail:Math.max(...br.map(x=>x.bootstrapTail))})}
const ranked=results.slice().sort((a,b)=>a.conservativeTail-b.conservativeTail);let prior=0;ranked.forEach((x,i)=>{prior=Math.max(prior,Math.min(1,(ranked.length-i)*x.conservativeTail));x.holmAdjustedTail=prior});
const adjusted=new Map(ranked.map(x=>[x.group+"_"+x.horizon,x.holmAdjustedTail]));for(const x of results)x.holmAdjustedTail=adjusted.get(x.group+"_"+x.horizon);
console.log(JSON.stringify({source:"khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv",draws:draws.length,firstDate:draws[0]?.date,lastDate:draws.at(-1)?.date,holdoutStart:draws[hold]?.date,repetitions:reps,blockLengths:blocks,comparisons:results.length,method:"Circular moving-block bootstrap of daily four-count vectors; exact sample length retained; for each comparison use the largest two-sided bootstrap tail proportion across block lengths, then Holm adjustment across all 28 comparisons. These are exploratory bootstrap tail measures, not exact permutation p-values.",results},null,2));
