// 从 GitHub 开源项目 youanzhan25-debug/jijiao-grade7-flashcards 提取冀教版七上/七下单词表
const fs = require('fs');

const URL = 'https://raw.githubusercontent.com/youanzhan25-debug/jijiao-grade7-flashcards/main/index.html';
const OUT = process.argv[2] || './engWords.json';

(async () => {
  const html = await (await fetch(URL)).text();
  const key = 'window.CATALOG=';
  const i = html.indexOf(key);
  if (i < 0) throw new Error('CATALOG not found');
  const start = html.indexOf('[', i);
  // 括号配平，取出完整 JSON 数组
  let depth = 0, end = -1, inStr = false, esc = false;
  for (let p = start; p < html.length; p++) {
    const c = html[p];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === '[') depth++;
    else if (c === ']') { depth--; if (depth === 0) { end = p + 1; break; } }
  }
  const arr = JSON.parse(html.slice(start, end));

  const books = {};
  for (const it of arr) {
    const book = String(it.l1zh || '').replace(/\s+/g, '');
    const unit = String(it.l2zh || '').replace(/\s+/g, ' ').trim();
    const w = String(it.l3en || '').trim();
    const zh = String(it.l3zh || '').trim();
    if (!book || !w) continue;
    books[book] = books[book] || {};
    books[book][unit] = books[book][unit] || [];
    if (!books[book][unit].some(x => x[0] === w)) books[book][unit].push([w, zh]);
  }

  const out = {};
  for (const book of Object.keys(books)) {
    out[book] = Object.keys(books[book]).map(n => ({ n, w: books[book][n] }));
  }
  fs.writeFileSync(OUT, JSON.stringify(out), 'utf8');
  for (const b of Object.keys(out)) {
    const total = out[b].reduce((s, u) => s + u.w.length, 0);
    console.log(`[${b}] units=${out[b].length} words=${total}`);
    out[b].forEach(u => console.log(`  ${u.n}  -> ${u.w.length}`));
  }
  console.log('written', OUT, fs.statSync(OUT).size, 'bytes');
})();
