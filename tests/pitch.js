const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(require('node:path').join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let seed=12345,fail=false;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const a=new Function('Math','document','localStorage',src+`
render=()=>{};
return {newGame,get:()=>S.clubs[S.clubId],pickLineup,squadOptions,commitSquadSwap,scrSquad,FORMATIONS_POS,LINEUP_PLANS};
`)(math,{querySelector:()=>null},{setItem(){if(fail)throw Error('quota')}});
let cases=0,swaps=0,blocked=0;
for(const d of ['A','B'])for(let i=0;i<20;i++){
 a.newGame(i,d,'Teste');
 const c=a.get();
 for(const f of Object.keys(a.FORMATIONS_POS))for(const plan of Object.keys(a.LINEUP_PLANS)){
  c.formation=f;c.lineupPlan=plan;delete c.startingXI;
  const xi=a.pickLineup(c,f),ids=xi.map(x=>x.id);
  assert.equal(xi.length,11);
  const html=a.scrSquad();
  assert.equal((html.match(/class="xi-man"/g)||[]).length,11);
  for(let n=0;n<11;n++){
   const p=xi[n].player;
   const options=a.squadOptions(c,xi,n);
   for(const {p:q} of options){assert(!q.injured&&!ids.includes(q.id));assert.equal(q.pos==='GK',xi[n].slot.r==='GK')}
   if(!options.length)continue;
   const q=options[0].p,swap=()=>a.commitSquadSwap(n,p.id,q.id,f);
   q.injured=true;assert(!swap());q.injured=false;
   fail=true;assert(!swap());fail=false;assert(!c.startingXI);blocked+=2;
   assert(swap());assert(!swap());
   const expected=ids.slice();expected[n]=q.id;
   assert.deepEqual(a.pickLineup(c,f).map(x=>x.id),expected);
   q.injured=true;assert(!a.pickLineup(c,f).some(x=>x.id===q.id));q.injured=false;
   delete c.startingXI;swaps++;
  }
  const prev=xi[0].player.fatigue;xi[0].player.fatigue=95;
  c.startingXI={formation:f,ids};assert(a.scrSquad().includes('! 95%'));xi[0].player.fatigue=prev;
  cases++;
 }
 const old=c.squad;c.squad=old.slice(0,9);
 assert(a.scrSquad().includes('Faltam atletas'));c.squad=old;
}
console.log({cases,swaps,blocked});
