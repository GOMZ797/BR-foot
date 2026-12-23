const fs=require('fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('src/match-world.js','utf8');
const touch=new Function('clamp',src.slice(src.indexOf('function worldTouch('),src.indexOf('function drawField('))+';return worldTouch')((x,a,b)=>Math.max(a,Math.min(b,x)));
const run=(v,t,d=1,owner=true)=>touch(v,t,{preferred:1,touch:1},{phase:1,angle:0},d,0,owner,!owner);
assert.equal(run({},.23).pass,1);
assert.equal(run({},.35).pass,0);
assert(run({},.46).pass>0&&run({},.46).pass<1);
assert(run({duel:'won'},.12).shield>0);
assert(run({duel:'lost'},.12,1,false).tackle>0);
assert.equal(run({duel:'won'},.12,15,false).tackle,0);
for(const v of [{route:'carry'},{breakaway:true}]){
  const a=v.breakaway?.46:0,b=v.breakaway?.70:.73;
  assert(run(v,a+(b-a)/8).cut>0);
  assert(run(v,a+3*(b-a)/8).cut<0);
  assert.equal(run(v,b+.001).weight,0);
  for(let i=0;i<101;i++){
    const r=run(v,i/100);
    assert(Math.hypot(r.x,r.y)<5);
    assert.equal(run(v,i/100,20).weight,0);
  }
}
console.log('Touches, dribbles and contests passed');