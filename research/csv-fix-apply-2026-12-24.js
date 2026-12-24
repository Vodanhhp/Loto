// Sửa 1 kỳ sai (2006-09-21) và bổ sung 3 kỳ thiếu (2009-06-09, 2011-04-26, 2011-04-27)
// vào CSV nguồn XSMB 2 chữ số cuối, sau khi đối chiếu độc lập nhiều nguồn.
// Nguồn đối chiếu: API xosovnm (JSONL đã thu), Minh Ngọc, xskt.net (nếu trang có bảng), xsmb.me (bảng năm, ĐB).
// Chạy: node research/csv-fix-apply-2026-12-24.js <input.csv> <xosovnm.jsonl> <output.csv> [verify.json]
const fs = require('fs');
const crypto = require('crypto');

const [csvIn, apiPath, csvOut, verifyOut] = process.argv.slice(2);
if (!csvIn || !apiPath || !csvOut) {
  console.error('Thiếu tham số: <input.csv> <xosovnm.jsonl> <output.csv> [verify.json]');
  process.exit(1);
}

const FIX_DATES = ['2006-09-21', '2009-06-09', '2011-04-26', '2011-04-27'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sha256 = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

function parseCsv(path) {
  const text = fs.readFileSync(path, 'utf8');
  const lines = text.split(/\r?\n/).filter(l => l.length > 0);
  const header = lines.shift();
  const rows = lines.map(line => {
    const c = line.split(',');
    return { date: c[0].trim(), vals: c.slice(1).map(v => v.trim()) };
  });
  return { header, rows };
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (LotoLab research)' } });
  if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + url);
  return res.text();
}

// ---------- Nguồn API (JSONL) ----------
const api = new Map();
for (const line of fs.readFileSync(apiPath, 'utf8').trim().split(/\r?\n/)) {
  if (!line.trim()) continue;
  const r = JSON.parse(line);
  if (!r.error && !r.empty && Array.isArray(r.nums) && r.nums.length === 27) api.set(r.date, { nums: r.nums, prizes: r.prizes, url: r.url });
}

// ---------- Minh Ngọc: đủ 27 giải ----------
function parseMinhNgoc(html) {
  const prizeOrder = [
    ['db', 1], ['1', 1], ['2', 2], ['3', 6], ['4', 4], ['5', 6], ['6', 3], ['7', 4]
  ];
  const all = [];
  for (const [cls, count] of prizeOrder) {
    const re = new RegExp('class="giai' + cls + '"[^>]*>([\\s\\S]*?)</td>');
    const m = html.match(re);
    if (!m) return null;
    let nums = [...m[1].matchAll(/<div>\s*(\d+)\s*<\/div>/g)].map(x => x[1]);
    // Một số trang cũ ghi nhiều số trong cùng một div, cách nhau khoảng trắng.
    if (nums.length === 1 && count > 1) {
      const parts = nums[0].trim().split(/\s+/);
      if (parts.length === count) nums = parts;
    }
    if (nums.length !== count) return null;
    all.push(...nums);
  }
  if (all.length !== 27) return null;
  return {
    full: all,
    nums: all.map(v => v.slice(-2).padStart(2, '0'))
  };
}

// ---------- xskt.net: trang có bảng kết quả ----------
function parseXskt(html) {
  const nums = [];
  const re = /class="txt-(?:special|normal)-prize"[^>]*>\s*(\d+)\s*</g;
  let m;
  while ((m = re.exec(html)) !== null) nums.push(m[1]);
  if (nums.length !== 27) return null;
  return {
    full: nums,
    nums: nums.map(v => v.slice(-2).padStart(2, '0'))
  };
}

// ---------- xsmb.me: bảng giải ĐB theo năm ----------
function parseXsmbMe(html, date) {
  const [y, mo, d] = date.split('-');
  const key = `title="${Number(d)}-${Number(mo)}-${y}"`;
  const idx = html.indexOf(key);
  if (idx < 0) return null;
  const cell = html.slice(idx, html.indexOf('</td>', idx));
  const digits = cell.replace(/<[^>]*>/g, ' ').replace(/[^0-9]/g, '');
  if (digits.length < 5) return null;
  const full = digits.slice(-5);
  return { db: full, db2: full.slice(-2) };
}

