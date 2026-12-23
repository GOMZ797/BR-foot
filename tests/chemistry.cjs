const assert=require('node:assert/strict');
const s=require('fs').readFileSync('src/match-world.js','utf8');
const {recordPartnerships:add,chemistryReport:report,updateCohesion:finish}=new Function('clamp','clubStyle',
 s.slice(s.indexOf('function partnershipKeys('),s.indexOf('function registerWorldInjury('))+
 'return {recordPartnerships,chemistryReport,updateCohesion}')((v,a,b)=>Math.max(a,Math.min(b,v)),()=> 'press');
const xi=['GK','DEF','DEF','MID','MID','ATT','ATT','DEF','MID'].map((r,id)=>({id,slot:{r,x:id>6?10:50}}));
const sub=xi.map(p=>p.id===6?{...p,id:9}:p);
const club={formation:'4-3-3'};
const play=(t,line,n)=>add(t,line,club.formation,'press',n);
const tally={};
play(tally,xi,60);play(tally,sub,30);
finish(club,xi,tally);
assert.equal(club.partnerships['ATT:5:6'],60);
assert.equal(club.partnerships['ATT:5:9'],30);
assert.equal(club.partnerships['DEF:1:2'],90);
for(let i=0;i<7;i++){const t={};play(t,xi,90);finish(club,xi,t)}
const full=report(club,xi);
assert.equal(full.plan,1);
assert.equal(full.atk,1.02);
assert.equal(report(club,sub).def,full.def);
assert.ok(report(club,sub).atk<full.atk);
assert.equal(report(club,xi,'4-4-2').plan,0);
assert.equal(report(club,xi,club.formation,'block').plan,0);
assert.deepEqual(report(JSON.parse(JSON.stringify(club)),xi),full);
assert.equal(club.partnerships['ATT:5:9'],undefined);
console.log('Chemistry OK');
