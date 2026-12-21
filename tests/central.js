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
const assert=require('node:assert/strict');
for(let d of ['A','B'])for(let i=0;i<20;i++){
 A.newGame(i,d,'Teste');
 const s=A.getS(),html=A.scrHub();
 assert(html.includes('class="central-block schedule"'));
 assert(!html.includes('action-tile'));
 assert(html.includes('doMatch()'));
 s.incomingOffers=[{},{}];s.boardConfidence=20;s.youthAcademy.status='available';
 const busy=A.scrHub();assert(busy.includes('Mais decisões'));
 assert(busy.indexOf("go('offers')")<busy.indexOf('Mais decisões'));
 assert(busy.includes("go('board')"));assert(busy.includes("go('academy')"));
 assert.equal((busy.match(/simulateSeason\(\)/g)||[]).length,1);
}
console.log('40 clubs OK')