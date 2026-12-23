const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
const doc={querySelector:()=>null,getElementById:()=>null,querySelectorAll:()=>[]};
const math=Object.create(Math);let seed=993;
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const game=new Function('Math','document','window','localStorage','requestAnimationFrame','cancelAnimationFrame',src+`
 render=()=>{};
 return {newGame,toggleLive,doMatch,liveLoop,startSecondHalf,coachDecision,advanceVisualPlay,
  updatePlayerMotion,live:()=>LV,state:()=>S};
`)(math,doc,{scrollTo(){}},{setItem(){},getItem(){return null}},()=>1,()=>{});
game.newGame(0,'A','Teste',false);
const s=game.state();delete s.agenda;
s.fixturesA=[{h:'A0',a:'A1',r:0,played:false}];
game.doMatch();
const live=game.live();live.rafId=1;live.lastTime=0;
game.liveLoop(16);
assert.equal(live.curMin,0);assert.equal(live.lastSimMin,0);
game.toggleLive();live.lastTime=0;game.liveLoop(16);
assert.equal(live.lastSimMin,1);
assert(live.visibleScore&&live.staging,'events must wait for the play animation');
assert(live.visual?.path.length===5,'play has a visible route');
const before=structuredClone(live.positions);
for(let t=32;t<=160;t+=16)game.liveLoop(t);
assert.notDeepEqual(live.positions,before,'players move over time');
assert(live.curMin<0.1,'default clock is paced');
let t=160;
while(!live.halftime&&t<200000){t+=100;game.liveLoop(t);}
assert(live.halftime&&live.curMin===45&&!live.playing);
assert(!live.staging&&!live.visibleScore,'halftime resolves pending events');
game.startSecondHalf();live.rafId=1;live.lastTime=t;game.liveLoop(t+100);
assert.equal(live.lastSimMin,46);
const coach={adaptability:100};
const chase=game.coachDecision({minute:80,diff:-1,style:'balanced',mentality:0,opponent:'block',coach});
const protect=game.coachDecision({minute:80,diff:1,style:'balanced',mentality:0,opponent:'direct',coach});
assert(chase&&chase.mentality>0&&chase.formation==='4-2-3-1');
assert(protect&&protect.mentality<0&&protect.formation==='5-3-2');
const reply=game.coachDecision({minute:32,diff:0,style:'balanced',mentality:0,
  opponent:'press',opponentChanged:true,coach});
assert(reply&&reply.style==='direct','the rival responds to a tactical change');
console.log('Live pacing, independent movement, staged events, halftime and coaching decisions passed.');
