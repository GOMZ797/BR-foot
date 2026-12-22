const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const js = read('src/game.js').trim();
const css = read('src/matchday.css');
let html = read('index.html');
const script = /(<script[^>]*>)[\s\S]*?(<\/script>)/i;
const style = /(<style id="matchday-design">)[\s\S]*?(<\/style>)/i;
if (!script.test(html) || !style.test(html)) throw new Error('Marcadores HTML ausentes');
html = html.replace(script, (_, a, b) => a + '\n' + js + '\n' + b)
  .replace(style, (_, a, b) => a + css + b);
fs.writeFileSync(path.join(root, 'index.html'), html);
