#!/usr/bin/env node
// LotoLab validation: label sensitivity, paired-block controls and one-step motion projection.
// Usage: node research/center-motion-validation.js path/to/xsmb-2-digits.csv [permutations=500]
const fs = require("node:fs");
const rows = fs.readFileSync(process.argv[2], "utf8").trim().split(/\r?\n/).slice(1).map(line => {
  const c = line.split(",");
  return { date: c[0], values: c.slice(2).map(Number) };
}).filter(x => x.values.length === 26 && x.values.every(Number.isInteger));
const permutations = Math.max(100, Number(process.argv[3] || 500));
const dist = (a,b) => Math.min(Math.abs(a-b), 100-Math.abs(a-b));
const shift = (a,b) => { const d=((b-a+150)%100)-50; return d===-50?50:d; };
function fit(values) {
  const s=values.slice().sort((a,b)=>a-b), n=s.length; let best=null;
  for(let r=0;r<n;r++) {
    const u=Array.from({length:n},(_,k)=>s[(r+k)%n]+(k>=n-r?100:0)), sum=[0], sq=[0];
    for(const x of u){sum.push(sum.at(-1)+x);sq.push(sq.at(-1)+x*x);}
    const cost=(a,b)=>{const count=b-a,total=sum[b]-sum[a];return sq[b]-sq[a]-total*total/count;};
    for(let k=2;k<=n-2;k++){const v=cost(0,k)+cost(k,n);if(!best||v<best.cost)best={cost:v,centers:[sum[k]/k%100,(sum[n]-sum[k])/(n-k)%100]};}
  }
  return best.centers;
}
const raw=rows.map(x=>fit(x.values)), aligned=[raw[0].slice()];
for(let i=1;i<raw.length;i++){
  const p=aligned[i-1],q=raw[i];
  aligned.push(dist(p[0],q[1])+dist(p[1],q[0])<dist(p[0],q[0])+dist(p[1],q[1])?[q[1],q[0]]:q.slice());
}
const m=aligned.slice(0,-1).map((c,i)=>[shift(c[0],aligned[i+1][0]),shift(c[1],aligned[i+1][1])]);
const canonical=raw.map(c=>c.slice().sort((a,b)=>a-b));
const cm1=[],cm2=[];for(let i=0;i<canonical.length-1;i++){cm1.push(shift(canonical[i][0],canonical[i+1][0]));cm2.push(shift(canonical[i][1],canonical[i+1][1]));}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
function corr(a,b){const x=mean(a),y=mean(b);let n=0,xx=0,yy=0;for(let i=0;i<a.length;i++){const p=a[i]-x,q=b[i]-y;n+=p*q;xx+=p*p;yy+=q*q;}return n/Math.sqrt(xx*yy);}
const summarize=(a,b)=>({correlation:+corr(a,b).toFixed(6),sameDirectionPct:+(100*a.filter((x,i)=>x*b[i]>0).length/a.length).toFixed(4)});
function hit(values, centers) { let count=0; for(const x of values)if(centers.some(c=>dist(x,c)<=5))count++; return count; }
// Motion from t to t+1 projects centers at t+1 into t+2; compare with stationary centers.
const indices=Array.from({length:Math.min(3000,rows.length-2)},(_,i)=>Math.floor(i*(rows.length-2)/Math.min(3000,rows.length-2)));
const base=indices.map(i=>hit(rows[i+2].values,aligned[i+1]));
const observed=indices.map((i,k)=>hit(rows[i+2].values,[(aligned[i+1][0]+m[i][0]+100)%100,(aligned[i+1][1]+m[i][1]+100)%100])-base[k]);
const observedImprovement=mean(observed);
let seed=121206;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
const blockNull={};
for(const size of [7,14,30]){
  const blocks=[];for(let i=0;i<m.length;i+=size)blocks.push(m.slice(i,i+size));
  const values=[];let atLeast=0;
  for(let k=0;k<permutations;k++){
    const order=blocks.map((_,i)=>i);
    for(let j=order.length-1;j>0;j--){const z=Math.floor(random()*(j+1));[order[j],order[z]]=[order[z],order[j]];}
    const perm=order.flatMap(j=>blocks[j]);let total=0;
    for(let q=0;q<indices.length;q++){
      const i=indices[q],v=perm[i];
      total+=hit(rows[i+2].values,[(aligned[i+1][0]+v[0]+100)%100,(aligned[i+1][1]+v[1]+100)%100])-base[q];
    }
    const value=total/indices.length;values.push(value);if(value>=observedImprovement)atLeast++;
  }
  values.sort((a,b)=>a-b);
  blockNull[size]={median:+values[Math.floor(values.length/2)].toFixed(5),q025:+values[Math.floor(values.length*.025)].toFixed(5),q975:+values[Math.floor(values.length*.975)].toFixed(5),pAtLeastObserved:(atLeast+1)/(permutations+1)};
}
console.log(JSON.stringify({
  source:{draws:rows.length,firstDate:rows[0]?.date,lastDate:rows.at(-1)?.date,positionsPerDraw:26,specialPrizeExcluded:true},
  minimumDistanceLabels:summarize(m.map(x=>x[0]),m.map(x=>x[1])),
  canonicalNumericLabels:summarize(cm1,cm2),
  forecast:{target:"t+2 draw",radius:5,sampledTargets:indices.length,meanProjectedHits:+mean(indices.map((i,k)=>observed[k]+base[k])).toFixed(5),meanStationaryHits:+mean(base).toFixed(5),meanImprovement:+observedImprovement.toFixed(5),pairedBlockPermutation:blockNull,blockSizes:[7,14,30],permutations},
  caution:"The paired-block test preserves the two-center movement pair and contiguous structure within blocks. Projection is a diagnostic comparison, not a pre-registered or external-holdout prediction test."
},null,2));
