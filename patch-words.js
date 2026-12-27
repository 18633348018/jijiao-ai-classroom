// 把 engWords.json 注入 index.html（在 courseData 之后插入 #engWords 数据块），可重复运行
const fs = require('fs');
const HTML = process.argv[2] || './index.html';
const DATA = process.argv[3] || './engWords.json';

const words = JSON.parse(fs.readFileSync(DATA, 'utf8'));
let html = fs.readFileSync(HTML, 'utf8');

const block = '\n<script type="application/json" id="engWords">' + JSON.stringify(words) + '</script>';
// 先移除旧块
html = html.replace(/\n<script type="application\/json" id="engWords">[\s\S]*?<\/script>/, '');
const anchor = /(<script type="application\/json" id="courseData">[\s\S]*?<\/script>)/;
if (!anchor.test(html)) { console.error('courseData anchor not found'); process.exit(1); }
html = html.replace(anchor, '$1' + block);
fs.writeFileSync(HTML, html, 'utf8');
const total = Object.keys(words).reduce((s, b) => s + words[b].reduce((x, u) => x + u.w.length, 0), 0);
console.log('injected books=' + Object.keys(words).length + ' words=' + total + ' size=' + block.length);
