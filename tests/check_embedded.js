const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const source = fs.readFileSync(path.join(__dirname, '../src/game.js'), 'utf8').trim();
const match = html.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
if (!match) throw new Error('index.html has no embedded game script');
if (match[1].trim() !== source) throw new Error('index.html embedded JS differs from src/game.js');
console.log(JSON.stringify({ ok: true, embeddedSourceMatches: true, sourceBytes: Buffer.byteLength(source) }));
