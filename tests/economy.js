// Longitudinal test. Each row reports year-end data and counts during that year.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let seed=Number(process.argv[2]||44331),accept=false;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const run=new Function('Math','document','localStorage','window','confirm','requestAnimationFrame','cancelAnimationFrame','alert',src+`
render=()=>{};
const counts={A:{months:0,bans:0,deals:0},B:{months:0,bans:0,deals:0}};
const book=processClubFinancialMonth,windowFn=runAITransferWindow;
processClubFinancialMonth=(club,key)=>{
  book(club,key);
  const t=counts[club.div];
  if(t){t.months++;if(club.finance.transferBanMonths>0)t.bans++;}
};
runAITransferWindow=kind=>{
  const n=windowFn(kind);
  if(n)for(const deal of S.aiTransferHistory.slice(-n))counts[S.clubs[deal.to].div].deals++;
  return n;
};
return {financeProjection,newGame,newSeason,standings,counts,state:()=>S,validSaveData,
  full:()=>{updateBoardAfter=()=>{};advanceAgenda(SEASON_SLOTS.length)}};
`);
const a=run(math,{querySelector:()=>null,getElementById:()=>null},{setItem(){}},{scrollTo(){}},()=>accept,()=>1,()=>{},()=>{});

const initial=seed;
Date.now=()=>1767225600000+initial;
a.newGame(initial%20,initial%2?'B':'A','Economia');
const rows=[];
for(let year=1;year<=15;year++){
 const s=a.state();a.full();assert(a.validSaveData(s));
 for(const div of ['A','B']){
  const clubs=a.standings(div).map(t=>s.clubs[t.id]);
  const p=clubs.map(c=>a.financeProjection(c));
  const avg=f=>clubs.reduce((v,c,i)=>v+f(c,p[i]),0)/clubs.length;
  const cash=clubs.map(c=>c.money).sort((x,y)=>y-x);
  rows.push({initial,year,div,...a.counts[div],cash:avg(c=>c.money),wages:avg((c,x)=>x.payroll*12),revenue:avg((c,x)=>x.annualIncome),cost:avg((c,x)=>x.annualExpenses),top4:cash.slice(0,4).reduce((a,b)=>a+b,0)/cash.reduce((a,b)=>a+b,0),debt:p.filter(x=>x.debt>1).length,ban:clubs.filter(c=>c.finance.transferBanMonths>0).length,deficit:p.filter(x=>x.monthlyNet<0).length,champion:clubs[0].id});
  a.counts[div]={months:0,bans:0,deals:0};
 }
 if(year<15)a.newSeason();
}
console.log(JSON.stringify(rows));