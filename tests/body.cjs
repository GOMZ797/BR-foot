const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('src/match-world.js','utf8');
const pose=new Function('clamp',src.slice(src.indexOf('function worldBody('),src.indexOf('function updatePlayerMotion('))+';return worldBody')((v,a,b)=>Math.max(a,Math.min(b,v)));
function walk(rate){
  const p={x:20,y:50},trait={strength:1,agility:1};
  function step(dx,contact=0){
    const old={x:p.x,y:p.y};p.x+=dx;
    return pose(p,old,1/rate,trait,-1,contact);
  }
  for(let i=0;i<rate;i++)step(6/rate);
  const before={...p.body};
  assert(before.lean>0&&Math.abs(before.angle)<.01);
  for(let i=0;i<rate/10;i++)step(0);
  assert(p.body.lean<0);assert.equal(p.body.phase,before.phase);
  step(-6/rate,1);
  assert(Math.abs(p.body.angle-before.angle)<=7/rate+.00001);
  assert(p.body.brace>0);
  return before.phase;
}
assert(Math.abs(walk(30)-walk(60))<1e-8);
console.log('Body mechanics passed');