const fs=require('fs'),vm=require('vm'),path=require('path');
let src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8');
src=src.slice(0,src.indexOf('function bootGame(){'));
src += `\nglobalThis.__api={newGame,makeFixtures,simulateMatch,runAITransferWindow,newSeason,processMonthlyFinances,processPlayerBehaviorMonth,recordPlayerAppearance,ensurePlayerBehavior,ensureClubIdentity,ensureClubProject,coachClubFit,recordClubSeasonHistory,processAICoachMarket,standings,validSaveData,migrateSaveData,clearPlayerTransferRequest,addFreeAgent,ensurePlayerPersonality,aiMarketCandidates,getS:()=>S,setS:x=>S=x,scrHub,scrBoard,getLiveSide,aiSub,processAICoachMarket,getPid:()=>pid,makePersonality,generateCoach,addNews,monthKey,serialMonth,playedMatchesForClub,getDB:()=>DB,getUserId:()=>S.clubId,getUI:()=>UI,getLV:()=>LV,scrClub,scrCompetitions,doMatch,simulateMinute,finishLive,recordLiveSubstitution,initLiveParticipation,finishLiveParticipation,MAX_NEWS,scrSquad,pickLineup,applySuggestedLineup,clearSavedLineup};`;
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
function run() {
 let totalSeasons=0,totalMatches=0;
 for(let c=0;c<3;c++){
  A.newGame(c%20,c%2?'B':'A',`Stress ${c}`);
  const S=A.getS();
  assert(Object.values(S.clubs).filter(c=>c.div!=='E').length===60,'clubs not 60'); assert(new Set(Object.values(S.clubs).filter(c=>['A','B'].includes(c.div)).map(c=>c.project.id)).size>=2,'club projects lack variety');
  for(let t=0;t<5;t++){season(c,t);totalSeasons++;totalMatches+=760;}
  const endS=A.getS(),activeClubs=Object.values(endS.clubs).filter(x=>['A','B'].includes(x.div));assert(activeClubs.every(x=>x.memory.history.length>=5),'club seasons not persisted');assert(activeClubs.some(x=>x.memory.coachChanges>0),'coach market never changed any coach');
 }
 // Targeted player request and recovery test.
 A.newGame(0,'A','Behavior Test');
 let S=A.getS(),club=S.clubs[S.clubId];
 const target=club.squad.filter(p=>p.pos==='GK').sort((a,b)=>a.ovr-b.ovr)[0];
 target.personality={id:'stress',label:'stress',ambition:98,loyalty:20,temperament:98,professionalism:20};
 target.seasonAppearances=0;target.seasonMinutes=0;target.morale=25;target.unhappyMonths=3;target.transferRequest=false;
 S.fixturesA.filter(f=>f.h===club.id||f.a===club.id).slice(0,7).forEach(f=>{f.played=true;f.gh=0;f.ga=0;});
 for(let i=0;i<2;i++)A.processPlayerBehaviorMonth(club,`2026-${String(i+5).padStart(2,'0')}`);
 assert(target.transferRequest,'request not triggered');
 target.seasonAppearances=20;target.seasonMinutes=1800;target.morale=70;target.requestRecoveryMonths=0;
 for(let i=0;i<2;i++)A.processPlayerBehaviorMonth(club,`2026-${String(i+7).padStart(2,'0')}`);
 assert(!target.transferRequest,'request not recovered');
 // Verify live and hub screens render the new strategic data.
 const hubMarkup=A.scrHub(),clubMarkup=A.scrClub(),boardMarkup=A.scrBoard();assert(hubMarkup.includes('Prioridades')&&hubMarkup.includes("go('competitions')")&&hubMarkup.includes('hub-table'),'hub casual markup missing');assert(clubMarkup.includes('Projeto esportivo')&&clubMarkup.includes('Formação')&&clubMarkup.includes('openCareerMenu()'),'club strategic markup missing');assert(boardMarkup.includes('Memória do clube')&&boardMarkup.includes('Treinador atual'),'board memory markup missing');
 // Suggested lineup: exclude injured players, apply/persist the XI, and safely replace unavailable players.
 A.newGame(0,'A','Lineup Suggestion Test');S=A.getS();club=S.clubs[S.clubId];
 club.squad.forEach(p=>{p.injured=false;p.fatigue=10;});
 const injuredForLineup=club.squad.find(p=>p.pos!=='GK');injuredForLineup.injured=true;
 const suggestedXI=A.pickLineup(club,club.formation,true);
 assert(suggestedXI.length===11,'suggested lineup did not return 11 players');
 assert(new Set(suggestedXI.map(x=>x.id)).size===11,'suggested lineup contains duplicate players');
 assert(!suggestedXI.some(x=>x.player.injured),'suggested lineup included an injured player');
 assert(A.applySuggestedLineup()===true,'applying the suggested lineup failed');
 const savedXI=JSON.parse(JSON.stringify(club.startingXI));
 assert(savedXI.formation===club.formation&&savedXI.ids.length===11,'saved lineup was not persisted on club');
 assert(A.pickLineup(club,club.formation).every((x,i)=>x.id===savedXI.ids[i]),'match lineup does not honor the saved starting XI');
 const selectedBeforeInjury=savedXI.ids[0],savedPlayer=club.squad.find(p=>p.id===selectedBeforeInjury);
 savedPlayer.injured=true;
 const fallbackXI=A.pickLineup(club,club.formation);
 assert(fallbackXI.length===11&&!fallbackXI.some(x=>x.player.injured),'saved lineup did not replace an injured player');
 club.formation=club.formation==='4-4-2'?'4-3-3':'4-4-2';
  const formationMismatchMarkup=A.scrSquad();
  assert(formationMismatchMarkup.includes('A formação mudou desde a última escalação salva'),'formation mismatch was not explained in the squad screen');
 const changedFormationXI=A.pickLineup(club,club.formation);
 assert(changedFormationXI.length===11,'formation change left a partial lineup');
 A.doMatch();const lineupMatch=A.getLV();const userMatchLineup=lineupMatch.h===S.clubId?lineupMatch.hLineup:lineupMatch.aLineup;
 assert(userMatchLineup.map(x=>x.id).join(',')===changedFormationXI.map(x=>x.id).join(','),'match did not use the saved/safe lineup');
 vm.runInContext('LV=null;',ctx);
 assert(A.clearSavedLineup()===true&&!club.startingXI,'clearing the saved lineup failed');
 const lineupScreen=A.scrSquad();
 assert(lineupScreen.includes('Escalação sugerida')&&lineupScreen.includes('Aplicar escalação sugerida'),'squad screen does not expose the lineup action');
 // Verify the coach's traits influence both match engines.
 A.doMatch();let live=A.getLV();const liveSide=live.h===S.clubId?'h':'a';const coachClub=S.clubs[S.clubId];const oldP={...coachClub.coach.personality};coachClub.coach.personality={...oldP,tactical:20,risk:20,development:20,manManagement:20};const beforeCoach=A.getLiveSide(liveSide);coachClub.coach.personality={...oldP,tactical:98,risk:98,development:98,manManagement:98};const afterCoach=A.getLiveSide(liveSide);assert(Math.abs(beforeCoach.atk-afterCoach.atk)>0.000001||Math.abs(beforeCoach.def-afterCoach.def)>0.000001,'live coach profile has no effect');vm.runInContext('LV=null;',ctx);coachClub.coach.personality=oldP;
 // Verify club objective and coach fit are valid across project types.
 for(const c of Object.values(S.clubs)){A.ensureClubIdentity(c);const f=A.coachClubFit(c.coach,c);assert(Number.isFinite(f)&&f>=0&&f<=110,`coach fit invalid ${c.name}`);}
 // Explicit AI coach dismissal and contract-expiry decisions.
 const ai=Object.values(S.clubs).find(c=>c.id!==S.clubId&&c.div==='A');const prevCoach=ai.coach.name;ai.personality={...ai.personality,ambition:98,patience:25};ai.memory.boardTrust=10;ai.memory.consecutiveObjectiveMisses=3;ai.coach.contractYears=3;ai.coach.reputation=70;A.processAICoachMarket([],[]);assert(ai.coach.name!==prevCoach&&ai.memory.coachChanges>0,'AI board did not replace underperforming coach');assert(ai.formation===ai.coach.preferredFormation,'new coach did not apply preferred formation');const expiryClub=Object.values(S.clubs).find(c=>c.id!==S.clubId&&c.div==='B');const prevExpiry=expiryClub.coach.name;expiryClub.coach.contractYears=0;A.processAICoachMarket([],[]);assert(expiryClub.coach.name!==prevExpiry,'expired coach was not replaced');
 // Old v9 save migration: remove new fields and make sure migration restores them.
 const legacy=JSON.parse(JSON.stringify(S));for(const c of Object.values(legacy.clubs)){delete c.memory;delete c.project;delete c.coach.philosophy;delete c.coach.preferredFormation;delete c.coach.adaptability;delete c.coach.seasonRecords;delete c.coach.lastEvaluatedSeason;}A.migrateSaveData(legacy);S=A.getS();assert(Object.values(S.clubs).every(c=>c.memory&&c.project&&c.coach.preferredFormation), 'v9 migration did not initialize club/coach memory');
 club=S.clubs[S.clubId];
 // Live minutes test: controlled fake lineup with substitution at 30, ended 93.
 const side='h';const p1=club.squad[0],p2=club.squad[1];
 globalThisDummy=null;
 ctx.__api.getS().lastMatch=null;
 // construct a tiny synthetic LV through vm lexical assignment
 vm.runInContext(`LV={h:'A0',a:'A1',hLineup:[],aLineup:[],hParticipation:{},aParticipation:{},stoppage:3,finished:false,log:[],gh:0,ga:0};`,ctx);
 const p3=club.squad[2];
 vm.runInContext(`LV.hParticipation={${JSON.stringify(p1.id)}:{player:S.clubs[S.clubId].squad.find(p=>p.id===${p1.id}),enteredAt:0,minutes:0,started:true,active:true},${JSON.stringify(p2.id)}:{player:S.clubs[S.clubId].squad.find(p=>p.id===${p2.id}),enteredAt:0,minutes:30,started:false,active:false}};`,ctx);
 const before=p1.careerMinutes;A.finishLiveParticipation('h',93);assert(p1.careerMinutes-before===93,'live minutes wrong');
 // 1 million real calls against processPlayerBehaviorMonth with controlled scenario diversity.
 const t=club.squad.filter(p=>p.pos==='GK').sort((a,b)=>a.ovr-b.ovr)[0];
 club.squad=[t];
 S.fixturesA=Array.from({length:7},()=>({h:club.id,a:'A1',played:true,gh:0,ga:0}));S.fixturesB=[];
 ctx.addNews=()=>{};
 let requests=0;
 const start=Date.now();
 for(let i=0;i<1000000;i++){
  t.personality={id:'stress',label:'stress',ambition:(i*37)%101,loyalty:(i*19)%101,temperament:(i*13)%101,professionalism:(i*29)%101};
  t.morale=20+(i%80);t.unhappyMonths=i%19;t.seasonAppearances=i%3===0?0:1;t.transferRequest=false;t.requestRecoveryMonths=0;
  S.playerRequests=[];S.news=[];
  A.processPlayerBehaviorMonth(club,`test-${i}`);
  if(t.transferRequest)requests++;
  assert(t.morale>=20&&t.morale<=99,'morale out of range in 1m test');
  assert(t.unhappyMonths>=0&&t.unhappyMonths<=18,'unhappy months out of range');
 }
 const elapsed=Date.now()-start;
 const c0=Object.values(S.clubs).find(c=>c.div==='A');let fitMin=999,fitMax=-999;for(let i=0;i<1000000;i++){c0.coach.personality={tactical:20+(i*37)%79,development:20+(i*19)%79,manManagement:20+(i*13)%79,risk:20+(i*29)%79,adaptability:20+(i*31)%79};c0.personality={youth:20+(i*17)%79,patience:20+(i*23)%79,ambition:20+(i*11)%79,financial:20+(i*7)%79,style:i%2?'base':'ofensivo'};c0.project.id=['youth','title','recovery','stability','promotion','growth'][i%6];const f=A.coachClubFit(c0.coach,c0);assert(Number.isFinite(f)&&f>=0&&f<=110,'coach fit 1m invalid');fitMin=Math.min(fitMin,f);fitMax=Math.max(fitMax,f);}
 console.log(JSON.stringify({ok:true,totalSeasons,totalMatches,careerStress:{careers:3,seasonsPerCareer:5},targeted:{requestTriggered:true,recovery:true,legacyMigration:true},millionCycles:{behaviorRuns:1000000,requests,elapsedMs:elapsed,coachFitRuns:1000000,fitMin,fitMax},finalSaveValid:A.validSaveData(JSON.parse(JSON.stringify(S)))}));
}
run();

