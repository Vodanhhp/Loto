// Hướng nghiên cứu mới: đối chiếu nội dung CSV XSMB với kết quả công bố độc lập.
// Nguồn đối chiếu chính: API xosovnm (kết quả đầy đủ từng ngày, đã thu bằng scrape-xosovnm-xsmb-2026-12-24.js).
// Nguồn đối chiếu phụ (tùy chọn): JSONL xskt.net (scrape-xskt-xsmb-2026-12-24.js).
// So sánh từng ô 2 chữ số cuối của 27 giải (ĐB, G1–G7) theo ngày; báo cáo theo học/kiểm tra/holdout.
// Chạy: node research/csv-content-audit-2026-12-24.js xsmb.csv xosovnm.jsonl [xskt.jsonl]
const fs = require('fs');
const [csvPath, apiPath, xsktPath] = process.argv.slice(2);
if (!csvPath || !apiPath) { console.error('Thiếu đường dẫn CSV hoặc JSONL'); process.exit(1); }
const LEARN_END = '2017-01-01', VALID_END = '2023-01-01';
const periodOf = d => d < LEARN_END ? 'learn' : d < VALID_END ? 'valid' : 'holdout';

// ---------- CSV ----------
const lines = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/);
const head = lines.shift().split(',');
const csv = new Map();
const csvIssues = [];
for (const line of lines) {
  const c = line.split(',');
  const date = (c[0] || '').trim();
  if (!date) continue;
  if (csv.has(date)) csvIssues.push({ date, issue: 'duplicate date' });
  const raw = c.slice(1);
  if (raw.length !== 27) { csvIssues.push({ date, issue: 'wrong field count ' + raw.length }); continue; }
  const vals = raw.map(t => (t || '').trim());
  const ok = vals.every(t => /^\d{1,2}$/.test(t));
  if (!ok) { csvIssues.push({ date, issue: 'non-numeric field' }); continue; }
  csv.set(date, { 0: vals.map(v => v.padStart(2, '0')) });
  csv.get(date).nums = csv.get(date)[0];
}
const fieldNames = ['special', ...head.slice(2)];

// ---------- API JSONL ----------
const api = new Map();
const apiIssues = [];
let apiRecords = 0, apiErrors = 0, apiEmpty = 0;
for (const line of fs.readFileSync(apiPath, 'utf8').trim().split(/\r?\n/)) {
  if (!line.trim()) continue;
  const r = JSON.parse(line);
  apiRecords++;
  if (r.error) { apiErrors++; apiIssues.push({ date: r.date, issue: 'error', detail: r.error }); continue; }
  if (r.empty) { apiEmpty++; continue; }
  if (!Array.isArray(r.nums) || r.nums.length !== 27) { apiIssues.push({ date: r.date, issue: 'bad nums length' }); continue; }
  api.set(r.date, { nums: r.nums, prizes: r.prizes, url: r.url });
}

// ---------- So sánh CSV vs API ----------
const perPeriod = { learn: { dates: 0, exact: 0, mismatchDates: 0, fieldsCompared: 0, fieldMismatches: 0 }, valid: { dates: 0, exact: 0, mismatchDates: 0, fieldsCompared: 0, fieldMismatches: 0 }, holdout: { dates: 0, exact: 0, mismatchDates: 0, fieldsCompared: 0, fieldMismatches: 0 } };
const mismatches = [];
let onlyCsv = [], onlyApi = [], newDates = [];
for (const [date, c] of csv) {
  const a = api.get(date);
  if (!a) { onlyCsv.push(date); continue; }
  const per = periodOf(date);
  perPeriod[per].dates++;
  let bad = 0;
  for (let i = 0; i < 27; i++) {
    perPeriod[per].fieldsCompared++;
    if (c.nums[i] !== a.nums[i]) {
      bad++;
      perPeriod[per].fieldMismatches++;
      if (mismatches.length < 200) mismatches.push({ date, period: per, field: fieldNames[i], csv: c.nums[i], api2: a.nums[i], apiFull: c.nums[i], i });
    }
  }
  if (bad === 0) perPeriod[per].exact++; else perPeriod[per].mismatchDates++;
}
// Phân loại ngày lệch: chỉ khác thứ tự trong cùng giải / khác thứ tự toàn bộ (cùng tập 27 số) / khác giá trị.
const mismatchClass = { orderOnlySamePrizeMultiset: [], orderOnlySameOverallSet: [], valueMismatch: [] };
for (const date of [...new Set(mismatches.map(m => m.date))]) {
  const c = csv.get(date).nums, a = api.get(date).nums;
  const sortedC = c.slice().sort().join(','), sortedA = a.slice().sort().join(',');
  if (sortedC !== sortedA) { mismatchClass.valueMismatch.push(date); continue; }
  const bounds = [[0, 1], [1, 2], [2, 4], [4, 10], [10, 14], [14, 20], [20, 23], [23, 27]];
  const samePerPrize = bounds.every(([s, e]) => c.slice(s, e).sort().join(',') === a.slice(s, e).sort().join(','));
  if (samePerPrize) mismatchClass.orderOnlySamePrizeMultiset.push(date);
  else mismatchClass.orderOnlySameOverallSet.push(date);
}
// Ngày có 27 số trùng hoàn toàn với một ngày khác (trong cùng nguồn)
function duplicateRows(map) {
  const seen = new Map(), dups = [];
  for (const [date, obj] of map) {
    const key = (obj.nums || []).join(',');
    if (seen.has(key)) dups.push({ date, sameAs: seen.get(key) }); else seen.set(key, date);
  }
  return dups;
}
const csvDuplicates = duplicateRows(csv), apiDuplicates = duplicateRows(api);
for (const [date, a] of api) {
  if (!csv.has(date)) onlyApi.push(date);
}
onlyApi.sort();
// Ngày API có nhưng CSV thiếu: tách ngày mới sau ngày cuối CSV và ngày trong lịch sử
const lastCsvDate = [...csv.keys()].sort().slice(-1)[0];
const apiAfterCsv = onlyApi.filter(d => d > lastCsvDate);
const apiHistoricalGap = onlyApi.filter(d => d <= lastCsvDate);

