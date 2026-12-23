const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('src/match-world.js','utf8'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const body=s.slice(s.indexOf('function worldReceiverWeight'),s.indexOf('function worldFinisherWeight'));
const weight=new Function('clamp',body+';return worldReceiverWeight;')(clamp);
const a={slot:{r:'MID',x:50,y:50},player:{tec:85,pas:85,fatigue:0}};
const b={...a,player:{tec:60,pas:60,fatigue:80}};
assert(weight(a,'h',50,{x:50,y:50})>weight(b,'h',50,{x:50,y:50}));
assert(weight(a,'h',50,{x:50,y:50})>weight(a,'h',50,{x:10,y:10}));
console.log('Receiver preferences passed.');
