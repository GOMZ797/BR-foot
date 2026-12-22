const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
let src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8');
src=src.slice(0,src.indexOf('function bootGame(){'));
src+='\nglobalThis.__api={newGame,startCopaBrasil,simulateCopaBrasilRound,simulateFullCopaBrasil,simulateSeason,startLibertadores,playLibKnockoutRound,resolveLibertadoresMatchWinner,validSaveData,migrateSaveData,getS:()=>S,scrCopaBrasil,scrLibertadores};';
let seed=8675309;
const mockMath=Object.create(Math);
mockMath.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const ctx={
  console,Math:mockMath,Date,JSON,Intl,URL,Blob:class{},FileReader:class{},navigator:{},
  alert(){},confirm(){return true},setTimeout,clearTimeout,requestAnimationFrame:()=>1,cancelAnimationFrame(){},
  document:{querySelector:()=>null,getElementById:()=>null,createElement:()=>({}),body:{appendChild(){}}},
  localStorage:{setItem(){},getItem(){return null},removeItem(){}},window:undefined
};
vm.createContext(ctx);
vm.runInContext(src,ctx,{timeout:30000});
ctx.render=()=>{};
const A=ctx.__api;
function assert(ok,message){if(!ok)throw new Error(message);}
function checkLibertadoresKnockoutTiebreak(){
  const S=A.getS(),ids=Object.keys(S.clubs).slice(0,16);
  const tied=Array.from({length:8},(_,i)=>({h:ids[i*2],a:ids[i*2+1],gh:1,ga:1,played:true}));
  S.libertadores={stage:'knockout',knockoutRound:'R16',knockout:tied,winner:null};
  A.playLibKnockoutRound();
  assert(S.libertadores.knockoutRound==='QF','oitavas empatadas não avançaram para quartas');
  assert(tied.every(m=>m.winner===m.h||m.winner===m.a),'algum empate das oitavas ficou sem vencedor');
  assert(tied.every(m=>Number.isInteger(m.pensH)&&Number.isInteger(m.pensA)&&m.pensH!==m.pensA),'placar de pênaltis inválido nas oitavas');
  const final={h:ids[0],a:ids[1],gh:2,ga:2,played:true};
  S.libertadores={stage:'knockout',knockoutRound:'F',knockout:[final],winner:null};
  assert(A.resolveLibertadoresMatchWinner(final)===final.winner,'final não recebeu vencedor por pênaltis');
  assert(A.scrLibertadores().includes('Pênaltis '+final.pensH+' × '+final.pensA),'placar de pênaltis não aparece na tela da Libertadores');
  A.playLibKnockoutRound();
  assert(S.libertadores.stage==='finished','final empatada não encerrou a Libertadores');
  assert(S.libertadores.winner===final.winner&&(final.winner===final.h||final.winner===final.a),'campeão da Libertadores não corresponde ao desempate');
  assert(Number.isInteger(final.pensH)&&Number.isInteger(final.pensA)&&final.pensH!==final.pensA,'final empatada não recebeu pênaltis válidos');
  const original={...final};
  assert(A.resolveLibertadoresMatchWinner(final)===original.winner&&final.pensH===original.pensH&&final.pensA===original.pensA,'reprocessar save alterou desempate já registrado');
  S.libertadores=null;
}
function checkCareer(division,index){
  A.newGame(index,division,'Copa QA');
  checkLibertadoresKnockoutTiebreak();
  const S=A.getS();
  const cup=A.startCopaBrasil();
  assert(cup&&cup.season===S.season,'competição não foi inicializada na temporada atual');
  assert(cup.entrants.length===40,'a copa precisa registrar 40 clubes');
  assert(new Set(cup.entrants).size===40,'há clube duplicado entre os inscritos');
  assert(cup.entrants.every(id=>['A','B'].includes(S.clubs[id].div)),'clube estrangeiro ou fora das Séries A/B foi inscrito');
  assert(cup.byeTeams.length===24,'24 clubes deveriam entrar direto na fase de 32');
  assert(cup.fixtures.length===8,'a fase preliminar deveria ter 8 confrontos');
  const preliminary=new Set(cup.fixtures.flatMap(m=>[m.h,m.a]));
  assert(preliminary.size===16,'a fase preliminar deve envolver 16 clubes diferentes');
  assert(cup.entrants.every(id=>preliminary.has(id)||cup.byeTeams.includes(id)),'inscrito sem vaga ou confronto');
  assert(A.startCopaBrasil()===cup,'iniciar a copa novamente duplicou ou reiniciou a competição');
  assert(A.scrCopaBrasil().includes('COPA DO BRASIL'),'tela da copa não renderizou');
  const stages=[];
  let guard=0;
  while(A.getS().copaBrasil.stage!=='finished'&&guard<6){
    const stage=A.getS().copaBrasil.stage;
    const expected={preliminary:8,R32:16,R16:8,QF:4,SF:2,F:1}[stage];
    assert(expected!==undefined,'fase inesperada: '+stage);
    assert(A.getS().copaBrasil.fixtures.length===expected,'quantidade errada em '+stage);
    A.simulateCopaBrasilRound();
    const saved=A.getS().copaBrasil.rounds.at(-1);
    assert(saved.stage===stage,'histórico registrou a fase errada');
    assert(saved.fixtures.length===expected,'histórico perdeu confrontos');
    for(const m of saved.fixtures){
      assert(m.played,'partida não foi marcada como concluída');
      assert(Number.isInteger(m.gh)&&Number.isInteger(m.ga),'placar inválido');
      assert(m.winner===m.h||m.winner===m.a,'partida sem vencedor válido');
      assert(m.gh!==m.ga||(Number.isInteger(m.pensH)&&Number.isInteger(m.pensA)&&m.pensH!==m.pensA),'empate sem decisão válida por pênaltis');
    }
    stages.push({stage,matches:expected});
    guard++;
  }
  const finished=A.getS().copaBrasil;
  assert(finished.stage==='finished','a copa não chegou ao fim em 6 fases');
  assert(finished.winner&&finished.entrants.includes(finished.winner),'campeão inválido ou não inscrito');
  assert(finished.rounds.length===6,'o histórico precisa guardar as seis fases');
  assert(finished.rounds.reduce((n,r)=>n+r.fixtures.length,0)===39,'a copa deveria ter exatamente 39 partidas');
  assert(A.scrCopaBrasil().includes(S.clubs[finished.winner].name),'tela final não mostra o campeão');
  const legacy=JSON.parse(JSON.stringify(A.getS()));
  delete legacy.copaBrasil;
  legacy.v=14;
  A.migrateSaveData(legacy);
  assert(A.getS().v===15,'migração não atualizou a versão do save para 15');
  assert(Array.isArray(A.getS().regionalHistory),'migração não inicializou o histórico regional');
  assert(A.getS().copaBrasil===null,'save antigo deveria iniciar sem copa em andamento');
  assert(A.validSaveData(A.getS()),'save migrado ficou inválido');
  return {division,club:S.clubId,entrants:40,stages,totalMatches:39,champion:finished.winner,legacyMigration:true};
}
const careerA=checkCareer('A',0);
const careerB=checkCareer('B',0);
A.newGame(0,'B','Temporada integrada QA');
ctx.updateBoardAfter=()=>{};
A.simulateSeason();
const integrated=A.getS();
assert(!integrated.fired,'carreira foi encerrada durante o teste de simulação');
assert(integrated.fixturesA.every(m=>m.played)&&integrated.fixturesB.every(m=>m.played),'simulação da temporada não concluiu as ligas');
assert(integrated.copaBrasil&&integrated.copaBrasil.stage==='finished','simular temporada inteira não concluiu a Copa do Brasil');
assert(integrated.copaBrasil.rounds.reduce((n,r)=>n+r.fixtures.length,0)===39,'integração da copa não concluiu os 39 confrontos');
assert(integrated.regionais&&integrated.regionais.status==='finished','simular temporada inteira não concluiu os regionais');
assert(integrated.regionais.tournaments.length>0&&integrated.regionais.tournaments.every(t=>t.final?.played&&t.fixtures.every(m=>m.played)),'simulação integrada não concluiu as 218 partidas regionais');
const results=[careerA,careerB,{integration:'simulateSeason',leagueFixtures:760,copaMatches:39,copaWinner:integrated.copaBrasil.winner}];
console.log(JSON.stringify({ok:true,careers:results.length,results},null,2));
