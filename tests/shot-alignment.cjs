const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
const doc={querySelector:()=>null,getElementById:()=>null,querySelectorAll:()=>[]};
const math=Object.create(Math);let seed=993;
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const game=new Function('Math','document','window','localStorage','requestAnimationFrame','cancelAnimationFrame',src+`
 render=()=>{};
 return {simulateMinute,buildVisualPlay,newGame,doMatch,liveLoop,startSecondHalf,coachDecision,advanceVisualPlay,
  updatePlayerMotion,live:()=>LV,state:()=>S};
`)(math,doc,{scrollTo(){}},{setItem(){},getItem(){return null}},()=>1,()=>{});
let total=0,far=0;
for(let j=0;j<3;j++){
seed=993+j;
game.newGame(0,'A','Teste',false);
const s=game.state();delete s.agenda;
s.fixturesA=[{h:'A0',a:'A1',r:0,played:false}];
game.doMatch();
const live=game.live();

let distances=[];
for(let m=1;m<=90;m++){
 live.staging=true;live.stageEvents=[];game.simulateMinute(m);
 const shot=live.stageEvents.find(x=>x.type?.startsWith('shot_')&&x.playerId!=null);
 game.buildVisualPlay(m,live.stageEvents);
 for(let frame=1;frame<=34;frame++){
  live.curMin=m-1+frame*.0294;game.advanceVisualPlay();game.updatePlayerMotion(.098);
  if(frame===31&&live.visual.outlet){
   const p=live.positions[live.visual.side][live.visual.outlet.id];
   assert(Math.hypot(p.x-live.ballX,p.y-live.ballY)<.001);
  }
  if(frame===31&&live.visual.finish&&shot.type==='shot_save'){
   const f=live.visual.finish,k=live.positions[f.other][f.keeperId];
   assert(Math.hypot(k.x-live.ballX,k.y-live.ballY)<.001);
  }
  if(frame===25&&shot&&live.playState.chanceType!=='one_on_one'){
   const p=live.positions[shot.team][shot.playerId],q=live.visual.path[3];
   if(live.visual.finish)assert(Math.hypot(p.x-q.x,p.y-q.y)<.001);
   distances.push(Math.hypot(p.x-q.x,p.y-q.y));
  }
 }
}
total+=distances.length;far+=distances.filter(d=>d>5).length;
}
assert(total>0&&far===0,'striker must reach shot location');
console.log('Shot alignment',total,far);
