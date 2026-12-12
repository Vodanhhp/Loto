#!/usr/bin/env node
// Read-only integrity and readiness audit for the frozen prospective +4 study.
// Usage: node research/prospective-data-audit.js path/to/xsmb-2-digits.csv
// This script NEVER calculates +4 outcomes or opens the confirmation analysis.
"use strict";
const fs = require("node:fs");
const crypto = require("node:crypto");
const file = process.argv[2];
if (!file) throw new Error("Usage: node research/prospective-data-audit.js <xsmb-2-digits.csv>");
const raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").trim();
const lines = raw.split(/\r?\n/);
const expected = ["date","special","prize1","prize2_1","prize2_2","prize3_1","prize3_2","prize3_3","prize3_4","prize3_5","prize3_6","prize4_1","prize4_2","prize4_3","prize4_4","prize5_1","prize5_2","prize5_3","prize5_4","prize5_5","prize5_6","prize6_1","prize6_2","prize6_3","prize7_1","prize7_2","prize7_3","prize7_4"];
const header = lines[0].split(",");
const headerOK = JSON.stringify(header) === JSON.stringify(expected);
const valid = [], invalid = [], duplicateDates = [], gaps = [];
const seen = new Set();
const dateMs = s => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return NaN;
  const n = Date.parse(s + "T00:00:00Z");
  return Number.isFinite(n) && new Date(n).toISOString().slice(0,10) === s ? n : NaN;
};
for (let i=1;i<lines.length;i++) {
  const c=lines[i].split(",");
  const date=c[0], ms=dateMs(date);
  const nums=c.slice(1).map(x => /^\d+$/.test(x) ? Number(x) : NaN);
  const ok=c.length===28 && Number.isFinite(ms) && nums.length===27 &&
    nums.every(x=>Number.isInteger(x)&&x>=0&&x<=99);
  if (!ok) { invalid.push({line:i+1,date,columns:c.length}); continue; }
  if (seen.has(date)) duplicateDates.push(date);
  seen.add(date);
  valid.push({date,ms});
}
valid.sort((a,b)=>a.ms-b.ms);
for(let i=1;i<valid.length;i++){
  const delta=(valid[i].ms-valid[i-1].ms)/86400000;
  if(delta!==1) gaps.push({from:valid[i-1].date,to:valid[i].date,calendarDays:delta});
}
const cutoff="2026-12-09";
const byDate=new Map(valid.map((x,i)=>[x.date,i]));
const eligible=[];
for(let i=0;i<valid.length;i++){
  if(valid[i].date<=cutoff) continue;
  // +4 means four subsequent completed draws, not four calendar days.
  if(valid[i+4]) eligible.push(valid[i].date);
}
const nextFourReady=valid.filter(x=>x.date>cutoff).length;
const integrityOK=headerOK && invalid.length===0 && duplicateDates.length===0;
const report={
  audit:{file,sha256:crypto.createHash("sha256").update(raw).digest("hex"),headerOK,expectedColumns:28,validDraws:valid.length,invalidRows:invalid.length,duplicateDates,calendarGapCount:gaps.length,calendarGapExamples:gaps.slice(0,10),firstDate:valid[0]?.date||null,lastDate:valid.at(-1)?.date||null,integrityOK},
  prospectivePlus4:{frozenAnchorCutoffExclusive:cutoff,postCutoffDrawsAvailable:nextFourReady,eligibleAnchorsWithFourContiguousFutureDraws:eligible.length,firstEligibleAnchor:eligible[0]||null,lastEligibleAnchor:eligible.at(-1)||null,calibrationRequired:200,confirmationRequired:300,confirmationOpened:false,outcomeValuesRead:false,decision:"READINESS_ONLY_NO_MODEL_CHANGE"},
  interpretation:integrityOK?"Schema, values, unique dates, and chronological source structure pass. Calendar gaps are reported descriptively and do not redefine +4, which is counted in completed-draw order. Prospective outcomes remain sealed.":"Do not run the prospective analysis until the source data integrity issues are resolved and documented."
};
console.log(JSON.stringify(report,null,2));
if(!integrityOK) process.exitCode=2;
