// Reproducible audit of upstream CSV and prospective +4 coverage.
// Usage: node research/session-2026-12-23-source-audit.js path/to/xsmb-2-digits.csv
// Does not inspect +4 outcomes or alter model data.
const fs = require("node:fs");
const csv = fs.readFileSync(process.argv[2], "utf8").trimEnd();
const lines = csv.split(/\\r?\\n/), header = lines[0].split(",");
const rows = lines.slice(1).map(line => line.split(",")), dates = rows.map(r => r[0]);
const invalid = rows.filter(r => r.length !== 28 || !/^\\d{4}-\\d{2}-\\d{2}$/.test(r[0]) || r.slice(2).some(v => !/^\\d{1,2}$/.test(v) || +v < 0 || +v > 99));
let gaps=0,missing=0; for(let i=1;i<dates.length;i++){const d=(Date.parse(dates[i]+"T00:00:00Z")-Date.parse(dates[i-1]+"T00:00:00Z"))/86400000;if(d>1){gaps++;missing+=d-1;}}
const eligible=[]; for(let i=0;i+4<rows.length;i++) if(dates[i]>"2026-12-09") eligible.push({anchor:dates[i],target:dates[i+4]});
console.log(JSON.stringify({bytes:Buffer.byteLength(csv),columns:header.length,draws:rows.length,first:dates[0],last:dates.at(-1),invalid:invalid.length,duplicates:dates.length-new Set(dates).size,gaps,missingCalendarDays:missing,prospectivePlus4:eligible.length,firstEligible:eligible[0],lastEligible:eligible.at(-1),outcomeInspected:false},null,2));
