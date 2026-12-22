const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let seed=73519;const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const doc={querySelector:()=>null,getElementById:()=>null,querySelectorAll:()=>[]};
const game=new Function('Math','document','window','localStorage',src+`
 render=()=>{};
 return {newGame,doMatch,simulateMatch,simulateMinute,updatePlayerMotion,athleteProfile,
 matchKit,matchMinute,editorialArt,scrNews,registerWorldInjury,updateCohesion,
 lineupContinuity,live:()=>LV,state:()=>S};
`)(math,doc,{scrollTo(){}},{setItem(){},getItem(){return null},removeItem(){}});
game.newGame(0,'A','Teste',false);
const s=game.state();delete s.agenda;
const h=s.clubId,a=Object.keys(s.clubs).find(id=>id!==h&&s.clubs[id].div==='A');
const result=game.simulateMatch(h,a);
assert(result.gh>=0&&result.ga>=0);
assert(s.news.some(n=>n.category==='match'&&n.context?.analysis&&n.context.reactions.length));
assert(s.clubs[h].cohesionGames>0);
assert.notDeepEqual(game.matchKit({name:'Flamengo'},'h',{name:'Palmeiras'}).slice(0,2),
  game.matchKit({name:'Palmeiras'},'a',{name:'Flamengo'}).slice(0,2));
const images=new Set();
for(const type of ['match','injury','market','tactics','fans','cup','season','club'])
 for(let i=0;i<48;i++)images.add(game.editorialArt(type,i));
assert.equal(images.size,384,'distinct local editorial illustrations');
s.fixturesA=[{h,a,r:0,played:false}];
game.doMatch();const live=game.live();
game.simulateMinute(1);
game.updatePlayerMotion(.1);
const before=structuredClone(live.positions);
for(let i=0;i<80;i++)game.updatePlayerMotion(.1);
assert.notDeepEqual(live.positions,before,'players change position');
assert(Object.values(live.positions.h).every(p=>p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100));
const item=live.hLineup.find(x=>x.slot.r!=='GK');
game.registerWorldInjury(item,'h',12);
assert(item.player.injured&&Number.isFinite(item.player.fitOnDay));
assert(s.news.some(n=>n.category==='injury'));
assert(game.scrNews().includes('Reações da torcida'));
console.log('World: motion, kits, cohesion, injuries, contextual news and 384 illustrations passed.');
