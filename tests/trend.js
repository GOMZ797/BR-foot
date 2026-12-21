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
a.newGame(0,'B','Longa');
let matches=0;
for(let n=0;n<15;n++){
 const s=a.state();assert.equal(s.season,2026+n);a.full();
 assert.equal(s.agenda.index,a.slots.length);assert.equal(s.fired,false);
 assert(s.fixturesA.concat(s.fixturesB).every(m=>m.played));
 league(s.fixturesA);league(s.fixturesB);matches+=760;
 const fx=s.fixturesA,top=a.standings('A'),clubs=top.map(x=>s.clubs[x.id]);
 const ovr=clubs.map(c=>c.squad.map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11).reduce((x,y)=>x+y,0)/11);
 console.log(s.season, (fx.reduce((x,y)=>x+y.gh+y.ga,0)/380).toFixed(2),top[0].pts,top[19].pts,Math.min(...ovr).toFixed(1),Math.max(...ovr).toFixed(1),clubs.filter(c=>c.money<0).length);
 assert(s.libertadores.winner&&s.copaBrasil.winner);
 assert(a.validSaveData(s));assert(a.scrHub().includes('Nova temporada'));
 if(n<14)a.newSeason();
}
console.log({years:15,matches,boardDismissalDisabled:true});