function parseXoso(html) {
  // Trang xoso.com.vn: tìm bảng kết quả, các ô số 2–5 chữ số.
  // Chỉ dùng để tham khảo thêm; không bắt buộc phải có.
  const out = [];
  const re = /class="[^"]*(?:special|prize)[^"]*"[^>]*>([\s\S]{0,400}?)<\/td>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const nums = [...m[1].matchAll(/(\d{2,5})/g)].map(x => x[1]);
    out.push(...nums);
  }
  return out.length >= 27 ? out.slice(0, 27) : null;
}

async function verifyDate(date) {
  const [y, mo, d] = date.split('-');
  const mnUrl = `https://www.minhngoc.net.vn/ket-qua-xo-so/mien-bac/${d}-${mo}-${y}.html`;
  const xkUrl = `https://xskt.net/xsmb/${d}-${mo}-${y}`;
  const xmUrl = `https://xsmb.me/thong-ke-giai-dac-biet-nam-${y}.html`;
  const xoUrl = `https://xoso.com.vn/xsmb-${d}-${mo}-${y}.html`;
  const a = api.get(date);
  const result = { date, api: a ? { nums: a.nums, prizes: a.prizes, url: a.url } : null, sources: {} };

  try {
    const mnHtml = await fetchText(mnUrl);
    await sleep(5200); // Minh Ngọc khuyến nghị giãn cách tối thiểu 5 giây
    const mn = parseMinhNgoc(mnHtml);
    result.sources.minhNgoc = mn ? { url: mnUrl, full: mn.full, nums: mn.nums, matchesApi: !!a && mn.nums.join(',') === a.nums.join(',') } : { url: mnUrl, error: 'parse failed' };
  } catch (e) { result.sources.minhNgoc = { url: mnUrl, error: String(e.message || e) }; }

  try {
    const xkHtml = await fetchText(xkUrl);
    const xk = parseXskt(xkHtml);
    result.sources.xskt = xk ? { url: xkUrl, full: xk.full, nums: xk.nums, matchesApi: !!a && xk.nums.join(',') === a.nums.join(',') } : { url: xkUrl, error: 'no result table' };
  } catch (e) { result.sources.xskt = { url: xkUrl, error: String(e.message || e) }; }

  try {
    const xmHtml = await fetchText(xmUrl);
    const xm = parseXsmbMe(xmHtml, date);
    result.sources.xsmbMe = xm ? { url: xmUrl, db: xm.db, db2: xm.db2, matchesApi: !!a && xm.db2 === a.nums[0] } : { url: xmUrl, error: 'date not found' };
  } catch (e) { result.sources.xsmbMe = { url: xmUrl, error: String(e.message || e) }; }

  try {
    const xoHtml = await fetchText(xoUrl);
    const xo = parseXoso(xoHtml);
    result.sources.xoso = xo ? { url: xoUrl, full: xo, matchesApi: !!a && xo.map(v => v.slice(-2).padStart(2, '0')).join(',') === a.nums.join(',') } : { url: xoUrl, error: 'parse failed' };
  } catch (e) { result.sources.xoso = { url: xoUrl, error: String(e.message || e) }; }

  return result;
}

