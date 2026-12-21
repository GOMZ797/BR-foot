const fs=require('fs'),assert=require('node:assert/strict');
const code=fs.readFileSync(require('path').join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let seed;const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const sim=new Function('Math','document','localStorage','window',code+`
render=()=>{};return {newGame,simulateMatch,doMatch,simulateMinute,getLiveSide,state:()=>S,live:()=>LV}`)(math,{querySelector:()=>null,getElementById:()=>null},{setItem(){}},{scrollTo(){}});
let high=0;
const stats=[0,1].map(()=>({w:0,d:0,l:0,hg:0,ag:0}));
const count=Number(process.argv[2]||10),offset=Number(process.argv[3]||0);
for(let n=offset+1;n<=offset+count;n++){
 seed=n*42947;
 sim.newGame(0,'A','Live');
 const state=sim.state(),list=state.fixturesA,clubs=state.clubs;
 delete state.agenda;
 for(const [i,m] of list.entries()){
   for(let mode=0;mode<2;mode++){
     seed=((n*9031)^Math.imul(i+1,2654435761))>>>0;
     state.clubId=i%2?m.h:m.a;
     state.clubs={[m.h]:structuredClone(clubs[m.h]),[m.a]:structuredClone(clubs[m.a])};
     state.fixturesA=[{...m}];
     let r;
     if(mode){sim.doMatch();r=sim.live();const h=sim.getLiveSide('h');assert(h.atk<=99 && h.def<=99);assert.equal(h.atk,Math.min(99,h.effective.atk));if(h.effective.atk>99)high++;for(let j=1;j<=90+r.stoppage;j++)sim.simulateMinute(j)}
     else r=sim.simulateMatch(m.h,m.a);
     const p=stats[mode];p.hg+=r.gh;p.ag+=r.ga;p[r.gh>r.ga?'w':r.gh===r.ga?'d':'l']++;
   }
 }
}
assert(high>0,'sample must include boosted attacks over 99');console.log({count,offset,high,stats});
