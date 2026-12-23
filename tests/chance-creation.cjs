const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let seed=1;const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const doc={querySelector:()=>null,getElementById:()=>null,querySelectorAll:()=>[]};
const game=new Function('Math','document','window','localStorage',src+`
 render=()=>{};
 return {newGame,simulateMatch,doMatch,simulateMinute,matchMinute,adaptedPlan,
  state:()=>S,live:()=>LV};
`)(math,doc,{scrollTo(){}},{setItem(){},getItem(){return null},removeItem(){}});

const team={atk:75,def:75,style:'control',profile:{creation:65,finish:65,cover:65}};
const n=2000,counts={poss:0,noAdvance:0,entries:0,clear:0,shots:0,saves:0,goals:0,stalled:0};
for(const start of [53,2026]){
 seed=start;
 for(let i=0;i<n/2;i++){
  let prev=null;
  for(let m=1;m<=90;m++){
   const e=game.matchMinute(team,team,m,prev);
   const fresh=!prev||prev.shot||e.side!==prev.side;
   if(fresh)counts.poss++;
   if(prev&&!prev.shot&&prev.sequence===0&&fresh)counts.noAdvance++;
   if(e.progress>=73&&(fresh||prev.progress<73))counts.entries++;
   if(!fresh&&prev.progress===100&&e.progress===100&&!e.shot)counts.stalled++;
   if(e.shot){
    counts.shots++;
    if(e.progress>=85||e.chanceType==='one_on_one')counts.clear++;
    if(e.on&&!e.goal)counts.saves++;
    if(e.goal)counts.goals++;
   }
   prev=e;
  }
 }
}
console.log(JSON.stringify(Object.fromEntries(Object.entries(counts).map(([k,v])=>[k,v/n]))));
assert.equal(counts.stalled,0);
assert(counts.entries>0&&counts.clear>0&&counts.saves>0&&counts.goals>0);
