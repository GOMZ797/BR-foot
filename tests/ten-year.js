const fs=require('fs'),vm=require('vm'),path=require('path');
let src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8');
src=src.slice(0,src.indexOf('function bootGame(){'));
src += `\nglobalThis.__api={newGame,makeFixtures,simulateMatch,runAITransferWindow,newSeason,processMonthlyFinances,processPlayerBehaviorMonth,recordPlayerAppearance,ensurePlayerBehavior,ensureClubIdentity,ensureClubProject,coachClubFit,recordClubSeasonHistory,processAICoachMarket,standings,validSaveData,migrateSaveData,clearPlayerTransferRequest,addFreeAgent,ensurePlayerPersonality,aiMarketCandidates,getS:()=>S,setS:x=>S=x,scrHub,scrBoard,getLiveSide,aiSub,processAICoachMarket,getPid:()=>pid,makePersonality,generateCoach,addNews,monthKey,serialMonth,playedMatchesForClub,getDB:()=>DB,getUserId:()=>S.clubId,getUI:()=>UI,getLV:()=>LV,doMatch,simulateMinute,finishLive,recordLiveSubstitution,initLiveParticipation,finishLiveParticipation,MAX_NEWS};`;
let seed=123456789;
const mockMath=Object.create(Math); mockMath.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296;};
const document={querySelector:()=>null,getElementById:()=>null,createElement:()=>({}),body:{appendChild(){}}};
const localStorage={_:{},setItem(k,v){this._[k]=String(v)},getItem(k){return this._[k]??null},removeItem(k){delete this._[k]}};
const ctx={console,Math:mockMath,document,localStorage,alert(){},confirm(){return true},navigator:{},setTimeout,clearTimeout,Date,JSON,Intl,URL,Blob:class{},FileReader:class{},window:undefined,requestAnimationFrame:()=>1,cancelAnimationFrame(){}};
vm.createContext(ctx);
vm.runInContext(src,ctx,{timeout:30000});
ctx.render=()=>{}; // prevent UI work in tests
const A=ctx.__api;
function assert(cond,msg){if(!cond)throw new Error(msg)}
function checkWorld(seasonNo){
 const S=A.getS(); const all=[...Object.values(S.clubs).flatMap(c=>c.squad),...(S.freeAgents||[])];
 assert(S.regionais&&S.regionais.tournaments.length>0&&S.regionais.season===S.season,`regional state invalid season ${seasonNo}`);
 assert(S.regionais.tournaments.every(t=>t.fixtures.length===t.teams.length*(t.teams.length-1)/2),`regional fixture matrix invalid season ${seasonNo}`);
 assert(S.youthAcademy&&S.youthAcademy.season===S.season,`youth academy season mismatch ${seasonNo}`);
 const ids=new Set();
 for(const p of all){assert(!ids.has(p.id),`ID duplicado ${p.id} season ${seasonNo}`);ids.add(p.id);
  assert(Number.isFinite(p.morale)&&p.morale>=20&&p.morale<=99,`moral invalid ${p.name}`);
  assert(Number.isFinite(p.seasonMinutes)&&p.seasonMinutes>=0,`minutes invalid ${p.name}`);
  assert(Number.isFinite(p.careerMinutes)&&p.careerMinutes>=0,`career minutes invalid ${p.name}`);
  assert(Number.isFinite(p.unhappyMonths)&&p.unhappyMonths>=0&&p.unhappyMonths<=18,`unhappy invalid ${p.name}`);
  assert(p.personality&&Number.isFinite(p.personality.ambition)&&Number.isFinite(p.personality.loyalty),`personality missing ${p.name}`);
 }
 for(const c of Object.values(S.clubs)){
  assert(c.personality&&c.coach&&c.coach.personality,`club/coach identity missing ${c.name}`); assert(c.project&&['title','continental','promotion','youth','stability','growth','recovery'].includes(c.project.id),`project missing ${c.name}`); assert(c.memory&&Number.isFinite(c.memory.boardTrust)&&c.memory.boardTrust>=0&&c.memory.boardTrust<=100,`memory invalid ${c.name}`); assert((c.memory.history||[]).length<=8&&c.coach.seasonRecords.length<=6,`memory history overflow ${c.name}`); assert(c.project.targetMin>=1&&c.project.targetMax<=20&&c.project.targetMax>=c.project.targetMin,`project target invalid ${c.name}`); assert(Number.isFinite(c.coach.reputation)&&c.coach.reputation>=20&&c.coach.reputation<=98,`coach reputation invalid ${c.name}`); assert(['4-3-3','4-4-2','4-2-3-1','3-5-2','5-3-2'].includes(c.coach.preferredFormation),`coach formation invalid ${c.name}`);
  assert(Number.isFinite(c.money),`money NaN ${c.name}`);
  assert(c.squad.length>=18,`squad too small ${c.name}=${c.squad.length}`);
  assert(c.squad.length<=28,`squad too big ${c.name}=${c.squad.length}`);
 }
 const playerMap=new Map(all.map(p=>[p.id,p]));
 for(const r of S.playerRequests||[]){assert(playerMap.has(r.playerId),`orphan transfer request ${r.playerId} in season ${seasonNo}`); assert(playerMap.get(r.playerId).transferRequest,`request mismatch ${r.playerId}`);}
 assert((S.news||[]).length<=300,`news cap ${(S.news||[]).length}`);
 assert((S.aiTransferHistory||[]).length<=80,`transfer history cap`); for(const c of Object.values(S.clubs)){if(['A','B'].includes(c.div))assert(c.project.division===c.div,`project division mismatch ${c.name}`);}
}
function season(career,seasonIdx){
 const S=A.getS(); let countA=0,countB=0;
 for(let r=0;r<38;r++){
  for(const fx of S.fixturesA.filter(m=>m.r===r&&!m.played)){const z=A.simulateMatch(fx.h,fx.a);fx.gh=z.gh;fx.ga=z.ga;fx.played=true;countA++;}
  for(const fx of S.fixturesB.filter(m=>m.r===r&&!m.played)){const z=A.simulateMatch(fx.h,fx.a);fx.gh=z.gh;fx.ga=z.ga;fx.played=true;countB++;}
  S.day+=7*86400000; A.processMonthlyFinances(S.day);
  if(r===9){const first=A.runAITransferWindow('mid');const second=A.runAITransferWindow('mid');assert(second===0,'mid window not idempotent');}
  if(r===34){const first=A.runAITransferWindow('end');const second=A.runAITransferWindow('end');assert(second===0,'end window not idempotent');}
 }
 assert(countA===380&&countB===380,`wrong matches ${countA}/${countB}`);
 for(const div of ['A','B']){
  const fixtures=div==='A'?S.fixturesA:S.fixturesB;
  assert(fixtures.length===380&&fixtures.every(f=>f.played),`${div} fixtures incomplete`);
  const tab=A.standings(div);assert(tab.length===20,`${div} clubs count`);
  assert(tab.every(x=>x.p===38),`${div} some club does not play 38`);
 }
 checkWorld(`${career}.${seasonIdx}`);
 A.newSeason();
 checkWorld(`${career}.${seasonIdx}.after`);
}
function run(){
 const careers=[];
 for(const [index,division] of [[0,'A'],[7,'B']]){
  A.newGame(index,division,`Ten Year Audit ${division}`);
  let totalSeasons=0,totalMatches=0;
  assert(Object.values(A.getS().clubs).filter(c=>c.div!=='E').length===60,'clubs not 60');
  for(let y=0;y<10;y++){
   season(division,y);totalSeasons++;totalMatches+=760;
   const world=A.getS();
   const trends=Object.values(world.clubs).filter(c=>['A','B'].includes(c.div)).map(c=>c.memory.history.at(-1).progress);
   assert(trends.length===40&&trends.every(p=>p&&Math.abs(p.after-p.before)<=3.001),'invalid annual strength');
   assert(trends.filter(p=>p.movement===1).length===4&&trends.filter(p=>p.movement===-1).length===4,'division changes');
   assert(trends.some(p=>p.after>p.before)&&trends.some(p=>p.after<p.before),'static league');
   assert(world.manager.careerYears===y+1,`manager career years mismatch ${world.manager.careerYears}`);
   assert(world.scenarioState.history.length<=100,'scenario history overflow');
   assert(world.scenarioState.processedMonths.length<=36,'scenario month ledger overflow');
   assert(Object.values(world.clubs).filter(c=>c.div==='A').length===20,'Série A club count changed');
   assert(Object.values(world.clubs).filter(c=>c.div==='B').length===20,'Série B club count changed');
  }
  const end=A.getS();
  assert(end.season===2036,'expected 10 completed seasons and 2036 start');
  assert(Object.values(end.clubs).filter(c=>['A','B'].includes(c.div)).every(c=>c.memory.history.length<=8),'club history overflow');
  assert(Object.values(end.clubs).some(c=>c.memory.coachChanges>0),'AI coach market never changed coach');
  careers.push({startingDivision:division,startingClubIndex:index,careerYears:10,seasons:totalSeasons,matches:totalMatches,finalDivision:end.clubs[end.clubId].div,finalSeason:end.season,players:Object.values(end.clubs).reduce((n,c)=>n+c.squad.length,0),freeAgents:end.freeAgents.length,scenarioHistory:end.scenarioState.history.length,processedMonthLedger:end.scenarioState.processedMonths.length,coachChanges:Object.values(end.clubs).reduce((n,c)=>n+c.memory.coachChanges,0),managerYears:end.manager.careerYears,saveValid:A.validSaveData(JSON.parse(JSON.stringify(end)))});
 }
 // Regra permanente: ninguém se aposenta e atributos técnicos nunca diminuem.
 A.newGame(0,'A','Longevity invariance');
 let longevity=A.getS(),longevityClub=longevity.clubs[longevity.clubId];
 const activeVeteran=longevityClub.squad[0];
 activeVeteran.age=39;activeVeteran.contractYears=4;
 Object.assign(activeVeteran,{ovr:71,fin:75,pas:68,def:62,fis:80,vel:73,tec:77});
 const freeVeteran=longevity.clubs['A1'].squad.pop();
 freeVeteran.age=42;freeVeteran.contractYears=0;
 Object.assign(freeVeteran,{ovr:93,fin:98,pas:96,def:94,fis:97,vel:95,tec:98});
 longevity.freeAgents.push(freeVeteran);
 const lockedSkills=p=>({ovr:p.ovr,fin:p.fin,pas:p.pas,def:p.def,fis:p.fis,vel:p.vel,tec:p.tec});
 const activeSkills=lockedSkills(activeVeteran),freeSkills=lockedSkills(freeVeteran);
 const activeId=activeVeteran.id,freeId=freeVeteran.id;
 A.newSeason();
 longevity=A.getS();
 const allAfter=[...Object.values(longevity.clubs).flatMap(c=>c.squad),...(longevity.freeAgents||[])];
 const activeAfter=allAfter.find(p=>p.id===activeId),freeAfter=allAfter.find(p=>p.id===freeId);
 assert(!!activeAfter&&activeAfter.age===40,'jogador de 39 anos foi removido/aposentado');
 assert(!!freeAfter&&freeAfter.age===43,'jogador livre de 42 anos foi removido/aposentado');
 assert(JSON.stringify(lockedSkills(activeAfter))===JSON.stringify(activeSkills),'jogador veterano perdeu habilidade');
 assert(JSON.stringify(lockedSkills(freeAfter))===JSON.stringify(freeSkills),'jogador livre veterano perdeu habilidade');
 careers.push({rule:'no-retirement-no-skill-decay',ok:true,activeAge:activeAfter.age,freeAgentAge:freeAfter.age,skillsUnchanged:true});
 console.log(JSON.stringify({ok:true,careers,totalYears:careers.filter(c=>Number.isFinite(c.careerYears)).reduce((n,c)=>n+c.careerYears,0),totalMatches:careers.filter(c=>Number.isFinite(c.matches)).reduce((n,c)=>n+c.matches,0)}));
}
run();
