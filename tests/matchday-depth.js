const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let seed=8301;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const load=new Function('Math','document','localStorage',src+`
  render=()=>{};
  return {newGame,standings,rankCompetition,positionFit,effectiveOverall,pickLineup,
    commitSquadSwap,simulateMatch,recordScorers,ensureAccessPlayoffs,simulateAccessPlayoffs,
    resolveAccessPlayoffs,accessPromoted,leagueZone,scrTable,scrScorers,buildVisualPlay,
    advanceVisualPlay,getS:()=>S};
`);
const storage=new Map();
const api=load(math,{querySelector:()=>null,getElementById:()=>null},{
  getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)
});
api.newGame(0,'A','Teste');
const s=api.getS(),club=s.clubs[s.clubId];
assert.equal(api.positionFit({pos:'ZAG'},{pos:'ZAG'}),1);
assert(api.effectiveOverall({pos:'ZAG'},{pos:'ATA',ovr:80})<80);
const xi=api.pickLineup(club,club.formation);
const index=xi.findIndex(x=>x.player.pos!=='GK');
const used=new Set(xi.map(x=>x.id));
const reserve=club.squad.find(p=>!used.has(p.id)&&!p.injured&&p.pos!=='GK');
assert(reserve);
assert(api.commitSquadSwap(index,xi[index].id,reserve.id,club.formation));
assert.equal(api.pickLineup(club,club.formation)[index].id,reserve.id);
assert(!api.commitSquadSwap(index,xi[index].id,reserve.id,club.formation));
const match=api.simulateMatch(s.clubId,Object.keys(s.clubs).find(id=>id!==s.clubId&&s.clubs[id].div==='A'));
assert.equal(match.details.goals.length,match.gh+match.ga);
const fixture={h:match.h,a:match.a,details:match.details};
// The home ID is supplied explicitly because simulation returns the score and details.
fixture.h=s.clubId;
api.recordScorers(fixture,{kind:'league'},'test');
const count=s.scorerLedger.reduce((n,x)=>n+x.goals,0);
assert.equal(count,match.gh+match.ga);
api.recordScorers(fixture,{kind:'league'},'test');
assert.equal(s.scorerLedger.reduce((n,x)=>n+x.goals,0),count);
assert.equal(api.leagueZone('A',0,20).key,'lib');
assert.equal(api.leagueZone('A',19,20).key,'relegation');
assert.equal(api.leagueZone('B',2,20).key,'playoff');
const playoffs=api.ensureAccessPlayoffs();
assert.equal(playoffs.pairs.length,2);
api.simulateAccessPlayoffs();
assert(playoffs.finished);
assert.equal(new Set(api.accessPromoted()).size,4);
const winners=playoffs.pairs.map(p=>p.winner);
api.resolveAccessPlayoffs();
assert.deepEqual(playoffs.pairs.map(p=>p.winner),winners);
console.log('Matchday depth: positions, swaps, scorers, zones and access playoffs passed.');
