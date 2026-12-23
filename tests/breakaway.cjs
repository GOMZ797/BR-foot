const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
const doc={querySelector:()=>null,getElementById:()=>null,querySelectorAll:()=>[]};
const math=Object.create(Math);let seed=993;
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const game=new Function('Math','document','window','localStorage','requestAnimationFrame','cancelAnimationFrame',src+`
 render=()=>{};
 return {buildVisualPlay,newGame,doMatch,liveLoop,startSecondHalf,coachDecision,advanceVisualPlay,
  updatePlayerMotion,live:()=>LV,state:()=>S};
`)(math,doc,{scrollTo(){}},{setItem(){},getItem(){return null}},()=>1,()=>{});
game.newGame(0,'A','Teste',false);
const s=game.state();delete s.agenda;
s.fixturesA=[{h:'A0',a:'A1',r:0,played:false}];
game.doMatch();
const live=game.live();
for(const side of ['h','a'])for(const type of ['shot_goal','shot_save','shot_miss']){
  const other=side==='h'?'a':'h';
  const striker=live[side+'Lineup'].find(x=>x.slot.r==='ATT')||live[side+'Lineup'].find(x=>x.slot.r!=='GK');
  const keeper=live[other+'Lineup'].find(x=>x.slot.r==='GK');
  const shot={team:side,type,playerId:striker.id,x:54,y:side==='h'?1:99,m:1,t:type};
  Object.assign(live,{curMin:0,ballX:50,ballY:50,positions:{},staging:true,stageEvents:[shot],
    playState:{chanceType:'one_on_one'},visibleScore:{h:0,a:0}});
  const n=live.log.length,initial=seed;
  game.buildVisualPlay(1,live.stageEvents);
  assert(live.visual.breakaway);
  const tick=t=>{live.curMin=t;game.advanceVisualPlay();game.updatePlayerMotion(.03);};
  tick(.2);assert.equal(live.visual.playerId,null);
  tick(.55);assert.equal(live.visual.playerId,striker.id);
  const p=live.positions[side][striker.id];
  assert.equal(p.x,live.ballX);assert.equal(p.y,live.ballY);
  tick(.75);assert.equal(live.visual.playerId,null);
  tick(.86);assert.equal(live.log.length,n);assert(live.visibleScore);
  tick(.88);tick(.99);assert.equal(live.log.length,n+1);assert.equal(live.visibleScore,null);
  const k=live.positions[other][keeper.id];
  if(type==='shot_save'){assert.equal(k.x,live.ballX);assert.equal(k.y,live.ballY);}
  else{
    assert.equal(live.ballY,side==='h'?0:100);
    assert.equal(Math.abs(live.ballX-50)>6,type==='shot_miss');
  }
  assert.equal(seed,initial,'animation must not change simulation RNG');
}
console.log('Both ends: reception, keeper, shot, six outcomes, event timing and RNG passed.');