// ---------- Đối chiếu phụ với xskt (nếu có) ----------
let xsktAudit = null;
if (xsktPath && fs.existsSync(xsktPath)) {
  const xs = new Map();
  let n = 0, errs = 0;
  for (const line of fs.readFileSync(xsktPath, 'utf8').trim().split(/\r?\n/)) {
    if (!line.trim()) continue;
    n++;
    const r = JSON.parse(line);
    if (r.error) { errs++; continue; }
    if (Array.isArray(r.nums) && r.nums.length === 27) xs.set(r.date, r.nums);
  }
  let compared = 0, exact = 0;
  const xsMismatch = [];
  const apiVsXs = { compared: 0, exact: 0, examples: [] };
  for (const [date, nums] of xs) {
    const a = api.get(date), c = csv.get(date);
    if (a && c) {
      compared++;
      if (nums.join(',') === a.nums.join(',') && nums.join(',') === c.nums.join(',')) exact++;
      else if (xsMismatch.length < 20) xsMismatch.push({ date, xskt: nums, api: a.nums, csv: c.nums });
    }
    if (a) {
      apiVsXs.compared++;
      if (nums.join(',') === a.nums.join(',')) apiVsXs.exact++;
      else if (apiVsXs.examples.length < 20) apiVsXs.examples.push({ date, xskt: nums, api: a.nums });
    }
  }
  xsktAudit = { records: n, errors: errs, validDates: xs.size, datesWithAllThree: compared, allThreeExact: exact, mismatchExamples: xsMismatch, apiVsXskt: apiVsXs };
}

const out = {
  sources: {
    csv: { dates: csv.size, firstDate: [...csv.keys()].sort()[0], lastDate: lastCsvDate, schemaIssues: csvIssues.length, schemaIssueExamples: csvIssues.slice(0, 10) },
    api: { records: apiRecords, validDates: api.size, errors: apiErrors, emptyDays: apiEmpty, issueExamples: apiIssues.slice(0, 20) }
  },
  split: { learn: '2005-10-01 → 2016-12-31', valid: '2017-01-01 → 2022-12-31', holdout: '2023-01-01 → ' + lastCsvDate },
  comparison: {
    datesCompared: perPeriod.learn.dates + perPeriod.valid.dates + perPeriod.holdout.dates,
    drawsExact: perPeriod.learn.exact + perPeriod.valid.exact + perPeriod.holdout.exact,
    drawsMismatch: perPeriod.learn.mismatchDates + perPeriod.valid.mismatchDates + perPeriod.holdout.mismatchDates,
    fieldsCompared: perPeriod.learn.fieldsCompared + perPeriod.valid.fieldsCompared + perPeriod.holdout.fieldsCompared,
    fieldMismatches: perPeriod.learn.fieldMismatches + perPeriod.valid.fieldMismatches + perPeriod.holdout.fieldMismatches,
    byPeriod: perPeriod,
    mismatchClass,
    csvDuplicateResultDates: csvDuplicates,
    apiDuplicateResultDates: apiDuplicates,
    mismatchExamples: mismatches
  },
  missingDates: {
    inCsvNotApi: onlyCsv.length,
    examplesInCsvNotApi: onlyCsv.slice(0, 20),
    inApiNotCsvHistorical: apiHistoricalGap.length,
    historicalGapDates: apiHistoricalGap.slice(0, 30),
    inApiAfterCsvLastDate: apiAfterCsv.length,
    datesAfterCsvLastDate: apiAfterCsv
  },
  xsktAudit,
  notes: [
    'So sánh giá trị 2 chữ số cuối của 27 giải (ĐB, G1–G7) theo đúng thứ tự cột CSV; nguồn đối chiếu là kết quả công bố độc lập (API xosovnm, và xskt.net nếu có).',
    'CSV dùng giá trị 2 chữ số cuối; không kiểm tra các chữ số đứng trước trong giải 3–5 chữ số.',
    'Ngày API có mà CSV không có được báo riêng: ngày mới sau kỳ cuối CSV, và ngày trống lịch sử trong dải CSV.'
  ]
};
console.log(JSON.stringify(out, null, 2));
