const fs=require('fs'),assert=require('node:assert/strict');
const code=fs.readFileSync(require('path').join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let seed;const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const sim=new Function('Math','document','localStorage',code+`
render=()=>{};return {newGame,simulateMatch,state:()=>S}`)(math,{querySelector:()=>null},{setItem(){}});
const runs=Number(process.argv[2]||20),offset=Number(process.argv[3]||0);
let w=0,d=0,l=0,hg=0,ag=0,zero=0,big=0;
for(let s=1;s<=runs;s++){
 seed=Math.imul(s+offset,2654435761)>>>0;
 sim.newGame(0,'A','Lab');
 const fixtures=sim.state().fixturesA;
 assert.equal(fixtures.length,380);
 for(const [i,m] of fixtures.entries()){
  seed=(Math.imul(s+offset,2246822519)^Math.imul(i+1,3266489917))>>>0;
  const {gh,ga}=sim.simulateMatch(m.h,m.a,7*(m.r+1));
  hg+=gh;ag+=ga;zero+=gh+ga===0;big+=gh+ga>=5;
  if(gh>ga)w++;else if(gh===ga)d++;else l++;
 }
}
const n=w+d+l;
console.log(JSON.stringify({runs,offset,n,w,d,l,hg,ag,zero,big,mean:(hg+ag)/n}));
