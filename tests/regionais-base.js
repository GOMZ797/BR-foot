function testFile(){
const fs=require('fs'),vm=require('vm'),path=require('path');
let src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8');
src=src.slice(0,src.indexOf('function bootGame(){'));
src+=`
globalThis.__api={
 newGame,startRegionais,simulateFullRegionais,archiveRegionalSeason,finishSeasonCompetitionsForRollover,regionalStandings,ensureYouthAcademy,rolloverYouthAcademy,chooseYouthPosition,
 revealYouthProspect,promoteYouthProspect,dismissYouthProspect,newSeason,simulateSeason,
 validSaveData,migrateSaveData,getS:()=>S,scrRegionais,scrAcademy
};`;
let seed=3141592653;
const mockMath=Object.create(Math);
mockMath.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const ctx={console,Math:mockMath,Date,JSON,Intl,URL,Blob:class{},FileReader:class{},navigator:{},
 alert(){},confirm(){return true},setTimeout,clearTimeout,requestAnimationFrame:()=>1,cancelAnimationFrame(){},
 document:{querySelector:()=>null,getElementById:()=>null,createElement:()=>({}),body:{appendChild(){}}},
 localStorage:{setItem(){},getItem(){return null},removeItem(){}},window:undefined};
vm.createContext(ctx);vm.runInContext(src,ctx,{timeout:30000});ctx.render=()=>{};ctx.updateBoardAfter=()=>{};
const A=ctx.__api;
function assert(ok,message){if(!ok)throw new Error(message);}
function checkRegionals(division,index){
 A.newGame(index,division,'Regionais QA');
 const S=A.getS(),regional=A.startRegionais();
 assert(regional===S.regionais,'startRegionais não foi idempotente');
 assert(regional.season===S.season,'regional com temporada incorreta');
 const active=Object.values(S.clubs).filter(c=>c.div==='A'||c.div==='B');
 const teamIds=regional.tournaments.flatMap(t=>t.teams);
 assert(active.length===40&&active.filter(c=>c.name!=='Ferroviária').every(c=>teamIds.includes(c.id)),'clube ativo sem estadual');
 assert(new Set(teamIds).size===teamIds.length,'clube duplicado');
 for(const [uf,count] of [['SP',16],['RJ',12],['RS',12]]){
  const t=regional.tournaments.find(x=>x.id===uf);
  assert(t&&t.teams.length===count,'participantes incorretos em '+uf);
 }
 assert(!regional.tournaments.find(t=>t.id==='SP').teams.some(id=>S.clubs[id].name==='Ferroviária'),'Ferroviária não disputa o Paulistão 2026');
 const names=regional.tournaments.map(t=>t.name);
 assert(['Paulistão','Cariocão','Gauchão'].every(n=>names.includes(n)),'estaduais principais ausentes');
 for(const t of regional.tournaments){
  assert(t.teams.every(id=>S.clubs[id].uf===t.id),'clube de outro estado em '+t.name);
  assert(t.fixtures.length===t.teams.length*(t.teams.length-1)/2,'jogos incorretos em '+t.name);
  assert(t.fixtures.every(m=>m.h!==m.a&&t.teams.includes(m.h)&&t.teams.includes(m.a)),'confronto inválido');
  const uniquePairs=new Set(t.fixtures.map(m=>[m.h,m.a].sort().join('|')));
  assert(uniquePairs.size===t.fixtures.length,'confronto repetido em '+t.name);
 }
 const groupMatches=regional.tournaments.reduce((n,t)=>n+t.fixtures.length,0);
 assert(groupMatches>0,'sem jogos estaduais');
 const markup=A.scrRegionais();
 assert(['Paulistão','Cariocão','Gauchão'].every(n=>markup.includes(n)),'nomes estaduais ausentes');
 A.simulateFullRegionais();
 assert(regional.status==='finished','regionais não foram concluídos');
 assert(S.regionalHistory?.length===1&&S.regionalHistory[0].season===S.season&&S.regionalHistory[0].tournaments.length===regional.tournaments.length,'campeões regionais não foram arquivados no save');
 assert(regional.tournaments.every(t=>t.stage==='finished'&&t.winner&&t.final?.played),'alguma regional não definiu campeão');
 assert(regional.tournaments.every(t=>t.fixtures.every(m=>m.played)),'alguma partida de grupos ficou pendente');
 const total=regional.tournaments.reduce((n,t)=>n+t.fixtures.length+1,0);
 assert(total===groupMatches+regional.tournaments.length,'total anual inválido');
 for(const t of regional.tournaments){
  assert(t.table.length===t.teams.length,'tabela regional incompleta');
  assert(t.final.winner===t.final.h||t.final.winner===t.final.a,'campeão final inválido');
  assert(t.final.gh!==t.final.ga||(Number.isInteger(t.final.pensH)&&Number.isInteger(t.final.pensA)&&t.final.pensH!==t.final.pensA),'final empatada sem disputa de pênaltis');
 }
 const snapshot=JSON.stringify(regional);
 A.simulateFullRegionais();
 assert(JSON.stringify(A.getS().regionais)===snapshot,'simulação regional repetida alterou competição concluída');
 assert(A.getS().regionalHistory.length===1,'simulação repetida duplicou o histórico regional');
 assert(A.validSaveData(JSON.parse(JSON.stringify(A.getS()))),'save regional inválido');
 return {division,teams:teamIds.length,tournaments:regional.tournaments.length,groupMatches,totalMatches:total,winners:regional.tournaments.map(t=>t.winner)};
}
const regionA=checkRegionals('A',0),regionB=checkRegionals('B',7);
A.newGame(0,'A','Base QA');
let S=A.getS(),club=S.clubs[S.clubId];
club.squad=club.squad.filter(p=>p.pos!=='ATA');
const before=club.squad.length,prospect=A.revealYouthProspect();
assert(prospect&&prospect.age>=16&&prospect.age<=18,'promessa deve ter de 16 a 18 anos');
assert(prospect.ovr>=40&&prospect.ovr<=72,'nível inicial fora da faixa');
assert(prospect.pos==='ATA','a base não priorizou a posição mais carente do elenco');
assert(prospect.potential>=prospect.ovr&&prospect.potential<=93,'potencial individual inválido');
assert(Array.isArray(prospect.potentialRange)&&prospect.potentialRange[0]<=prospect.potential&&prospect.potentialRange[1]>=prospect.potential,'faixa de potencial não contém o potencial real');
assert(prospect.developmentRate>=0.7&&prospect.developmentRate<=1.35,'taxa de desenvolvimento fora da faixa');
assert(A.scrAcademy().includes('Potencial estimado'),'relatório da base não mostra potencial estimado');
assert(A.getS().youthAcademy.status==='revealed','estado revealed não foi gravado');
assert(A.revealYouthProspect()===false,'mais de uma promessa foi revelada na temporada');
assert(A.scrAcademy().includes(prospect.name),'tela da base não mostra a promessa');
assert(A.promoteYouthProspect()===true,'promoção falhou');
S=A.getS();club=S.clubs[S.clubId];
assert(club.squad.length===before+1,'promoção não adicionou um jogador ao elenco');
const promotedPlayer=club.squad.find(p=>p.id===prospect.id);
assert(promotedPlayer&&promotedPlayer.contractYears===3&&promotedPlayer.potential===prospect.potential,'jovem promovido sem vínculo ou potencial');
assert(S.youthAcademy.status==='promoted'&&S.youthAcademy.history.at(-1).result==='promoted','histórico de promoção incorreto');
assert(A.promoteYouthProspect()===false,'jovem foi promovido duas vezes');
promotedPlayer.age=20;promotedPlayer.potential=Math.max(promotedPlayer.potential,promotedPlayer.ovr+1);promotedPlayer.potentialRange=[promotedPlayer.ovr,promotedPlayer.potential];promotedPlayer.ovr=promotedPlayer.potential-1;promotedPlayer.developmentRate=1.35;
const beforeGrowth=promotedPlayer.ovr,developmentCeiling=promotedPlayer.potential;
A.newSeason();S=A.getS();
assert(promotedPlayer.ovr>=beforeGrowth&&promotedPlayer.ovr<=developmentCeiling,'desenvolvimento ultrapassou o potencial ou regrediu');
assert(S.regionalHistory.some(r=>r.season===2026&&r.tournaments.length>0&&r.tournaments.every(t=>t.winnerId&&t.winnerName)),'a virada apagou regionais pendentes em vez de concluir e arquivar os campeões');
assert(S.copaBrasil===null,'Copa do Brasil deveria ser finalizada antes do reset de temporada');
assert(S.season===2027,'virada não avançou a temporada');
assert(S.youthAcademy.status==='available'&&S.youthAcademy.prospect===null,'nova oportunidade de base não foi liberada');
assert(S.regionais.season===S.season&&S.regionais.status==='scheduled','regionais não foram reiniciados na nova temporada');
const dismissed=A.revealYouthProspect();
assert(dismissed&&A.dismissYouthProspect()===true,'fluxo de dispensa falhou');
assert(A.getS().youthAcademy.history.at(-1).result==='dismissed','dispensa não foi salva no histórico');
assert(A.dismissYouthProspect()===false,'dispensa duplicada permitida');
A.newSeason();S=A.getS();
assert(S.youthAcademy.status==='available'&&S.youthAcademy.history.length===2,'histórico/opção anual da base não persistiu');
A.newGame(1,'B','Base pendente QA');
const pending=A.revealYouthProspect(),pendingId=pending.id;
A.newSeason();S=A.getS();
assert(S.youthAcademy.status==='revealed'&&S.youthAcademy.prospect.id===pendingId,'promessa pendente foi descartada na virada da temporada');
assert(A.promoteYouthProspect()===true,'promover promessa preservada falhou');
S=A.getS();
assert(S.youthAcademy.status==='promoted'&&S.youthAcademy.history.at(-1).id===pendingId,'promessa preservada não foi promovida corretamente');

const legacy=JSON.parse(JSON.stringify(S));
delete legacy.regionais;delete legacy.youthAcademy;legacy.v=14;
A.migrateSaveData(legacy);S=A.getS();
assert(S.v===15,'migração não atualizou save para v15');
assert(Array.isArray(S.regionalHistory)&&S.regionalHistory.length===1&&S.regionalHistory[0].season===2026,'migração não preservou o histórico regional existente');
assert(S.regionais&&S.regionais.season===S.season&&S.regionais.tournaments.length>0,'migração não criou regionais');
assert(S.youthAcademy&&S.youthAcademy.season===S.season&&S.youthAcademy.status==='available','migração não criou base anual');
assert(A.validSaveData(S),'save migrado inválido');

A.newGame(0,'B','Temporada integrada QA');
A.simulateSeason();S=A.getS();
assert(!S.fired,'carreira encerrada durante a temporada integrada');
assert(S.fixturesA.every(m=>m.played)&&S.fixturesB.every(m=>m.played),'Brasileirão incompleto na simulação integrada');
assert(S.regionais&&S.regionais.status==='finished','simulateSeason não concluiu os regionais');
assert(S.regionais.tournaments.every(t=>t.stage==='finished'&&t.winner&&t.final?.played),'algum regional não definiu campeão na simulação integrada');
const integratedRegionalMatches=S.regionais.tournaments.reduce((n,t)=>n+t.fixtures.length+(t.final?.played?1:0),0);
assert(integratedRegionalMatches===S.regionais.tournaments.reduce((n,t)=>n+t.fixtures.length+1,0),'estaduais incompletos');
assert(S.copaBrasil&&S.copaBrasil.stage==='finished','Copa do Brasil não concluiu na simulação integrada');
const integratedCupMatches=S.copaBrasil.rounds.reduce((n,r)=>n+r.fixtures.length,0);
assert(integratedCupMatches===39,'Copa do Brasil não concluiu os 39 jogos');
console.log(JSON.stringify({ok:true,regionalCareers:[regionA,regionB],youth:{ageRange:[16,18],promoted:true,dismissed:true,annualReset:true,history:S.youthAcademy.history.length},migration:{from:14,to:S.v,regionals:true,academy:true,regionalHistory:S.regionalHistory.length}},null,2));
}
testFile();
