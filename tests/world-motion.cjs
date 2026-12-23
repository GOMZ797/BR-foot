const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
const math=Object.create(Math);let seed=143,constant=null;
math.random=()=>constant??((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const doc={querySelector:()=>null,getElementById:()=>null,querySelectorAll:()=>[]};
const game=new Function('Math','document','window','localStorage',src+`
 render=()=>{};
 return {newGame,doMatch,simulateMinute,updatePlayerMotion,steerWorldPlayer,assignWorldMarks,
   matchMinute,live:()=>LV,state:()=>S};
`)(math,doc,{scrollTo(){}},{setItem(){},getItem(){return null},removeItem(){}});
const p={x:30,y:40};
game.steerWorldPlayer(p,80,40,10,.1);
assert(p.x>30&&p.x<30.3,'acceleration starts gradually');
const q={...p};game.steerWorldPlayer(p,80,40,10,5);
assert(p.x-q.x<=1.001,'long frames are bounded');
const defenders=[{id:1,x:20,y:30,role:'DEF'},{id:2,x:30,y:40,role:'DEF'},{id:3,x:40,y:40,role:'MID'}];
const opponents=[{id:11,x:22,y:30,role:'ATT'},{id:12,x:32,y:40,role:'ATT'},{id:13,x:42,y:40,role:'MID'}];
const marks=game.assignWorldMarks(defenders,opponents,true,[]);
assert.equal(new Set(Object.values(marks).map(x=>x.id)).size,3,'distinct marking assignments');
assert(!game.assignWorldMarks(defenders,opponents,true,[1])[1],'pressers excluded from marking');
const team={atk:75,def:75,style:'control',profile:{creation:90,cover:65}};
const rival={atk:75,def:75,style:'control',profile:{creation:65,cover:65}};
constant=.65;
assert.equal(game.matchMinute(team,rival,50,{side:'h',progress:60,sequence:1}).duel,'won');
team.profile.creation=40;rival.profile.cover=90;
assert.equal(game.matchMinute(team,rival,50,{side:'h',progress:60,sequence:1}).duel,'lost');
assert.equal(game.matchMinute(rival,team,50,{side:'a',progress:60}).duel,'lost');
assert.equal(game.matchMinute(team,rival,50,{side:'h',progress:54}).duel,null);
assert.equal(game.matchMinute(team,rival,50,{side:'h',progress:90,shot:true}).duel,null);
const fast={x:30,y:40},slow={...fast};
for(const runner of [fast,slow])game.steerWorldPlayer(runner,80,40,runner===fast?11:6,.05);
assert(fast.x>slow.x);
constant=null;
game.newGame(0,'A','Teste',false);
const s=game.state();delete s.agenda;
const h=s.clubId,a=Object.keys(s.clubs).find(id=>id!==h&&s.clubs[id].div==='A');
s.fixturesA=[{h,a,r:0,played:false}];game.doMatch();game.simulateMinute(1);
const live=game.live();game.updatePlayerMotion(.1);
for(let i=0;i<300;i++){
  const before=structuredClone(live.positions);game.updatePlayerMotion(.05);
  for(const side of ['h','a'])for(const [id,v] of Object.entries(live.positions[side])){
    const old=before[side][id];
    assert(Number.isFinite(v.x)&&Number.isFinite(v.y)&&v.x>=4&&v.x<=96&&v.y>=4&&v.y<=96);
    assert(Math.hypot(v.x-old.x,v.y-old.y)<1,'bounded movement');
  }
}
console.log('Motion: acceleration, marking, duels and 300 live frames passed.');
