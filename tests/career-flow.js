// Exercise navigation and the real career functions without a browser.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let seed=44331,accept=false;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const run=new Function('Math','document','localStorage','window','confirm','requestAnimationFrame','cancelAnimationFrame','alert',src+`
render=()=>{};
return {newGame,UI,go,routeBar,scrHub,nav,doMatch,showSubs,pickOut,pickIn,setLiveFormation,requestFinish,
  newSeason,simulateDate,standings,makeFixtures,makeRegionalFixtures,scrMatch,
  state:()=>S,live:()=>LV,sub:()=>SUB_STATE,slots:SEASON_SLOTS,validSaveData,
  full:()=>{updateBoardAfter=()=>{};advanceAgenda(SEASON_SLOTS.length)}};
`);
const a=run(math,{querySelector:()=>null,getElementById:()=>null},{setItem(){}},{scrollTo(){}},()=>accept,()=>1,()=>{},()=>{});
function league(f){
 assert.equal(f.length,380);
 assert.equal(new Set(f.map(m=>m.h+'-'+m.a)).size,380);
 for(let i=0;i<38;i++)assert.equal(new Set(f.filter(m=>m.r===i).flatMap(m=>[m.h,m.a])).size,20);
 for(const id of new Set(f.map(m=>m.h))){
  const seq=f.filter(m=>m.h===id||m.a===id).map(m=>m.h===id?'H':'A').join('');
  assert.doesNotMatch(seq,/HHH|AAA/);
  assert.equal(seq.split('H').length-1,19);
  assert([9,10].includes(seq.slice(0,19).split('H').length-1));
 }
}
for(let n=3;n<=20;n++){
 const ids=Array.from({length:n},(_,i)=>'T'+i),f=a.makeRegionalFixtures(ids);
 assert.equal(f.length,n*(n-1)/2);
 assert.equal(new Set(f.map(m=>[m.h,m.a].sort().join('-'))).size,f.length);
 for(const id of ids)assert(Math.abs(f.filter(m=>m.h===id).length-f.filter(m=>m.a===id).length)<=1);
}
const routes=['tactics','academy','fixtures','table','libertadores','regionais','copa','finance','board','news','save','match'];
let decisions=0;
for(const div of ['A','B'])for(let i=0;i<20;i++){
 a.newGame(i,div,'Fluxo');const s=a.state();
 league(s.fixturesA);league(s.fixturesB);
 for(const route of routes){a.go(route);assert.match(a.routeBar(route),/onclick/);decisions++;}
 a.go('hub');const before=s.agenda.index;a.doMatch();
 const lv=a.live(),side=lv.h===s.clubId?'h':'a';
 for(const dest of ['club','squad','competitions','transfers','hub']){
  a.go(dest);assert.equal(a.live(),lv);assert.equal(a.UI.screen,'live');assert.equal(s.agenda.index,before);
 }
 assert(a.nav().includes('showSubs()'));a.showSubs();assert(!lv.playing);
 a.pickOut(1);assert(a.sub());a.setLiveFormation('3-5-2');assert.equal(a.sub(),null);
 a.pickIn(-1);assert.equal(lv[side+'SubsLeft'],5);
 accept=false;a.requestFinish();assert.equal(a.live(),lv);
 accept=true;a.requestFinish();assert.equal(a.live(),null);assert(s.agenda.index>before);
 assert.equal(s.agenda.results.length,1);assert(a.scrMatch().includes('Resultado'));
 assert(a.scrHub().includes('Último jogo'));assert(a.validSaveData(s));
}
console.log({decisions,live:40,regionalSizes:18});
a.newGame(0,'B','Longa');
let matches=0;
for(let n=0;n<15;n++){
 const s=a.state();assert.equal(s.season,2026+n);a.full();
 assert.equal(s.agenda.index,a.slots.length);assert.equal(s.fired,false);
 assert(s.fixturesA.concat(s.fixturesB).every(m=>m.played));
 league(s.fixturesA);league(s.fixturesB);matches+=760;
 assert(s.libertadores.winner&&s.copaBrasil.winner);
 assert(a.validSaveData(s));assert(a.scrHub().includes('Nova temporada'));
 if(n<14)a.newSeason();
}
console.log({years:15,matches,boardDismissalDisabled:true});