(async () => {
  const before = parseCsv(csvIn);
  if (before.header.split(',').length !== 28) throw new Error('Header CSV không đúng 28 cột');
  const map = new Map(before.rows.map(r => [r.date, r.vals]));
  const beforeDates = new Set(map.keys());

  const verification = [];
  for (const date of FIX_DATES) {
    const v = await verifyDate(date);
    verification.push(v);
  }

  // Điều kiện chấp nhận: API phải có đủ 27 số; Minh Ngọc khớp API cả 27 ô;
  // xsmb.me (ĐB) khớp API; xskt/xoso nếu đọc được thì phải khớp API.
  const problems = [];
  for (const v of verification) {
    if (!v.api) { problems.push(v.date + ': API thiếu'); continue; }
    const mn = v.sources.minhNgoc;
    if (!mn || !mn.matchesApi) problems.push(v.date + ': Minh Ngọc không khớp API hoặc không đọc được');
    const xm = v.sources.xsmbMe;
    if (!xm || !xm.matchesApi) problems.push(v.date + ': xsmb.me không khớp API hoặc không đọc được');
    const xk = v.sources.xskt;
    if (xk && !xk.error && !xk.matchesApi) problems.push(v.date + ': xskt.net không khớp API');
    const xo = v.sources.xoso;
    if (xo && !xo.error && !xo.matchesApi) problems.push(v.date + ': xoso.com.vn không khớp API');
  }

  const fixedRows = [];
  const changes = [];
  for (const v of verification) {
    const date = v.date;
    if (!v.api) continue;
    const newVals = v.api.nums.map(x => String(parseInt(x, 10))); // CSV nguồn ghi số không có số 0 đứng đầu
    const existed = map.has(date);
    const oldVals = existed ? map.get(date) : null;
    if (existed && oldVals.join(',') === newVals.join(',')) continue;
    map.set(date, newVals);
    changes.push({
      date,
      action: existed ? 'replace' : 'insert',
      oldVals: oldVals ? oldVals.map(x => x.padStart(2, '0')) : null,
      newVals: newVals.map(x => x.padStart(2, '0')),
      newFull: v.api.prizes,
      sourcesAgree: {
        minhNgoc: v.sources.minhNgoc && v.sources.minhNgoc.matchesApi,
        xskt: v.sources.xskt && !v.sources.xskt.error ? v.sources.xskt.matchesApi : null,
        xsmbMe: v.sources.xsmbMe && v.sources.xsmbMe.matchesApi,
        xoso: v.sources.xoso && !v.sources.xoso.error ? v.sources.xoso.matchesApi : null
      }
    });
  }

  if (problems.length > 0) {
    console.error('KHÔNG ÁP DỤNG SỬA vì đối chiếu chưa đạt:\n' + problems.join('\n'));
    console.log(JSON.stringify({ applied: false, problems, verification }, null, 2));
    process.exit(2);
  }

  const rows = [...map.entries()].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  const out = [before.header, ...rows.map(([date, vals]) => [date, ...vals].join(','))].join('\n') + '\n';
  fs.writeFileSync(csvOut, out, 'utf8');

  const summary = {
    applied: true,
    input: { path: csvIn, draws: before.rows.length, firstDate: before.rows[0].date, lastDate: before.rows.at(-1).date, sha256: sha256(csvIn) },
    output: { path: csvOut, draws: rows.length, firstDate: rows[0][0], lastDate: rows.at(-1)[0], sha256: sha256(csvOut) },
    addedRows: changes.filter(c => c.action === 'insert').length,
    replacedRows: changes.filter(c => c.action === 'replace').length,
    changes,
    verification,
    criteria: 'API có đủ 27 số; Minh Ngọc khớp API cả 27 ô; xsmb.me khớp ĐB; xskt.net và xoso.com.vn (nếu đọc được) khớp API. Chỉ sửa 4 kỳ chỉ định; không sửa 2006-06-17 (xung đột nguồn chưa phân xử).',
    notes: [
      'CSV nguồn lưu 2 chữ số cuối, không có số 0 đứng đầu; output giữ đúng định dạng đó.',
      '2006-09-21 trước đây trùng nguyên hàng 2006-09-25; đã thay bằng kết quả 21/09/2006 (ĐB 62197).',
      '3 kỳ bổ sung: 2009-06-09 (ĐB 84202), 2011-04-26 (ĐB 16142), 2011-04-27 (ĐB 12856).'
    ]
  };
  if (verifyOut) fs.writeFileSync(verifyOut, JSON.stringify(summary, null, 2), 'utf8');
  console.log(JSON.stringify(summary, null, 2));
})().catch(e => { console.error(e); process.exit(1); });
