const fs=require('fs'),vm=require('vm'),path=require('path');let src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8');src=src.slice(0,src.indexOf('function bootGame(){'))+`\nglobalThis.__api={newGame,doMatch,simulateMinute,finishLive,aiSub,getLiveSide,recordLiveSubstitution,newSeason,getS:()=>S,getLV:()=>LV,validSaveData,updateLivePossession,chooseLiveCarrier,pickOut,pickIn,getSubstitutionCandidates,standings,regionalStandings};`;
let seed=912345;const M=Object.create(Math);M.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const ctx={console,Math:M,document:{querySelector:()=>null,getElementById:()=>null,createElement:()=>({}),body:{appendChild(){}}},localStorage:{setItem(){},getItem(){return null},removeItem(){}},alert(){},confirm(){return true},navigator:{},setTimeout,clearTimeout,Date,JSON,Intl,URL,window:{scrollTo(){},addEventListener(){}},requestAnimationFrame:()=>1,cancelAnimationFrame(){}};vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:30000});ctx.render=()=>{};const A=ctx.__api;const assert=(c,m)=>{if(!c)throw Error(m)};
A.newGame(0,'A','Live Stress');let userGames=0,totalMinutes=0,subs=0,totalShots=0,totalGoals=0;
while(userGames<100){let S=A.getS();const activeFx=S.clubs[S.clubId].div==='B'?S.fixturesB:S.fixturesA;if(!activeFx.some(f=>!f.played&&(f.h===S.clubId||f.a===S.clubId))){A.newSeason();S=A.getS();}
 const before=new Map(S.clubs[S.clubId].squad.map(p=>[p.id,p.careerMinutes]));
 A.doMatch();let LV=A.getLV();
if(userGames===0){
 A.updateLivePossession(1,0.6);LV=A.getLV();
 assert(['h','a'].includes(LV.possessionSide),'possession side missing');
 assert(LV.possessionPlayerId!==null&&LV.possessionPlayerName,'possession carrier missing');
 assert(LV.possessionLabel.includes(LV.possessionPlayerName),'possession label missing carrier');
 assert(LV.ballX>=10&&LV.ballX<=90&&LV.targetY>=10&&LV.targetY<=90,'possession coordinates out of bounds');
 const subSide=LV.h===A.getS().clubId?'h':'a',xi=LV[subSide+'Lineup'];
 const keeperIndex=xi.findIndex(x=>x.slot.r==='GK'),keeper=xi[keeperIndex];
 const bench=A.getSubstitutionCandidates(keeper,A.getS().clubs[A.getS().clubId],xi);
 assert(bench.some(p=>p.pos==='GK'),'goalkeeper replacement unavailable');
 A.pickOut(keeperIndex);A.pickIn(bench[0].id);LV=A.getLV();
 assert(LV[subSide+'Lineup'].length===11,'substitution changed XI size');
 assert(LV[subSide+'Lineup'][keeperIndex].player.id===bench[0].id,'goalkeeper substitution not applied');
 assert(LV[subSide+'SubsLeft']===4,'substitution count not updated');
 LV.hPoss=0;
}
assert(!!LV,'doMatch did not create live match');const end=90+LV.stoppage;const side=LV.h===S.clubId?'h':'a';const liveHome=A.getLiveSide('h'),liveAway=A.getLiveSide('a');assert([liveHome.atk,liveHome.def,liveAway.atk,liveAway.def].every(Number.isFinite),'live attack/defense NaN');assert([liveHome.atk,liveHome.def,liveAway.atk,liveAway.def].every(v=>v>=25&&v<=99),'live rating out of bounds');
 if(userGames%2===0){const lineup=LV[side+'Lineup'];const idx=lineup.findIndex(x=>x.slot.r!=='GK');const outgoing=lineup[idx];const incoming=S.clubs[S.clubId].squad.find(p=>!lineup.some(x=>x.id===p.id)&&p.pos===outgoing.player.pos);if(incoming){ctx.__api.recordLiveSubstitution(side,outgoing.player,incoming,30);lineup[idx]={slot:outgoing.slot,player:incoming,id:incoming.id};subs++;}}
 for(let m=1;m<=end;m++){A.simulateMinute(m);LV.lastSimMin=m;}
 const fixture=LV.fixture;LV.curMin=end;totalShots+=LV.hShots+LV.aShots;totalGoals+=LV.gh+LV.ga;A.finishLive();S=A.getS();
 assert(fixture.played&&fixture.gh===S.lastMatch.gh&&fixture.ga===S.lastMatch.ga,'placar ao vivo não registrado');
 const restored=JSON.parse(JSON.stringify(S));
 const league=restored.fixturesA.concat(restored.fixturesB).find(f=>f.h===fixture.h&&f.a===fixture.a&&f.played&&f.gh===fixture.gh&&f.ga===fixture.ga);
 const state=restored.regionais.tournaments.flatMap(t=>t.fixtures.concat(t.final?[t.final]:[])).find(f=>f.h===fixture.h&&f.a===fixture.a&&f.played&&f.gh===fixture.gh&&f.ga===fixture.ga);
 const cup=restored.copaBrasil?.fixtures||[];
 const lib=[...(restored.libertadores?.groups||[]).flatMap(g=>g.matches||[]),...(restored.libertadores?.knockout||[])];
 const other=cup.concat(lib).some(f=>f.h===fixture.h&&f.a===fixture.a&&f.played&&f.gh===fixture.gh&&f.ga===fixture.ga);
 const archive=restored.matchArchive?.some(f=>f.season===restored.season&&f.h===fixture.h&&f.a===fixture.a&&f.gh===fixture.gh&&f.ga===fixture.ga);
 assert(!!(league||state||other||archive),'placar ausente do save da competição');
 
 const afterMap=new Map(S.clubs[S.clubId].squad.map(p=>[p.id,p.careerMinutes]));
 // Sum observed added minutes for players still at the club, adjusted by players who may have moved only in windows.
 let added=0;for(const [id,old] of before){const now=afterMap.get(id);if(now!==undefined)added+=now-old;}
 assert(added===11*end,`live minutes mismatch expected ${11*end}, got ${added}`);
 assert(Number.isFinite(S.lastMatch.stats.posH)&&S.lastMatch.stats.posH>=0&&S.lastMatch.stats.posH<=100,'possession invalid');
 assert(S.fixturesA.filter(f=>f.played).every(f=>Number.isFinite(f.gh)&&Number.isFinite(f.ga)&&f.gh>=0&&f.ga>=0),'invalid score');
 totalMinutes+=added;userGames++;
 if(S.fired)S.fired=false;S.boardConfidence=65;
}
const Sfinal=A.getS();assert(totalShots>300,'live engine produced too few shots after fix');console.log(JSON.stringify({ok:true,userLiveMatches:userGames,liveMinutesForUserSquad:totalMinutes,substitutionsTriggered:subs,totalShots,totalGoals,season:Sfinal.season,saveValid:A.validSaveData(JSON.parse(JSON.stringify(Sfinal)))}));
