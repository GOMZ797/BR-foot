const fs=require('fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('src/game.js','utf8').split('function bootGame(){')[0];
const {cost,rest,risk,injure,travel}=new Function('document','window',src+';return {cost:physicalCost,rest:recoverClubForMatch,risk:overloadRisk,injure:physicalSetback,travel:travelLoad}')({querySelector:()=>null},{});
const p={pos:'MEI',fis:70};
assert.equal(travel({city:'A',uf:'SP'},{city:'A',uf:'SP'}),0);
assert.equal(travel({city:'A',uf:'SP'},{city:'B',uf:'SP'}),1);
assert.equal(travel({uf:'RJ'},{uf:'SP'}),2);
assert(cost(p,90,90,2)>cost(p,90,0,2));
assert(cost(p,90,0,2)>cost(p,90,0,0));
assert(cost(p,90,0,0,true)>cost(p,90,0,0));
assert(Math.abs(60*cost(p,1,1,2)+30*cost(p,1,0,2)-cost(p,90,60,2))<1e-9);
function sequence(gap,rotate){
 const x={...p,fatigue:0},club={squad:[x]};
 for(let i=0;i<5;i++){
   rest(club,i*gap);x.lastMinutes=rotate&&i%2?0:90;
   if(x.lastMinutes)x.fatigue=Math.min(100,x.fatigue+cost(x,90,45,2));
 }
 return x;
}
const short=sequence(3,false),weekly=sequence(7,false),rotation=sequence(3,true);
assert(short.fatigue>rotation.fatigue&&rotation.fatigue>weekly.fatigue);
assert(risk(short,12)>risk(rotation,12));
const a={fatigue:35},club={lastMatchDay:1,squad:[a]};
injure(a,1,12);assert.equal(a.injuryGrade,'grave');
rest(club,7);assert(a.injured);rest(club,13);assert(!a.injured&&a.returnUntil===19);
const before=a.fatigue;rest(club,13);assert.equal(a.fatigue,before);
rest(club,19);assert(!a.returnUntil&&a.fatigue<before);
console.log([short,rotation,weekly].map(x=>x.fatigue.toFixed(1)));