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
game.newGame(0,'A','Teste',false);
const s=game.state();delete s.agenda;
const originals=['A0','A1'].map(id=>structuredClone(s.clubs[id]));
function scenario(r0,r1,mode,n){
 const totals={games:0,gf:0,ga:0,shots:0,awayShots:0,w:0,d:0,l:0,homeGoals:0,awayGoals:0};
 for(let i=0;i<n;i++){
  seed=(0x6d2b79f5^Math.imul(i+1,0x9e3779b1))>>>0;
  for(let k=0;k<2;k++){
   const c=structuredClone(originals[0]);c.id='A'+k;c.matchStyle='balanced';c.mentality=0;c.city='';
   for(const p of c.squad){p.id+=k*10000;p.ovr=k?r1:r0;p.fatigue=0;p.form=0;p.injured=false;}
   s.clubs['A'+k]=c;
  }
  const h=i%2?'A1':'A0',a=i%2?'A0':'A1';
  let r;
  if(mode==='live'){
   s.clubId='A0';s.fixturesA=[{h,a,r:0,played:false}];game.doMatch();
   const v=game.live();for(let m=1;m<=90+v.stoppage;m++)game.simulateMinute(m);
   r={gh:v.gh,ga:v.ga,stats:{shH:v.hShots,shA:v.aShots}};
  }else r=game.simulateMatch(h,a);
  const gf=h==='A0'?r.gh:r.ga,ga=h==='A0'?r.ga:r.gh;
  totals.games++;totals.gf+=gf;totals.ga+=ga;totals.homeGoals+=r.gh;totals.awayGoals+=r.ga;
  totals.shots+=h==='A0'?r.stats.shH:r.stats.shA;
  totals.awayShots+=h==='A0'?r.stats.shA:r.stats.shH;
  totals[gf>ga?'w':gf===ga?'d':'l']++;
 }
 return {...totals,avgGF:totals.gf/n,avgGA:totals.ga/n,avgShots:totals.shots/n,avgOppShots:totals.awayShots/n};
}
const n=Number(process.env.MATCH_RUNS||600);
const results={};
for(const [label,a,b] of [['equal',78,78],['underdog',71,85],['favorite',85,71]]){
 results[label]={fast:scenario(a,b,'fast',n),live:scenario(a,b,'live',n)};
}
console.log(JSON.stringify(results,null,2));
if(process.env.CHECK_BALANCE!=='0'){
 for(const mode of ['fast','live']){
  const e=results.equal[mode],u=results.underdog[mode],f=results.favorite[mode];
  assert(Math.abs(e.avgGF-e.avgGA)<0.25,'equal teams must score similarly');
  assert(e.avgGF+e.avgGA>=2.1&&e.avgGF+e.avgGA<=3.3,'total goals in range');
  assert(u.avgGF>0.55&&u.avgGF<u.avgGA,'underdog must still score');
  assert(f.w>f.l&&u.l>u.w,'stronger team should win more');
 }
 assert(Math.abs(results.equal.fast.avgGF-results.equal.live.avgGF)<0.25,'live/fast parity');
}
