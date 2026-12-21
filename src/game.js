/* ================= UTILS ================= */
const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ================= DADOS ================= */
const DB={A:[
["Flamengo","FLA","#c52613","#111111","Rio de Janeiro","RJ",88],
["Palmeiras","PAL","#0a7a3d","#f2f2f2","São Paulo","SP",87],
["Botafogo","BOT","#111111","#f2f2f2","Rio de Janeiro","RJ",85],
["Cruzeiro","CRU","#1a3ea8","#f2f2f2","Belo Horizonte","MG",83],
["Internacional","INT","#c8102e","#f2f2f2","Porto Alegre","RS",82],
["São Paulo","SAO","#c8102e","#111111","São Paulo","SP",82],
["Corinthians","COR","#111111","#f2f2f2","São Paulo","SP",81],
["Atlético-MG","CAM","#111111","#f2f2f2","Belo Horizonte","MG",81],
["Grêmio","GRE","#1b6fb5","#111111","Porto Alegre","RS",80],
["Bahia","BAH","#1a4fa0","#c8102e","Salvador","BA",80],
["Fluminense","FLU","#7a1e2b","#0a7a3d","Rio de Janeiro","RJ",79],
["Vasco","VAS","#111111","#f2f2f2","Rio de Janeiro","RJ",78],
["Santos","SAN","#f2f2f2","#111111","Santos","SP",77],
["Fortaleza","FOR","#1a4fa0","#c8102e","Fortaleza","CE",77],
["Bragantino","RBB","#f2f2f2","#c8102e","Bragança Paulista","SP",76],
["Ceará","CEA","#111111","#f2f2f2","Fortaleza","CE",74],
["Vitória","VIT","#c8102e","#111111","Salvador","BA",74],
["Juventude","JUV","#0a7a3d","#f2f2f2","Caxias do Sul","RS",73],
["Mirassol","MIR","#f2c400","#0a7a3d","Mirassol","SP",73],
["Sport","SPT","#c8102e","#111111","Recife","PE",72]],
B:[
["Athletico-PR","CAP","#c8102e","#111111","Curitiba","PR",76],
["Coritiba","CFC","#0a7a3d","#f2f2f2","Curitiba","PR",74],
["Cuiabá","CUI","#0a7a3d","#f2c400","Cuiabá","MT",73],
["América-MG","AME","#0a7a3d","#f2f2f2","Belo Horizonte","MG",72],
["Atlético-GO","ACG","#c8102e","#111111","Goiânia","GO",72],
["Criciúma","CRI","#f2c400","#111111","Criciúma","SC",71],
["Goiás","GOI","#0a7a3d","#f2f2f2","Goiânia","GO",71],
["Novorizontino","NOV","#f2c400","#111111","Novo Horizonte","SP",70],
["Chapecoense","CHA","#0a7a3d","#f2f2f2","Chapecó","SC",69],
["Avaí","AVA","#1a4fa0","#f2c400","Florianópolis","SC",69],
["Remo","REM","#1a4fa0","#111111","Belém","PA",68],
["CRB","CRB","#c8102e","#111111","Maceió","AL",68],
["Paysandu","PAY","#1a4fa0","#f2f2f2","Belém","PA",68],
["Operário-PR","OPE","#111111","#f2f2f2","Ponta Grossa","PR",67],
["Vila Nova","VIL","#c8102e","#111111","Goiânia","GO",67],
["Amazonas","AMA","#1a4fa0","#f2c400","Manaus","AM",66],
["Athletic-MG","ATH","#111111","#f2c400","São João del-Rei","MG",65],
["Ferroviária","FER","#c8102e","#f2c400","Araraquara","SP",65],
["Botafogo-SP","BSP","#111111","#c8102e","Ribeirão Preto","SP",65],
["Volta Redonda","VOL","#111111","#f2c400","Volta Redonda","RJ",64]]};

const SA_CLUBS=[
["Boca Juniors","BOC","#0a3a8a","#f2c400","Buenos Aires","ARG",86],
["River Plate","RIV","#f2f2f2","#c8102e","Buenos Aires","ARG",88],
["Racing","RAC","#1a4fa0","#f2f2f2","Avellaneda","ARG",82],
["Independiente","IND","#c8102e","#f2f2f2","Avellaneda","ARG",81],
["San Lorenzo","SLO","#1a4fa0","#c8102e","Buenos Aires","ARG",79],
["Vélez","VEL","#1a4fa0","#f2f2f2","Buenos Aires","ARG",79],
["Nacional","NAC","#1a4fa0","#f2f2f2","Montevidéu","URU",81],
["Peñarol","PEN","#f2c400","#111111","Montevidéu","URU",80],
["Colo-Colo","COL","#f2f2f2","#111111","Santiago","CHI",78],
["U. Católica","UCA","#1a4fa0","#f2f2f2","Santiago","CHI",77],
["Atlético Nacional","ATN","#0a7a3d","#f2f2f2","Medellín","COL",80],
["Millonarios","MIL","#1a4fa0","#f2f2f2","Bogotá","COL",77],
["Barcelona SC","BSA","#f2c400","#c8102e","Guayaquil","EQU",76],
["Emelec","EME","#1a4fa0","#f2f2f2","Guayaquil","EQU",75],
["Alianza Lima","ALI","#1a4fa0","#f2f2f2","Lima","PER",74],
["Bolívar","BOL","#1a4fa0","#f2f2f2","La Paz","BOL",77],
["The Strongest","STR","#f2c400","#111111","La Paz","BOL",75],
["Cerro Porteño","CER","#c8102e","#1a4fa0","Assunção","PAR",76],
["Libertad","LIB","#111111","#f2f2f2","Assunção","PAR",77],
["Olimpia","OLI","#f2f2f2","#111111","Assunção","PAR",74]];

const ALTITUDES={"Belo Horizonte":850,"Bragança Paulista":830,"Caxias do Sul":817,"São Paulo":760,
"Goiânia":750,"Curitiba":935,"Cuiabá":176,"Novo Horizonte":580,"Ponta Grossa":975,
"Araraquara":660,"Ribeirão Preto":540,"La Paz":3600,"Quito":2850,"Bogotá":2640,"Cusco":3400};

const DERBIES=[
['Flamengo','Fluminense'],['Flamengo','Vasco'],['Flamengo','Botafogo'],
['Fluminense','Botafogo'],['Fluminense','Vasco'],['Vasco','Botafogo'],
['Palmeiras','Corinthians'],['Palmeiras','São Paulo'],['São Paulo','Corinthians'],
['Santos','São Paulo'],['Santos','Palmeiras'],['Santos','Corinthians'],
['Grêmio','Internacional'],['Atlético-MG','Cruzeiro'],['Athletico-PR','Coritiba'],
['Bahia','Vitória'],['Sport','Náutico']];

/* ================= FORMAÇÕES ================= */
const FORMATIONS_POS={
"4-3-3":{h:[{x:50,y:92,r:'GK'},{x:18,y:76,r:'DEF'},{x:40,y:76,r:'DEF'},{x:60,y:76,r:'DEF'},{x:82,y:76,r:'DEF'},
  {x:28,y:56,r:'MID'},{x:50,y:52,r:'MID'},{x:72,y:56,r:'MID'},
  {x:22,y:32,r:'ATT'},{x:50,y:26,r:'ATT'},{x:78,y:32,r:'ATT'}]},
"4-4-2":{h:[{x:50,y:92,r:'GK'},{x:18,y:76,r:'DEF'},{x:40,y:76,r:'DEF'},{x:60,y:76,r:'DEF'},{x:82,y:76,r:'DEF'},
  {x:15,y:54,r:'MID'},{x:38,y:54,r:'MID'},{x:62,y:54,r:'MID'},{x:85,y:54,r:'MID'},
  {x:38,y:28,r:'ATT'},{x:62,y:28,r:'ATT'}]},
"4-2-3-1":{h:[{x:50,y:92,r:'GK'},{x:18,y:76,r:'DEF'},{x:40,y:76,r:'DEF'},{x:60,y:76,r:'DEF'},{x:82,y:76,r:'DEF'},
  {x:38,y:62,r:'MID'},{x:62,y:62,r:'MID'},{x:20,y:42,r:'MID'},{x:50,y:42,r:'MID'},{x:80,y:42,r:'MID'},
  {x:50,y:22,r:'ATT'}]},
"3-5-2":{h:[{x:50,y:92,r:'GK'},{x:28,y:76,r:'DEF'},{x:50,y:76,r:'DEF'},{x:72,y:76,r:'DEF'},
  {x:12,y:56,r:'MID'},{x:32,y:56,r:'MID'},{x:50,y:52,r:'MID'},{x:68,y:56,r:'MID'},{x:88,y:56,r:'MID'},
  {x:38,y:28,r:'ATT'},{x:62,y:28,r:'ATT'}]},
"5-3-2":{h:[{x:50,y:92,r:'GK'},{x:12,y:78,r:'DEF'},{x:30,y:76,r:'DEF'},{x:50,y:76,r:'DEF'},
  {x:70,y:76,r:'DEF'},{x:88,y:78,r:'DEF'},{x:30,y:56,r:'MID'},{x:50,y:56,r:'MID'},
  {x:70,y:56,r:'MID'},{x:38,y:30,r:'ATT'},{x:62,y:30,r:'ATT'}]}};
for(const k in FORMATIONS_POS) FORMATIONS_POS[k].a=FORMATIONS_POS[k].h.map(p=>({...p,y:100-p.y}));

/* ================= NOMES ================= */
const FN=["Gabriel","Lucas","Matheus","Rafael","Bruno","Thiago","Felipe","Rodrigo","Diego","Vinícius",
"João","Pedro","Henrique","Carlos","Eduardo","Leandro","Marcelo","André","Fábio","Gustavo","Igor",
"Juliano","Kaique","Léo","Murilo","Nathan","Otávio","Paulo","Renan","Samuel","Tiago","Vitor","Wesley",
"Yuri","Alan","Caio","Danilo","Everton","Fernando","Hugo","Ítalo","Jonas","Kevin","Luan","Miguel"];
const LN=["Silva","Santos","Oliveira","Souza","Pereira","Lima","Costa","Ferreira","Almeida","Ribeiro",
"Carvalho","Gomes","Martins","Rocha","Barbosa","Araújo","Nascimento","Cardoso","Teixeira","Moreira",
"Correia","Mendes","Freitas","Pinto","Batista","Cavalcanti","Dias","Castro","Campos","Monteiro"];
const genName=()=>pick(FN)+" "+pick(LN);

/* ================= CRIAÇÃO ================= */
const FORMACOES=["4-3-3","4-4-2","4-2-3-1","3-5-2","5-3-2"];
const POSPLAN=[["GK",3],["ZAG",5],["LAT",3],["VOL",3],["MEI",4],["PON",3],["ATA",3]];
let pid=1;

const PLAYER_ARCHETYPES=[
  {id:'competitivo',label:'Competitivo',ambition:82,loyalty:48,temperament:66,professionalism:78},
  {id:'leal',label:'Leal',ambition:48,loyalty:90,temperament:62,professionalism:76},
  {id:'profissional',label:'Profissional',ambition:62,loyalty:68,temperament:45,professionalism:94},
  {id:'temperamental',label:'Temperamental',ambition:70,loyalty:45,temperament:91,professionalism:52},
  {id:'disciplinado',label:'Disciplinado',ambition:58,loyalty:72,temperament:30,professionalism:91},
  {id:'promessa',label:'Ambicioso',ambition:91,loyalty:42,temperament:58,professionalism:69}
];
const CLUB_ARCHETYPES=[
  {id:'formador',label:'Formador',youth:90,ambition:52,financial:70,patience:78,style:'base'},
  {id:'gigante',label:'Gigante',youth:55,ambition:92,financial:82,patience:35,style:'pressao'},
  {id:'popular',label:'Popular',youth:62,ambition:75,financial:60,patience:58,style:'ofensivo'},
  {id:'organizado',label:'Organizado',youth:65,ambition:65,financial:90,patience:82,style:'equilibrado'},
  {id:'emergente',label:'Emergente',youth:72,ambition:80,financial:48,patience:65,style:'transicao'},
  {id:'tradicional',label:'Tradicional',youth:50,ambition:68,financial:65,patience:72,style:'reativo'}
];
const COACH_ARCHETYPES=[
  {id:'estrategista',label:'Estrategista',tactical:90,development:65,manManagement:68,risk:42,adaptability:82,philosophy:'Controle e organização',preferredFormation:'4-2-3-1'},
  {id:'motivador',label:'Motivador',tactical:62,development:72,manManagement:92,risk:66,adaptability:76,philosophy:'Intensidade e pressão',preferredFormation:'4-4-2'},
  {id:'formador',label:'Formador',tactical:72,development:94,manManagement:76,risk:55,adaptability:78,philosophy:'Desenvolvimento de jovens',preferredFormation:'4-3-3'},
  {id:'pragmatico',label:'Pragmático',tactical:78,development:48,manManagement:62,risk:25,adaptability:70,philosophy:'Pragmatismo defensivo',preferredFormation:'5-3-2'},
  {id:'ofensivo',label:'Ofensivo',tactical:76,development:70,manManagement:64,risk:92,adaptability:68,philosophy:'Ataque e amplitude',preferredFormation:'4-3-3'},
  {id:'gestor',label:'Gestor de grupo',tactical:68,development:60,manManagement:88,risk:48,adaptability:88,philosophy:'Equilíbrio e gestão',preferredFormation:'4-2-3-1'}
];
const CLUB_PROJECTS={
  title:{label:'Disputar títulos',minA:1,maxA:5,minB:1,maxB:4},
  continental:{label:'Buscar competição continental',minA:1,maxA:8,minB:1,maxB:4},
  promotion:{label:'Conquistar o acesso',minA:1,maxA:5,minB:1,maxB:4},
  youth:{label:'Desenvolver jovens',minA:6,maxA:14,minB:5,maxB:12},
  stability:{label:'Construir estabilidade',minA:7,maxA:14,minB:7,maxB:15},
  growth:{label:'Crescimento sustentável',minA:5,maxA:13,minB:5,maxB:12},
  recovery:{label:'Recuperação financeira',minA:10,maxA:19,minB:9,maxB:18}
};
function createClubProject(club,startSeason=(S?.season||2026)){
  const bp=club.personality||CLUB_ARCHETYPES[0],finance=club.finance||{};
  const arrears=(Number(finance.wageArrears)||0)+(Number(finance.operatingArrears)||0);
  let id='growth';
  if((Number(club.money)||0)<0||arrears>Math.max(1500000,(Number(club.s)||60)*50000))id='recovery';
  else if(club.div==='B')id=bp.ambition>=68&&club.s>=67?'promotion':(bp.youth>=82?'youth':'growth');
  else if(bp.ambition>=82&&club.s>=79)id='title';
  else if(bp.youth>=82&&bp.patience>=55)id='youth';
  else if(bp.patience>=78)id='stability';
  else if(bp.ambition>=76&&club.s>=74)id='continental';
  const def=CLUB_PROJECTS[id];
  return {id,label:def.label,division:club.div,startedSeason:startSeason,reviewSeason:startSeason+3,
    targetMin:club.div==='B'?def.minB:def.minA,targetMax:club.div==='B'?def.maxB:def.maxA,
    seasonsEvaluated:0,successes:0,misses:0};
}
function ensureClubMemory(club){
  if(!club.memory||typeof club.memory!=='object')club.memory={};
  const m=club.memory;
  m.history=Array.isArray(m.history)?m.history.slice(-8):[];
  m.boardTrust=clamp(Number.isFinite(Number(m.boardTrust))?Number(m.boardTrust):65,0,100);
  m.consecutiveObjectiveMisses=Math.max(0,Math.floor(Number(m.consecutiveObjectiveMisses)||0));
  m.lastPosition=Number(m.lastPosition)||0;
  m.bestPosition=Number(m.bestPosition)||0;
  m.promotions=Math.max(0,Math.floor(Number(m.promotions)||0));
  m.relegations=Math.max(0,Math.floor(Number(m.relegations)||0));
  m.coachChanges=Math.max(0,Math.floor(Number(m.coachChanges)||0));
  m.lastRecordedSeason=Number(m.lastRecordedSeason)||0;
  return m;
}
function ensureCoachProfile(coach){
  if(!coach.personality)coach.personality=makePersonality(COACH_ARCHETYPES);
  const cp=coach.personality;
  coach.philosophy=String(coach.philosophy||cp.philosophy||'Equilíbrio e gestão');
  coach.preferredFormation=FORMATIONS_POS[coach.preferredFormation||cp.preferredFormation]? (coach.preferredFormation||cp.preferredFormation):'4-3-3';
  coach.adaptability=clamp(Number(coach.adaptability??cp.adaptability??65)||65,20,98);
  coach.contractYears=Math.max(0,Number(coach.contractYears)||0);
  coach.reputation=clamp(Number(coach.reputation)||55,20,98);
  coach.seasonsAtClub=Math.max(0,Number(coach.seasonsAtClub)||0);
  coach.seasonRecords=Array.isArray(coach.seasonRecords)?coach.seasonRecords.slice(-6):[];
  coach.lastEvaluatedSeason=Number(coach.lastEvaluatedSeason)||0;
  return coach;
}
function ensureClubProject(club,allowReview=false){
  const currentSeason=Number(S?.season)||2026;
  const wrongDivision=club.project&&club.project.division!==club.div;
  const dueReview=allowReview&&club.project&&currentSeason>=Number(club.project.reviewSeason||Infinity);
  if(!club.project||!CLUB_PROJECTS[club.project.id]||wrongDivision||dueReview){
    club.project=createClubProject(club,currentSeason);
  }else{
    const def=CLUB_PROJECTS[club.project.id];
    club.project.label=def.label;
    club.project.targetMin=clamp(Number(club.project.targetMin)|| (club.div==='B'?def.minB:def.minA),1,20);
    club.project.targetMax=clamp(Number(club.project.targetMax)|| (club.div==='B'?def.maxB:def.maxA),club.project.targetMin,20);
    club.project.seasonsEvaluated=Math.max(0,Number(club.project.seasonsEvaluated)||0);
    club.project.successes=Math.max(0,Number(club.project.successes)||0);
    club.project.misses=Math.max(0,Number(club.project.misses)||0);
  }
  return club.project;
}
function makePersonality(pool){
  const a=pool[ri(0,pool.length-1)],out={...a};
  for(const k of Object.keys(out))if(typeof out[k]==='number')out[k]=clamp(Math.round(out[k]+ri(-8,8)),20,98);
  return out;
}
function generateCoach(club,contractYears=ri(2,4)){
  const personality=makePersonality(COACH_ARCHETYPES);
  return ensureCoachProfile({name:genName(),personality,contractYears,
    reputation:clamp(Math.round((club?.s||60)*0.72+ri(-12,12)),25,96),seasonsAtClub:0,
    philosophy:personality.philosophy,preferredFormation:personality.preferredFormation,
    adaptability:personality.adaptability,seasonRecords:[],lastEvaluatedSeason:0});
}
function ensureClubIdentity(club){
  if(!club.personality)club.personality=makePersonality(CLUB_ARCHETYPES);
  if(!club.coach)club.coach=generateCoach(club);
  ensureCoachProfile(club.coach);
  ensureClubMemory(club);
  ensureClubProject(club);
  return club;
}
function ensurePlayerPersonality(player){
  if(!player.personality)player.personality=makePersonality(PLAYER_ARCHETYPES);
  return player;
}
function ensurePlayerBehavior(player){
  const ints=['careerAppearances','careerMinutes','seasonAppearances','seasonStarts','seasonMinutes','unhappyMonths','requestRecoveryMonths'];
  for(const k of ints){const n=Number(player[k]);player[k]=Number.isFinite(n)?Math.max(0,Math.floor(n)):0;}
  player.playingTimeStatus=['Titular','Rotação','Reserva'].includes(player.playingTimeStatus)?player.playingTimeStatus:'Rotação';
  player.transferRequest=!!player.transferRequest;
  player.requestReason=player.transferRequest?String(player.requestReason||'Poucos minutos em campo') : '';
  player.requestSeason=Number(player.requestSeason)||0;
  return player;
}
function recordPlayerAppearance(player,minutes,started){
  if(!player||minutes<=0)return;
  ensurePlayerBehavior(player);
  player.lastMinutes=minutes;
  player.careerAppearances++;player.careerMinutes+=Math.max(1,Math.round(minutes));
  player.seasonAppearances++;player.seasonMinutes+=Math.max(1,Math.round(minutes));
  if(started)player.seasonStarts++;
}
function clearPlayerTransferRequest(player){
  if(!player)return;
  player.transferRequest=false;player.requestReason='';player.requestRecoveryMonths=0;
  if(S&&Array.isArray(S.playerRequests))S.playerRequests=S.playerRequests.filter(x=>x.playerId!==player.id);
}
function coachClubFit(coach,club){
  const cp=coach?.personality||COACH_ARCHETYPES[0],bp=club?.personality||CLUB_ARCHETYPES[0];
  const project=club?.project?.id||'growth';
  let fit=(cp.development*bp.youth+cp.manManagement*bp.patience+cp.tactical*bp.ambition)/300;
  if(project==='youth')fit+=cp.development*0.10;
  else if(project==='title'||project==='continental')fit+=cp.tactical*0.065+cp.risk*0.025;
  else if(project==='promotion')fit+=cp.tactical*0.055+cp.manManagement*0.035;
  else if(project==='recovery'||project==='stability')fit+=cp.manManagement*0.075+Number(coach?.adaptability||60)*0.025;
  const preferred=coach?.preferredFormation||cp.preferredFormation;
  if(preferred&&preferred===club?.formation)fit+=2.5;
  return clamp(fit,0,110);
}

function genPlayer(club,pos){
  const sp={GK:-1,ZAG:-2,LAT:-1,VOL:-1,MEI:0,PON:0,ATA:0}[pos];
  const ovr=clamp(Math.round(club.s+sp+rnd(-7,4)),45,93);
  const age=ri(18,36);
  const m=ovr;
  const attr=(base,v)=>clamp(Math.round(base+v+rnd(-5,5)),30,99);
  return{id:pid++,name:genName(),pos,age,ovr,
    fin:attr(m,pos==='ATA'?9:pos==='PON'?5:pos==='MEI'?1:-16),
    pas:attr(m,pos==='MEI'?9:pos==='PON'?4:pos==='VOL'?2:-8),
    def:attr(m,pos==='ZAG'?10:pos==='VOL'?7:pos==='LAT'?5:pos==='GK'?8:-14),
    fis:attr(m,pos==='ZAG'?8:pos==='VOL'?7:0),
    vel:attr(m,pos==='PON'?10:pos==='LAT'?7:pos==='ATA'?5:-4),
    tec:attr(m,pos==='MEI'?8:pos==='PON'?7:0),
    morale:ri(55,90),fatigue:ri(0,18),form:rnd(-1,1),injured:false,contractYears:ri(1,4),
    value:Math.round(Math.pow(Math.max(ovr-45,3),2.35)*1300*(age<24?1.5:age<29?1:0.35)),
    wage:Math.round(Math.pow(Math.max(ovr-45,3),2.0)*380),personality:makePersonality(PLAYER_ARCHETYPES),
    careerAppearances:0,careerMinutes:0,seasonAppearances:0,seasonStarts:0,seasonMinutes:0,
    unhappyMonths:0,requestRecoveryMonths:0,playingTimeStatus:'Rotação',transferRequest:false,requestReason:'',requestSeason:0};
}
function genSquad(club){
  const sq=[];
  for(const[pos,n] of POSPLAN) for(let i=0;i<n;i++) sq.push(genPlayer(club,pos));
  return sq;
}

/* ================= ESTADO ================= */
let S=null;
const MAX_NEWS=300;
function addNews(entry){
  if(!S)return;
  if(!Array.isArray(S.news))S.news=[];
  S.news.push(entry);
  if(S.news.length>MAX_NEWS)S.news.splice(0,S.news.length-MAX_NEWS);
}
let UI={screen:'menu',comp:'A',transTab:'targets',liveTab:'events'};
let LV=null,DPR=1,SUB_STATE=null;
let SETUP={step:1,division:'A',clubIndex:0,managerName:''};
let SAVE_WARNING='';
let APP_ERROR=false;
// Slot 1 retains the legacy storage key. Other slots are completely independent.
const CAREER_KEYS=['bm26_v1','bm26_v1_slot2','bm26_v1_slot3'],ACTIVE_CAREER='bm26_active_career';
let KEY=CAREER_KEYS[0];
const TEST_KEY='brfoot_volatile_test';
let TEST_SAVE=null;
function careerSlots(){
  return CAREER_KEYS.map((key,index)=>{
    try{
      const raw=localStorage.getItem(key);
      if(!raw)return {key,index,empty:true};
      const data=JSON.parse(raw);
      if(!validSaveData(data))return {key,index,invalid:true};
      return {key,index,club:data.clubs[data.clubId],name:data.managerName||'Treinador',season:data.season,round:(data.clubs[data.clubId].div==='B'?data.roundB:data.roundA)||0,fired:!!data.fired};
    }catch(e){return {key,index,invalid:true};}
  });
}
function rememberCareer(){if(KEY===TEST_KEY)return;try{localStorage.setItem(ACTIVE_CAREER,KEY);}catch(e){}}
function initialCareerKey(){
  try{
    const active=localStorage.getItem(ACTIVE_CAREER);
    if(CAREER_KEYS.includes(active)&&localStorage.getItem(active))return active;
    return CAREER_KEYS.find(k=>localStorage.getItem(k))||CAREER_KEYS[0];
  }catch(e){return CAREER_KEYS[0];}
}
function openCareerMenu(){
  if(LV||agendaBusy)return;
  if(S&&!save()){alert('Não foi possível salvar. Exporte um backup antes de mudar de carreira.');return;}
  UI.screen='menu';render();window.scrollTo(0,0);
}
function selectCareer(index){
  const key=CAREER_KEYS[index];if(!key||LV||agendaBusy)return false;
  if(S&&KEY===key){UI.screen=S.fired?'fired':'hub';render();window.scrollTo(0,0);return true;}
  if(S&&!save())return alert('Não foi possível salvar a carreira atual. Exporte um backup primeiro.');
  const previous=S,previousKey=KEY,previousUI={...UI},previousPid=pid;
  try{
    const raw=localStorage.getItem(key),data=JSON.parse(raw);
    if(!validSaveData(data))throw Error('Save inválido');
    KEY=key;migrateSaveData(data);resetCareerUI();rememberCareer();render();window.scrollTo(0,0);return true;
  }catch(e){S=previous;KEY=previousKey;Object.assign(UI,previousUI);pid=previousPid;alert('Não foi possível abrir esta carreira. O arquivo foi preservado.');return false;}
}
function resetCareerUI(){Object.assign(UI,{screen:S?.fired?'fired':'hub',comp:S?.clubs[S.clubId]?.div||'A',transTab:'targets',liveTab:'events',rosterFilter:'all'});LV=null;SUB_STATE=null;SAVE_WARNING='';}
function downloadCareer(index){
  if(!CAREER_KEYS[index])return;
  try{
    const raw=localStorage.getItem(CAREER_KEYS[index]);if(!raw)throw Error('Sem save');
    const url=URL.createObjectURL(new Blob([raw],{type:'application/json;charset=utf-8'})),link=document.createElement('a');
    link.href=url;link.download='BR-Foot-carreira-'+(index+1)+'-'+Date.now()+'.json';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }catch(e){alert('Não foi possível exportar este arquivo.');}
}
function deleteCareer(index){
  const key=CAREER_KEYS[index];if(!key||LV||agendaBusy)return;
  if(!confirm('Excluir somente a carreira '+(index+1)+' deste navegador? Exporte o backup primeiro se quiser recuperá-la.'))return;
  try{localStorage.removeItem(key);if(localStorage.getItem(key)!==null)throw Error('Não removido');}
  catch(e){alert('Não foi possível remover esta carreira.');return;}
  if(KEY===key){S=null;KEY=initialCareerKey();}
  UI.screen='menu';render();
}

function mkClub(arr,i,div){
  return{id:div+i,name:arr[0],abbr:arr[1],c1:arr[2],c2:arr[3],city:arr[4]||'?',uf:arr[5]||'?',
    s:arr[6],div,squad:[],mentality:0,formation:"4-3-3",morale:70,
    money:Math.round(arr[6]*arr[6]*42000),personality:makePersonality(CLUB_ARCHETYPES),coach:null};
}

function newGame(clubIdx,division='A',managerName='',persist=true){
  pid=1;
  const clubs={},aIds=[],bIds=[];
  DB.A.forEach((c,i)=>{const cl=mkClub(c,i,'A');clubs[cl.id]=cl;aIds.push(cl.id);});
  DB.B.forEach((c,i)=>{const cl=mkClub(c,i,'B');clubs[cl.id]=cl;bIds.push(cl.id);});
  SA_CLUBS.forEach((c,i)=>{const cl=mkClub(c,i,'SA');clubs[cl.id]=cl;});
  for(const id in clubs){ensureClubIdentity(clubs[id]);clubs[id].squad=genSquad(clubs[id]);clubs[id].squad.forEach(p=>{ensurePlayerContract(p);ensurePlayerPersonality(p);ensurePlayerBehavior(p);});}
  S={v:15,clubId:division+clubIdx,managerName:String(managerName||'Treinador').trim().slice(0,28)||'Treinador',season:2026,roundA:0,roundB:0,clubs,
    fixturesA:makeFixtures(aIds),fixturesB:makeFixtures(bIds),
    news:[{t:'Bem-vindo!',m:'Objetivo: terminar entre os 6 primeiros.'}],
    day:openingDay(2026),lastMatch:null,
    boardConfidence:65,objPosition:6,
    transferWindow:null,transferTargets:[],incomingOffers:[],aiTransferHistory:[],marketLastWindow:null,freeAgents:[],playerRequests:[],
    copaBrasil:null,libertadores:null,regionais:null,regionalHistory:[],youthAcademy:null,fired:false,scenarioState:{seed:((Date.now()>>>0)^((division+clubIdx).length*2654435761))>>>0,history:[],lastById:{},processedMonths:[]}};
  Object.values(S.clubs).forEach(ensureClubIdentity);
  S.manager={name:S.managerName,personality:makePersonality(COACH_ARCHETYPES),reputation:55,careerYears:0};
  S.clubs[S.clubId].coach={name:S.managerName,personality:{...S.manager.personality},contractYears:2,reputation:55,philosophy:S.manager.personality.philosophy,preferredFormation:S.manager.personality.preferredFormation,adaptability:S.manager.personality.adaptability,seasonRecords:[],lastEvaluatedSeason:0};
  ensureClubIdentity(S.clubs[S.clubId]);
  initializeFinancialWorld();
  startRegionais();
  ensureYouthAcademy();
  startAgenda();
  resetCareerUI();if(persist){save();render();}
}
function makeFixtures(ids){
  const n=ids.length,out=[];let arr=[...ids];const half=n-1;
  for(let r=0;r<half;r++){
    for(let i=0;i<n/2;i++){
      const A=arr[i],B=arr[n-1-i];const swap=i===0?r%2===0:i%2===0;
      out.push({r,h:swap?A:B,a:swap?B:A,gh:null,ga:null,played:false});
    }
    arr=[arr[0],arr[n-1],...arr.slice(1,n-1)];
  }
  // In a 20-team mirrored league, reversing the last two rounds avoids
  // three straight home or away games at the halfway point.
  if(n===20){
    for(const m of out)if(m.r>=half-2)m.r=2*half-3-m.r;
    out.sort((a,b)=>a.r-b.r);
  }
  [...out].forEach(m=>out.push({r:m.r+half,h:m.a,a:m.h,gh:null,ga:null,played:false}));
  return out;
}
function validPlayerLoans(d){
  if(d.playerLoans==null)return true;
  if(!Array.isArray(d.playerLoans))return false;
  const ids=new Set();
  for(const loan of d.playerLoans){
    if(!loan||ids.has(loan.id)||loan.owner===d.clubId||!Object.hasOwn(d.clubs,loan.owner))return false;
    const player=d.clubs[d.clubId].squad.find(p=>p?.id===loan.id);
    if(!player||d.clubs[loan.owner].squad.some(p=>p?.id===loan.id))return false;
    if(!Number.isSafeInteger(loan.price)||loan.price<=0||loan.ownerWage!==Math.floor(player.wage/2))return false;
    ids.add(loan.id);
  }
  return true;
}
function validSaveData(d){
  return !!(d&&typeof d==='object'&&d.clubs&&typeof d.clubs==='object'&&
    d.clubId&&d.clubs[d.clubId]&&Array.isArray(d.clubs[d.clubId].squad)&&
    Object.values(d.clubs).every(c=>c&&Array.isArray(c.squad))&&
    Array.isArray(d.fixturesA)&&Array.isArray(d.fixturesB)&&validPlayerLoans(d));
}
function migrateSaveData(d){
  S=d;
  S.managerName=String(S.managerName||'Treinador').slice(0,28);
  if(!S.manager)S.manager={name:S.managerName,personality:makePersonality(COACH_ARCHETYPES),reputation:55,careerYears:0};
  if(!S.manager.personality)S.manager.personality=makePersonality(COACH_ARCHETYPES);
  S.season=Number(S.season)||2026;S.roundA=Number(S.roundA)||0;S.roundB=Number(S.roundB)||0;
  S.day=Number(S.day)||new Date(2026,3,5).getTime();
  S.news=Array.isArray(S.news)?S.news.slice(-MAX_NEWS):[];
  S.aiTransferHistory=Array.isArray(S.aiTransferHistory)?S.aiTransferHistory:[];
  S.marketLastWindow=S.marketLastWindow||null;
  S.scenarioState=S.scenarioState&&typeof S.scenarioState==='object'?S.scenarioState:{seed:((S.day>>>0)^((S.clubId||'A0').length*2654435761))>>>0,history:[],lastById:{},processedMonths:[]};
  S.scenarioState.history=Array.isArray(S.scenarioState.history)?S.scenarioState.history.slice(-100):[];
  S.scenarioState.lastById=S.scenarioState.lastById&&typeof S.scenarioState.lastById==='object'?S.scenarioState.lastById:{};
  S.scenarioState.processedMonths=Array.isArray(S.scenarioState.processedMonths)?S.scenarioState.processedMonths.slice(-36):[];
  S.scenarioState.seed=Number(S.scenarioState.seed)>>>0;
  S.transferTargets=Array.isArray(S.transferTargets)?S.transferTargets:[];
  if(!S.transferWindow||(S.clubs[S.clubId].div==='B'?S.roundB:S.roundA)>=38){
    closeTransferWindow();
  }else{
    const offers=Array.isArray(S.incomingOffers)?S.incomingOffers:[];
    const seen=new Set();
    S.incomingOffers=offers.filter(offer=>{
      if(!offer||!Number.isSafeInteger(offer.amount)||offer.amount<=0)return false;
      if(!Object.hasOwn(S.clubs,offer.clubId)||offer.clubId===S.clubId)return false;
      if(!S.clubs[S.clubId].squad.some(p=>p.id===offer.playerId)||playerLoan(offer.playerId))return false;
      const key=offer.playerId+'/'+offer.clubId;
      if(seen.has(key))return false;
      seen.add(key);
      return true;
    });
  }
  S.freeAgents=Array.isArray(S.freeAgents)?S.freeAgents:[];S.playerRequests=Array.isArray(S.playerRequests)?S.playerRequests:[];
  S.playerRequests=S.playerRequests.slice(-1000);
  if(!S.copaBrasil||typeof S.copaBrasil!=='object'||S.copaBrasil.season!==S.season)S.copaBrasil=null;
  S.boardConfidence=Number.isFinite(Number(S.boardConfidence))?Number(S.boardConfidence):65;
  S.objPosition=Number(S.objPosition)||6;
  for(const c of Object.values(S.clubs)){
    ensureClubIdentity(c);
    c.squad=Array.isArray(c.squad)?c.squad:[];
    c.formation=FORMATIONS_POS[c.formation]?c.formation:'4-3-3';
    c.mentality=Number(c.mentality)||0;c.morale=Number(c.morale)||70;
    c.money=Number(c.money)||0;
    for(const p of c.squad){
      ensurePlayerPersonality(p);ensurePlayerBehavior(p);
      p.fatigue=clamp(Number(p.fatigue)||0,0,100);p.form=Number(p.form)||0;
      p.wage=Number(p.wage)||0;p.value=Number(p.value)||0;
      ensurePlayerContract(p);
      p.injured=!!p.injured;
    }
  }
  S.freeAgents.forEach(p=>{ensurePlayerPersonality(p);ensurePlayerBehavior(p);p.wage=Number(p.wage)||0;p.value=Number(p.value)||0;ensurePlayerContract(p);});
  if(S.clubs[S.clubId]){const active=S.clubs[S.clubId].coach||{};S.clubs[S.clubId].coach={...active,name:S.managerName,personality:{...S.manager.personality},contractYears:Number(active.contractYears)||2,reputation:Number(S.manager.reputation)||55,seasonsAtClub:Number(active.seasonsAtClub)||0};ensureClubIdentity(S.clubs[S.clubId]);}
  ensureFinancialSystem();
  if(!S.regionais||S.regionais.season!==S.season)S.regionais=null;
  S.regionalHistory=Array.isArray(S.regionalHistory)?S.regionalHistory.slice(-12):[];
  startRegionais();
  ensureYouthAcademy();
  S.v=15;
  let max=0;for(const c of Object.values(S.clubs))for(const pl of c.squad)max=Math.max(max,Number(pl.id)||0);
  for(const pl of S.freeAgents)max=Math.max(max,Number(pl.id)||0);
  if(S.youthAcademy?.prospect)max=Math.max(max,Number(S.youthAcademy.prospect.id)||0);
  pid=max+1;
  return S;
}
let agendaBusy=false;
const save=()=>{if(agendaBusy)return false;try{if(!S)return false;if(KEY===TEST_KEY){TEST_SAVE=JSON.stringify(S);}else{localStorage.setItem(KEY,JSON.stringify(S));}SAVE_WARNING='';return true;}catch(e){SAVE_WARNING='O Safari não conseguiu salvar automaticamente esta carreira. Exporte um backup JSON antes de fechar a página.';return false;}};
const load=()=>{
  let raw=null;
  try{
    raw=localStorage.getItem(KEY);if(!raw)return false;
    const d=JSON.parse(raw);
    if(!validSaveData(d))throw new Error('O arquivo de carreira não contém os dados mínimos necessários.');
    migrateSaveData(d);return true;
  }catch(e){
    if(raw){try{localStorage.setItem(KEY+'_recovery',raw);localStorage.removeItem(KEY);SAVE_WARNING='Seu save anterior estava incompleto ou corrompido. Uma cópia de recuperação foi preservada no navegador; inicie uma carreira nova ou importe um backup.';}catch(_){SAVE_WARNING='O save anterior não pôde ser aberto. Não foi possível criar uma cópia local de recuperação.';}}
    else{SAVE_WARNING='O navegador não permitiu acessar o armazenamento local. Inicie o jogo em uma página HTTPS e exporte backups JSON regularmente.';}
    S=null;return false;
  }
};
const hasSave=()=>{try{return !!localStorage.getItem(KEY);}catch(e){return false;}};

/* ================= SISTEMA FINANCEIRO =================
   Modelo simplificado inspirado em práticas do futebol brasileiro.
   Valores de contratos e marcas são ficcionais dentro do jogo.
======================================================= */
const PRIMARY_SPONSORS=[
  {name:'Betano',mult:1.30},{name:'Superbet',mult:1.22},{name:'Betfair',mult:1.16},
  {name:'VBet',mult:1.12},{name:'Esportes da Sorte',mult:1.12},{name:'Red Bull',mult:1.28},
  {name:'Sportingbet',mult:1.08},{name:'Pixbet',mult:1.02},{name:'Alfa Bet',mult:0.98},
  {name:'Reals',mult:0.96},{name:'7K',mult:0.95},{name:'KTO',mult:0.94},
  {name:'Mercado Livre',mult:1.08},{name:'iFood',mult:1.03},{name:'Betnacional',mult:0.96},
  {name:'Neo Química',mult:0.94},{name:'Havan',mult:0.90},{name:'BRB',mult:0.92}
];
const BANKS=['Banco do Brasil','Bradesco','Itaú','Santander','BTG Pactual','Banco Inter'];
const SECONDARY_SPONSORS=['Gerdau','Shopee','Centrum','Banrisul','BRB','Havan','Neo Química',
  'Mercado Livre','iFood','Umbro','Adidas','Nike','Puma','New Balance','Volt','Philco','TIM','Kicaldo'];
const monthKey=ms=>{const d=new Date(ms);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;};
const monthSerial=key=>{const [y,m]=key.split('-').map(Number);return y*12+(m-1);};
const serialMonth=n=>`${Math.floor(n/12)}-${String(n%12+1).padStart(2,'0')}`;
const fmtCash=v=>{
  const value=Number(v)||0,abs=Math.abs(value),sign=value<0?'-':'';
  if(abs>=1e9)return `${sign}R$ ${(abs/1e9).toFixed(2).replace('.',',')} bi`;
  if(abs>=1e6)return `${sign}R$ ${(abs/1e6).toFixed(2).replace('.',',')} mi`;
  if(abs>=1e3)return `${sign}R$ ${(abs/1e3).toFixed(0)} mil`;
  return `${sign}R$ ${Math.round(abs).toLocaleString('pt-BR')}`;
};
function divisionFactor(club){return club.div==='B'?0.55:club.div==='SA'?0.78:1;}
function sponsorBase(club){
  const level=Math.max(8,club.s-50),audience=1+Math.max(0,club.s-70)*0.02;
  return Math.round(500000*Math.pow(level,1.5)*divisionFactor(club)*audience);
}
function initClubFinance(club){
  if(!club.finance) club.finance={};
  const f=club.finance;
  if(!f.primarySponsor){
    const eligible=PRIMARY_SPONSORS.filter(x=>club.s>=78?x.mult>=1.02:true);
    const brand=pick(eligible.length?eligible:PRIMARY_SPONSORS);
    f.primarySponsor={name:brand.name,annual:Math.round(sponsorBase(club)*brand.mult),expiresSeason:(S?.season||2026)+2};
  }
  if(!f.secondarySponsor){
    const name=pick(SECONDARY_SPONSORS);
    f.secondarySponsor={name,annual:Math.round((f.primarySponsor?.annual||sponsorBase(club))*0.22),expiresSeason:(S?.season||2026)+2};
  }
  f.loans=Array.isArray(f.loans)?f.loans:[];
  f.history=Array.isArray(f.history)?f.history:[];
  f.wageArrears=Number(f.wageArrears)||0;
  f.operatingArrears=Number(f.operatingArrears)||0;
  f.missedPayments=Number(f.missedPayments)||0;
  f.transferBanMonths=Number(f.transferBanMonths)||0;
}
function initializeFinancialWorld(){
  Object.values(S.clubs).forEach(initClubFinance);
  // New careers only. Existing saves retain their actual cash.
  for(const c of Object.values(S.clubs))if(c.div!=='SA')c.money=Math.round(annualFinanceIncome(c).total*0.5);
  S.financeLastMonth=serialMonth(monthSerial(monthKey(S.day))-1);
  processMonthlyFinances(S.day);
}
function ensureFinancialSystem(){
  if(!S||!S.clubs)return;
  Object.values(S.clubs).forEach(initClubFinance);
  // Saves antigos começam no mês atual, sem cobrança retroativa.
  if(!S.financeLastMonth) S.financeLastMonth=monthKey(S.day||Date.now());
}
function annualFinanceIncome(club){
  const f=club.finance,df=divisionFactor(club),level=Math.max(8,club.s-50);
  const audience=1+Math.max(0,club.s-70)*0.02;
  const mediaBase=club.div==='B'?7e6:club.div==='SA'?12e6:18e6;
  const mediaSlope=club.div==='B'?1e6:club.div==='SA'?1.7e6:2.45e6;
  const mediaFixed=mediaBase+level*mediaSlope+(club.div==='B'?15e6+clamp(72-club.s,0,12)*0.95e6:0);
  // Prior division determines the award. Promotion changes recurring rights,
  // not the value of a title already earned. First season starts neutral.
  const memory=club.memory||{};
  const rank=memory.lastSeason===S.season-1?memory.lastPosition:0;
  const step=memory.lastDivision==='A'?1.8e6:memory.lastDivision==='B'?0.45e6:0;
  const performance=rank>=1&&rank<=20?(10.5-rank)*step:0;
  const media=mediaFixed+performance;
  const master=f.primarySponsor?.annual||sponsorBase(club);
  const secondary=f.secondarySponsor?.annual||master*0.22;
  const matchday=0.10e6*Math.pow(level,1.5)*df*audience;
  const membership=0.055e6*Math.pow(level,1.5)*df*audience;
  return {sponsorship:master+secondary,master,secondary,media,mediaFixed,performance,matchday,membership,total:master+secondary+media+matchday+membership};
}
function clubPayroll(club){
  let total=club.squad.reduce((sum,p)=>sum+(Number(p.wage)||0),0);
  for(const loan of S.playerLoans||[]){
    if(loan.owner===club.id)total+=loan.ownerWage;
    if(club.id===S.clubId)total-=loan.ownerWage;
  }
  return total;
}
function playerLoan(id){
  return S.playerLoans?.find(loan=>loan.id===id);
}
function canLend(owner,p){
  return owner.id!==S.clubId&&!p.injured&&p.contractYears>=2&&owner.squad.length>18&&
    owner.squad.filter(other=>other.pos===p.pos&&!other.injured).length>AI_POSITION_MIN[p.pos];
}
function canCoverNewWage(club,monthlyWage,fee=0){
  // The annual projection reserves two additional months and 12% for operations.
  return financeProjection(club).buffer>=fee+monthlyWage*14*1.12;
}
function borrowPlayer(id){
  const target=S.transferTargets.find(t=>t.playerId===id);
  if(!S.transferWindow||!target||playerLoan(id))return alert('Empréstimo indisponível.');
  const owner=S.clubs[target.clubId],me=S.clubs[S.clubId];
  const p=owner.squad.find(player=>player.id===id);
  if(!p||!canLend(owner,p))return alert('O clube precisa manter o jogador no elenco.');
  if(me.finance.transferBanMonths>0||me.squad.length>=30)return alert('Registro bloqueado ou elenco cheio.');
  if(!Number.isSafeInteger(target.askPrice)||target.askPrice<=0)return alert('Preço de compra inválido.');
  const share=Math.ceil(p.wage/2);
  if(!canCoverNewWage(me,share))return alert('O orçamento não comporta a parcela salarial.');
  if(!confirm('Receber '+p.name+' até o fim da temporada? Sua parte do salário é '+fmtCash(share)+'/mês (50%). Opção de compra de '+fmtCash(target.askPrice)+' em Contratos.'))return;
  S.playerLoans??=[];
  S.playerLoans.push({id,owner:owner.id,ownerWage:p.wage-share,price:target.askPrice});
  owner.squad=owner.squad.filter(other=>other.id!==id);
  clearPlayerTransferRequest(p);
  me.squad.push(p);
  S.transferTargets=S.transferTargets.filter(t=>t.playerId!==id);
  addNews({t:'Empréstimo confirmado',m:p.name+' chegou de '+owner.name+' até o final da temporada.'});
  UI.transTab='contracts';
  save();
  render();
}
function buyLoanedPlayer(id){
  const loan=playerLoan(id),me=S.clubs[S.clubId];
  const p=me.squad.find(player=>player.id===id);
  if(!loan||!p)return;
  if(me.finance.transferBanMonths>0)return alert('Registro bloqueado por sanção.');
  if(me.money<loan.price||!canCoverNewWage(me,loan.ownerWage,loan.price))
    return alert('Caixa ou orçamento insuficiente para a compra e o salário integral.');
  if(!confirm('Comprar '+p.name+' por '+fmtCash(loan.price)+' e assumir '+fmtCash(p.wage)+'/mês pelo contrato restante?'))return;
  me.money-=loan.price;
  S.clubs[loan.owner].money+=loan.price;
  S.playerLoans=S.playerLoans.filter(item=>item.id!==id);
  addNews({t:'Compra definitiva',m:p.name+' fica no clube por '+fmtCash(loan.price)+'.'});
  save();
  render();
}
function returnLoanedPlayers(){
  const me=S.clubs[S.clubId];
  for(const loan of S.playerLoans||[]){
    const p=me.squad.find(player=>player.id===loan.id);
    if(!p)continue;
    const owner=S.clubs[loan.owner];
    me.squad=me.squad.filter(player=>player.id!==p.id);
    clearPlayerTransferRequest(p);
    owner.squad.push(p);
    addNews({t:'Fim de empréstimo',m:p.name+' voltou ao '+owner.name+'.'});
  }
  S.playerLoans=[];
}
function structureCost(club){
  const share=club.div==='A'?clamp(0.34+(club.s-81)*0.009,0.15,0.44):club.div==='B'?0.06:0;
  if(!share)return 0;
  const r=annualFinanceIncome(club);
  return share*(r.mediaFixed+r.matchday+r.membership+1.22*sponsorBase(club))/12;
}
function clubOperatingCost(club){return clubPayroll(club)*0.12+club.s*12000+structureCost(club);}
// Overdue instalments are part of the capitalized balance, not additional principal.
function loanBill(l){
  const total=l.balance*(1+l.rate);
  const due=l.monthsLeft<=1?total:Math.min(total,l.installment+(l.overdue||0));
  return {total,due};
}
function loanSchedule(l,months){
  const copy={...l},payments=[];
  for(let n=0;n<months&&copy.balance>0;n++){
    const {total,due}=loanBill(copy);
    payments.push(due);
    copy.balance=total-due;copy.overdue=0;copy.monthsLeft--;
  }
  return payments;
}
function clubDebt(club){
  const f=club.finance;
  return f.loans.reduce((sum,l)=>sum+(Number(l.balance)||0),0)+f.wageArrears+f.operatingArrears;
}
function financeProjection(club){
  const income=annualFinanceIncome(club),payroll=clubPayroll(club),operations=clubOperatingCost(club);
  const annualIncome=income.total,f=club.finance,arrears=f.wageArrears+f.operatingArrears;
  const payments=Array(14).fill(0);
  for(const loan of f.loans)loanSchedule(loan,14).forEach((due,i)=>payments[i]+=due);
  const loanMonthly=payments[0];
  const annualExpenses=(payroll+operations)*12+payments.slice(0,12).reduce((a,b)=>a+b,0)+arrears;
  const reserve=(payroll+operations)*2+payments[12]+payments[13];
  const buffer=club.money+annualIncome-annualExpenses-reserve;
  const recurring=annualIncome/12-payroll-operations;
  const monthlyNet=recurring-loanMonthly-arrears;
  return {income,payroll,operations,loanMonthly,annualIncome,annualExpenses,reserve,buffer,monthlyNet,debt:clubDebt(club),payments,recurring,arrears};
}
function cashPath(club,p){
  let cash=club.money;
  const start=monthSerial(S.financeLastMonth||monthKey(S.day));
  return p.payments.slice(0,12).map((due,i)=>{
    cash+=p.recurring-due-(i?0:p.arrears);
    const [y,m]=serialMonth(start+i+1).split('-');
    return {label:m+'/'+y.slice(-2),cash,due};
  });
}
function loanRate(club){
  const f=club.finance,annual=Math.max(1,annualFinanceIncome(club).total);
  const debtRatio=clubDebt(club)/annual;
  return Math.min(0.024,0.0135+debtRatio*0.0045);
}
function loanInstallment(amount,rate,months){
  if(!amount||!months)return 0;
  return Math.round(amount*rate/(1-Math.pow(1+rate,-months)));
}
function availableCredit(club){
  const annual=annualFinanceIncome(club).total;
  return Math.max(0,Math.floor(annual*0.32-clubDebt(club)));
}
function processClubFinancialMonth(club,key){
  const f=club.finance,rev=annualFinanceIncome(club),payroll=clubPayroll(club),operations=clubOperatingCost(club);
  let income=rev.total/12,missed=false;
  club.money=Math.max(0,club.money+income);
  // Salários: pagamento mensal obrigatório, incluindo eventuais atrasos.
  const wageDue=payroll+f.wageArrears;
  const wagePaid=Math.min(club.money,wageDue);
  club.money-=wagePaid;f.wageArrears=Math.max(0,wageDue-wagePaid);
  if(f.wageArrears>0.5)missed=true;
  // Operação do clube: estádio, viagens, staff e estrutura.
  const opsDue=operations+f.operatingArrears;
  const opsPaid=Math.min(club.money,opsDue);
  club.money-=opsPaid;f.operatingArrears=Math.max(0,opsDue-opsPaid);
  if(f.operatingArrears>0.5)missed=true;
  let loanPaid=0;
  for(const l of f.loans){
    if(!(l.balance>0))continue;
    const {total,due}=loanBill(l);
    l.monthsLeft=Math.max(0,l.monthsLeft-1);
    if(club.money>=due){
      club.money-=due;loanPaid+=due;l.balance=total-due;l.overdue=0;
    }else{
      l.balance=total;l.overdue=due;missed=true;
    }
  }
  f.loans=f.loans.filter(l=>l.balance>0);
  if(missed){
    f.missedPayments++;
    if(f.missedPayments>=2)f.transferBanMonths=Math.max(f.transferBanMonths,3);
  }else{
    f.missedPayments=0;
    if(f.transferBanMonths>0&&f.wageArrears<1&&f.operatingArrears<1&&f.loans.every(l=>(l.overdue||0)<1))f.transferBanMonths--;
  }
  f.lastMonth={key,income,payroll,operations,loanPaid,cash:club.money,missed};
  f.history.push(f.lastMonth);
  if(f.history.length>12)f.history.shift();
}
/* =============== MOTOR DE CENÁRIOS ===============
   Eventos determinísticos por carreira, com cooldown e histórico.
   Fase 1: eventos contextuais para o clube do usuário.
================================================== */
const SCENARIO_LIBRARY=[
  {id:'torcida_pressao',title:'Torcida cobra reação',weight:1.0,cooldown:5,eligible:c=>c.morale<78,text:'A torcida demonstrou insatisfação com os resultados recentes.',apply:c=>{c.morale=clamp(c.morale-3,20,99);S.boardConfidence=clamp(S.boardConfidence-2,0,100);}},
  {id:'vestiario_unido',title:'Vestiário fechado',weight:0.9,cooldown:7,eligible:c=>c.morale<90,text:'O elenco se reuniu e demonstrou apoio ao trabalho da comissão técnica.',apply:c=>{c.morale=clamp(c.morale+4,20,99);c.squad.slice().sort((a,b)=>b.ovr-a.ovr).slice(0,3).forEach(p=>p.morale=clamp((p.morale||65)+3,20,99));}},
  {id:'bilheteria_forte',title:'Boa arrecadação',weight:0.8,cooldown:6,eligible:c=>true,text:'A procura por ingressos foi acima do esperado e reforçou o caixa do clube.',apply:c=>{const gain=Math.max(80000,Math.round(c.s*c.s*180));c.money+=gain;}},
  {id:'despesa_extra',title:'Despesa extraordinária',weight:0.65,cooldown:8,eligible:c=>c.money>0,text:'Uma despesa operacional não prevista pressionou o orçamento.',apply:c=>{const cost=Math.min(c.money,Math.max(50000,Math.round(c.s*c.s*95)));c.money-=cost;}},
  {id:'jovem_em_alta',title:'Jovem ganha espaço',weight:0.85,cooldown:6,eligible:c=>c.squad.some(p=>p.age<=21&&p.ovr>=58),text:'Um jovem do elenco chamou atenção nos treinamentos e ganhou confiança.',apply:c=>{const p=c.squad.filter(x=>x.age<=21&&x.ovr>=58).sort((a,b)=>b.ovr-a.ovr)[0];if(p)p.morale=clamp((p.morale||65)+8,20,99);}},
  {id:'lideranca_elenco',title:'Liderança no elenco',weight:0.75,cooldown:7,eligible:c=>c.squad.length>=18,text:'Uma liderança do grupo ajudou a manter o foco do elenco.',apply:c=>{c.morale=clamp(c.morale+2,20,99);}},
  {id:'clima_tenso',title:'Clima tenso no grupo',weight:0.55,cooldown:8,eligible:c=>c.morale>35&&c.squad.length>=18,text:'Pequenos atritos internos afetaram o ambiente do elenco.',apply:c=>{c.morale=clamp(c.morale-2,20,99);const p=c.squad.slice().sort((a,b)=>(a.morale||65)-(b.morale||65))[0];if(p)p.morale=clamp((p.morale||65)-5,20,99);}},
  {id:'apoio_diretoria',title:'Diretoria demonstra confiança',weight:0.55,cooldown:9,eligible:c=>S.boardConfidence<90,text:'A diretoria reforçou publicamente a confiança no planejamento esportivo.',apply:()=>{S.boardConfidence=clamp(S.boardConfidence+3,0,100);}},
  {id:'patrocinio_ativacao',title:'Ativação comercial',weight:0.7,cooldown:8,eligible:c=>!!c.finance,text:'Uma ação comercial com patrocinadores gerou receita adicional.',apply:c=>{const gain=Math.max(100000,Math.round(c.finance?.annualIncome?c.finance.annualIncome*0.012:c.s*c.s*220));c.money+=gain;}},
  {id:'desgaste_treino',title:'Desgaste nos treinamentos',weight:0.5,cooldown:7,eligible:c=>c.squad.length>0,text:'Uma sequência intensa de treinos aumentou o desgaste físico do elenco.',apply:c=>{c.squad.forEach(p=>p.fatigue=clamp((p.fatigue||0)+3,0,100));}},
  {id:'recuperacao_ambiente',title:'Ambiente recuperado',weight:0.65,cooldown:6,eligible:c=>c.morale<75,text:'A comissão técnica conseguiu recuperar parte da confiança do grupo.',apply:c=>{c.morale=clamp(c.morale+3,20,99);}},
  {id:'pressao_financeira',title:'Alerta financeiro',weight:0.55,cooldown:9,eligible:c=>c.money<Math.max(1000000,c.s*c.s*12000),text:'O departamento financeiro recomendou cautela com novos compromissos.',apply:()=>{S.boardConfidence=clamp(S.boardConfidence-1,0,100);}}
];
function scenarioRandom(){
  const st=S.scenarioState||(S.scenarioState={seed:((S.day>>>0)^((S.clubId||'A0').length*2654435761))>>>0,history:[],lastById:{},processedMonths:[]});
  st.seed=(Math.imul(st.seed>>>0,1664525)+1013904223)>>>0;
  return st.seed/4294967296;
}
function runMonthlyScenario(month){
  if(!S||!S.clubs||!S.clubId)return null;
  if(!S.scenarioState)S.scenarioState={seed:((S.day>>>0)^((S.clubId||'A0').length*2654435761))>>>0,history:[],lastById:{},processedMonths:[]};
  const st=S.scenarioState;
  st.history=Array.isArray(st.history)?st.history:[];
  st.lastById=st.lastById&&typeof st.lastById==='object'?st.lastById:{};
  st.processedMonths=Array.isArray(st.processedMonths)?st.processedMonths:[];
  if(st.processedMonths.includes(month))return null;
  st.processedMonths.push(month);if(st.processedMonths.length>36)st.processedMonths=st.processedMonths.slice(-36);
  const club=S.clubs[S.clubId];if(!club)return null;
  if(scenarioRandom()>0.34)return null;
  const serial=monthSerial(month);
  const recent=new Set(st.history.slice(-3).map(x=>x.id));
  const candidates=SCENARIO_LIBRARY.filter(x=>{
    const last=st.lastById[x.id];
    return !recent.has(x.id)&&(!last||serial-monthSerial(last)>=x.cooldown)&&x.eligible(club);
  });
  if(!candidates.length)return null;
  const total=candidates.reduce((n,x)=>n+x.weight,0);
  let roll=scenarioRandom()*total,chosen=candidates[candidates.length-1];
  for(const x of candidates){roll-=x.weight;if(roll<=0){chosen=x;break;}}
  chosen.apply(club);
  const record={id:chosen.id,title:chosen.title,month,season:S.season,clubId:S.clubId};
  st.history.push(record);if(st.history.length>100)st.history.splice(0,st.history.length-100);
  st.lastById[chosen.id]=month;
  addNews({t:chosen.title,m:chosen.text});
  return record;
}

function processClubPersonalityMonth(club,monthKey){
  if(!club||!Array.isArray(club.squad)||!club.squad.length)return;
  ensureClubIdentity(club);
  const coach=club.coach?.personality||COACH_ARCHETYPES[0];
  const identity=club.personality;
  const memory=ensureClubMemory(club);
  const project=ensureClubProject(club);
  const base=clamp(Number(club.morale)||65,20,99);
  // A identidade do clube e o perfil do treinador influenciam o ambiente sem impor saltos artificiais.
  const environment=(coach.manManagement-50)*0.018+(identity.patience-50)*0.012;
  const financialPressure=(Number(club.money)||0)<0?-0.45:(club.finance?.transferBanMonths>0?-0.25:0);
  const trustDrift=(base-68)*0.012+financialPressure+(project.id==='recovery'&&club.money>=0?0.08:0);
  memory.boardTrust=clamp(memory.boardTrust+trustDrift,0,100);
  for(const p of club.squad){
    ensurePlayerPersonality(p);
    const traits=p.personality;
    let delta=environment+(base-65)*0.018;
    if(traits.professionalism>=85)delta+=0.12;
    if(traits.temperament>=85&&base<55)delta-=0.35;
    if(traits.ambition>=85&&p.age<24&&identity.youth<45)delta-=0.25;
    if(traits.loyalty>=85&&base>=60)delta+=0.12;
    p.morale=clamp(Math.round((Number(p.morale)||65)+delta),20,99);
  }
  // Clubes formadores aceleram discretamente a evolução de jovens, aplicada no fechamento da temporada.
  club.personalityMonth=monthKey;
}

const PLAYER_START_SLOTS={GK:1,ZAG:2,LAT:2,VOL:1,MEI:2,PON:2,ATA:1};
function playedMatchesForClub(club){
  const fixtures=[...(S.fixturesA||[]),...(S.fixturesB||[])];
  return fixtures.filter(m=>m.played&&(m.h===club.id||m.a===club.id)).length;
}
function processPlayerBehaviorMonth(club,monthKey){
  if(!club||!Array.isArray(club.squad)||!club.squad.length)return;
  const matches=playedMatchesForClub(club);
  if(matches<5||matches>=38)return;
  ensureClubIdentity(club);
  const coach=club.coach?.personality||COACH_ARCHETYPES[0];
  const groups={};
  for(const p of club.squad){ensurePlayerPersonality(p);ensurePlayerBehavior(p);(groups[p.pos]||(groups[p.pos]=[])).push(p);}
  for(const pos of Object.keys(groups)){
    const group=groups[pos].sort((a,b)=>{
      const sa=a.ovr+(a.morale-65)*0.018+(a.form||0)*0.7-(a.fatigue||0)*0.025;
      const sb=b.ovr+(b.morale-65)*0.018+(b.form||0)*0.7-(b.fatigue||0)*0.025;
      return sb-sa;
    });
    const starters=PLAYER_START_SLOTS[pos]||1;
    group.forEach((p,index)=>{
      const traits=p.personality;
      const targetShare=index<starters?0.76:index===starters?0.38:0.12;
      const actualShare=clamp(p.seasonAppearances/matches,0,1);
      const gap=targetShare-actualShare;
      p.playingTimeStatus=actualShare>=0.55?'Titular':actualShare>=0.25?'Rotação':'Reserva';
      const highAmbition=traits.ambition>=70;
      const underserved=gap>0.34&&matches>=7;
      if(underserved&&highAmbition){
        p.unhappyMonths=clamp(p.unhappyMonths+1,0,18);
        const temperamentFactor=traits.temperament>=80?1.35:1;
        const loyaltyShield=traits.loyalty>=80?0.55:traits.loyalty>=65?0.78:1;
        const managementShield=0.78+(coach.manManagement/100)*0.32;
        const professionalismShield=traits.professionalism>=85?0.78:traits.professionalism>=70?0.9:1;
        const moraleLoss=Math.max(1,Math.round((1.1+traits.ambition/100)*temperamentFactor*loyaltyShield*managementShield*professionalismShield));
        p.morale=clamp(p.morale-moraleLoss,20,99);
      }else{
        p.unhappyMonths=Math.max(0,p.unhappyMonths-1);
        if(gap<0.18&&p.morale<85)p.morale=clamp(p.morale+1,20,99);
      }
      if(p.transferRequest){
        if(gap<0.18&&p.morale>=55){p.requestRecoveryMonths++;}
        else p.requestRecoveryMonths=0;
        if(p.requestRecoveryMonths>=2){
          clearPlayerTransferRequest(p);
          addNews({t:'Jogador satisfeito',m:`${p.name} recuperou espaço no elenco do ${club.name} e retirou o pedido de transferência.`});
        }
      }else{
        const loyaltyThreshold=traits.loyalty<45?3:traits.loyalty<65?4:6;
        const temperamentBonus=traits.temperament>=82?1:0;
        if(highAmbition&&p.unhappyMonths>=Math.max(2,loyaltyThreshold-temperamentBonus)&&p.morale<=62){
          p.transferRequest=true;p.requestReason='Poucos minutos em campo';p.requestSeason=S.season;p.requestRecoveryMonths=0;
          S.playerRequests=S.playerRequests||[];
          S.playerRequests.push({playerId:p.id,clubId:club.id,season:S.season,month:monthKey,reason:p.requestReason});
          if(S.playerRequests.length>1000)S.playerRequests=S.playerRequests.slice(-1000);
          addNews({t:'Jogador pede para sair',m:`${p.name}, do ${club.name}, está insatisfeito com a falta de oportunidades e pediu para ser negociado.`});
        }
      }
    });
  }
}

function processMonthlyFinances(targetDay){
  if(!S||!S.clubs)return;
  const target=monthSerial(monthKey(targetDay));
  let last=monthSerial(S.financeLastMonth||monthKey(targetDay));
  while(last<target){
    last++;
    const key=serialMonth(last);
    Object.values(S.clubs).forEach(club=>{processClubFinancialMonth(club,key);processClubPersonalityMonth(club,key);processPlayerBehaviorMonth(club,key);});
    runMonthlyScenario(key);
    S.financeLastMonth=key;
  }
}
function renewExpiredSponsors(){
  for(const club of Object.values(S.clubs)){
    initClubFinance(club);
    const f=club.finance;
    if((f.primarySponsor.expiresSeason||0)<=S.season){
      const brand=pick(PRIMARY_SPONSORS.filter(x=>club.s>=78?x.mult>=1.02:true));
      const performance=clamp(0.92+(club.morale-60)/250,0.78,1.14);
      f.primarySponsor={name:brand.name,annual:Math.round(sponsorBase(club)*brand.mult*performance),expiresSeason:S.season+2};
      const second=pick(SECONDARY_SPONSORS);
      f.secondarySponsor={name:second,annual:Math.round(f.primarySponsor.annual*0.22),expiresSeason:S.season+2};
    }
  }
}
function creditQuote(club,portion,months){
  const amount=Math.floor(availableCredit(club)*portion/100/100000)*100000;
  const rate=loanRate(club),payment=loanInstallment(amount,rate,months);
  const total=loanSchedule({balance:amount,rate,monthsLeft:months,installment:payment},months).reduce((a,b)=>a+b,0);
  return {amount,rate,payment,total};
}
function takeLoan(portion,months){
  if(![[25,12],[55,24],[100,36]].some(([p,m])=>p===portion&&m===months))return;
  const club=S.clubs[S.clubId],f=club.finance;
  const {amount,rate,payment:installment,total}=creditQuote(club,portion,months);
  if(amount<1000000)return alert('O banco não aprovou crédito suficiente para uma operação deste porte.');
  if(!confirm('Receber '+fmtCash(amount)+' agora?\n'+months+' parcelas de aproximadamente '+fmtCash(installment)+'\nTotal sem atrasos: '+fmtCash(total)+'\nJuros: '+fmtCash(total-amount)))return;
  const loan={id:f.loans.reduce((m,l)=>Math.max(m,l.id||0),0)+1,lender:pick(BANKS),principal:amount,balance:amount,
    rate,monthsLeft:months,installment,overdue:0,createdMonth:monthKey(S.day)};
  f.loans.push(loan);club.money+=amount;
  addNews({t:'Empréstimo bancário aprovado',m:`${loan.lender} liberou ${fmtCash(amount)} para ${club.name}. Parcela: ${fmtCash(installment)}/mês por ${months} meses.`});
  save();render();
}

/* ================= RATINGS ================= */
function ratings(club,selectedLineup=null){
  const sq=club.squad.filter(p=>!p.injured);
  const selectionScore=p=>p.ovr+(Number(p.morale||65)-65)*0.025+(Number(p.form)||0)*0.65-(Number(p.fatigue)||0)*0.02+((p.personality?.professionalism||65)-65)*0.005;
  const best=(p,n)=>sq.filter(x=>x.pos===p).sort((a,b)=>selectionScore(b)-selectionScore(a)).slice(0,n);
  const avg=a=>a.length?a.reduce((s,p)=>s+p.ovr,0)/a.length:70;
  const gk=best('GK',1);
  let atk=avg([...best('MEI',3),...best('PON',2),...best('ATA',2)]);
  let def=avg([...gk,...best('ZAG',2),...best('LAT',2),...best('VOL',2)]);
  const m=club.mentality||0;
  atk*=1+0.11*m;def*=1-0.10*m;
  const style=club.personality?.style||'equilibrado';
  if(style==='ofensivo'){atk*=1.018;def*=0.992;}
  else if(style==='reativo'){atk*=0.992;def*=1.018;}
  else if(style==='base'){atk*=1.006;def*=1.004;}
  const mor=(club.morale-60)/600;
  const fat=sq.reduce((s,p)=>s+p.fatigue,0)/Math.max(1,sq.length);
  const selected=selectedLineup||pickLineup(club,club.formation||'4-3-3');
  const playerMood=selected.length?selected.reduce((sum,x)=>sum+(Number(x.player.morale)||65),0)/selected.length:65;
  const playerMoodFactor=clamp(1+(playerMood-65)/1200,0.97,1.03);
  atk*=1+mor-fat/900;def*=1+mor-fat/900;
  atk*=playerMoodFactor;def*=playerMoodFactor;
  return{atk:clamp(atk,40,99),def:clamp(def,40,99)};
}
function altitudeMod(club,isHome){
  if(isHome) return 1;
  return 1-(ALTITUDES[club.city]||0)/3600*0.06;
}
const isDerby=(hId,aId)=>DERBIES.some(([x,y])=>{
  const hn=S.clubs[hId].name,an=S.clubs[aId].name;
  return (x===hn&&y===an)||(x===an&&y===hn);
});

/* ================= MOTOR RÁPIDO (IA vs IA) ================= */
function recoveryPoints(days){
  return Math.floor(20*clamp(days,0,7)/7);
}
function recoverClubForMatch(club,day){
  const previous=club.lastMatchDay;
  const days=day==null||previous==null?7:clamp(day-previous,0,7);
  const recovery=recoveryPoints(days);
  if(day!=null){
    if(previous===day)return;
    club.lastMatchDay=day;
  }
  for(const p of club.squad){
    if(day!=null&&Number.isFinite(p.fitOnDay)&&day>=p.fitOnDay){
      p.injured=false;
      delete p.fitOnDay;
    }
    const load=day==null||previous==null?0:clamp((p.lastMinutes||0)/90,0,1);
    const penalty=Math.round(load*Math.max(0,7-days));
    p.fatigue=clamp((Number(p.fatigue)||0)-recovery+penalty,0,100);
    p.lastMinutes=0;
  }
}
function recordClubMatchParticipation(club,lineup){
  (lineup||pickLineup(club,club.formation||'4-3-3')).forEach(x=>recordPlayerAppearance(x.player,90,true));
}
function lineupContinuity(club,lineup){
  if(!Array.isArray(club.previousStarters))return 0.5;
  const retained=lineup.filter(x=>club.previousStarters.includes(x.id)).length;
  return retained/11;
}
function lineupStrength(lineup,continuity){
  const avg=a=>a.length?a.reduce((s,x)=>s+(Number(x.player?.ovr)||70)*(1+(Number(x.player?.form)||0)*0.05),0)/a.length:70;
  const gk=lineup.filter(x=>x.slot.r==='GK');
  const defs=lineup.filter(x=>x.slot.r==='DEF');
  const mids=lineup.filter(x=>x.slot.r==='MID');
  const atts=lineup.filter(x=>x.slot.r==='ATT');
  let atk=avg([...atts,...mids]);
  let def=avg([...gk,...defs,...mids.filter(x=>['VOL','ZAG'].includes(x.player.pos))]);
  const familiarity=1+0.03*(continuity-0.5);
  return {atk:atk*familiarity,def:def*familiarity};
}
const MATCH_STYLES={balanced:'Equilibrado',press:'Pressão alta',control:'Posse',block:'Bloco baixo',direct:'Jogo direto'};
const STYLE_COUNTER={press:'control',control:'block',block:'direct',direct:'press'};
function clubStyle(club){
  if(Object.hasOwnProperty.call(MATCH_STYLES,club.matchStyle))return club.matchStyle;
  return ({motivador:'press',estrategista:'control',pragmatico:'block',ofensivo:'direct'})[club.coach?.personality?.id]||'balanced';
}
// Same venue and finishing model for live and simulated fixtures.
const HOME_ATTACK=1.13, FINISH_RATE=0.265;
function matchMinute(home,away,minute){
  const edge=STYLE_COUNTER[home.style]===away.style?1:STYLE_COUNTER[away.style]===home.style?-1:0;
  const intensity=side=>side.style==='press'?1-0.10*minute/95:1;
  const h=home.atk*intensity(home),a=away.atk*intensity(away);
  const homePoss=clamp(0.5+0.65*(h-a)/(h+a)+0.035*edge,0.22,0.78);
  const side=Math.random()<homePoss?'h':'a';
  const ratio=side==='h'?h/away.def:a/home.def;
  const advantage=side==='h'?edge:-edge;
  const shot=Math.random()<clamp(0.15*Math.pow(ratio,1.65)*(1+0.18*advantage),0.03,0.48);
  const on=shot&&Math.random()<0.44;
  const goal=on&&Math.random()<clamp(FINISH_RATE*ratio,0.07,0.60);
  return {side,shot,on,goal};
}
function simulateMatch(h,a,day){
  const H=S.clubs[h],A=S.clubs[a];
  recoverClubForMatch(H,day);recoverClubForMatch(A,day);
  const hParticipants=pickLineup(H,H.formation||'4-3-3'),aParticipants=pickLineup(A,A.formation||'4-3-3');
  const rh=lineupStrength(hParticipants,lineupContinuity(H,hParticipants));
  const ra=lineupStrength(aParticipants,lineupContinuity(A,aParticipants));
  for(const [club,lineup,rating] of [[H,hParticipants,rh],[A,aParticipants,ra]]){
    const fatigue=lineup.reduce((sum,x)=>sum+x.player.fatigue,0)/Math.max(1,lineup.length);
    rating.atk*=(1+0.11*club.mentality)*(1-fatigue/1200);
    rating.def*=(1-0.10*club.mentality)*(1-fatigue/1200);
    club.previousStarters=lineup.map(x=>x.id);
  }
  const hForm=0.90+Math.random()*0.20;
  const aForm=0.90+Math.random()*0.20;
  const coachMods=c=>{const p=c.coach?.personality||COACH_ARCHETYPES[0];const fit=coachClubFit(c.coach,c);const compatibility=1+(fit-65)/1600;return {atk:(1+(p.tactical-50)/900+(p.risk-50)/1200)*compatibility,def:(1+(p.tactical-50)/1100-(p.risk-50)/1400)*compatibility};};
  const hm=coachMods(H),am=coachMods(A);
  const hAtk=rh.atk*HOME_ATTACK*hForm*hm.atk;
  const aAtk=ra.atk*altitudeMod(H,false)*aForm*am.atk;
  const hDef=rh.def*hForm*hm.def,aDef=ra.def*aForm*am.def;
  let gh=0,ga=0,log=[];
  const st={posH:0,shH:0,shA:0,soH:0,soA:0,ycH:0,ycA:0};
  const home={atk:hAtk,def:hDef,style:clubStyle(H)},away={atk:aAtk,def:aDef,style:clubStyle(A)};
  home.pressMinutes=0;away.pressMinutes=0;
  home.mentality=H.mentality;away.mentality=A.mentality;
  let sentH=false,sentA=false;
  const refErr=Math.random()<0.25;
  const push=(m,t,c,e)=>log.push({m,t,c:c||'',...(e||{})});
  const scorer=c=>{
    const starters=(c===H?hParticipants:aParticipants).map(x=>x.player);
    const arr=starters.filter(p=>p.pos!=='GK');
    if(!arr.length)return starters[0]?.name||c.name;
    const w=arr.map(p=>({p,w:p.pos==='ATA'?9:p.pos==='PON'?5:p.pos==='MEI'?3.2:p.pos==='VOL'?1.2:p.pos==='LAT'?0.9:0.7}));
    let tot=w.reduce((s,x)=>s+x.w,0),r=Math.random()*tot;
    for(const x of w){r-=x.w;if(r<=0)return x.p.name;}
    return arr[0].name;
  };
  const shoot=(isH,minute,on,isGoal)=>{
    const cl=S.clubs[isH?h:a];
    if(isH)st.shH++;else st.shA++;
    const nm=scorer(cl);
    if(isGoal){if(isH){gh++;st.soH++;}else{ga++;st.soA++;}
      push(minute,`⚽ GOL do ${cl.name}! ${nm} marca.`,'gl');}
    else if(on){if(isH)st.soH++;else st.soA++;
      push(minute,`🧤 ${nm} finaliza, goleiro salva.`,'');}
    else push(minute,`↗️ ${nm} finaliza pra fora.`,'');
  };
  const end=90+ri(2,5);
  for(let minute=1;minute<=end;minute++){
    if(minute===55||minute===70||minute===80){
      const hStyle=home.style,aStyle=away.style;
      for(const [team,club,opponent,diff] of [[home,H,aStyle,gh-ga],[away,A,hStyle,ga-gh]]){
        const plan=adaptedPlan(team.mentality,opponent,diff,club.coach?.personality||COACH_ARCHETYPES[0]);
        if(plan){
          team.atk*=(1+0.11*plan.mentality)/(1+0.11*team.mentality);
          team.def*=(1-0.10*plan.mentality)/(1-0.10*team.mentality);
          team.mentality=plan.mentality;team.style=plan.style;
        }
      }
    }
    if(home.style==='press')home.pressMinutes++;
    if(away.style==='press')away.pressMinutes++;
    const event=matchMinute(home,away,minute);
    const attH=event.side==='h';
    if(attH)st.posH+=100/end;
    if(event.shot)shoot(attH,minute,event.on,event.goal);
    if(!event.shot&&Math.random()<(refErr?0.008:0.0045)&&minute>8){
      const cl=S.clubs[attH?h:a];
      const real=Math.random()<0.72;
      const given=real?Math.random()<0.80:Math.random()<(refErr?0.20:0.12);
      if(given){
        push(minute,real?`Pênalti para ${cl.name}!`:`🟨 Pênalti polêmico para ${cl.name}.`,'ye');
        if(attH)st.shH++;else st.shA++;
        const nm=scorer(cl);
        if(Math.random()<0.77){
          if(attH){gh++;st.soH++;}else{ga++;st.soA++;}
          push(minute,`⚽ ${nm} converte.`,'gl');
        }else push(minute,`❌ ${nm} desperdiça!`,'ye');
      }
    }
    if(Math.random()<0.011){
      const home=Math.random()<0.5;
      if(home)st.ycH++;else st.ycA++;
      push(minute,`🟨 Cartão para ${S.clubs[home?h:a].name}.`,'ye');
    }
    if(Math.random()<0.0009&&!sentH&&Math.random()<0.5){sentH=true;home.atk*=0.86;home.def*=0.86;push(minute,`🟥 Expulso no ${H.name}!`,'rd');}
    if(Math.random()<0.0009&&!sentA&&Math.random()<0.5){sentA=true;away.atk*=0.86;away.def*=0.86;push(minute,`🟥 Expulso no ${A.name}!`,'rd');}
  }
  const result={h,a,gh,ga,log,stats:{posH:Math.round(clamp(st.posH,0,100)),shH:st.shH,shA:st.shA,soH:st.soH,soA:st.soA,ycH:st.ycH,ycA:st.ycA}};
  const Hc=S.clubs[h],Ac=S.clubs[a];
  const dh=gh-ga;
  Hc.morale=clamp(Hc.morale+(dh>0?6:dh<0?-6:1),20,99);
  Ac.morale=clamp(Ac.morale+(dh<0?6:dh>0?-6:1),20,99);
  for(const [lineup,team] of [[hParticipants,home],[aParticipants,away]]){
    for(const {player} of lineup){
      player.fatigue=clamp(player.fatigue+ri(10,18)+team.pressMinutes*0.075,0,100);
    }
  }
  recordClubMatchParticipation(Hc,hParticipants);recordClubMatchParticipation(Ac,aParticipants);
  return result;
}

/* ================= LINEUP / LIVE MATCH ENGINE ================= */
function scoreForSlot(slotType,player){
  const base=player.ovr*(1+player.form*0.05);
  const b={GK:{GK:30,ZAG:-30,LAT:-30,VOL:-30,MEI:-30,PON:-30,ATA:-40},
    DEF:{ZAG:15,LAT:10,VOL:0,GK:-50,MEI:-5,PON:-5,ATA:-10},
    MID:{MEI:15,VOL:10,PON:5,ZAG:-5,LAT:0,ATA:0,GK:-50},
    ATT:{ATA:15,PON:12,MEI:5,VOL:-10,ZAG:-20,LAT:-10,GK:-50}};
  return base+(b[slotType]?.[player.pos]??-20);
}
const LINEUP_PLANS={
  strongest:{name:'Força máxima',fatigue:0.02,description:'Prioriza a qualidade técnica, mesmo com desgaste.'},
  balanced:{name:'Equilibrada',fatigue:0.12,description:'Combina qualidade, condição física e entrosamento.'},
  rotate:{name:'Rotação',fatigue:0.32,description:'Poupa os mais cansados e dá espaço ao banco.'},
  develop:{name:'Desenvolvimento',fatigue:0.15,description:'Dá preferência a jovens de até 22 anos com potencial.'}
};
function lineupPlan(club){
  return Object.hasOwn(LINEUP_PLANS,club.lineupPlan)?club.lineupPlan:'balanced';
}
function setLineupPlan(key){
  if(!Object.hasOwn(LINEUP_PLANS,key))return;
  S.clubs[S.clubId].lineupPlan=key;
  save();
  render();
}
function selectionAdjustments(club){
  const plan=lineupPlan(club);
  const slot=S.agenda&&SEASON_SLOTS[S.agenda.index];
  const decisive=slot&&(slot.kind==='cup'||(slot.kind==='lib'&&slot.round>6)||
    (slot.kind==='regional'&&slot.round===18)||(slot.kind==='league'&&slot.round>=36));
  const fatigueWeight=LINEUP_PLANS[plan].fatigue*(decisive&&plan==='balanced'?0.65:1);
  return club.squad.map(p=>{
    const continuity=club.previousStarters?.includes(p.id)?(decisive?2:1):0;
    const youth=plan==='develop'&&p.age<=22?5+clamp((p.potential??p.ovr)-p.ovr,0,15)*0.4:0;
    const freshness=plan==='rotate'&&!continuity?3:0;
    return (Number(p.morale??65)-65)*0.025+(Number(p.form)||0)*0.8+
      (Number(p.personality?.professionalism??65)-65)*0.006+continuity+youth+freshness-
      (Number(p.fatigue)||0)*fatigueWeight;
  });
}
function overloadRisk(player){
  return clamp((player.fatigue-60)/500,0,0.08);
}
function checkOverload(club,day){
  for(const p of club.squad){
    const exposure=Math.min(1,(p.lastMinutes||0)/90);
    const risk=overloadRisk(p)*exposure;
    if(!risk||p.injured||Math.random()>=risk)continue;
    if(club.squad.filter(other=>!other.injured).length<=11)break;
    if(p.pos==='GK'&&!club.squad.some(other=>other!==p&&other.pos==='GK'&&!other.injured))continue;
    p.injured=true;
    const days=ri(4,10);
    p.fitOnDay=day+days;
    if(club.id===S.clubId)addNews({t:'Lesão por sobrecarga',m:p.name+' precisa de '+days+' dias de recuperação.'});
  }
}
function rotationAdvice(club,lineup){
  const tired=lineup.filter(x=>x.player.fatigue>60);
  if(tired.length)return 'Risco de sobrecarga para '+tired.map(x=>esc(x.player.name)).join(', ')+'. Considere a rotação.';
  if(S.agenda?.interval<=4&&S.agenda?.interval>0)return 'Intervalo curto. Use o banco para controlar o desgaste.';
  return 'Os titulares estão dentro do limite de desgaste.';
}
function pickLineup(club,formation,ignoreSaved=false){
  const resolvedFormation=FORMATIONS_POS[formation]?formation:'4-3-3';
  const slots=FORMATIONS_POS[resolvedFormation].h;
  const savedIds=!ignoreSaved&&club.startingXI?.formation===resolvedFormation&&Array.isArray(club.startingXI.ids)?club.startingXI.ids:[];
  const adjustments=selectionAdjustments(club);
  const reserved=new Set(savedIds.slice(0,slots.length));
  const taken=new Set();const lineup=[];
  for(let index=0;index<slots.length;index++){
    const slot=slots[index];
    let best=null,bestScore=-Infinity;
    const preferredId=savedIds[index];
    const preferred=preferredId!==undefined?club.squad.find(p=>p.id===preferredId&&!p.injured&&!taken.has(p.id)):null;
    if(preferred){best=preferred;bestScore=scoreForSlot(slot.r,preferred);}
    else{
      for(let i=0;i<club.squad.length;i++){
        const p=club.squad[i];
        if(taken.has(p.id)||p.injured||reserved.has(p.id))continue;
        const score=scoreForSlot(slot.r,p)+adjustments[i];
        if(score>bestScore){bestScore=score;best=p;}
      }
    }
    if(best){taken.add(best.id);lineup.push({slot,player:best,id:best.id});}
  }
  return lineup;
}

function applySuggestedLineup(){
  const me=S.clubs[S.clubId];if(!me)return false;
  const formation=FORMATIONS_POS[me.formation]?me.formation:'4-3-3';
  const lineup=pickLineup(me,formation,true);
  if(lineup.length!==11){alert('Não há 11 jogadores aptos para montar a escalação. Verifique lesões e tamanho do elenco.');return false;}
  me.startingXI={formation,ids:lineup.map(x=>x.id)};
  save();render();return true;
}

function clearSavedLineup(){
  const me=S.clubs[S.clubId];if(!me?.startingXI)return false;
  delete me.startingXI;
  save();render();return true;
}
function assignSlots(newSlots,players){
  const available=[...players];const result=[];
  for(const slot of newSlots){
    let best=null,bestScore=-Infinity,bestIdx=-1;
    available.forEach((p,i)=>{
      const s=scoreForSlot(slot.r,p);
      if(s>bestScore){bestScore=s;best=p;bestIdx=i;}
    });
    if(best){result.push({slot,player:best,id:best.id});available.splice(bestIdx,1);}
  }
  return result;
}
function getLiveSide(side){
  const isH=side==='h';
  const clubId=isH?LV.h:LV.a;
  const club=S.clubs[clubId];
  const lineup=isH?LV.hLineup:LV.aLineup;
  const mentality=isH?LV.hMentality:LV.aMentality;
  const form=isH?LV.hForm:LV.aForm;
  const red=isH?LV.hRed:LV.aRed;
  let {atk,def}=lineupStrength(lineup,LV[side+'Continuity']);
  atk*=1+0.11*mentality;def*=1-0.10*mentality;
  const coach=club.coach?.personality||COACH_ARCHETYPES[0];
  const coachFit=coachClubFit(club.coach,club),coachCompatibility=1+(coachFit-65)/1600;
  atk*=(1+(coach.tactical-50)/900+(coach.risk-50)/1200)*coachCompatibility;
  def*=(1+(coach.tactical-50)/1100-(coach.risk-50)/1400)*coachCompatibility;
  const avgFat=lineup.reduce((s,x)=>s+x.player.fatigue,0)/Math.max(1,lineup.length);
  atk*=1-avgFat/1200;def*=1-avgFat/1200;
  atk*=Math.pow(0.85,red);def*=Math.pow(0.85,red);
  atk*=form;def*=form;
  if(isH) atk*=HOME_ATTACK;
  else{const venue=S.clubs[LV.h];const alt=ALTITUDES[venue.city]||0;atk*=(1-(alt/3600)*0.06);}
  if(LV.weather==='rain'){atk*=0.94;def*=0.97;}
  if(LV.isDerby){atk*=1.03;def*=0.97;}
  // Keep ratings bounded, but preserve venue and tactical multipliers in
  // the match calculation, just as simulateMatch does.
  const style=LV[side+'Style'];
  const effective={atk:Math.max(25,atk),def:Math.max(25,def),style};
  return {atk:clamp(atk,25,99),def:clamp(def,25,99),style,club,lineup,isH,effective};
}

function initLiveParticipation(side){
  if(!LV)return;
  const lineup=LV[side+'Lineup']||[];
  const map={};
  lineup.forEach(x=>{map[x.id]={player:x.player,enteredAt:0,minutes:0,started:true,active:true};});
  LV[side+'Participation']=map;
}
function recordLiveSubstitution(side,outPlayer,inPlayer,minute){
  if(!LV)return;
  const map=LV[side+'Participation']||(LV[side+'Participation']={});
  if(LV.possessionSide===side&&LV.possessionPlayerId===outPlayer.id){
    LV.possessionPlayerId=inPlayer.id;
    LV.possessionPlayerName=inPlayer.name;
    LV.possessionLabel=S.clubs[LV[side]].abbr+' · '+inPlayer.name+' · reposição';
  }
  const out=map[outPlayer.id];
  if(out&&out.active){out.minutes+=Math.max(0,minute-out.enteredAt);out.active=false;}
  map[inPlayer.id]={player:inPlayer,enteredAt:minute,minutes:0,started:false,active:true};
}
function finishLiveParticipation(side,endMinute){
  const map=LV?.[side+'Participation']||{};
  Object.values(map).forEach(entry=>{
    const minutes=entry.minutes+(entry.active?Math.max(0,endMinute-entry.enteredAt):0);
    recordPlayerAppearance(entry.player,minutes,entry.started);
  });
}
function doMatch(){
  const nm=nextUserMatch();
  if(!nm) return;
  const homeClub=S.clubs[nm.h];
  const awayClub=S.clubs[nm.a];
  const day=S.agenda?SEASON_SLOTS[S.agenda.index].day:undefined;
  recoverClubForMatch(homeClub,day);
  recoverClubForMatch(awayClub,day);
  LV={
    h:nm.h,a:nm.a,gh:0,ga:0,log:[],curMin:0,lastSimMin:0,halftime:false,secondHalf:false,finished:false,
    stoppage:2+ri(0,3),
    ballX:50,ballY:50,targetX:50,targetY:50,attackSide:'h',possessionPlayerId:null,possessionSide:null,attackProgress:8,hStyle:clubStyle(homeClub),aStyle:clubStyle(awayClub),
    shotActive:false,shotTimer:0,goalFlash:0,trail:[],
    playing:true,speed:0.5,rafId:null,lastTime:0,fixture:nm,
    hFormation:homeClub.formation,aFormation:awayClub.formation,
    hMentality:homeClub.mentality,aMentality:awayClub.mentality,
    hLineup:pickLineup(homeClub,homeClub.formation),
    aLineup:pickLineup(awayClub,awayClub.formation),
    hSubsLeft:5,aSubsLeft:5,
    hForm:0.90+Math.random()*0.20,aForm:0.90+Math.random()*0.20,
    hShots:0,aShots:0,hOnTarget:0,aOnTarget:0,
    hPoss:0,
    hYellow:0,aYellow:0,hRed:0,aRed:0,
    hIReact:false,aIReact:false,
    refLenient:Math.random()<0.5,
    refErr:Math.random()<0.25,
    weather:pick(['sunny','sunny','sunny','rain','heat']),
    isDerby:isDerby(nm.h,nm.a)
  };
  LV.aLineup.forEach((x,i)=>x.slot=FORMATIONS_POS[awayClub.formation].a[i]);
  for(const side of ['h','a']){
    const club=S.clubs[LV[side]],lineup=LV[side+'Lineup'];
    LV[side+'Continuity']=lineupContinuity(club,lineup);
    LV[side+'Starters']=lineup.map(x=>x.id);
    initLiveParticipation(side);
  }
  UI.screen='live';UI.liveTab='events';SUB_STATE=null;
  const kickoffH=getLiveSide('h'),kickoffA=getLiveSide('a');
  updateLivePossession(0,clamp(0.5+(kickoffH.atk-kickoffA.atk)*0.004+(LV.hMentality-LV.aMentality)*0.06,0.30,0.70),false);
  pushLog(0,`🔔 Apita o árbitro! ${homeClub.name} x ${awayClub.name} começou.`);
  render();
  if(typeof window!=='undefined')window?.scrollTo?.(0,0);
}

function chooseLiveCarrier(side,progress){
  const lineup=side==='h'?LV.hLineup:LV.aLineup;
  const weights=lineup.map(item=>{
    const pos=item.player.pos;let w=1;
    if(progress<22)w=({GK:1.8,ZAG:4,LAT:3,VOL:2.5,MEI:1.5,PON:0.7,ATA:0.5}[pos]||1);
    else if(progress<62)w=({GK:0.1,ZAG:1.3,LAT:2.4,VOL:3.5,MEI:4,PON:2.5,ATA:1.5}[pos]||1);
    else w=({GK:0.05,ZAG:0.4,LAT:1.3,VOL:1.8,MEI:2.8,PON:4,ATA:4.5}[pos]||1);
    w*=1-Math.max(0,Number(item.player.fatigue)||0)/220;
    return {item,w:Math.max(0.05,w)};
  });
  const total=weights.reduce((sum,x)=>sum+x.w,0);let roll=Math.random()*total;
  for(const x of weights){roll-=x.w;if(roll<=0)return x.item;}
  return weights[0]?.item||null;
}
function updateLivePossession(minute,homePossessionChance,countMinute=true,event=null){
  if(!LV)return;
  const previous=LV.possessionSide;
  const retainChance=previous?clamp(0.70+(previous==='h'?homePossessionChance-0.5:0.5-homePossessionChance)*0.6,0.58,0.82):0;
  const side=event?event.side:!previous?(Math.random()<homePossessionChance?'h':'a'):(Math.random()<retainChance?previous:(previous==='h'?'a':'h'));
  LV.possessionSide=side;LV.attackSide=side;if(countMinute)LV.hPoss+=side==='h'?1:0;
  LV.attackProgress=previous!==side?ri(5,18):clamp((Number(LV.attackProgress)||8)+ri(2,13),0,100);
  const carrier=event?.shot?pickScorerSide(side):chooseLiveCarrier(side,LV.attackProgress);if(!carrier)return;
  LV.possessionPlayerId=carrier.id;LV.possessionPlayerName=carrier.player.name;
  const club=S.clubs[side==='h'?LV.h:LV.a];
  const phase=LV.attackProgress<22?'saída de bola':LV.attackProgress<62?'construção no meio-campo':'chegada ao ataque';
  LV.possessionLabel=`${club.abbr} · ${carrier.player.name} · ${phase}`;
  LV.targetX=clamp(carrier.slot.x+rnd(-8,8),10,90);
  LV.targetY=side==='h'?clamp(84-LV.attackProgress*0.72,10,90):clamp(16+LV.attackProgress*0.72,10,90);
  if(previous!==side)pushLog(minute,`🔄 ${club.abbr} recupera a bola com ${carrier.player.name}.`);
  else if(minute%5===0){
    const action=LV.attackProgress>68?'acelera a jogada no último terço':LV.attackProgress>30?'troca passes e procura espaço':'organiza a saída de bola';
    pushLog(minute,`⚽ ${carrier.player.name} ${action}.`);
  }
  return carrier;
}

function simulateMinute(m){
  if(!LV||m<1||m>90+LV.stoppage) return;
  if(m===55||m===70||m===80) aiReact(m);
  const h=getLiveSide('h'),a=getLiveSide('a');
  const event=matchMinute(h.effective,a.effective,m);
  const side=event.side,attacker=side==='h'?h:a;
  LV.shotActive=false;
  const carrier=updateLivePossession(m,0,true,event);
  if(event.shot)resolveShot(side,attacker,m,event,carrier);
  else if(m>8&&Math.random()<(LV.refErr?0.008:0.0045)) handlePenalty(side,m);
  const cardRate=LV.refLenient?0.006:0.014;
  if(Math.random()<cardRate){
    const side=Math.random()<0.5?'h':'a';
    LV[side+'Yellow']++;
    pushLog(m,`🟨 Amarelo para ${S.clubs[side==='h'?LV.h:LV.a].name}.`,'ye');
  }
  const redRate=LV.isDerby?0.0015:0.0006;
  if(Math.random()<redRate){
    const side=Math.random()<0.5?'h':'a';
    if(LV[side+'Red']<1){LV[side+'Red']++;pushLog(m,`🟥 Expulsão no ${S.clubs[side==='h'?LV.h:LV.a].name}!`,'rd');}
  }
  if(Math.random()<0.0008){
    const side=Math.random()<0.5?'h':'a';
    const lineup=side==='h'?LV.hLineup:LV.aLineup;
    const cands=lineup.filter(x=>x.slot.r!=='GK'&&x.player.fatigue<80);
    if(cands.length){
      const inj=pick(cands);
      inj.player.fatigue=clamp(inj.player.fatigue+50,0,100);
      pushLog(m,`🚑 ${inj.player.name} cai lesionado.`,'ye');
      if(LV[side]!==S.clubId&&LV[side+'SubsLeft']>0)aiSub(side,m);
    }
  }
  for(const side of ['h','a']){
    const cost=(LV.weather==='heat'?0.22:0.15)*(LV[side+'Style']==='press'?1.5:1);
    LV[side+'Lineup'].forEach(x=>x.player.fatigue=clamp(x.player.fatigue+cost,0,100));
  }
}

function adaptedPlan(mentality,opponent,diff,coach){
  if(!diff||!coach.adaptability||Math.random()>=coach.adaptability/100)return null;
  const target=diff<0?0.55:-0.35;
  const counter=Object.keys(STYLE_COUNTER).find(key=>STYLE_COUNTER[key]===opponent);
  return {mentality:(mentality+target)/2,style:diff<0?(counter||'direct'):'block'};
}
function aiReact(m){
  const ai=LV.h===S.clubId?'a':'h';
  const diff=ai==='h'?LV.gh-LV.ga:LV.ga-LV.gh;
  const coach=S.clubs[LV[ai]].coach?.personality||COACH_ARCHETYPES[0];
  const old=LV[ai+'Style'],opponent=LV[(ai==='h'?'a':'h')+'Style'];
  const plan=adaptedPlan(LV[ai+'Mentality'],opponent,diff,coach);
  if(plan){
    LV[ai+'Mentality']=plan.mentality;LV[ai+'Style']=plan.style;
    if(plan.style!==old)pushLog(m,S.clubs[LV[ai]].abbr+' muda para '+MATCH_STYLES[plan.style]+'.');
  }
  aiSub(ai,m);
}
function aiSub(side,m){
  if(LV[side+'SubsLeft']<=0) return;
  const club=S.clubs[side==='h'?LV.h:LV.a];
  const lineup=side==='h'?LV.hLineup:LV.aLineup;
  const inLine=new Set(lineup.map(x=>x.id));
  const bench=club.squad.filter(p=>!inLine.has(p.id)&&!LV[side+'Participation'][p.id]&&!p.injured);
  let fresh,slot,best=0;
  for(const current of lineup){
    if(current.slot.r==='GK')continue;
    for(const player of bench){
      if(current.player.pos!==player.pos)continue;
      const gain=player.ovr-current.player.ovr+(current.player.fatigue-player.fatigue)*0.30;
      if(gain>best){best=gain;fresh=player;slot=current;}
    }
  }
  if(!slot)return;
  const idx=lineup.indexOf(slot);
  recordLiveSubstitution(side,slot.player,fresh,m);
  lineup[idx]={slot:slot.slot,player:fresh,id:fresh.id};
  LV[side+'SubsLeft']--;
  pushLog(m,`🔄 ${club.name}: entra ${fresh.name}, sai ${slot.player.name}.`,'');
}

function pickScorerSide(side){
  const lineup=side==='h'?LV.hLineup:LV.aLineup;
  const w=lineup.map(x=>{
    let v=1;
    const p=x.player;
    if(p.pos==='ATA')v=10;else if(p.pos==='PON')v=6;else if(p.pos==='MEI')v=3;
    else if(p.pos==='VOL')v=1;else if(p.pos==='LAT')v=0.8;else if(p.pos==='ZAG')v=0.6;else if(p.pos==='GK')v=0.05;
    v*=1+p.form*0.1;v*=1-p.fatigue/200;v*=1+p.fin/400;
    return{x,v};
  });
  const tot=w.reduce((s,x)=>s+x.v,0);
  let r=Math.random()*tot;
  for(const x of w){r-=x.v;if(r<=0)return x.x;}
  return w[0].x;
}

function resolveShot(side,atkSide,m,event,slot){
  const isH=side==='h';
  if(isH) LV.hShots++;else LV.aShots++;
  const {on,goal:isGoal}=event;
  const nm=slot.player.name;
  if(on){if(isH)LV.hOnTarget++;else LV.aOnTarget++;}
  const gx=rnd(35,65),gy=isH?rnd(1,6):rnd(94,99);
  if(isGoal){
    if(isH) LV.gh++;else LV.ga++;
    pushLog(m,`⚽ GOL do ${atkSide.club.name}! ${nm} marca.`,'gl',
      {type:'shot_goal',team:side,x:gx,y:gy});
    slot.player.form=clamp(slot.player.form+0.1,-1,1);
  }else if(on){
    pushLog(m,`🧤 ${nm} finaliza, goleiro salva.`,'',{type:'shot_save',team:side,x:gx,y:gy});
  }else{
    pushLog(m,`↗️ ${nm} finaliza pra fora.`,'',
      {type:'shot_miss',team:side,x:rnd(30,70),y:isH?ri(0,3):ri(97,100)});
  }
}
function handlePenalty(side,m){
  const cl=S.clubs[side==='h'?LV.h:LV.a];
  const real=Math.random()<0.72;
  const given=real?Math.random()<0.80:Math.random()<(LV.refErr?0.20:0.12);
  if(given){
    pushLog(m,real?`Pênalti para o ${cl.name}!`:`🟨 Polêmica! Pênalti duvidoso para ${cl.name}.`,'ye');
    const slot=pickScorerSide(side);
    LV[side+'Shots']++;
    const conv=Math.random()<0.77;
    LV[side+'OnTarget']++;
    const gx=rnd(40,60),gy=side==='h'?rnd(1,5):rnd(95,99);
    if(conv){
      if(side==='h')LV.gh++;else LV.ga++;
      pushLog(m,`⚽ ${slot.player.name} converte.`,'gl',{type:'shot_goal',team:side,x:gx,y:gy});
    }else pushLog(m,`❌ ${slot.player.name} desperdiça!`,'ye',{type:'shot_save',team:side,x:gx,y:gy});
  }else if(real) pushLog(m,`😤 Pênalti claro ignorado.`,'ye');
}
function pushLog(m,t,c,extra){
  const ev={m,t,c:c||'',...(extra||{})};
  LV.log.push(ev);
  if(ev.type?.startsWith('shot_')){
    LV.possessionPlayerId=null;LV.possessionSide=null;LV.possessionPlayerName='';
    LV.possessionLabel=ev.type==='shot_goal'?'Gol':ev.type==='shot_save'?'Defesa do goleiro':'Bola fora';
  }
  processVisualEvent(ev);
}
function processVisualEvent(ev){
  if(ev.type==='shot_goal'){
    LV.goalFlash=1;LV.shotActive=true;LV.shotTimer=1.8;
    LV.targetX=ev.x;LV.targetY=ev.y;
  }else if(ev.type==='shot_save'||ev.type==='shot_miss'){
    LV.shotActive=true;LV.shotTimer=1.4;
    LV.targetX=ev.x;LV.targetY=ev.y;
  }
  const sc=document.getElementById('liveScore');
  if(sc) sc.textContent=`${LV.gh} - ${LV.ga}`;
  const logEl=document.getElementById('liveLog');
  if(logEl&&UI.liveTab==='events'){
    const div=document.createElement('div');
    div.innerHTML=`<span class="mn">${ev.m}'</span><span class="${esc(ev.c||'')}">${esc(ev.t)}</span>`;
    logEl.appendChild(div);logEl.scrollTop=logEl.scrollHeight;
  }
}

/* ================= LIVE UI ================= */
function scrLive(){
  if(!LV) return `<div class="card"><h3>Sem partida</h3><button class="btn" onclick="go('hub')">Voltar</button></div>`;
  const H=S.clubs[LV.h],A=S.clubs[LV.a];
  const posH=(LV.lastSimMin?Math.round(100*LV.hPoss/LV.lastSimMin):50);
  const minText=LV.curMin>90?`90+${Math.floor(LV.curMin-90)}`:`${Math.floor(LV.curMin)}`;
  const wx={sunny:'☀️',rain:'🌧️',heat:'🔥'}[LV.weather]||'☀️';
  return `
  <div class="live-shell">
    <div class="live-head">
      <div class="live-team home">${badge(LV.h,true)}<strong>${esc(H.name)}</strong></div>
      <div class="score"><div class="num" id="liveScore">${LV.gh} - ${LV.ga}</div>
        <div class="min"><span id="liveMin">${minText}'</span> · ${wx}${LV.isDerby?' · CLÁSSICO':''}</div></div>
      <div class="live-team away">${badge(LV.a,true)}<strong>${esc(A.name)}</strong></div>
    </div>
    <div class="live-formations"><span>${LV.hFormation}</span><span>${LV.aFormation}</span></div>
    <div class="live-possession" aria-live="polite"><span class="live-possession-kicker">POSSE DA BOLA</span><strong id="livePossession">${esc(LV.possessionLabel||'Disputa pela posse no meio-campo')}</strong></div>
    <canvas id="field" aria-label="Campo tático animado da partida"></canvas>
    <div class="mini-pitch-legend"><span>🔵 ${esc(H.abbr)}</span><span>⚽ Bola</span><span>🔴 ${esc(A.abbr)}</span></div>
    <div class="possession-bar"><div class="h" id="livePossHBar" style="width:${posH}%"></div><div class="a" id="livePossABar" style="width:${100-posH}%"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:10px;color:#91a4ba;margin-top:5px"><span id="livePossHText">Posse ${esc(H.abbr)} ${posH}%</span><span id="livePossAText">${100-posH}% ${esc(A.abbr)}</span></div>
    <div class="live-ctrl">
      <button id="btnPlay" onclick="toggleLive()">${LV.playing?'Ⅱ Pausar':'▶ Continuar'}</button>
      <button data-speed="0.5" onclick="setSpeed(0.5)" class="${LV.speed===0.5?'on':''}">0,5x</button>
      <button data-speed="1" onclick="setSpeed(1)" class="${LV.speed===1?'on':''}">1x</button>
      <button data-speed="2" onclick="setSpeed(2)" class="${LV.speed===2?'on':''}">2x</button>
      <button data-speed="4" onclick="setSpeed(4)" class="${LV.speed===4?'on':''}">4x</button>

    </div>
    ${LV.halftime?`<div class="live-state" id="halfTimePanel"><strong>⏸ INTERVALO</strong><p>45 minutos jogados. Reveja o placar, ajuste a postura ou faça substituições antes do segundo tempo.</p><button class="btn green" style="margin:0" onclick="startSecondHalf()">Começar 2º tempo →</button></div>`:''}
  </div>
  <div class="tabs">
    <button class="${UI.liveTab==='events'?'on':''}" onclick="setLiveTab('events')">📋 Lances</button>
    <button class="${UI.liveTab==='tactics'?'on':''}" onclick="setLiveTab('tactics')">⚙️ Táticas</button>
    <button class="${UI.liveTab==='stats'?'on':''}" onclick="setLiveTab('stats')">📊 Números</button>
  </div>
  ${UI.liveTab==='events'?`<div class="card live-log-card"><div class="log" id="liveLog">${LV.log.length?LV.log.map(e=>`<div class="live-event"><span class="mn">${e.m}'</span><span class="${e.c||''}">${esc(e.t)}</span></div>`).join(''):`<div style="color:#8193a8;padding:8px 0">A bola está rolando. Os lances aparecerão aqui.</div>`}</div></div>`:''}
  ${UI.liveTab==='tactics'?renderLiveTactics():''}
  ${UI.liveTab==='stats'?renderLiveStats():''}
  <button class="btn ghost sm2" onclick="requestFinish()">Simular até o apito final</button>
  `;
}
function startSecondHalf(){
  if(!LV||!LV.halftime)return;
  SUB_STATE=null;LV.halftime=false;LV.secondHalf=true;LV.playing=true;
  pushLog(46,'🔔 Começa o segundo tempo.');
  render();
}

function playerRoleGroup(pos){
  return ({GK:'GK',ZAG:'DEF',LAT:'DEF',VOL:'MID',MEI:'MID',PON:'ATT',ATA:'ATT'})[pos]||'OTHER';
}
function getSubstitutionCandidates(outSlot,club,lineup){
  if(!outSlot||!club||!Array.isArray(club.squad))return [];
  const onField=new Set((lineup||[]).map(x=>x.id));
  const role=outSlot.slot?.r||playerRoleGroup(outSlot.player?.pos);
  const side=club===S.clubs[LV.h]?'h':'a';
  return club.squad.filter(p=>!onField.has(p.id)&&!LV[side+'Participation'][p.id]&&!p.injured&&playerRoleGroup(p.pos)===role)
    .sort((a,b)=>(b.ovr-a.ovr)||(a.fatigue-b.fatigue));
}
function renderLiveTactics(){
  const userSide=LV.h===S.clubId?'h':'a';
  const formation=LV[userSide+'Formation'];
  const mentality=LV[userSide+'Mentality'];
  const subsLeft=LV[userSide+'SubsLeft'];
  const lineup=LV[userSide+'Lineup'];
  const mName=mentality<=-0.6?'Muito retranqueiro':mentality<=-0.2?'Defensivo':
    mentality<0.2?'Equilibrado':mentality<0.6?'Ofensivo':'Muito ofensivo';
  return `
  <div class="card">
    <h3>Formação · ${subsLeft} substituições restantes</h3>
    <div class="tabs formation-grid live-formation-grid">
      ${FORMACOES.map(f=>`<button class="${formation===f?'on':''}" onclick="setLiveFormation('${f}')">${f}</button>`).join('')}
    </div>
    <h3>Estilo de jogo</h3>
    <div class="tabs">${Object.entries(MATCH_STYLES).map(([key,label])=>`<button class="${LV[userSide+'Style']===key?'on':''}" onclick="setMatchStyle('${key}',true)">${label}</button>`).join('')}</div>
    <h3 style="margin-top:14px">Postura</h3>
    <input id="liveMentalityRange" type="range" min="-100" max="100" value="${mentality*100}" oninput="setLiveMentality(this.value)">
    <div id="liveMentality" style="text-align:center;font-size:12px;font-weight:800;margin-top:6px">${mName}</div>
  </div>
  <div class="card" id="subPanel">
    <h3>Substituições</h3>
    ${renderSubPanel(lineup,subsLeft)}
  </div>`;
}
function renderSubPanel(lineup,subsLeft){
  const userSide=LV.h===S.clubId?'h':'a';
  const club=S.clubs[LV[userSide]];
  if(subsLeft<=0)return `<p class="hint">Limite de substituições atingido.</p>`;
  if(!SUB_STATE||SUB_STATE.outIdx===null){
    return `<p class="hint">Toque em um titular para escolher quem sai.</p>
      <div class="sub-section-title">TITULARES EM CAMPO</div>
      <div class="sub-player-list">
      ${lineup.map((x,i)=>`<button type="button" class="sub-player" onclick="pickOut(${i})" aria-label="Substituir titular ${esc(x.player.name)}">
        <span class="pos ${x.player.pos}">${x.player.pos}</span>
        <span class="inf"><span class="pn">${esc(x.player.name)}</span><span class="ps">Titular · OVR ${x.player.ovr} · desgaste ${Math.round(x.player.fatigue)}%</span></span>
        <span class="sub-status">SAIR</span>
      </button>`).join('')}
      </div>`;
  }
  const outSlot=lineup[SUB_STATE.outIdx];
  if(!outSlot)return `<p class="hint">Seleção inválida. Escolha o titular novamente.</p>`;
  const bench=getSubstitutionCandidates(outSlot,club,lineup);
  return `<p class="hint">Sai: <b>${esc(outSlot.player.name)}</b> · ${outSlot.player.pos}. Escolha um reserva da mesma faixa de posição.</p>
    <button class="btn ghost sub-cancel" onclick="cancelSub()">Cancelar troca</button>
    <div class="sub-section-title">RESERVAS DISPONÍVEIS · ${bench.length}</div>
    <div class="sub-player-list">
    ${bench.length?bench.map(p=>`<button type="button" class="sub-player" onclick="pickIn(${p.id})" aria-label="Colocar ${esc(p.name)} em campo">
      <span class="pos ${p.pos}">${p.pos}</span>
      <span class="inf"><span class="pn">${esc(p.name)}</span><span class="ps">Reserva · OVR ${p.ovr} · desgaste ${Math.round(p.fatigue)}%</span></span>
      <span class="sub-status">ENTRAR</span>
    </button>`).join(''):`<p class="hint">Não há reserva apta para esta posição. Escolha outro titular ou mantenha a escalação.</p>`}
    </div>`;
}
function renderLiveStats(){
  const H=S.clubs[LV.h],A=S.clubs[LV.a];
  return `<div class="card">
    <div class="st"><span>Posse</span><b id="liveStatPoss">${(LV.lastSimMin?Math.round(100*LV.hPoss/LV.lastSimMin):50)}% - ${100-((LV.lastSimMin?Math.round(100*LV.hPoss/LV.lastSimMin):50))}%</b></div>
    <div class="st"><span>Finalizações</span><b id="liveStatShots">${LV.hShots} - ${LV.aShots}</b></div>
    <div class="st"><span>No alvo</span><b id="liveStatOnTarget">${LV.hOnTarget} - ${LV.aOnTarget}</b></div>
    <div class="st"><span>Amarelos</span><b id="liveStatYellow">${LV.hYellow} - ${LV.aYellow}</b></div>
    <div class="st"><span>Vermelhos</span><b id="liveStatRed">${LV.hRed} - ${LV.aRed}</b></div>
    <div class="st"><span>Clima</span><b>${{sunny:'☀️ Sol',rain:'🌧️ Chuva',heat:'🔥 Calor'}[LV.weather]}</b></div>
    <div class="st"><span>Árbitro</span><b>${LV.refLenient?'Leniente':'Rigoroso'}${LV.refErr?' · Falho':''}</b></div>
  </div>`;
}
function focusLive(selector){
  if(typeof document!=='undefined')document.querySelector(selector)?.scrollIntoView?.({block:'start'});
}
function setLiveTab(t){
  if(!LV)return;
  if(t==='tactics')LV.playing=false;
  UI.liveTab=t;render();focusLive('.screen-live>.tabs');
}
function showSubs(){
  if(!LV)return;
  LV.playing=false;UI.liveTab='tactics';render();focusLive('#subPanel');
}
function resumeFromDock(){
  if(!LV)return;
  if(LV.halftime)startSecondHalf();else toggleLive();
  window.scrollTo(0,0);
}
function requestFinish(){
  if(LV&&confirm('Simular os minutos restantes e encerrar a partida?'))skipLive();
}
function setLiveFormation(f){
  if(!LV)return;
  const side=LV.h===S.clubId?'h':'a';
  if(!FORMATIONS_POS[f])return;
  SUB_STATE=null;
  LV[side+'Formation']=f;
  const onField=LV[side+'Lineup'].map(x=>x.player);
  LV[side+'Lineup']=assignSlots(FORMATIONS_POS[f][side],onField);
  render();
}
function setMatchStyle(style,live=false){
  if(!Object.hasOwnProperty.call(MATCH_STYLES,style))return;
  if(live)LV[(LV.h===S.clubId?'h':'a')+'Style']=style;
  else{S.clubs[S.clubId].matchStyle=style;save();}
  render();
}
function setLiveMentality(v){
  if(!LV)return;
  const side=LV.h===S.clubId?'h':'a';
  LV[side+'Mentality']=Number(v)/100;
  const m=LV[side+'Mentality'];
  const label=m<=-0.6?'Muito defensivo':m<=-0.2?'Defensivo':m<0.2?'Equilibrado':m<0.6?'Ofensivo':'Muito ofensivo';
  const el=document.getElementById('liveMentality');if(el)el.textContent=label;
}
function pickOut(i){if(!LV)return;const side=LV.h===S.clubId?'h':'a';const lineup=LV[side+'Lineup']||[];if(!Number.isInteger(i)||!lineup[i])return;LV.playing=false;SUB_STATE={outIdx:i,outId:lineup[i].id};render();focusLive('#subPanel');}
function cancelSub(){SUB_STATE=null;render();focusLive('#subPanel');}
function pickIn(playerId){
  if(!LV||!SUB_STATE||SUB_STATE.outIdx===null)return;
  const side=LV.h===S.clubId?'h':'a';
  if(LV[side+'SubsLeft']<=0)return;
  const lineup=LV[side+'Lineup'],outSlot=lineup[SUB_STATE.outIdx],club=S.clubs[LV[side]];
  const player=club?.squad.find(p=>p.id===playerId);
  if(!outSlot||outSlot.id!==SUB_STATE.outId||!player||!getSubstitutionCandidates(outSlot,club,lineup).some(p=>p.id===player.id))return;
  recordLiveSubstitution(side,outSlot.player,player,Math.ceil(LV.curMin)||0);
  lineup[SUB_STATE.outIdx]={slot:outSlot.slot,player,id:player.id};
  LV[side+'SubsLeft']--;
  pushLog(Math.ceil(LV.curMin),`🔄 ${player.name} entra, ${outSlot.player.name} sai.`,'');
  SUB_STATE=null;render();focusLive('#subPanel');
}
function toggleLive(){
  if(!LV||LV.halftime)return;
  if(SUB_STATE){SUB_STATE=null;render();}
  LV.playing=!LV.playing;
  const dock=document.getElementById('dockPlay');
  if(dock)dock.textContent=LV.playing?'Pausar':'Continuar';
  const b=document.getElementById('btnPlay');if(b)b.textContent=LV.playing?'Ⅱ Pausar':'▶ Continuar';
  if(LV.playing){if(!LV.rafId)startLiveLoop();}else if(LV.rafId){cancelAnimationFrame(LV.rafId);LV.rafId=null;drawField();}
}
function setSpeed(v){if(!LV)return;LV.speed=clamp(Number(v)||0.5,0.25,4);
  document.querySelectorAll('.live-ctrl button[data-speed]').forEach(b=>b.classList.toggle('on',Number(b.dataset.speed)===LV.speed));}

function initLiveCanvas(){
  const c=document.getElementById('field');if(!c)return;
  const rect=c.getBoundingClientRect();
  DPR=Math.min(2.5,window.devicePixelRatio||1);
  c.width=Math.max(300,rect.width||320)*DPR;c.height=Math.max(180,rect.height||210)*DPR;
}
function refreshLiveData(){
  if(!LV||!S)return;
  const H=S.clubs[LV.h],A=S.clubs[LV.a];
  const poss=clamp((LV.lastSimMin?Math.round(100*LV.hPoss/LV.lastSimMin):50),0,100);
  const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
  set('livePossession',LV.possessionLabel||'Disputa pela posse no meio-campo');
  const width=(id,value)=>{const el=document.getElementById(id);if(el)el.style.width=`${value}%`;};
  width('livePossHBar',poss);width('livePossABar',100-poss);
  set('livePossHText',`Posse ${H.abbr} ${poss}%`);set('livePossAText',`${100-poss}% ${A.abbr}`);
  set('liveStatPoss',`${poss}% - ${100-poss}%`);
  set('liveStatShots',`${LV.hShots} - ${LV.aShots}`);
  set('liveStatOnTarget',`${LV.hOnTarget} - ${LV.aOnTarget}`);
  set('liveStatYellow',`${LV.hYellow} - ${LV.aYellow}`);
  set('liveStatRed',`${LV.hRed} - ${LV.aRed}`);
}
function startLiveLoop(){
  if(!LV)return;
  if(LV.rafId)cancelAnimationFrame(LV.rafId);
  LV.lastTime=performance.now();
  LV.rafId=requestAnimationFrame(liveLoop);
}
function liveLoop(t){
  if(!LV||!LV.rafId)return;
  const dt=Math.min(0.1,Math.max(0,(t-LV.lastTime)/1000));
  LV.lastTime=t;
  let enteredHalftime=false;
  if(LV.playing&&!LV.halftime){
    LV.curMin+=dt*LV.speed;
    const newMin=Math.floor(LV.curMin);
    while(LV.lastSimMin<newMin&&LV.lastSimMin<90+LV.stoppage){
      LV.lastSimMin++;
      simulateMinute(LV.lastSimMin);
      if(LV.lastSimMin===45&&!LV.secondHalf){
        LV.curMin=45;LV.playing=false;LV.halftime=true;pushLog(45,'⏸ Intervalo.');enteredHalftime=true;break;
      }
    }
    if(!enteredHalftime&&LV.curMin>=90+LV.stoppage){finishLive();return;}
  }
  if(LV.shotActive){
    LV.shotTimer-=dt;
    if(LV.shotTimer<=0){LV.shotActive=false;}
  }
  const lerp=LV.shotActive?9:3;
  LV.ballX+=(LV.targetX-LV.ballX)*Math.min(1,dt*lerp);
  LV.ballY+=(LV.targetY-LV.ballY)*Math.min(1,dt*lerp);
  LV.trail.push({x:LV.ballX,y:LV.ballY,age:0});
  if(LV.trail.length>18)LV.trail.shift();
  LV.trail.forEach(p=>p.age+=dt);
  if(LV.goalFlash>0)LV.goalFlash=Math.max(0,LV.goalFlash-dt*1.8);
  drawField();
  refreshLiveData();
  const mn=document.getElementById('liveMin');
  if(mn)mn.textContent=LV.curMin>90?`90+${Math.floor(LV.curMin-90)}'`:`${Math.floor(LV.curMin)}'`;
  if(enteredHalftime){LV.rafId=null;render();return;}
  LV.rafId=requestAnimationFrame(liveLoop);
}

function drawField(){
  const c=document.getElementById('field');if(!c)return;
  const ctx=c.getContext('2d');if(!ctx)return;
  const W=c.width/DPR,H=c.height/DPR;
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.fillStyle='#1a5c2a';ctx.fillRect(0,0,W,H);
  for(let i=0;i<10;i++){if(i%2===0){ctx.fillStyle='rgba(0,0,0,0.09)';ctx.fillRect(0,i*H/10,W,H/10);}}
  ctx.strokeStyle='rgba(255,255,255,0.55)';ctx.lineWidth=1.5;
  ctx.strokeRect(6,6,W-12,H-12);
  ctx.beginPath();ctx.moveTo(6,H/2);ctx.lineTo(W-6,H/2);ctx.stroke();
  ctx.beginPath();ctx.arc(W/2,H/2,Math.min(W,H)*0.10,0,Math.PI*2);ctx.stroke();
  const PAW=W*0.55,PAH=H*0.13;
  ctx.strokeRect((W-PAW)/2,6,PAW,PAH);ctx.strokeRect((W-PAW)/2,H-6-PAH,PAW,PAH);
  const SAW=W*0.28,SAH=H*0.05;
  ctx.strokeRect((W-SAW)/2,6,SAW,SAH);ctx.strokeRect((W-SAW)/2,H-6-SAH,SAW,SAH);
  const GW=W*0.22,GH=5;
  ctx.fillStyle='rgba(255,255,255,0.75)';
  ctx.fillRect((W-GW)/2,1,GW,GH);ctx.fillRect((W-GW)/2,H-6,GW,GH);
  if(LV.trail){for(let i=0;i<LV.trail.length;i++){
    const p=LV.trail[i];const a=Math.max(0,1-p.age*2)*(i/LV.trail.length)*0.4;
    ctx.fillStyle=`rgba(255,255,255,${a})`;
    ctx.beginPath();ctx.arc(p.x/100*W,p.y/100*H,4,0,Math.PI*2);ctx.fill();}}
  drawTeamCircles(ctx,'h',W,H);drawTeamCircles(ctx,'a',W,H);
  const bx=LV.ballX/100*W,by=LV.ballY/100*H;
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(bx,by,10,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffe36e';ctx.beginPath();ctx.arc(bx,by,7,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bx,by,3.5,0,Math.PI*2);ctx.fill();
  if(LV.goalFlash>0){
    ctx.fillStyle=`rgba(255,240,80,${LV.goalFlash*0.35})`;ctx.fillRect(0,0,W,H);
    ctx.font='bold 26px -apple-system,sans-serif';
    ctx.fillStyle=`rgba(255,255,255,${Math.min(1,LV.goalFlash*1.5)})`;
    ctx.textAlign='center';ctx.fillText('⚽ GOL!',W/2,H/2);
  }
}
function drawTeamCircles(ctx,side,W,H){
  const lineup=side==='h'?LV.hLineup:LV.aLineup;
  const club=S.clubs[side==='h'?LV.h:LV.a];
  const color=club.c1,border=club.c2==='#f2f2f2'?'#222':'#fff';
  const shiftY=side==='h'?(50-LV.ballY)*0.28:(LV.ballY-50)*0.28;
  const shiftX=(LV.ballX-50)*0.18;
  for(let i=0;i<lineup.length;i++){
    const item=lineup[i];const p=item.slot;
    const carrier=item.id===LV.possessionPlayerId&&side===LV.possessionSide;
    const px=clamp((carrier?LV.ballX:p.x+shiftX)/100*W,10,W-10);
    const py=clamp((carrier?LV.ballY:p.y+shiftY)/100*H,10,H-10);
    if(carrier){ctx.strokeStyle="#ffdf55";ctx.lineWidth=3;ctx.beginPath();ctx.arc(px,py,10,0,2*Math.PI);ctx.stroke();}
    const r=p.r==='GK'?7:6;
    ctx.fillStyle='rgba(0,0,0,0.35)';
    ctx.beginPath();ctx.arc(px+1,py+1,r+1,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=border;ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='bold 6px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(i+1),px,py);
    if(item.player.fatigue>70){
      ctx.strokeStyle='#ff7b7b';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(px,py,r+2,0,Math.PI*2);ctx.stroke();
    }
  }
}
function skipLive(){
  if(!LV)return;
  while(LV.lastSimMin<90+LV.stoppage){
    LV.lastSimMin++;
    simulateMinute(LV.lastSimMin);
  }
  LV.curMin=90+LV.stoppage;
  finishLive();
}
function finishLive(){
  if(!LV||LV.finished)return;
  LV.finished=true;
  pushLog(90+LV.stoppage,`🏁 Fim de jogo: ${S.clubs[LV.h].name} ${LV.gh} x ${LV.ga} ${S.clubs[LV.a].name}.`);
  if(LV.rafId){cancelAnimationFrame(LV.rafId);LV.rafId=null;}
  for(const side of ['h','a'])S.clubs[LV[side]].previousStarters=LV[side+'Starters'];
  const nm=LV.fixture;
  nm.gh=LV.gh;nm.ga=LV.ga;nm.played=true;
  finishLiveParticipation('h',90+LV.stoppage);finishLiveParticipation('a',90+LV.stoppage);
  S.lastMatch={h:LV.h,a:LV.a,gh:LV.gh,ga:LV.ga,log:LV.log,
    stats:{posH:(LV.lastSimMin?Math.round(100*LV.hPoss/LV.lastSimMin):50),
      shH:LV.hShots,shA:LV.aShots,soH:LV.hOnTarget,soA:LV.aOnTarget,
      ycH:LV.hYellow,ycA:LV.aYellow}};
  const R=nm.r;
  if(!S.agenda){
    S.fixturesA.filter(m=>m.r===R&&!m.played).forEach(m=>{
      const r=simulateMatch(m.h,m.a);m.gh=r.gh;m.ga=r.ga;m.played=true;});
    S.fixturesB.filter(m=>m.r===R&&!m.played).forEach(m=>{
      const r=simulateMatch(m.h,m.a);m.gh=r.gh;m.ga=r.ga;m.played=true;});
  }
  const userSide=LV.h===S.clubId?'h':'a';
  const me=S.clubs[S.clubId];
  me.formation=LV[userSide+'Formation'];
  me.mentality=LV[userSide+'Mentality'];
  const wasHome=nm.h===S.clubId;
  const gf=wasHome?LV.gh:LV.ga,gc=wasHome?LV.ga:LV.gh;
  me.morale=clamp(me.morale+(gf>gc?6:gf<gc?-6:1),20,99);
  LV.hLineup.forEach(x=>x.player.fatigue=clamp(x.player.fatigue+ri(0,8),0,100));
  LV.aLineup.forEach(x=>x.player.fatigue=clamp(x.player.fatigue+ri(0,8),0,100));
  const slot=S.agenda&&SEASON_SLOTS[S.agenda.index];
  if(slot)advanceAgenda(S.agenda.index+1);
  else{
    S.day+=7*86400000;processMonthlyFinances(S.day);
    if(me.div==='B')S.roundB=R+1;else S.roundA=R+1;
    const playedRound=me.div==='B'?S.roundB:S.roundA;
    updateBoardAfter(S.lastMatch);
    if(playedRound===10&&!S.transferWindow)openTransferWindow('mid');
    if(playedRound===35&&S.transferWindow!=='end')openTransferWindow('end');
    if(playedRound>=38)closeTransferWindow();
  }
  const diff=gf-gc;
  addNews({t:`${slot?agendaLabel(slot):"Rodada "+(R+1)}: ${S.clubs[nm.h].name} ${LV.gh}-${LV.ga} ${S.clubs[nm.a].name}`,
    m:diff>0?'Vitória importante!':diff<0?'Derrota. A pressão aumenta.':'Empate.'});
  save();
  LV=null;SUB_STATE=null;
  UI.screen=S.fired?'fired':'match';render();window.scrollTo(0,0);
}

/* ================= IA DO MERCADO ================= */
const AI_POSITION_MIN={GK:2,ZAG:4,LAT:2,VOL:2,MEI:3,PON:2,ATA:2};
function aiSquadCounts(club){
  const counts={GK:0,ZAG:0,LAT:0,VOL:0,MEI:0,PON:0,ATA:0};
  club.squad.forEach(p=>{if(counts[p.pos]!==undefined)counts[p.pos]++;});
  return counts;
}
function aiClubReserve(club){
  return Math.max(1500000,clubPayroll(club)*1.5+clubOperatingCost(club)*1.5);
}
function aiClubTransferBudget(club){
  const cash=Math.max(0,(Number(club.money)||0)-aiClubReserve(club));
  const annual=annualFinanceIncome(club).total||0;
  ensureClubIdentity(club);
  const ambitionFactor=0.88+(club.personality.ambition/100)*0.22;
  const prudentFactor=0.92+(club.personality.financial/100)*0.12;
  const projectFactor=club.project?.id==='recovery'?0.68:club.project?.id==='youth'?1.04:club.project?.id==='title'?1.08:1;
  return Math.max(0,Math.min(cash*0.32,annual*0.12)*ambitionFactor*prudentFactor*projectFactor);
}
function aiPlayerFit(player,buyer){
  ensureClubIdentity(buyer);ensurePlayerPersonality(player);
  const ageFactor=player.age<=23?1.16:player.age<=28?1.05:player.age<=31?0.88:0.68;
  const levelFactor=1-Math.abs(player.ovr-buyer.s)/45;
  const profile=buyer.personality,traits=player.personality;
  const developmentFit=profile.youth*traits.ambition/10000;
  const ambitionFit=profile.ambition*traits.ambition/10000;
  const professionalismFit=profile.patience*traits.professionalism/10000;
  const loyaltyRisk=(traits.loyalty<35&&buyer.personality.id==='emergente')?2:0;
  const moveMotivation=player.transferRequest?7:0;
  const retentionPenalty=traits.loyalty>=88&&!player.transferRequest?1.5:0;
  const project=buyer.project?.id||'growth';
  const projectFit=project==='youth'?(player.age<=23?5:-1):
    project==='title'?(player.ovr>=buyer.s+2?4:0):
    project==='promotion'?(player.age<=28&&player.ovr>=buyer.s-1?3:0):
    project==='recovery'?(player.wage<Math.max(1,clubPayroll(buyer)/Math.max(1,buyer.squad.length))?3:-2):0;
  const coachProfile=buyer.coach?.personality||COACH_ARCHETYPES[0];
  const coachFit=(player.age<=23?coachProfile.development/100:0)+(traits.professionalism*coachProfile.manManagement/10000);
  return player.ovr*ageFactor+levelFactor*8+(player.pos==='ATA'||player.pos==='MEI'?1:0)+developmentFit*0.12+ambitionFit*0.08+professionalismFit*0.06+moveMotivation-loyaltyRisk-retentionPenalty+projectFit+coachFit;
}
function aiMarketCandidates(buyer,clubs,moved){
  const needs=aiSquadCounts(buyer);
  const positions=Object.keys(AI_POSITION_MIN).sort((a,b)=>{
    const da=AI_POSITION_MIN[a]-needs[a],db=AI_POSITION_MIN[b]-needs[b];
    return db-da;
  });
  const priority=positions.filter(pos=>needs[pos]<AI_POSITION_MIN[pos]);
  const searchPositions=priority.length?priority:positions;
  const candidates=[];
  for(const seller of clubs){
    if(seller.id===buyer.id||seller.id===S.clubId||seller.div!==buyer.div)continue;
    const counts=aiSquadCounts(seller);
    for(const player of seller.squad){
      if(moved.has(player.id)||player.injured||!searchPositions.includes(player.pos))continue;
      if(counts[player.pos]<=AI_POSITION_MIN[player.pos])continue;
      if(player.age>34||player.ovr<buyer.s-9||player.ovr>buyer.s+7)continue;
      const value=Math.max(250000,Number(player.value)||player.ovr*player.ovr*1500);
      const ageMult=player.age<=23?1.22:player.age>=31?0.78:1;
      const requestDiscount=player.transferRequest?0.86:1;
      const ask=Math.round(value*ageMult*(seller.s>buyer.s?1.12:1.02)*requestDiscount);
      const budget=aiClubTransferBudget(buyer);
      if(ask>budget)continue;
      candidates.push({seller,player,ask,fit:aiPlayerFit(player,buyer)});
    }
  }
  return candidates.sort((a,b)=>b.fit-a.fit);
}
function runAITransferWindow(kind){
  if(!S||!S.clubs)return 0;
  const windowKey=`${S.season}-${kind}`;
  if(S.marketLastWindow===windowKey)return 0;
  S.marketLastWindow=windowKey;
  const clubs=Object.values(S.clubs).filter(c=>c.div==='A'||c.div==='B');
  const moved=new Set();
  // Alternate divisions so a shared window cannot be exhausted by the richest clubs alone.
  const ranked=clubs.slice().sort((a,b)=>aiClubTransferBudget(b)-aiClubTransferBudget(a));
  const first=ranked.filter(c=>c.div==='A'),second=ranked.filter(c=>c.div==='B');
  const buyers=[];
  for(let i=0;i<Math.max(first.length,second.length);i++){
    if(first[i])buyers.push(first[i]);
    if(second[i])buyers.push(second[i]);
  }
  let deals=0;
  const dealLimit=kind==='mid'?12:16;
  for(const buyer of buyers){
    if(deals>=dealLimit)break;
    if(buyer.id===S.clubId||buyer.finance?.transferBanMonths>0)continue;
    if(!hasTransferSlot(buyer))continue;
    const budget=aiClubTransferBudget(buyer);
    if(budget<300000)continue;
    const candidates=aiMarketCandidates(buyer,clubs,moved);
    if(!candidates.length)continue;
    // Uma pequena variação impede que todos os clubes escolham sempre o mesmo perfil.
    const shortlist=candidates.slice(0,Math.min(7,candidates.length));
    ensureClubIdentity(buyer);
    const coachRisk=(buyer.coach?.personality?.risk||50)/100;
    const pickPool=coachRisk>0.75?shortlist.slice(0,Math.min(3,shortlist.length)):shortlist;
    const chosen=pickPool[ri(0,pickPool.length-1)];
    const {seller,player}=chosen;
    const fee=Math.round(Math.min(chosen.ask* rnd(0.92,1.16),budget));
    if(!canCoverNewWage(buyer,player.wage,fee)||fee<chosen.ask*0.82||buyer.money<fee||seller.squad.length<=18)continue;
    seller.squad=seller.squad.filter(p=>p.id!==player.id);
    clearPlayerTransferRequest(player);buyer.squad.push(player);
    buyer.money-=fee;seller.money+=fee;
    // A transferência melhora o elenco, mas o salário continua sendo o contrato atual.
    buyer.s=clamp(Math.round(buyer.s+(player.ovr-buyer.s)*0.018),45,93);
    seller.s=clamp(Math.round(seller.s+(seller.s-(player.ovr))*0.006),45,93);
    moved.add(player.id);deals++;
    const record={season:S.season,window:kind,player:player.name,playerId:player.id,from:seller.id,to:buyer.id,fee,day:S.day};
    S.aiTransferHistory.push(record);
    addNews({t:'Mercado: transferência',m:`${player.name} (${player.ovr} OVR) deixa ${seller.name} e assina com ${buyer.name} por ${fmtM(fee)}.`});
  }
  if(S.aiTransferHistory.length>80)S.aiTransferHistory=S.aiTransferHistory.slice(-80);
  addNews({t:`Mercado ${kind==='mid'?'do meio':'do fim'} da temporada`,m:`A janela movimentou ${deals} transferência(s) entre clubes controlados pela IA.`});
  return deals;
}

/* ================= TRANSFERÊNCIAS ================= */
function closeTransferWindow(){
  S.transferWindow=null;
  S.transferTargets=[];
  S.incomingOffers=[];
}
function hasTransferSlot(buyer){
  const returning=(S.playerLoans||[]).filter(loan=>loan.owner===buyer.id).length;
  return buyer.squad.length+returning<28;
}
function canFundBid(buyer,player,amount){
  return Number.isSafeInteger(amount)&&amount>0&&buyer.money>=amount&&
    aiClubTransferBudget(buyer)>=amount&&canCoverNewWage(buyer,player.wage,amount);
}
function generateIncomingOffers(me){
  if(me.squad.length<=18)return [];
  const available=me.squad.filter(p=>!playerLoan(p.id)&&!p.injured&&p.age<33&&p.value>0);
  const buyers=Object.values(S.clubs).filter(c=>c.id!==me.id&&c.s>me.s-8&&
    !c.finance.transferBanMonths&&hasTransferSlot(c));
  const offers=[];
  // Sample up to 12 clubs with at least one affordable target, one bid per club.
  let interested=0;
  while(buyers.length&&interested<12){
    const [buyer]=buyers.splice(ri(0,buyers.length-1),1);
    const counts=aiSquadCounts(buyer);
    const candidates=[];
    for(const player of available){
      if(player.ovr<=buyer.s-3||offers.filter(o=>o.playerId===player.id).length>=3)continue;
      const amount=Math.min(player.releaseClause||Infinity,Math.round(player.value*rnd(0.95,1.45)));
      if(!canFundBid(buyer,player,amount))continue;
      const need=counts[player.pos]<AI_POSITION_MIN[player.pos];
      const fit=aiPlayerFit(player,buyer)+(need?8:0);
      candidates.push({player,amount,fit});
    }
    if(!candidates.length)continue;
    interested++;
    const requested=candidates.filter(c=>c.player.transferRequest);
    if(Math.random()>(requested.length?0.78:0.48))continue;
    const pool=requested.length?requested:candidates;
    pool.sort((a,b)=>b.fit-a.fit);
    const {player,amount}=pick(pool.slice(0,6));
    offers.push({playerId:player.id,clubId:buyer.id,amount});
  }
  return offers;
}
function openTransferWindow(kind){
  if(S.transferWindow===kind)return;
  runAITransferWindow(kind);
  S.transferWindow=kind;S.transferTargets=[];
  const clubs=Object.values(S.clubs).filter(c=>c.id!==S.clubId&&c.div!=='SA');
  const shuffled=clubs.sort(()=>Math.random()-0.5);
  let count=0;
  for(const club of shuffled){
    if(count>=22) break;
    const cands=club.squad.filter(p=>p.ovr>=club.s-6&&!p.injured).sort((a,b)=>Number(b.transferRequest)-Number(a.transferRequest)||b.ovr-a.ovr);
    if(!cands.length) continue;
    const player=pick(cands.slice(0,5));
    S.transferTargets.push({playerId:player.id,clubId:club.id,askPrice:Math.round(player.value*rnd(1.05,1.45))});
    count++;
  }
  S.incomingOffers=generateIncomingOffers(S.clubs[S.clubId]);
  save();
}
function doOffer(idx){
  const t=S.transferTargets[idx];
  if(!t) return;
  const targetClub=S.clubs[t.clubId];
  const me=S.clubs[S.clubId];
  const fin=me.finance;
  if(fin.transferBanMonths>0) return alert('Transfer Ban ativo. O clube está impedido de registrar novos jogadores.');
  if(!S.transferWindow)return alert('A janela de transferências está fechada.');
  if(me.squad.length>=30||targetClub.squad.length<=18)return alert('A negociação ultrapassa os limites de elenco.');
  const player=targetClub.squad.find(p=>p.id===t.playerId);
  if(!player) return alert('Jogador já saiu.');
  const input=prompt(`Oferta por ${player.name} (${player.ovr} OVR)\nPedido: ${offerPrice(t.askPrice)}\nSalário: ${fmtCash(player.wage)}/mês\nCaixa: ${fmtM(me.money)}\n\nOferta em milhões:`);
  if(!input) return;
  const bid=bidInReais(input);
  if(!bid)return alert('Informe uma oferta válida em milhões.');
  if(bid>me.money) return alert('O caixa atual não cobre essa contratação.');
  if(!canCoverNewWage(me,player.wage,bid))return alert('O orçamento não cobre a compra e o salário do jogador.');
  if(bid<t.askPrice*0.88) return alert(`${targetClub.name} recusou.`);
  const loyalty=player.personality?.loyalty||60;
  const requestBoost=player.transferRequest?0.28:0;
  const loyaltyPenalty=loyalty>=85?0.14:loyalty>=75?0.07:0;
  const want=0.4+(me.s-targetClub.s)*0.02+(bid/t.askPrice-1)*0.35+requestBoost-loyaltyPenalty;
  if(Math.random()>clamp(want,0.1,0.95)) return alert(`${player.name} não quer vir.`);
  targetClub.squad=targetClub.squad.filter(p=>p.id!==player.id);
  clearPlayerTransferRequest(player);me.squad.push(player);
  me.money-=bid;targetClub.money+=bid;
  S.transferTargets.splice(idx,1);
  addNews({t:'Contratação',m:`${player.name} (${player.ovr}) do ${targetClub.name} por ${fmtM(bid)}`});
  save();render();
}
function bidInReais(input){
  const value=input.trim().replace(',','.');
  if(!/^\d+(\.\d{1,6})?$/.test(value))return null;
  const amount=Math.round(Number(value)*1e6);
  return Number.isSafeInteger(amount)&&amount>0?amount:null;
}
function offerPrice(amount){
  return 'R$ '+amount.toLocaleString('pt-BR');
}
function saleBlocker(player,buyer,amount){
  if(!S.transferWindow)return 'A janela de transferências está fechada.';
  if(!buyer||buyer.id===S.clubId||!player||playerLoan(player.id))return 'Jogador ou comprador indisponível.';
  if(S.clubs[S.clubId].squad.length<=18)return 'Seu elenco precisa manter pelo menos 18 jogadores.';
  if(buyer.finance.transferBanMonths>0)return buyer.name+' está impedido de registrar jogadores.';
  if(!hasTransferSlot(buyer))return buyer.name+' está sem vagas no elenco.';
  if(!canFundBid(buyer,player,amount))return buyer.name+' está sem orçamento para a compra e o salário.';
  return '';
}
function activeNegotiation(idx){
  const offer=S.incomingOffers[idx];
  if(!offer)return null;
  const buyer=S.clubs[offer.clubId];
  const player=S.clubs[S.clubId].squad.find(p=>p.id===offer.playerId);
  const reason=saleBlocker(player,buyer,offer.amount);
  if(reason){
    alert(reason);
    return null;
  }
  return {offer,buyer,player};
}
function acceptOffer(idx){
  const negotiation=activeNegotiation(idx);
  if(!negotiation)return;
  const {offer,buyer,player}=negotiation;
  const me=S.clubs[S.clubId];
  const remaining=S.incomingOffers.filter(o=>o.playerId!==player.id);
  const warning=remaining.length<S.incomingOffers.length-1?'\nAs demais propostas pelo atleta serão encerradas.':'';
  if(!confirm(`Vender ${player.name} para ${buyer.name} por ${offerPrice(offer.amount)}?${warning}`))return;
  me.squad=me.squad.filter(p=>p.id!==player.id);
  clearPlayerTransferRequest(player);
  delete player.signingBonus;delete player.releaseClause;
  buyer.squad.push(player);
  me.money+=offer.amount;
  buyer.money-=offer.amount;
  S.incomingOffers=remaining;
  addNews({t:'Venda concluída',m:`${player.name} foi para ${buyer.name} por ${offerPrice(offer.amount)}.`});
  save();
  render();
}
function rejectOffer(idx){
  if(!S.incomingOffers[idx])return;
  S.incomingOffers.splice(idx,1);
  save();
  render();
}
function counterOffer(idx){
  const negotiation=activeNegotiation(idx);
  if(!negotiation)return;
  const {offer,buyer,player}=negotiation;
  const suggested=(offer.amount*1.2/1e6).toFixed(2).replace('.',',');
  const input=prompt(`${buyer.name} oferece ${offerPrice(offer.amount)} por ${player.name}.\nQuanto você pede em milhões? Se o clube recusar, a proposta dele será retirada.`,suggested);
  if(input===null)return;
  const ask=bidInReais(input);
  if(player.releaseClause&&ask>player.releaseClause)return alert('A contraproposta supera a multa de '+offerPrice(player.releaseClause)+'.');
  if(!ask||ask<=offer.amount)return alert('Informe um valor em milhões acima da proposta atual.');
  // An expensive counter carries more risk, even for a buyer with ample cash.
  const premium=ask/offer.amount-1;
  const overvaluation=Math.max(0,ask/Math.max(1,player.value)-1.45);
  const chance=clamp(0.9-premium-overvaluation,0,0.82);
  let message;
  if(canFundBid(buyer,player,ask)&&Math.random()<chance){
    offer.previousAmount=offer.amount;
    offer.amount=ask;
    message={t:'Proposta revisada',m:`${buyer.name} aceitou ${offerPrice(ask)} por ${player.name}. A venda aguarda sua confirmação.`};
  }else{
    S.incomingOffers.splice(idx,1);
    message={t:'Negociação encerrada',m:`${buyer.name} recusou a contraproposta por ${player.name}.`};
  }
  addNews(message);
  save();
  render();
  alert(message.m);
}
const setTransTab=t=>{UI.transTab=t;render();};

/* ================= COPA DO BRASIL =================
   Formato simplificado para os 40 clubes brasileiros do jogo:
   16 clubes disputam uma fase preliminar; 24 entram direto no R32.
   Mata-mata em jogo único, com pênaltis em caso de empate.
===================================================== */
function copaTeamStrength(id){
  const club=S.clubs[id],squad=club?.squad||[];
  const average=squad.length?squad.reduce((sum,p)=>sum+(Number(p.ovr)||0),0)/squad.length:(club?.s||60);
  return (Number(club?.s)||60)*0.7+average*0.3;
}
function drawCopaFixtures(ids){
  const pool=ids.slice();
  for(let i=pool.length-1;i>0;i--){
    const j=ri(0,i);[pool[i],pool[j]]=[pool[j],pool[i]];
  }
  const fixtures=[];
  for(let i=0;i+1<pool.length;i+=2){
    const homeFirst=Math.random()<0.5;
    fixtures.push({h:homeFirst?pool[i]:pool[i+1],a:homeFirst?pool[i+1]:pool[i],
      gh:null,ga:null,pensH:null,pensA:null,winner:null,played:false});
  }
  return fixtures;
}
function startCopaBrasil(){
  if(!S||!S.clubs)return null;
  if(S.copaBrasil&&S.copaBrasil.season===S.season)return S.copaBrasil;
  const entrants=Object.values(S.clubs).filter(c=>c.div==='A'||c.div==='B')
    .sort((a,b)=>copaTeamStrength(b.id)-copaTeamStrength(a.id)||a.name.localeCompare(b.name))
    .map(c=>c.id);
  if(entrants.length!==40)throw new Error('A Copa do Brasil precisa de 40 clubes brasileiros ativos.');
  const byeTeams=entrants.slice(0,24);
  const preliminaryTeams=entrants.slice(24);
  S.copaBrasil={version:1,season:S.season,stage:'preliminary',entrants,byeTeams,
    fixtures:drawCopaFixtures(preliminaryTeams),rounds:[],winner:null,userEliminated:false};
  addNews({t:'Copa do Brasil: sorteio realizado',m:'A fase preliminar terá 16 clubes. Os 24 melhores ranqueados entram direto na fase de 32.'});
  save();
  return S.copaBrasil;
}
function copaPenaltyShootout(){
  let home=0,away=0;
  for(let i=0;i<5;i++){
    if(Math.random()<0.76)home++;
    if(Math.random()<0.76)away++;
    const remaining=4-i;
    if(home>away+remaining||away>home+remaining)break;
  }
  let sudden=0;
  while(home===away&&sudden<12){
    if(Math.random()<0.76)home++;
    if(Math.random()<0.76)away++;
    sudden++;
  }
  if(home===away){
    if(Math.random()<0.5)home++;else away++;
  }
  return {home,away};
}
function resolveLibertadoresMatchWinner(match){
  if(!match||!match.played||!Number.isInteger(match.gh)||!Number.isInteger(match.ga))return null;
  // Saves antigos podem conter partidas empatadas sem decisão registrada.
  if(match.winner===match.h||match.winner===match.a)return match.winner;
  if(match.gh===match.ga){
    const pens=copaPenaltyShootout();
    match.pensH=pens.home;
    match.pensA=pens.away;
    match.winner=pens.home>pens.away?match.h:match.a;
  }else{
    match.winner=match.gh>match.ga?match.h:match.a;
  }
  return match.winner;
}
function simulateCopaFixture(fixture){
  if(!fixture||fixture.played)return fixture;
  const result=simulateMatch(fixture.h,fixture.a);
  fixture.gh=result.gh;fixture.ga=result.ga;
  if(fixture.gh===fixture.ga){
    const pens=copaPenaltyShootout();
    fixture.pensH=pens.home;fixture.pensA=pens.away;
    fixture.winner=pens.home>pens.away?fixture.h:fixture.a;
  }else fixture.winner=fixture.gh>fixture.ga?fixture.h:fixture.a;
  fixture.played=true;
  return fixture;
}
function copaStageName(stage){
  return {preliminary:'Fase preliminar',R32:'Fase de 32',R16:'Oitavas de final',
    QF:'Quartas de final',SF:'Semifinal',F:'Final',finished:'Encerrada'}[stage]||stage;
}
function advanceCopaBrasil(){
  const cup=S?.copaBrasil;
  if(!cup||!cup.fixtures?.length||!cup.fixtures.every(m=>m.played))return false;
  const stage=cup.stage;
  const winners=cup.fixtures.map(m=>m.winner).filter(Boolean);
  cup.rounds.push({stage,fixtures:cup.fixtures.map(m=>({...m}))});
  if(stage==='preliminary'){
    cup.stage='R32';
    cup.fixtures=drawCopaFixtures([...cup.byeTeams,...winners]);
    cup.byeTeams=[];
  }else if(stage==='R32'){
    cup.stage='R16';cup.fixtures=drawCopaFixtures(winners);
  }else if(stage==='R16'){
    cup.stage='QF';cup.fixtures=drawCopaFixtures(winners);
  }else if(stage==='QF'){
    cup.stage='SF';cup.fixtures=drawCopaFixtures(winners);
  }else if(stage==='SF'){
    cup.stage='F';cup.fixtures=drawCopaFixtures(winners);
  }else if(stage==='F'){
    cup.stage='finished';cup.winner=winners[0]||null;cup.fixtures=[];
    if(cup.winner)addNews({t:'Copa do Brasil: campeão!',m:`${S.clubs[cup.winner].name} conquista a Copa do Brasil.`});
  }
  const remaining=cup.stage==='finished'?[cup.winner]:cup.fixtures.flatMap(m=>[m.h,m.a]);
  cup.userEliminated=!remaining.includes(S.clubId);
  save();
  return true;
}
function simulateCopaBrasilRound(){
  if(!S.copaBrasil)startCopaBrasil();
  const cup=S.copaBrasil;
  if(!cup||cup.stage==='finished')return false;
  cup.fixtures.forEach(simulateCopaFixture);
  return advanceCopaBrasil();
}
function simulateFullCopaBrasil(){
  if(!S.copaBrasil)startCopaBrasil();
  let safety=0;
  while(S.copaBrasil&&S.copaBrasil.stage!=='finished'&&safety<6){
    safety++;
    if(!simulateCopaBrasilRound())break;
  }
  return S.copaBrasil?.stage==='finished';
}
function scrCopaBrasil(){
  const cup=S.copaBrasil;
  if(!cup)return `<div class="card" style="border-color:#c8a000">
    <h3><span class="tag-lib">COPA DO BRASIL</span></h3>
    <p class="hint">Competição nacional eliminatória com os 40 clubes das Séries A e B. Os 16 clubes de menor força disputam a fase preliminar; os outros 24 entram direto na fase de 32. Todas as fases são em jogo único, com pênaltis em caso de empate.</p>
    <button class="btn" style="background:#c8a000;color:#111" onclick="startCopaBrasil();render()">🏆 Realizar sorteio</button>
  </div>`;
  const rows=cup.fixtures.map(f=>{
    const H=S.clubs[f.h],A=S.clubs[f.a],isUser=f.h===S.clubId||f.a===S.clubId;
    const score=f.played?`${f.gh} - ${f.ga}`:'A definir';
    const pens=f.pensH!==null&&f.pensA!==null?` <small style="color:#f5c65a">(pên. ${f.pensH}-${f.pensA})</small>`:'';
    return `<div class="st" style="${isUser?'background:#172b43;border-radius:8px;padding:9px 7px':''}">
      <span style="display:flex;align-items:center;gap:6px;min-width:0">${badge(f.h,true)}<b style="font-size:11px">${esc(H.name)}</b></span>
      <span style="font-size:11px;white-space:nowrap"><b>${score}</b>${pens}</span>
      <span style="display:flex;align-items:center;gap:6px;min-width:0;justify-content:flex-end"><b style="font-size:11px">${esc(A.name)}</b>${badge(f.a,true)}</span>
    </div>`;
  }).join('');
  const played=cup.rounds.reduce((n,r)=>n+r.fixtures.length,0);
  if(cup.stage==='finished'){
    const champ=S.clubs[cup.winner];
    return `<div class="card" style="border-color:#c8a000">
      <h3><span class="tag-lib">COPA DO BRASIL</span> · CAMPEÃO</h3>
      <div style="text-align:center;padding:18px 0">${badge(cup.winner,false,true)}
        <div style="font-size:20px;font-weight:950;margin-top:10px">${esc(champ.name)}</div>
        <div style="font-size:12px;color:#f5c65a;font-weight:900;margin-top:4px">🏆 CAMPEÃO · ${cup.season}</div>
      </div>
      <div class="st"><span>Partidas disputadas</span><b>${played}</b></div>
      <div class="st"><span>Fases concluídas</span><b>${cup.rounds.length}</b></div>
    </div>
    <div class="card"><h3>Campanha do campeão</h3>${cup.rounds.map(r=>{
      const f=r.fixtures.find(m=>m.h===cup.winner||m.a===cup.winner);
      return `<div class="st"><span>${copaStageName(r.stage)}</span><b>${f?`${f.gh}-${f.ga}${f.pensH!==null?` (pên. ${f.pensH}-${f.pensA})`:''}`:'Não disputada'}</b></div>`;
    }).join('')}</div><button class="btn ghost" onclick="go('hub')">Voltar ao clube</button>`;
  }
  return `<div class="card" style="border-color:#c8a000">
    <h3><span class="tag-lib">COPA DO BRASIL</span> · ${copaStageName(cup.stage)}</h3>
    <div class="st"><span>Temporada</span><b>${cup.season}</b></div>
    <div class="st"><span>Clubes inscritos</span><b>${cup.entrants.length}</b></div>
    <div class="st"><span>Partidas concluídas</span><b>${played}</b></div>
    <div class="st"><span>Seu clube</span><b>${cup.userEliminated?'Eliminado':cup.entrants.includes(S.clubId)?'Na disputa':'Não inscrito'}</b></div>
  </div>
  <div class="card"><h3>Confrontos · ${copaStageName(cup.stage)}</h3>${rows||'<p class="hint">Sorteio da próxima fase pendente.</p>'}</div>
  ${S.agenda?`<button class="btn" onclick="go('hub')">Próximo compromisso</button>`:`
  <button class="btn" style="background:#c8a000;color:#111" onclick="simulateCopaBrasilRound();render()">⏭ Simular esta fase</button>
  <button class="btn ghost" onclick="simulateFullCopaBrasil();render()">⏩ Simular Copa inteira</button>`}
  <button class="btn ghost" onclick="go('hub')">Voltar ao clube</button>`;
}

/* ================= REGIONAIS ================= */
const REGIONAL_DEFS=[{id:'norte',name:'Copa Regional Norte',ufs:['AM','PA']},{id:'nordeste',name:'Copa Regional Nordeste',ufs:['AL','BA','CE','PE']},{id:'centro-oeste',name:'Copa Regional Centro-Oeste',ufs:['GO','MT']},{id:'sudeste',name:'Copa Regional Sudeste',ufs:['ES','MG','RJ','SP']},{id:'sul',name:'Copa Regional Sul',ufs:['PR','RS','SC']}];
function makeRegionalFixtures(ids){
 let teams=[...ids];if(teams.length%2)teams.push(null);
 const size=teams.length,fixtures=[];
 for(let round=0;round<size-1;round++){
  for(let i=0;i<size/2;i++){const left=teams[i],right=teams[size-1-i];if(!left||!right)continue;const swap=ids.length%2?(ids.indexOf(right)-ids.indexOf(left)+ids.length)%ids.length<=ids.length/2:(i===0?round%2===0:i%2===0);fixtures.push({round:round+1,h:swap?left:right,a:swap?right:left,gh:null,ga:null,played:false});}
  teams=[teams[0],teams[size-1],...teams.slice(1,size-1)];
 }
 return fixtures;
}
function regionalStandings(tournament){
 const table={};tournament.teams.forEach(id=>table[id]={id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0});
 tournament.fixtures.filter(m=>m.played).forEach(m=>{const H=table[m.h],A=table[m.a];if(!H||!A)return;H.p++;A.p++;H.gf+=m.gh;H.ga+=m.ga;A.gf+=m.ga;A.ga+=m.gh;if(m.gh>m.ga){H.w++;A.l++;H.pts+=3;}else if(m.gh<m.ga){A.w++;H.l++;A.pts+=3;}else{H.d++;A.d++;H.pts++;A.pts++;}});
 return Object.values(table).sort((x,y)=>y.pts-x.pts||((y.gf-y.ga)-(x.gf-x.ga))||y.gf-x.gf||y.w-x.w||(S.clubs[y.id].s-S.clubs[x.id].s)||S.clubs[x.id].name.localeCompare(S.clubs[y.id].name));
}
function startRegionais(){
 if(!S||!S.clubs)return null;
 if(S.regionais&&S.regionais.season===S.season&&Array.isArray(S.regionais.tournaments)&&S.regionais.tournaments.length===5)return S.regionais;
 const defs=REGIONAL_DEFS;
 const active=Object.values(S.clubs).filter(c=>c.div==="A"||c.div==="B"),assigned=new Set(),tournaments=[];
 for(const def of defs){const teams=active.filter(c=>def.ufs.includes(c.uf)).map(c=>c.id).sort((a,b)=>S.clubs[a].name.localeCompare(S.clubs[b].name));teams.forEach(id=>{if(assigned.has(id))throw new Error("Clube duplicado entre regionais: "+S.clubs[id].name);assigned.add(id);});if(teams.length<3)throw new Error("Regional com menos de três clubes: "+def.name);tournaments.push({...def,teams,fixtures:makeRegionalFixtures(teams),final:null,table:[],winner:null,stage:"groups"});}
 if(assigned.size!==active.length)throw new Error("Nem todos os clubes ativos foram alocados nos regionais ("+assigned.size+"/"+active.length+").");
 S.regionais={version:1,season:S.season,status:"scheduled",tournaments};return S.regionais;
}
function archiveRegionalSeason(regional){
 if(!S||!regional||regional.status!=="finished"||!Array.isArray(regional.tournaments)||regional.tournaments.length!==5||regional.tournaments.some(t=>!t.winner))return false;
 if(!Array.isArray(S.regionalHistory))S.regionalHistory=[];
 const record={season:Number(regional.season)||Number(S.season)||2026,tournaments:regional.tournaments.map(t=>({
  id:t.id,name:t.name,winnerId:t.winner,winnerName:S.clubs[t.winner]?.name||String(t.winner),
  final:t.final?{homeName:S.clubs[t.final.h]?.name||"",awayName:S.clubs[t.final.a]?.name||"",homeGoals:Number(t.final.gh)||0,awayGoals:Number(t.final.ga)||0,penalties:t.final.pensH===null?null:[Number(t.final.pensH)||0,Number(t.final.pensA)||0]}:null
 }))};
 const existing=S.regionalHistory.findIndex(x=>Number(x.season)===record.season);
 if(existing>=0)S.regionalHistory[existing]=record;else S.regionalHistory.push(record);
 S.regionalHistory=S.regionalHistory.slice(-12);
 return true;
}
function simulateFullRegionais(){
 if(S.agenda&&!agendaBusy&&S.agenda.index<18){
   advanceAgenda(18);
   return S.regionais;
 }
 const regional=startRegionais();if(!regional)return null;
 if(regional.status==="finished"){archiveRegionalSeason(regional);return regional;}
 for(const tournament of regional.tournaments){
  for(const match of tournament.fixtures){if(match.played)continue;const result=simulateMatch(match.h,match.a);match.gh=result.gh;match.ga=result.ga;match.played=true;}
  tournament.table=regionalStandings(tournament);
  if(!tournament.final){const finalists=tournament.table.slice(0,2);tournament.final={h:finalists[0].id,a:finalists[1].id,gh:null,ga:null,pensH:null,pensA:null,winner:null,played:false};}
  const final=tournament.final;
  if(!final.played){const result=simulateMatch(final.h,final.a);final.gh=result.gh;final.ga=result.ga;if(final.gh===final.ga){const pens=copaPenaltyShootout();final.pensH=pens.home;final.pensA=pens.away;final.winner=pens.home>pens.away?final.h:final.a;}else final.winner=final.gh>final.ga?final.h:final.a;final.played=true;}
  tournament.winner=final.winner;tournament.stage="finished";
  if(tournament.winner===S.clubId)addNews({t:"Campeão regional!",m:S.clubs[S.clubId].name+" conquistou "+tournament.name+"."});
 }
 regional.status="finished";archiveRegionalSeason(regional);return regional;
}
/* ================= BASE E REGIONAIS UI ================= */
function chooseYouthPosition(club){
 const counts={};(club?.squad||[]).forEach(p=>{counts[p.pos]=(counts[p.pos]||0)+1;});
 const gaps=POSPLAN.map(([pos,target])=>({pos,weight:Math.max(0,target-(counts[pos]||0))}));
 const needs=gaps.filter(x=>x.weight>0);
 if(!needs.length)return pick(POSPLAN.map(x=>x[0]));
 const total=needs.reduce((n,x)=>n+x.weight,0);let roll=Math.random()*total;
 for(const item of needs){roll-=item.weight;if(roll<0)return item.pos;}
 return needs[needs.length-1].pos;
}
function normalizeYouthProspect(prospect){
 if(!prospect||typeof prospect!=="object")return null;
 const current=clamp(Number(prospect.ovr)||45,40,93);
 const rawPotential=Number(prospect.potential);
 prospect.potential=Number.isFinite(rawPotential)?clamp(rawPotential,current,93):clamp(current+ri(4,14),current,93);
 const range=Array.isArray(prospect.potentialRange)?prospect.potentialRange:[];
 const lowRaw=Number(range[0]),highRaw=Number(range[1]),hasRange=Number.isFinite(lowRaw)&&Number.isFinite(highRaw);
 const low=clamp(hasRange?Math.min(lowRaw,highRaw):prospect.potential-ri(3,5),current,prospect.potential);
 const high=clamp(hasRange?Math.max(lowRaw,highRaw):prospect.potential+ri(3,5),prospect.potential,93);
 prospect.potentialRange=[low,high];
 const rate=Number(prospect.developmentRate);
 prospect.developmentRate=Number.isFinite(rate)?clamp(rate,0.7,1.35):1;
 const confidence=Number(prospect.scoutingConfidence);
 prospect.scoutingConfidence=Number.isFinite(confidence)?clamp(Math.round(confidence),35,95):60;
 return prospect;
}
function ensureYouthAcademy(){
 if(!S)return null;
 const existing=S.youthAcademy&&typeof S.youthAcademy==="object"?S.youthAcademy:{};
 const history=Array.isArray(existing.history)?existing.history.slice(-12):[];
 if(existing.season!==S.season)S.youthAcademy={season:S.season,status:"available",prospect:null,history};
 else {
  const prospect=existing.prospect&&typeof existing.prospect==="object"?normalizeYouthProspect(existing.prospect):null;
  const status=["available","revealed","promoted","dismissed"].includes(existing.status)?existing.status:"available";
  S.youthAcademy={season:S.season,status:status==="revealed"&&!prospect?"available":status,prospect:status==="revealed"?prospect:null,history};
 }
 return S.youthAcademy;
}
function revealYouthProspect(){
 const academy=ensureYouthAcademy(),club=S?.clubs?.[S.clubId];
 if(!academy||!club||academy.status!=="available")return false;
 const pos=chooseYouthPosition(club),prospect=genPlayer(club,pos);
 const youthLevel=clamp(Number(club.personality?.youth)||50,30,95);
 const coachLevel=clamp(Number(club.coach?.personality?.development)||50,30,95);
 const target=clamp(Math.round(club.s-18+(youthLevel-60)*0.12+ri(-5,4)),40,72),delta=target-prospect.ovr;
 prospect.age=ri(16,18);prospect.ovr=target;
 for(const key of ["fin","pas","def","fis","vel","tec"])prospect[key]=clamp(prospect[key]+delta,30,99);
 const potentialBonus=Math.round((youthLevel-50)*0.16+(coachLevel-50)*0.12);
 prospect.potential=clamp(target+ri(4,15)+potentialBonus,target,93);
 const uncertainty=clamp(Math.round(6-(youthLevel-50)*0.035),2,8);
 prospect.potentialRange=[Math.max(target,prospect.potential-uncertainty),Math.min(93,prospect.potential+uncertainty)];
 prospect.developmentRate=clamp(0.82+(youthLevel-50)*0.004+(coachLevel-50)*0.003+rnd(-0.07,0.07),0.7,1.35);
 prospect.scoutingConfidence=clamp(Math.round(58+(youthLevel-50)*0.45+ri(-6,6)),35,95);
 prospect.contractYears=0;prospect.youthProspect=true;
 prospect.wage=Math.max(900,Math.round(Math.pow(Math.max(target-40,3),2)*90));
 prospect.value=Math.round(Math.pow(Math.max(target-40,3),2.35)*850);
 academy.prospect=prospect;academy.status="revealed";save();render();return prospect;
}
function promoteYouthProspect(){
 const academy=ensureYouthAcademy(),club=S?.clubs?.[S.clubId],p=academy?.prospect;
 if(!p||academy.status!=="revealed"||!club)return false;
 if(club.squad.length>=30){alert("Elenco cheio. Libere espaço antes de promover.");return false;}
 p.contractYears=3;p.youthProspect=false;p.morale=70;p.fatigue=0;p.injured=false;
 club.squad.push(p);
 academy.history.push({season:S.season,name:p.name,age:p.age,pos:p.pos,ovr:p.ovr,potential:p.potential,id:p.id,result:"promoted",clubId:club.id});
 academy.history=academy.history.slice(-12);academy.prospect=null;academy.status="promoted";
 addNews({t:"Jovem promovido",m:p.name+", "+p.age+" anos, subiu da base para o elenco principal."});
 save();render();return true;
}
function dismissYouthProspect(){
 const academy=ensureYouthAcademy(),p=academy?.prospect;
 if(!p||academy.status!=="revealed")return false;
 academy.history.push({season:S.season,name:p.name,age:p.age,pos:p.pos,ovr:p.ovr,potential:p.potential,id:p.id,result:"dismissed",clubId:S.clubId});
 academy.history=academy.history.slice(-12);academy.prospect=null;academy.status="dismissed";
 save();render();return true;
}
function scrAcademy(){
 const academy=ensureYouthAcademy(),club=S.clubs[S.clubId],p=academy.prospect;
 const actions=academy.status==="available"?`
  <p class="hint">Uma vez por temporada, seu clube revela um jovem talento. Veja o jogador e decida se ele entra no elenco.</p>
  <button class="btn green" onclick="revealYouthProspect()">🌱 Revelar promessa da temporada</button>`:
  academy.status==="revealed"?`
  <div class="p">
    <div class="pos ${p.pos}">${p.pos}</div><div class="inf">
      <div class="pn">${esc(p.name)}</div><div class="ps">${p.age} anos · ${esc(club.name)}</div>
      <div class="ps">Nível inicial: ${p.ovr} · Valor: ${fmtM(p.value)}</div>
      <div class="ps">Potencial estimado: ${p.potentialRange?.[0]??p.ovr}–${p.potentialRange?.[1]??p.potential} OVR · Confiança ${p.scoutingConfidence??60}%</div>
      <div class="ps">Posição priorizada conforme as necessidades do elenco</div>
      <div class="ps">Finalização ${p.fin} · Passe ${p.pas} · Defesa ${p.def}</div>
      <div class="ps">Físico ${p.fis} · Velocidade ${p.vel} · Técnica ${p.tec}</div>
    </div><div class="ovr ${ovrCls(p.ovr)}">${p.ovr}</div>
  </div>
  <button class="btn green" onclick="promoteYouthProspect()">⬆ Promover ao elenco</button>
  <button class="btn ghost" onclick="dismissYouthProspect()">Dispensar</button>`:
  `<p class="hint">${academy.status==="promoted"?"Promessa promovida. A próxima oportunidade chega na temporada seguinte.":"Promessa dispensada. A próxima oportunidade chega na temporada seguinte."}</p>`;
 return `<div class="card"><h3>Base de jovens · ${club.name}</h3>
  <div class="st"><span>Temporada</span><b>${S.season}</b></div>
  <div class="st"><span>Oportunidade anual</span><b>${academy.status==="available"?"Disponível":academy.status==="revealed"?"Jovem revelado":"Concluída"}</b></div>${actions}</div>
  ${academy.history.length?`<div class="card"><h3>Últimos jovens</h3>${academy.history.slice().reverse().map(x=>`<div class="st"><span>${x.season} · ${esc(x.name)} · ${x.age}a · ${x.ovr}</span><b>${x.result==="promoted"?"Promovido":"Dispensado"}</b></div>`).join("")}</div>`:""}
  <button class="btn ghost" onclick="go('hub')">Voltar ao clube</button>`;
}
function scrRegionais(){
 const regional=startRegionais(),done=regional.tournaments.filter(t=>t.stage==="finished").length;
 return `<div class="card"><h3>Campeonatos regionais</h3>
  <p class="hint">Formato simplificado por macro-região, definido pelas UFs dos 40 clubes brasileiros do jogo. Cada grupo tem pontos corridos em turno único e final entre os dois primeiros. Empate na final vai para os pênaltis.</p>
  <div class="st"><span>Temporada</span><b>${regional.season}</b></div>
  <div class="st"><span>Competições concluídas</span><b>${done}/5</b></div>
  <div class="st"><span>Partidas previstas</span><b>218</b></div></div>
  ${regional.tournaments.map(t=>{
    const table=t.table.length?t.table:regionalStandings(t);
    const played=t.fixtures.filter(m=>m.played).length+(t.final?.played?1:0);
    return `<div class="card"><h3>${esc(t.name)}</h3>
      <div class="st"><span>Clubes</span><b>${t.teams.length}</b></div>
      <div class="st"><span>Partidas</span><b>${played}/${t.fixtures.length+1}</b></div>
      ${t.winner?`<div class="st"><span>Campeão</span><b>🏆 ${esc(S.clubs[t.winner].name)}</b></div>`:""}
      <div style="overflow-x:auto"><table><tr><th>#</th><th class="t">Clube</th><th>P</th><th>J</th></tr>
      ${table.slice(0,5).map((x,i)=>`<tr class="${x.id===S.clubId?'me':''}"><td>${i+1}</td><td class="t">${esc(S.clubs[x.id].name)}</td><td><b>${x.pts}</b></td><td>${x.p}</td></tr>`).join("")}
      </table></div>
      ${t.final?.played?`<div class="st"><span>Final</span><b>${esc(S.clubs[t.final.h].name)} ${t.final.gh}-${t.final.ga} ${esc(S.clubs[t.final.a].name)}${t.final.pensH!==null?` (pên. ${t.final.pensH}-${t.final.pensA})`:""}</b></div>`:""}
    </div>`;
  }).join("")}
  ${regional.status==="finished"?'<p class="hint">Todos os campeões regionais estão definidos nesta temporada.</p>':'<button class="btn green" onclick="simulateFullRegionais();save();render()">⏩ Simular todos os regionais</button>'}
  ${(S.regionalHistory||[]).length?`<div class="card"><h3>Histórico de campeões regionais</h3>${S.regionalHistory.slice().reverse().map(r=>`<div style="padding:8px 0;border-bottom:1px solid #202d3d"><b>Temporada ${r.season}</b>${r.tournaments.map(t=>`<div class="st"><span>${esc(t.name)}</span><b>🏆 ${esc(t.winnerName)}</b></div>`).join("")}</div>`).join("")}</div>`:""}
  <button class="btn ghost" onclick="go('hub')">Voltar ao clube</button>`;
}
/* ================= LIBERTADORES ================= */
function startLibertadores(){
  const stA=standings('A');
  const qualA=stA.slice(0,16).map(x=>x.id);
  const saIds=Object.keys(S.clubs).filter(k=>S.clubs[k].div==='SA').slice(0,16);
  const teams=[...qualA,...saIds];
  teams.sort(()=>Math.random()-0.5);
  const groups=[];
  for(let g=0;g<8;g++) groups.push({id:g,teams:teams.slice(g*4,g*4+4),matches:[]});
  for(const grp of groups){
    for(let i=0;i<grp.teams.length;i++){
      for(let j=i+1;j<grp.teams.length;j++){
        grp.matches.push({h:grp.teams[i],a:grp.teams[j],gh:null,ga:null,played:false});
        grp.matches.push({h:grp.teams[j],a:grp.teams[i],gh:null,ga:null,played:false});
      }
    }
  }
  S.libertadores={stage:'groups',groups,knockout:[],knockoutRound:null,winner:null,
    userEliminated:!qualA.includes(S.clubId)};
  save();
}
function libStandings(grp){
  const t={};
  grp.teams.forEach(id=>t[id]={id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0});
  grp.matches.filter(m=>m.played).forEach(m=>{
    const H=t[m.h],A=t[m.a];if(!H||!A)return;
    H.p++;A.p++;H.gf+=m.gh;H.ga+=m.ga;A.gf+=m.ga;A.ga+=m.gh;
    if(m.gh>m.ga){H.w++;A.l++;H.pts+=3;}
    else if(m.gh<m.ga){A.w++;H.l++;A.pts+=3;}
    else{H.d++;A.d++;H.pts++;A.pts++;}
  });
  return Object.values(t).sort((x,y)=>y.pts-x.pts||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf);
}
const nextLibMatch=()=>{
  if(!S.libertadores||S.libertadores.stage!=='groups') return null;
  for(const grp of S.libertadores.groups){
    const m=grp.matches.find(m=>!m.played&&(m.h===S.clubId||m.a===S.clubId));
    if(m) return {match:m,group:grp};
  }
  return null;
};
function playLibGroupRound(){
  for(const grp of S.libertadores.groups){
    for(const m of grp.matches){
      if(m.played) continue;
      if(m.h===S.clubId||m.a===S.clubId) continue;
      const r=simulateMatch(m.h,m.a);m.gh=r.gh;m.ga=r.ga;m.played=true;
    }
  }
  if(S.libertadores.groups.every(g=>g.matches.every(m=>m.played))) advanceLibKnockout();
  save();
}
function advanceLibKnockout(){
  const firsts=[],seconds=[];
  for(const grp of S.libertadores.groups){
    const st=libStandings(grp);
    if(st[0]) firsts.push(st[0].id);
    if(st[1]) seconds.push(st[1].id);
  }
  const pairs=[];
  for(let i=0;i<8;i++) pairs.push({h:firsts[i],a:seconds[(i+1)%8],gh:null,ga:null,played:false});
  S.libertadores.knockout=pairs;
  S.libertadores.stage='knockout';
  S.libertadores.knockoutRound='R16';
}
const nextLibKnockoutMatch=()=>{
  if(!S.libertadores||S.libertadores.stage!=='knockout') return null;
  return S.libertadores.knockout.find(m=>!m.played&&(m.h===S.clubId||m.a===S.clubId))||null;
};
function playLibKnockoutRound(){
  const round=S.libertadores.knockoutRound;
  const um=S.libertadores.knockout.filter(m=>!m.played&&(m.h===S.clubId||m.a===S.clubId));
  for(const m of um){const r=simulateMatch(m.h,m.a);m.gh=r.gh;m.ga=r.ga;m.played=true;}
  for(const m of S.libertadores.knockout){
    if(m.played) continue;
    if(m.h===S.clubId||m.a===S.clubId) continue;
    const r=simulateMatch(m.h,m.a);m.gh=r.gh;m.ga=r.ga;m.played=true;
  }
  const winners=S.libertadores.knockout.map(resolveLibertadoresMatchWinner);
  const next={R16:'QF',QF:'SF',SF:'F',F:null}[round];
  if(!next){
    S.libertadores.winner=winners[0];S.libertadores.stage='finished';
    addNews({t:'Libertadores: campeão!',m:`${S.clubs[winners[0]].name} conquista a Glória Eterna.`});
    save();return;
  }
  const newPairs=[];
  for(let i=0;i<winners.length;i+=2) newPairs.push({h:winners[i],a:winners[i+1],gh:null,ga:null,played:false});
  S.libertadores.knockout=newPairs;S.libertadores.knockoutRound=next;
  save();
}
function simulateFullLibertadores(){
  if(!S.libertadores) return;
  for(const grp of S.libertadores.groups){
    for(const m of grp.matches){
      if(m.played) continue;
      const r=simulateMatch(m.h,m.a);m.gh=r.gh;m.ga=r.ga;m.played=true;
    }
  }
  advanceLibKnockout();
  let safety=0;
  while(S.libertadores.stage==='knockout'&&safety<10){
    safety++;
    for(const m of S.libertadores.knockout){
      if(m.played) continue;
      const r=simulateMatch(m.h,m.a);m.gh=r.gh;m.ga=r.ga;m.played=true;
    }
    const round=S.libertadores.knockoutRound;
    const winners=S.libertadores.knockout.map(m=>m.gh>=m.ga?m.h:m.a);
    const next={R16:'QF',QF:'SF',SF:'F',F:null}[round];
    if(!next){
      S.libertadores.winner=winners[0];S.libertadores.stage='finished';
      addNews({t:'Libertadores: campeão!',m:`${S.clubs[winners[0]].name} campeão.`});
      break;
    }
    const newPairs=[];
    for(let i=0;i<winners.length;i+=2) newPairs.push({h:winners[i],a:winners[i+1],gh:null,ga:null,played:false});
    S.libertadores.knockout=newPairs;S.libertadores.knockoutRound=next;
  }
}

/* ================= BOARD / UTILS ================= */
function updateBoardAfter(r){
  const home=r.h===S.clubId;
  const gf=home?r.gh:r.ga,gc=home?r.ga:r.gh;
  const diff=gf-gc;
  const opp=S.clubs[home?r.a:r.h].s,me=S.clubs[S.clubId].s;
  let d;
  if(diff>0) d=3+Math.round((opp-me)/10);
  else if(diff===0) d=0;
  else d=-4+Math.round((me-opp)/15);
  S.boardConfidence=clamp(S.boardConfidence+d,0,100);
  if(S.boardConfidence<=15) S.fired=true;
}
function standings(comp){
  const fx=comp==='A'?S.fixturesA:comp==='B'?S.fixturesB:null;
  if(!fx) return [];
  const ids=Object.keys(S.clubs).filter(k=>S.clubs[k].div===comp);
  const t={};
  ids.forEach(id=>t[id]={id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0});
  fx.filter(m=>m.played).forEach(m=>{
    const H=t[m.h],A=t[m.a];if(!H||!A)return;
    H.p++;A.p++;H.gf+=m.gh;H.ga+=m.ga;A.gf+=m.ga;A.ga+=m.gh;
    if(m.gh>m.ga){H.w++;A.l++;H.pts+=3;}
    else if(m.gh<m.ga){A.w++;H.l++;A.pts+=3;}
    else{H.d++;A.d++;H.pts++;A.pts++;}
  });
  return Object.values(t).sort((x,y)=>y.pts-x.pts||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf||S.clubs[x.id].name.localeCompare(S.clubs[y.id].name));
}
// Offsets are civil days from the first Sunday of January.
function seasonSlots(){
  const slots=[];
  const twiceWeekly=i=>7*Math.floor(i/2)+(i%2)*3;
  for(let i=0;i<18;i++)slots.push({kind:'regional',round:i+1,day:twiceWeekly(i)});
  let day=63;
  const cupWeeks=[5,11,17,23,29,35];
  const shortWeeks=[3,9,15,21,27,33];
  for(let round=1;round<=38;round++){
    slots.push({kind:'league',round,day});
    if(cupWeeks.includes(round))slots.push({kind:'cup',round:cupWeeks.indexOf(round)+1,day:day+3});
    day+=shortWeeks.includes(round)?3:shortWeeks.includes(round-1)?4:7;
  }
  const last=slots.at(-1).day;
  for(let i=1;i<=10;i++)slots.push({kind:'lib',round:i,day:last+twiceWeekly(i)});
  return slots;
}
const SEASON_SLOTS=seasonSlots();
function openingDay(year){
  const first=new Date(year,0,1,12);
  return new Date(year,0,1+(7-first.getDay())%7,12).getTime();
}
function agendaDate(slot){
  const date=new Date(S.agenda.start);
  date.setDate(date.getDate()+slot.day);
  return date;
}
function agendaLabel(slot){
  const r=slot.round;
  if(slot.kind==='league')return 'Série '+S.clubs[S.clubId].div+' · Rodada '+r;
  if(slot.kind==='regional')return 'Regional · '+(r===18?'Final':'Rodada '+r);
  if(slot.kind==='cup')return 'Copa do Brasil · '+copaStageName(['preliminary','R32','R16','QF','SF','F'][r-1]);
  return 'Libertadores · '+(r<=6?'Grupos '+r:['Oitavas','Quartas','Semifinal','Final'][r-7]);
}
function agendaCaption(slot){
  return agendaDate(slot).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})+' · '+agendaLabel(slot);
}
function dayFixtures(slot){
  const r=slot.round;
  if(slot.kind==='league')return [...S.fixturesA,...S.fixturesB].filter(m=>m.r===r-1);
  if(slot.kind==='regional')return S.regionais.tournaments.flatMap(t=>r===18?[t.final]:t.fixtures.filter(m=>m.round===r));
  if(slot.kind==='cup')return S.copaBrasil.fixtures;
  if(r>6)return S.libertadores.knockout;
  return S.libertadores.groups.flatMap(g=>g.matches.filter(m=>m.r===r-1));
}
const involvesManager=m=>m.h===S.clubId||m.a===S.clubId;
function prepareDate(slot){
  S.day=agendaDate(slot).getTime();
  processMonthlyFinances(S.day);
  if(slot.kind==='cup')startCopaBrasil();
  if(slot.kind==='lib'&&slot.round===1){
    startLibertadores();
    for(const group of S.libertadores.groups)group.matches=makeFixtures(group.teams);
  }
  if(slot.kind==='regional'&&slot.round===18){
    for(const t of S.regionais.tournaments){
      t.table=regionalStandings(t);
      t.final={h:t.table[0].id,a:t.table[1].id,played:false,pensH:null,pensA:null};
    }
  }
  // The squad screen and the match engine use the same pre-match condition.
  const previous=S.clubs[S.clubId].lastMatchDay;
  S.agenda.interval=previous==null?null:slot.day-previous;
  for(const match of dayFixtures(slot)){
    if(match.played)continue;
    recoverClubForMatch(S.clubs[match.h],slot.day);
    recoverClubForMatch(S.clubs[match.a],slot.day);
  }
}
function completeDate(slot){
  const matches=dayFixtures(slot);
  const knockout=slot.kind==='cup'||(slot.kind==='lib'&&slot.round>6)||(slot.kind==='regional'&&slot.round===18);
  for(const m of matches){
    if(!m.played){
      const result=simulateMatch(m.h,m.a,slot.day);
      Object.assign(m,{gh:result.gh,ga:result.ga,played:true});
      if(involvesManager(m))S.lastMatch=result;
    }
    checkOverload(S.clubs[m.h],slot.day);
    checkOverload(S.clubs[m.a],slot.day);
    if(knockout)resolveLibertadoresMatchWinner(m);
    if(involvesManager(m)){
      S.agenda.results.push({...m,index:S.agenda.index});
      if(m.pensH!=null)Object.assign(S.lastMatch,{pensH:m.pensH,pensA:m.pensA});
      if(slot.kind==='league')updateBoardAfter(m);
    }
  }
  if(slot.kind==='league'){
    S.roundA=S.roundB=slot.round;
    if(slot.round===10)openTransferWindow('mid');
    if(slot.round===35)openTransferWindow('end');
    if(slot.round===38)closeTransferWindow();
  }
  if(slot.kind==='regional'&&slot.round===18)simulateFullRegionais();
  if(slot.kind==='cup')advanceCopaBrasil();
  if(slot.kind==='lib'){
    if(slot.round===6)advanceLibKnockout();
    if(slot.round>6)playLibKnockoutRound();
  }
  S.agenda.index++;
}
function advanceAgenda(stopIndex){
  // Keep intermediate draws and phase transitions out of persistent storage.
  agendaBusy=true;
  try{
    while(!S.fired&&S.agenda.index<SEASON_SLOTS.length){
      const slot=SEASON_SLOTS[S.agenda.index];
      if(S.agenda.prepared!==S.agenda.index){
        prepareDate(slot);
        S.agenda.prepared=S.agenda.index;
      }
      if(S.agenda.index>=stopIndex&&dayFixtures(slot).some(m=>!m.played&&involvesManager(m)))break;
      completeDate(slot);
    }
  }finally{
    agendaBusy=false;
  }
}
function startAgenda(){
  S.agenda={start:openingDay(S.season),index:0,results:[]};
  advanceAgenda(0);
}
function simulateDate(){
  if(!S?.agenda||agendaBusy||LV||S.fired||!nextUserMatch())return;
  advanceAgenda(S.agenda.index+1);
  save();
  render();
  if(typeof window!=='undefined')window?.scrollTo?.(0,0);
}
function agendaRows(limit){
  const rows=[];
  const me=S.clubId;
  const cupRound=(S.copaBrasil?.rounds.length??0)+1;
  for(const [index,slot] of SEASON_SLOTS.entries()){
    if(index<S.agenda.index)continue;
    let match;
    if(slot.kind==='league'||slot.kind==='regional'||index===S.agenda.index){
      match=dayFixtures(slot).find(m=>m&&involvesManager(m));
      if(!match&&(slot.kind==='league'||slot.kind==='regional'&&slot.round<18))continue;
    }
    if(slot.kind==='cup'&&S.copaBrasil?.userEliminated)continue;
    if(slot.kind==='cup'&&S.copaBrasil&&slot.round===cupRound){
      match=S.copaBrasil.fixtures.find(involvesManager);
    }
    if(slot.kind==='cup'&&slot.round===1&&S.copaBrasil?.byeTeams.includes(me))continue;
    if(slot.kind==='lib'&&S.clubs[me].div!=='A')continue;
    if(slot.kind==='lib'&&S.libertadores){
      if(slot.round<=6)match=dayFixtures(slot).find(involvesManager);
      if(S.libertadores.stage==='knockout'&&!S.libertadores.knockout.some(involvesManager))continue;
      if(S.libertadores.stage==='groups'&&!S.libertadores.groups.some(g=>g.teams.includes(me)))continue;
    }
    rows.push({index,match});
    if(rows.length===limit)break;
  }
  return rows;
}
function agendaList(limit=Infinity,skipCurrent=false){
  const rows=agendaRows(limit+(skipCurrent?1:0));
  if(skipCurrent&&rows[0]?.index===S.agenda.index)rows.shift();
  if(rows.length>limit)rows.length=limit;
  if(limit===Infinity)for(const m of S.agenda.results)rows.push({index:m.index,match:m});
  if(skipCurrent&&!rows.length)return '<p class="hint">Sem outros jogos previstos.</p>';
  return rows.map(({index,match})=>{
    const slot=SEASON_SLOTS[index];
    let opponent='Depende da classificação ou do sorteio',score='';
    if(match){
      const home=match.h===S.clubId;
      opponent=(home?'Casa · ':'Fora · ')+esc(S.clubs[home?match.a:match.h].name);
      if(match.played){
        score=match.gh+' × '+match.ga;
        if(match.pensH!=null)score+=' (pên. '+match.pensH+' × '+match.pensA+')';
        opponent=esc(S.clubs[match.h].name)+' × '+esc(S.clubs[match.a].name);
      }
    }
    return '<div class="p"><div class="inf"><div class="ps">'+agendaCaption(slot)+'</div><div class="pn">'+opponent+'</div></div><b>'+score+'</b></div>';
  }).join('')||'<p class="hint">Temporada encerrada.</p>';
}

const nextUserMatch=()=>{
  if(S.agenda){
    const slot=SEASON_SLOTS[S.agenda.index];
    return slot?dayFixtures(slot).find(m=>!m.played&&involvesManager(m)):null;
  }
  const fixtures=S.clubs[S.clubId]?.div==='B'?S.fixturesB:S.fixturesA;return fixtures.find(m=>!m.played&&(m.h===S.clubId||m.a===S.clubId))||null;
};

/* ================= HELPERS ================= */
function badge(id,sm,lg){const c=S.clubs[id];
  return `<div class="badge ${sm?'sm':''} ${lg?'lg':''}" style="--c1:${c.c1};--c2:${c.c2}">${esc(c.abbr)}</div>`;}
function fmtM(v){if(Math.abs(v)>=1e9)return 'R$ '+(v/1e9).toFixed(2).replace('.',',')+' bi';if(Math.abs(v)>=1e6)return 'R$ '+(v/1e6).toFixed(1).replace('.',',')+' mi';return fmtCash(v);}
const ovrCls=o=>o>=85?'o85':o>=75?'o75':o>=65?'o65':'o00';
const dateStr=()=>new Date(S.day).toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'});

/* ================= SIMULAR TEMPORADA ================= */
function simulateSeason(){
  if(!S) return;
  if(S.agenda){
    if(!confirm('Simular o restante da temporada, incluindo as copas?'))return;
    advanceAgenda(SEASON_SLOTS.length);
    save();
    UI.screen='hub';
    render();
    return;
  }
  if(!confirm(`Simular toda a ${S.clubs[S.clubId].div==='B'?'Série B':'Série A'}?`)) return;
  let safety=0;
  while(nextUserMatch()&&safety<50){
    safety++;
    const nm=nextUserMatch();
    const r=simulateMatch(nm.h,nm.a);
    nm.gh=r.gh;nm.ga=r.ga;nm.played=true;
    const R=nm.r;
    S.fixturesA.filter(m=>m.r===R&&!m.played).forEach(m=>{
      const rr=simulateMatch(m.h,m.a);m.gh=rr.gh;m.ga=rr.ga;m.played=true;});
    S.fixturesB.filter(m=>m.r===R&&!m.played).forEach(m=>{
      const rr=simulateMatch(m.h,m.a);m.gh=rr.gh;m.ga=rr.ga;m.played=true;});
    if(S.clubs[S.clubId].div==='B')S.roundB=R+1;else S.roundA=R+1;
    S.day+=7*86400000;processMonthlyFinances(S.day);
    updateBoardAfter(r);
    if(R+1===10&&!S.transferWindow)openTransferWindow('mid');
    if(R+1===35&&S.transferWindow!=='end')openTransferWindow('end');
    if(R+1===38)closeTransferWindow();
    if(S.fired) break;
  }
  if(!S.fired){
    if(!S.regionais||S.regionais.season!==S.season)startRegionais();
    simulateFullRegionais();
  }
  if(!S.fired){
    if(!S.copaBrasil)startCopaBrasil();
    if(S.copaBrasil&&S.copaBrasil.stage!=='finished')simulateFullCopaBrasil();
  }
  if(!S.fired&&!S.libertadores&&S.clubs[S.clubId].div==='A'){
    const st=standings('A');
    const pos=st.findIndex(x=>x.id===S.clubId)+1;
    if(pos<=16){startLibertadores();simulateFullLibertadores();}
  }
  save();UI.screen='hub';render();
}

/* ================= NOVA TEMPORADA ================= */

/* ================= CONTRATOS E MERCADO LIVRE ================= */
function ensurePlayerContract(p){
  if(!Number.isFinite(Number(p.contractYears)))p.contractYears=ri(1,3);
  p.contractYears=Math.max(0,Number(p.contractYears));
  return p;
}
function addFreeAgent(p,clubName){
  ensurePlayerContract(p);ensurePlayerBehavior(p);clearPlayerTransferRequest(p);
  p.contractYears=0;delete p.signingBonus;delete p.releaseClause;
  S.freeAgents=S.freeAgents||[];
  if(!S.freeAgents.some(x=>x.id===p.id)){
    S.freeAgents.push(p);
    addNews({t:'Jogador livre',m:`${p.name} deixou ${clubName} e está disponível no mercado.`});
  }
}
function processContractYear(){
  S.freeAgents=S.freeAgents||[];
  for(const club of Object.values(S.clubs)){
    const leaving=[];
    for(const p of club.squad){
      ensurePlayerContract(p);
      p.contractYears--;
      if(p.contractYears<=0)leaving.push(p);
    }
    leaving.forEach(p=>{
      club.squad=club.squad.filter(x=>x.id!==p.id);
      addFreeAgent(p,club.name);
    });
  }
  // Mercado livre não cresce indefinidamente.
  S.freeAgents.sort((a,b)=>b.ovr-a.ovr);
  if(S.freeAgents.length>80)S.freeAgents=S.freeAgents.slice(0,80);
}
function signFreeAgent(idx){
  const p=S.freeAgents[idx],me=S.clubs[S.clubId];
  if(!p)return;
  if(me.finance.transferBanMonths>0)return alert('Transfer Ban ativo. Não é possível registrar jogadores.');
  if(me.squad.length>=30)return alert('Elenco cheio. Libere espaço antes de contratar.');
  negotiateContract(p,idx);
}
function renewPlayerContract(playerId){
  const p=S.clubs[S.clubId].squad.find(x=>x.id===playerId);
  if(!p)return;
  if(playerLoan(playerId))return alert('Exerça a opção de compra antes de renovar.');
  negotiateContract(p);
}
function negotiateContract(p,freeIndex){
  const me=S.clubs[S.clubId],free=freeIndex!==undefined;
  const read=(label,initial,min,max=1e12)=>{
    const raw=prompt(p.name+' · '+label,String(initial));
    if(raw===null)return null;
    const n=Number(raw);
    if(!/^\d+$/.test(raw.trim())||n<min||n>max){
      alert('Informe um inteiro de '+min+' a '+max+' sem separadores.');
      return null;
    }
    return n;
  };
  const years=read('Duração total em temporadas (1 a 4)',2,1,4);
  if(years===null)return;
  const wage=read('Salário mensal em reais (atual '+offerPrice(p.wage)+')',Math.max(1,Math.round(p.wage*(free?1:1.12))),1);
  if(wage===null)return;
  const bonus=read('Luvas à vista em reais (0 para dispensar)',0,0);
  if(bonus===null)return;
  const clause=read('Multa rescisória em reais (teto das novas ofertas, 0 para remover)',p.releaseClause||0,0);
  if(clause===null)return;
  const delta=wage-(free?0:p.wage);
  // 12 meses e dois de reserva, incluindo o custo operacional ligado à folha.
  const impact=delta*14*1.12+bonus;
  const projection=financeProjection(me);
  if(bonus>me.money&&bonus>0)return alert('Caixa insuficiente para as luvas.');
  if(impact>Math.max(0,projection.buffer)+0.00001)return alert('Custo acima da margem anual com reserva.');
  const summary=[
    (free?'Contratar ':'Renovar com ')+p.name+' por '+years+' temporada(s)?',
    'Salário mensal: '+offerPrice(wage)+' · Variação da folha: '+offerPrice(delta),
    'Luvas agora: '+offerPrice(bonus)+' · Caixa após: '+offerPrice(Math.round(me.money-bonus)),
    'Salários e luvas no contrato: '+offerPrice(wage*12*years+bonus),
    'Margem anual após reserva: '+offerPrice(Math.round(projection.buffer-impact)),
    'Multa: '+(clause?offerPrice(clause):'sem multa')
  ];
  if(!confirm(summary.join('\n')))return;
  Object.assign(p,{contractYears:years,wage,signingBonus:bonus,releaseClause:clause});
  me.money-=bonus;
  if(free){me.squad.push(p);S.freeAgents.splice(freeIndex,1);}
  addNews({t:free?'Contratação de jogador livre':'Contrato renovado',m:p.name+' · '+years+' temporada(s) · Luvas de '+offerPrice(bonus)});
  save();render();
}
function renderFreeAgents(){
  const list=(S.freeAgents||[]).slice().sort((a,b)=>b.ovr-a.ovr);
  if(!list.length)return `<div class="card"><p class="hint">Nenhum jogador livre disponível neste momento. Os atletas sem contrato entram aqui ao fim da temporada.</p></div>`;
  return `<div class="card"><h3>Jogadores livres (${list.length})</h3>${list.slice(0,40).map(p=>{
    const idx=S.freeAgents.findIndex(x=>x.id===p.id);
    return `<div class="off"><div class="pos ${p.pos}">${p.pos}</div><div class="inf"><div class="pn">${esc(p.name)} <span class="ovr ${ovrCls(p.ovr)}" style="font-size:12px">${p.ovr}</span></div><div class="ps">${p.age} anos · ${fmtM(p.wage)}/mês · ${fmtM(p.value)} estimados</div></div><button class="btn sm2" style="margin:0;width:auto" onclick="signFreeAgent(${idx})">Contratar</button></div>`;
  }).join('')}</div>`;
}
function renderContracts(){
  const me=S.clubs[S.clubId];
  const players=me.squad.slice().sort((a,b)=>(a.contractYears||0)-(b.contractYears||0));
  const borrowed=players.filter(p=>playerLoan(p.id)).map(p=>{
    const loan=playerLoan(p.id);
    return `<div class="card"><h3>${esc(p.name)} · Empréstimo</h3>
      <p class="hint">Retorno ao ${esc(S.clubs[loan.owner].name)} no fim da temporada. Sua parcela mensal é ${fmtCash(p.wage-loan.ownerWage)} (50%).</p>
      <button class="btn" onclick="buyLoanedPlayer(${p.id})">Comprar por ${fmtM(loan.price)}</button></div>`;
  }).join('');
  return `${borrowed}<div class="card"><h3>Contratos do elenco</h3><p class="hint">A duração é contada em temporadas. Contratos vencidos liberam o jogador ao fim da temporada.</p>${players.filter(p=>!playerLoan(p.id)).map(p=>`<div class="off"><div class="pos ${p.pos}">${p.pos}</div><div class="inf"><div class="pn">${esc(p.name)} · ${p.ovr} OVR</div><div class="ps">${p.contractYears||0} temporada(s) restantes · ${offerPrice(p.wage)}/mês${p.releaseClause?` · Multa ${offerPrice(p.releaseClause)}`:""}${p.signingBonus?` · Luvas pagas ${offerPrice(p.signingBonus)}`:""}</div></div><button class="btn sm2 ghost" style="margin:0;width:auto" onclick="renewPlayerContract(${p.id})">Renovar</button></div>`).join('')}</div>`;
}

function recordClubSeasonHistory(tableA,tableB){
  if(!S||!S.clubs)return;
  const tables={A:tableA||[],B:tableB||[]};
  const rows={A:new Map(tables.A.map((x,i)=>[x.id,{...x,position:i+1}])),B:new Map(tables.B.map((x,i)=>[x.id,{...x,position:i+1}]))};
  for(const club of Object.values(S.clubs)){
    if(!['A','B'].includes(club.div))continue;
    ensureClubIdentity(club);
    const memory=club.memory;
    if(memory.lastRecordedSeason===S.season)continue;
    const row=rows[club.div].get(club.id);
    if(!row)continue;
    const project=club.project;
    const objectiveMet=row.position>=project.targetMin&&row.position<=project.targetMax;
    const expected=clamp(Math.round(21-(club.s-45)*0.34),2,19);
    const gap=row.position-expected;
    const coach=ensureCoachProfile(club.coach);
    const entry={season:S.season,division:club.div,position:row.position,points:row.pts,
      goalDifference:row.gf-row.ga,expectedPosition:expected,coachName:coach.name,
      coachProfile:coach.personality?.label||'Equilibrado',projectId:project.id,projectLabel:project.label,objectiveMet};
    memory.history.push(entry);if(memory.history.length>8)memory.history.shift();
    memory.lastPosition=row.position;memory.lastDivision=club.div;memory.lastSeason=S.season;
    memory.bestPosition=memory.bestPosition?Math.min(memory.bestPosition,row.position):row.position;
    memory.lastRecordedSeason=S.season;
    memory.consecutiveObjectiveMisses=objectiveMet?0:memory.consecutiveObjectiveMisses+1;
    memory.boardTrust=clamp(memory.boardTrust+(objectiveMet?5:(gap>=6?-9:-4))+(gap<=-3?2:0),0,100);
    if(club.div==='B'&&row.position<=4)memory.promotions++;
    if(club.div==='A'&&row.position>=17)memory.relegations++;
    project.seasonsEvaluated++;
    if(objectiveMet)project.successes++;else project.misses++;
    if(coach.lastEvaluatedSeason!==S.season){
      coach.seasonRecords.push({season:S.season,division:club.div,position:row.position,points:row.pts,
        expectedPosition:expected,objectiveMet,projectId:project.id});
      if(coach.seasonRecords.length>6)coach.seasonRecords.shift();
      const reputationDelta=gap<=-4?5:gap<=-1?3:gap<=2?1:gap>=7?-5:-2;
      coach.reputation=clamp(coach.reputation+reputationDelta,20,98);
      coach.seasonsAtClub++;
      if(club.id!==S.clubId)coach.contractYears=Math.max(0,coach.contractYears-1);
      coach.lastEvaluatedSeason=S.season;
    }
    if(club.id===S.clubId&&S.manager)S.manager.reputation=coach.reputation;
    if(S.season>=Number(project.reviewSeason||Infinity))club.project=createClubProject(club,S.season+1);
  }
}
function processAICoachMarket(tableA,tableB){
  if(!S||!S.clubs)return;
  const positions={};
  (tableA||[]).forEach((x,i)=>positions[x.id]=i+1);
  (tableB||[]).forEach((x,i)=>positions[x.id]=i+1);
  for(const club of Object.values(S.clubs)){
    if(club.id===S.clubId||!['A','B'].includes(club.div))continue;
    ensureClubIdentity(club);
    const coach=ensureCoachProfile(club.coach);
    const position=positions[club.id]||20;
    const expected=clamp(Math.round(21-(club.s-45)*0.34),2,19);
    const underperformance=position-expected;
    const patience=club.personality.patience;
    const pressure=club.personality.ambition;
    const trust=club.memory.boardTrust;
    const misses=club.memory.consecutiveObjectiveMisses;
    const contract=coach.contractYears;
    const dismiss=underperformance>=6&&pressure>=74&&patience<=56&&trust<=48 ||
      misses>=2&&pressure>=68&&patience<=62&&trust<=42 ||
      underperformance>=9&&coach.reputation<=48;
    if(dismiss||contract<=0){
      const pool=Array.from({length:24},()=>generateCoach(club,ri(2,4)));
      pool.sort((a,b)=>{
        const scoreA=coachClubFit(a,club)+(a.reputation/100)*0.18;
        const scoreB=coachClubFit(b,club)+(b.reputation/100)*0.18;
        return scoreB-scoreA;
      });
      const hired=pool[0];
      club.coach=hired;
      club.memory.coachChanges++;
      if(FORMATIONS_POS[hired.preferredFormation])club.formation=hired.preferredFormation;
      club.mentality=clamp((hired.personality.risk-50)/100,-0.45,0.55);
      addNews({t:dismiss?'Treinador demitido':'Novo treinador',m:`${club.name} ${dismiss?'encerrou o trabalho de':'não renovou com'} ${coach.name}. ${hired.name} assume com a filosofia ${hired.philosophy.toLowerCase()} e preferência por ${hired.preferredFormation}.`});
    }
  }
}

function rolloverYouthAcademy(nextSeason){
  if(!S)return null;
  // Capture the previous season before changing the season number.
  const previous=S.youthAcademy&&typeof S.youthAcademy==='object'?S.youthAcademy:{};
  const history=Array.isArray(previous.history)?previous.history.slice(-12):[];
  const pending=previous.season===S.season&&previous.status==='revealed'&&previous.prospect&&typeof previous.prospect==='object'
    ?previous.prospect:null;
  S.youthAcademy={
    season:Number(nextSeason)||((Number(S.season)||2026)+1),
    status:pending?'revealed':'available',
    prospect:pending,
    history
  };
  return S.youthAcademy;
}
function finishSeasonCompetitionsForRollover(){
 if(!S)return false;
 const regional=startRegionais();
 if(regional.status!=="finished")simulateFullRegionais();else archiveRegionalSeason(regional);
 if(!S.copaBrasil||S.copaBrasil.season!==S.season)startCopaBrasil();
 if(S.copaBrasil&&S.copaBrasil.stage!=="finished")simulateFullCopaBrasil();
 if(S.libertadores&&S.libertadores.stage!=="finished")simulateFullLibertadores();
 return true;
}
function newSeason(){
  if(!S)return;
  finishSeasonCompetitionsForRollover();
  // Saves antigos podem já ter ultrapassado a abertura de janeiro.
  const nextOpening=openingDay(S.season+1);
  const useAgenda=S.day<nextOpening;
  const nextDay=useAgenda?nextOpening:S.day+100*86400000;
  S.day=nextDay;
  delete S.agenda;
  for(const club of Object.values(S.clubs))delete club.lastMatchDay;
  processMonthlyFinances(new Date(new Date(nextDay).getFullYear(),new Date(nextDay).getMonth(),0,12).getTime());
  // Contratos são encerrados antes do envelhecimento e da recomposição dos elencos.
  returnLoanedPlayers();
  processContractYear();
  // Idade + evolução positiva; veteranos nunca perdem atributos.
  for(const k in S.clubs){
    for(const p of S.clubs[k].squad){
      const potential=Number(p.potential),ceiling=Number.isFinite(potential)?clamp(potential,p.ovr,93):93;
      if(p.age<23){
        const youthBonus=(S.clubs[k].personality?.youth||50)>=80?1:0;
        const baseGrowth=ri(1,3)+youthBonus,rate=Number(p.developmentRate);
        const growth=Number.isFinite(rate)?Math.max(0,Math.round(baseGrowth*clamp(rate,0.7,1.35))):baseGrowth;
        p.ovr=clamp(Math.min(ceiling,p.ovr+growth),45,93);
      }
      else if(p.age<28)p.ovr=clamp(Math.min(ceiling,p.ovr+ri(0,1)),45,93);
      delete p.fitOnDay;p.lastMinutes=0;
      p.age++;p.fatigue=0;p.morale=ri(55,90);p.injured=false;
      ensurePlayerBehavior(p);p.seasonAppearances=0;p.seasonStarts=0;p.seasonMinutes=0;p.unhappyMonths=Math.max(0,p.unhappyMonths-1);p.requestRecoveryMonths=0;
      p.value=Math.round(Math.pow(Math.max(p.ovr-45,3),2.35)*1300*(p.age<24?1.5:p.age<29?1:0.35));
    }
    while(S.clubs[k].squad.length<24){const np=genPlayer(S.clubs[k],pick(['GK','ZAG','LAT','VOL','MEI','PON','ATA']));ensurePlayerContract(np);S.clubs[k].squad.push(np);}
    S.clubs[k].morale=70;
    ensureClubIdentity(S.clubs[k]);
    // Contratos e permanência dos treinadores são avaliados uma única vez pelo mercado técnico.
  }
  // Jogadores livres continuam ativos independentemente da idade; ninguém se aposenta.
  S.freeAgents=S.freeAgents||[];
  S.freeAgents.forEach(p=>{ensurePlayerBehavior(p);p.seasonAppearances=0;p.seasonStarts=0;p.seasonMinutes=0;p.age++;p.value=Math.round(Math.pow(Math.max(p.ovr-45,3),2.35)*1300*(p.age<24?1.5:p.age<29?1:0.35));});
  // Promoção/rebaixamento
  const stA=standings('A'),stB=standings('B');
  recordClubSeasonHistory(stA,stB);
  processAICoachMarket(stA,stB);
  const relA=stA.slice(-4).map(x=>x.id),promB=stB.slice(0,4).map(x=>x.id);
  relA.forEach(id=>S.clubs[id].div='B');
  promB.forEach(id=>S.clubs[id].div='A');
  Object.values(S.clubs).forEach(club=>{if(['A','B'].includes(club.div)){ensureClubIdentity(club);ensureClubProject(club);}});
  if(relA.includes(S.clubId)) addNews({t:'Rebaixamento',m:'Seu clube caiu para a Série B.'});
  if(promB.includes(S.clubId)) addNews({t:'Promoção!',m:'Seu clube subiu para a Série A.'});
  // Reset
  rolloverYouthAcademy((Number(S.season)||2026)+1);
  S.season++;if(S.manager)S.manager.careerYears=(Number(S.manager.careerYears)||0)+1;S.roundA=0;S.roundB=0;S.lastMatch=null;S.copaBrasil=null;S.libertadores=null;S.regionais=null;
  renewExpiredSponsors();
  processMonthlyFinances(nextDay);
  UI.comp=S.clubs[S.clubId].div;
  S.fired=false;
  closeTransferWindow();
  S.boardConfidence=65;
  const aIds=[],bIds=[];
  for(const k in S.clubs){
    if(S.clubs[k].div==='A')aIds.push(k);
    else if(S.clubs[k].div==='B')bIds.push(k);
  }
  S.fixturesA=makeFixtures(aIds);S.fixturesB=makeFixtures(bIds);
  startRegionais();
  if(useAgenda)startAgenda();
  addNews({t:`Temporada ${S.season} começou`,m:'Nova chance.'});
  save();UI.screen='hub';render();
}

/* ================= TELAS ================= */
function routeBar(scr){
  const routes={roster:['squad','Elenco'],academy:['squad','Elenco'],tactics:['squad','Elenco'],table:['competitions','Competições'],fixtures:['competitions','Competições'],copa:['competitions','Competições'],libertadores:['competitions','Competições'],regionais:['competitions','Competições'],board:['club','Clube'],finance:['club','Clube'],save:['club','Clube'],news:['club','Clube'],match:['hub','Central']};
  const dest=routes[scr];
  return dest?`<div class="route-bar"><button onclick="go('${dest[0]}')">‹ ${dest[1]}</button>${scr==='match'?'<button onclick="go(&quot;fixtures&quot;)">Calendário ›</button>':''}</div>`:'';
}
function render(){
  try{
    if(UI.screen==='setup'||UI.screen==='menu'||!S){$('#app').className='landing';if(UI.screen==='setup'){$('#app').innerHTML=renderSetup();}else renderMenu();APP_ERROR=false;return;}
    $('#app').className='session';
    if(!validSaveData(S)){throw new Error('Dados da carreira incompletos.');}
    if(S.fired&&UI.screen!=='fired')UI.screen='fired';
    const me=S.clubs[S.clubId];
    const scr=UI.screen;
    const body={hub:scrHub,squad:scrSquad,competitions:scrCompetitions,club:scrClub,roster:scrRoster,tactics:scrTactics,table:scrTable,
      fixtures:scrFixtures,match:scrMatch,finance:scrFinance,news:scrNews,
      save:scrSaveLoad,live:scrLive,transfers:scrTransfers,
      copa:scrCopaBrasil,regionais:scrRegionais,academy:scrAcademy,
      libertadores:scrLibertadores,board:scrBoard,fired:scrFired}[scr]||scrHub;
    const subnav=sectionNav(scr);
    $('#app').innerHTML=`
    ${careerHeader(me,scr)}
    ${KEY===TEST_KEY?'<div class="test-banner">Teste temporário · não salva ao recarregar <button onclick="openCareerMenu()">Sair do teste</button></div>':''}
    ${SAVE_WARNING?'<div class="warn save-warning">'+esc(SAVE_WARNING)+' <button class="btn ghost sm2" style="margin-top:8px" onclick="go(\'save\')">Abrir backups</button></div>':''}
    <main class="screen-content screen-${scr}">${subnav?'':routeBar(scr)}${stageHead(scr)}${subnav}${body()}</main>
    ${UI.screen==='fired'?'':nav()}`;
    if(UI.screen==='live'&&LV){
      refreshLiveData();
      // Trocar abas substitui o canvas. Recrie a resolução antes do próximo frame.
      initLiveCanvas();drawField();
      if(LV.playing&&!LV.halftime&&!LV.rafId)startLiveLoop();
      if(UI.liveTab==='events'){
        const log=document.getElementById('liveLog');
        if(log){log.scrollTop=log.scrollHeight;}
      }
    }
    APP_ERROR=false;
  }catch(err){showAppError(err);}
}
function showAppError(err){
  APP_ERROR=true;const root=document.getElementById('app');if(!root)return;
  const msg=esc(err&&err.message?err.message:String(err));
  root.innerHTML=`<div class="card" style="margin-top:18vh;border-color:#8d4248">
    <div style="font-size:28px">🛠️</div><h3 style="color:#ff9aa1">O jogo encontrou um erro</h3>
    <p style="font-size:12px;line-height:1.6;color:#b9c7d7">A carreira não foi apagada. Você pode tentar voltar ao início ou recarregar o jogo.</p>
    <div class="warn">Detalhe técnico: ${msg}</div>
    <button class="btn" onclick="UI.screen='menu';LV=null;renderMenu()">Voltar ao início</button>
    <button class="btn ghost" onclick="location.reload()">Recarregar</button>
  </div>`;
}

function nav(){
  if(UI.screen==='live'&&LV)return `<div class="nav live-dock">
    <button onclick="window.scrollTo(0,0)">Campo</button>
    <button onclick="showSubs()">Trocas · ${LV[(LV.h===S.clubId?'h':'a')+'SubsLeft']}</button>
    <button class="on" id="dockPlay" onclick="resumeFromDock()">${LV.halftime?'2º tempo':LV.playing?'Pausar':'Continuar'}</button>
  </div>`;
  const groups=[['hub','⌂','Início',['hub','match']],['squad','▦','Elenco',['squad','roster','tactics','academy']],
    ['competitions','◇','Competições',['competitions','table','fixtures','copa','regionais','libertadores']],
    ['transfers','⇄','Mercado',['transfers']],['club','▣','Clube',['club','finance','board','news','save']]];
  const active=groups.find(g=>g[3].includes(UI.screen))?.[0]||'hub';
  return '<div class="nav">'+groups.map(([k,i,l])=>'<button class="'+(active===k?'on':'')+'" onclick="go(\''+k+'\')"><span class="ic">'+i+'</span>'+l+'</button>').join('')+'</div>';
}
function go(k){
  if(UI.screen==='live'&&LV&&k!=='live')return;
  if(k==='menu'){openCareerMenu();return;}
  if(k==='table'&&S)UI.comp=S.clubs[S.clubId].div;
  if(k==='offers'){UI.transTab='offers';k='transfers';}
  UI.screen=k;render();window.scrollTo(0,0);
}
function careerHeader(me,scr){
  return `<header class="masthead"><div class="brand-mark">BR<span>FOOT</span></div><div class="mast-club">${badge(me.id,true)}<div><b>${esc(me.name)}</b><small>${dateStr()} · Série ${esc(me.div)}</small></div></div><button class="career-switch" onclick="openCareerMenu()" ${scr==='live'?'disabled':''}>Carreiras <span>›</span></button></header>`;
}
const AREA_TITLES={hub:'Central',squad:'Escalação',roster:'Jogadores',tactics:'Tática',academy:'Categorias de base',competitions:'Competições',table:'Classificação',fixtures:'Calendário',copa:'Copa do Brasil',regionais:'Copas regionais',libertadores:'Libertadores',transfers:'Mercado',club:'Gestão do clube',board:'Diretoria',finance:'Finanças',news:'Notícias',save:'Salvar e recuperar',match:'Resultado',fired:'Fim de ciclo'};
function stageHead(scr){
  if(scr==='live'||scr==='hub')return '';
  return `<div class="stage-head"><h1>${AREA_TITLES[scr]||'Carreira'}</h1>${scr==='club'?'<span>Temporada '+S.season+'</span>':''}</div>`;
}
function sectionNav(scr){
  const groups=[{routes:['squad','roster','tactics','academy'],items:[['squad','Titulares'],['roster','Jogadores'],['tactics','Tática'],['academy','Base']]},
    {routes:['competitions','table','fixtures','copa','regionais','libertadores'],items:[['competitions','Visão geral'],['table','Tabela'],['fixtures','Calendário']]},
    {routes:['club','finance','board','news','save'],items:[['club','Visão geral'],['finance','Finanças'],['board','Diretoria'],['news','Notícias'],['save','Backup']]}];
  const group=groups.find(g=>g.routes.includes(scr));if(!group)return '';
  return `<div class="section-nav" aria-label="Seções">${group.items.map(([key,label])=>`<button class="${key===scr?'selected':''}" aria-current="${key===scr?'page':'false'}" onclick="go('${key}')">${label}</button>`).join('')}</div>`;
}
function careerBadge(c){return `<span class="badge lg" style="--c1:${esc(c.c1||'#39484b')};--c2:${esc(c.c2||'#1c2425')}">${esc(c.abbr||'BR')}</span>`;}
function stadiumPlan(){
  return `<svg class="stadium-plan" viewBox="0 0 360 260" role="img" aria-label="Diagrama de campo de futebol">
  <g fill="none" stroke="currentColor" stroke-width="1.5">
    <path d="M55 30 L305 30 L345 224 L15 224 Z M180 30 L180 224"/>
    <ellipse cx="180" cy="127" rx="34" ry="28"/>
    <path d="M42 90 H95 L88 164 H27 M318 90 H265 L272 164 H333 M49 108 H68 L64 145 H37 M311 108 H292 L296 145 H323"/>
    <path d="M110 58 L133 92 L109 135 L133 176 L110 207 M250 58 L227 92 L251 135 L227 176 L250 207" stroke-dasharray="4 5" opacity=".65"/>
  </g>
  <g fill="currentColor">${[[110,58],[133,92],[109,135],[133,176],[110,207],[250,58],[227,92],[251,135],[227,176],[250,207],[180,127]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g></svg>`;
}
function startTestSetup(){
  if(LV||agendaBusy)return;
  if(S&&!save()){alert('Não foi possível preservar a carreira atual.');return;}
  SETUP={step:1,division:'A',clubIndex:null,managerName:'',test:true};
  UI.screen='setup';render();window.scrollTo(0,0);
}
function renderMenu(){
  const slots=careerSlots(),saved=slots.filter(x=>!x.empty);
  $('#app').className='landing launch-v3';
  $('#app').innerHTML=`
  <header class="v3-top"><div class="v3-logo">BR<span>FOOT</span></div><span>Central de carreiras</span></header>
  <main class="v3-launch">
    <section class="v3-feature">
      <div class="v3-feature-copy"><p class="v3-kicker">FUTEBOL BRASILEIRO</p><h1>Modo<br>Carreira</h1>
      <p>Escolha um clube e comece uma temporada do zero.</p>
      <button class="v3-primary" onclick="startSetup()">Nova carreira <span>↗</span></button>
      <button class="v3-test" onclick="startTestSetup()">Iniciar teste do zero</button></div>
      <div class="v3-field">${stadiumPlan()}</div>
    </section>
    <section class="v3-saves"><div class="v3-section-title"><h2>Suas carreiras</h2><span>${saved.length} / ${slots.length}</span></div>
    <div class="career-list">${slots.map(slot=>slot.empty?`<button class="v3-slot empty" onclick="startSetup(${slot.index})"><span class="v3-slot-icon">＋</span><div><b>Nova vaga</b><small>Carreira ${slot.index+1}</small></div><span>›</span></button>`:
    slot.invalid?`<div class="career-entry"><b>Arquivo não reconhecido</b><button onclick="downloadCareer(${slot.index})">Exportar</button></div>`:
    `<article class="career-entry"><button class="career-resume" onclick="selectCareer(${slot.index})">${careerBadge(slot.club)}<div><b>${esc(slot.club.name)}</b><small>${esc(slot.name)} · Série ${esc(slot.club.div)} · ${slot.season}</small></div><span>Abrir ›</span></button><div class="career-controls"><button onclick="downloadCareer(${slot.index})">Exportar backup</button><button onclick="deleteCareer(${slot.index})">Excluir</button></div></article>`).join('')}</div>
    <button class="v3-import" onclick="openImport()">Importar backup</button><section id="menuImport" hidden>${importMarkup()}</section>
    </section>
  </main>
  ${SAVE_WARNING?`<div class="warn">${esc(SAVE_WARNING)}</div>`:''}
  <p class="local-note">O teste é temporário. As carreiras salvas continuam neste navegador.</p>`;
}
function openImport(){const panel=document.getElementById('menuImport');if(panel){panel.hidden=false;panel.scrollIntoView({block:'start'});}}
function startSetup(index){
  if(LV||agendaBusy)return;
  if(S&&!save()){alert('Exporte um backup da carreira atual antes de iniciar outra.');return;}
  const slots=careerSlots(),slot=Number.isInteger(index)?slots[index]:slots.find(x=>x.empty);
  if(!slot||!slot.empty){UI.screen='menu';render();alert('Todas as vagas estão ocupadas. Exporte uma carreira e exclua somente a vaga que quiser liberar.');return;}
  SETUP={step:1,division:'A',clubIndex:0,managerName:'',slot:slot.index};UI.screen='setup';render();window.scrollTo(0,0);
}
function chooseDivision(d){if(!DB[d])return;SETUP.division=d;SETUP.clubIndex=null;SETUP.step=2;render();window.scrollTo(0,0);}
function chooseClub(i){if(!DB[SETUP.division]?.[i])return;SETUP.clubIndex=i;SETUP.step=3;render();window.scrollTo(0,0);}
function backSetup(){if(SETUP.step>1)SETUP.step--;else UI.screen='menu';render();window.scrollTo(0,0);}
function renderSetup(){
  const step=SETUP.step,teams=DB[SETUP.division],selected=teams[SETUP.clubIndex];
  const names=['Divisão','Clube','Treinador'];
  const head=`<header class="launch-top"><div class="brand-mark">BR<span>FOOT</span></div><button class="text-button" onclick="backSetup()">‹ Voltar</button></header><div class="setup-progress">${names.map((name,i)=>`<span class="${step===i+1?'current':step>i+1?'complete':''}">${name}</span>`).join('')}</div>`;
  const lead=title=>`<div class="setup-lead"><small>Nova carreira · Passo ${step} de 3</small><h1>${title}</h1></div>`;
  if(step===1)return head+lead('Onde você vai começar?')+`<div class="league-select"><button class="league-option elite" onclick="chooseDivision('A')"><div><small>CAMPEONATO BRASILEIRO</small><strong>Série A</strong><span>20 clubes · Disputa pelo título</span></div><b>›</b></button><button class="league-option access" onclick="chooseDivision('B')"><div><small>CAMPEONATO BRASILEIRO</small><strong>Série B</strong><span>20 clubes · Disputa pelo acesso</span></div><b>›</b></button></div>`;
  if(step===2)return head+lead('Escolha seu clube')+`<div class="selection-toolbar"><b>Série ${SETUP.division}</b><span>20 clubes</span></div><div class="club-picker">${teams.map((c,i)=>`<button type="button" class="choice-card" onclick="chooseClub(${i})"><span class="badge" style="--c1:${c[2]};--c2:${c[3]}">${c[1]}</span><span class="copy"><b class="name">${esc(c[0])}</b><small class="meta">${esc(c[4])} / ${esc(c[5])}</small></span><span class="strength"><b>${c[6]}</b><small>FORÇA</small></span></button>`).join('')}</div>`;
  return head+lead('Assuma o comando')+`<section class="signed-club" style="--club-color:${selected[2]}"><div class="badge lg" style="--c1:${selected[2]};--c2:${selected[3]}">${selected[1]}</div><h2>${esc(selected[0])}</h2><p>Série ${SETUP.division} · ${esc(selected[4])}/${esc(selected[5])}</p><div class="signed-stats"><div><b>${selected[6]}</b><small>Força</small></div><div><b>2026</b><small>Temporada inicial</small></div></div></section><div class="card manager-field"><label for="managerName">Nome do treinador</label><input id="managerName" type="text" maxlength="28" placeholder="Treinador" value="${esc(SETUP.managerName)}" oninput="SETUP.managerName=this.value"></div><button class="btn green" onclick="beginCareer()">Começar com ${esc(selected[0])}</button><p class="local-note">Uma nova carreira independente. Os outros saves permanecem disponíveis.</p>`;
}
function beginCareer(){
  if(SETUP.test){
    const previous=S,previousKey=KEY,previousUI={...UI},previousPid=pid;
    try{
      KEY=TEST_KEY;newGame(SETUP.clubIndex,SETUP.division,document.getElementById('managerName')?.value||'Treinador',false);
      if(!save())throw Error('Falha no teste');
      render();window.scrollTo(0,0);
    }catch(e){S=previous;KEY=previousKey;pid=previousPid;Object.assign(UI,previousUI);alert('Não foi possível iniciar o teste.');render();}
    return;
  }
  const slot=careerSlots()[SETUP.slot];
  if(!slot||!slot.empty){alert('A vaga não está livre. Volte às carreiras e escolha outra.');return;}
  const previous=S,previousKey=KEY,previousUI={...UI},previousPid=pid,previousWarning=SAVE_WARNING;
  const name=(document.getElementById('managerName')?.value||SETUP.managerName||'Treinador').trim().slice(0,28)||'Treinador';
  try{
    KEY=slot.key;newGame(SETUP.clubIndex,SETUP.division,name,false);
    if(!save())throw Error('Armazenamento insuficiente');
    rememberCareer();render();window.scrollTo(0,0);
  }catch(e){S=previous;KEY=previousKey;Object.assign(UI,previousUI);pid=previousPid;SAVE_WARNING=previousWarning;alert('Não foi possível salvar a nova carreira. Nenhuma carreira anterior foi substituída. Exporte um backup e libere espaço se necessário.');render();}
}
function cont(){selectCareer(CAREER_KEYS.indexOf(KEY));}

function scrHub(){
  const me=S.clubs[S.clubId],nm=nextUserMatch(),st=standings(me.div);
  const pos=Math.max(1,st.findIndex(x=>x.id===me.id)+1);
  const projection=financeProjection(me),conf=Number(S.boardConfidence)||0;
  const slot=S.agenda&&SEASON_SLOTS[S.agenda.index];
  const interval=slot&&S.agenda.interval;
  const caption=slot?agendaCaption(slot):'Próximo compromisso · Rodada '+(nm?.r+1);
  const last=S.lastMatch;
  const recap=last&&S.clubs[last.h]&&S.clubs[last.a]?`<button class="last-score" onclick="go('match')"><span>Último jogo</span><b>${esc(S.clubs[last.h].abbr)} ${last.gh} × ${last.ga} ${esc(S.clubs[last.a].abbr)}</b><span>Resumo ›</span></button>`:'';
  const matchCard=nm?(()=>{
    const home=nm.h===me.id,left=S.clubs[nm.h],right=S.clubs[nm.a];
    return '<div class="match-hero"><div class="match-tag">'+caption+'</div>'+
      (interval?'<p class="hint">'+interval+' dias desde o último jogo · Recuperação de até '+recoveryPoints(interval)+' pontos</p>':'')+
      '<div class="match-teams"><div class="match-team">'+badge(left.id,false,true)+'<div class="teamname">'+esc(left.name)+'</div></div>'+
      '<div class="versus">'+(home?'CASA':'FORA')+'<br><span style="font-size:17px;color:#fff">×</span></div>'+
      '<div class="match-team">'+badge(right.id,false,true)+'<div class="teamname">'+esc(right.name)+'</div></div></div>'+
      '<div style="display:flex;gap:8px"><button class="btn green" style="margin:0;flex:1" onclick="doMatch()">▶ Jogar ao vivo</button>'+
      '<button class="btn ghost" style="margin:0;width:auto;padding:12px" onclick="go(\'tactics\')">Tática</button></div>'+
      (slot?'<button class="btn ghost" onclick="simulateDate()">Simular partida</button>':'')+'</div>';
  })():(()=>{
    const hasLib=!!S.libertadores;
    const canStartLib=me.div==='A'&&pos<=16&&!hasLib;
    const canAdvance=(S.libertadores&&S.libertadores.stage==='finished')||me.div==='B'||(me.div==='A'&&pos>16);
    return '<div class="match-hero"><div class="match-tag">Fim da temporada</div><h3 style="font-size:17px;color:white;margin:8px 0">'+pos+'º lugar</h3>'+
      '<p class="section-intro">A competição terminou. Revise o resultado e prepare o próximo ano.</p>'+
      (hasLib?'<button class="btn green" onclick="go(\'libertadores\')">Ver Libertadores</button>':
       canStartLib?'<button class="btn green" onclick="startLibertadores();go(\'libertadores\')">Iniciar torneio continental</button>':
       me.div==='A'?'<p class="hint">Seu clube não alcançou a classificação continental nesta temporada.</p>':'')+
      (canAdvance?'<button class="btn" onclick="newSeason()">Nova temporada →</button>':'')+'</div>';
  })();
  const tasks=[];
  if(nm){
    const starters=pickLineup(me,me.formation);
    if(starters.some(x=>x.player.fatigue>60))tasks.push({label:'Revisar titulares',detail:rotationAdvice(me,starters),target:'squad'});
  }
  const bidCount=S.incomingOffers.length;
  if(bidCount)tasks.push({label:bidCount+(bidCount===1?' proposta':' propostas')+' para responder',detail:'Ver ofertas por jogador',target:'offers'});
  if(S.youthAcademy&&S.youthAcademy.status==='revealed')tasks.push({label:'Decidir sobre '+esc(S.youthAcademy.prospect?.name||'jovem da base'),detail:'Promover ou dispensar o atleta',target:'academy'});
  else if(S.youthAcademy&&S.youthAcademy.status==='available')tasks.push({label:'Observar promessa da base',detail:'Uma nova descoberta está disponível',target:'academy'});
  const shortfall=cashPath(me,projection).find(row=>row.cash<0);
  if(shortfall||projection.buffer<0||projection.monthlyNet<0)tasks.push({label:'Revisar situação financeira',detail:shortfall?'Falta caixa em '+shortfall.label:projection.buffer<0?'Reserva insuficiente':'Déficit no próximo mês · '+fmtCash(projection.monthlyNet),target:'finance'});
  if(conf<40)tasks.push({label:'Atenção à confiança da diretoria',detail:'O cargo pode estar sob pressão',target:'board'});
  const priority=['offers','squad','finance','board','academy'];
  tasks.sort((a,b)=>priority.indexOf(a.target)-priority.indexOf(b.target));
  const taskRow=t=>`<div class="p"><div class="inf"><div class="pn">${t.label}</div><div class="ps">${t.detail}</div></div><button class="btn ghost" aria-label="Abrir: ${t.label}" onclick="go('${t.target}')">Abrir</button></div>`;
  const taskHtml=tasks.length?tasks.slice(0,2).map(taskRow).join('')+
    (tasks.length>2?`<details><summary>Mais decisões (${tasks.length-2})</summary>${tasks.slice(2).map(taskRow).join('')}</details>`:''):
    '<p class="hint">Tudo em dia.</p>';
  const leagueFixtures=me.div==='B'?S.fixturesB:S.fixturesA;
  const nextFixtures=leagueFixtures.filter(m=>!m.played&&(m.h===me.id||m.a===me.id)&&m!==nm).slice(0,3);
  const upcoming=S.agenda?agendaList(3,!!nm):nextFixtures.length?nextFixtures.map((m,i)=>{const home=m.h===me.id,opp=S.clubs[home?m.a:m.h];return '<div class="p"><div style="width:26px;color:#7e92aa;font-size:10px;font-weight:900">'+(m.r+1)+'ª</div>'+badge(opp.id,true)+'<div class="inf"><div class="pn">'+(home?'vs':'@')+' '+esc(opp.name)+'</div><div class="ps">'+(home?'Em casa':'Fora de casa')+'</div></div><div class="ps">'+(i===0?'PRÓXIMO':'AGENDADO')+'</div></div>';}).join(''):'<p class="hint">Sem partidas restantes na liga.</p>';
  const ranking=st.find(x=>x.id===me.id),played=ranking?.p||0;
  const matches=leagueFixtures.filter(m=>m.played&&(m.h===me.id||m.a===me.id)).slice(-5);
  const form=matches.map(m=>{const mine=m.h===me.id?m.gh:m.ga,theirs=m.h===me.id?m.ga:m.gh;return mine>theirs?'V':mine===theirs?'E':'D';});
  const recent=S.news[S.news.length-1];
  return `<div class="central-title"><div><small>Temporada ${S.season} · Série ${me.div}</small><h1>Central</h1></div><span>${esc(S.managerName)}</span></div>
  <div class="hub-columns"><div class="hub-main">
    <section class="fixture-block"><div class="section-heading"><h2>${nm?'Próxima partida':'Temporada'}</h2><button class="text-button" onclick="go('fixtures')">Calendário ›</button></div>${matchCard}${recap}</section>
    <div class="section-heading"><h2>Decisões</h2><small>${tasks.length?tasks.length+' pendentes':'Em dia'}</small></div>
    <section class="central-block decisions">${taskHtml}</section>
    <div class="quick-actions"><button onclick="go('squad')"><b>Escalação</b><small>${esc(me.formation)} · ${me.squad.filter(p=>!p.injured&&p.fatigue>60).length} desgastados</small><span>›</span></button><button onclick="go('transfers')"><b>Mercado</b><small>${S.transferWindow?'Janela aberta':'Janela fechada'}</small><span>›</span></button></div>
  </div><aside class="hub-side">
    <section class="standing-panel"><div class="section-heading"><h2>Brasileirão</h2><button class="text-button" onclick="go('table')">Tabela ›</button></div><div class="standing-core"><div><b>${played?pos+'º':'—'}</b><small>Posição</small></div><div><b>${ranking?.pts||0}<small> pts</small></b><small>${played}/38 jogos</small></div></div><div class="standing-track"><i style="width:${Math.min(100,played/38*100)}%"></i></div><div class="form-strip"><small>Últimos 5</small>${form.length?form.map(v=>`<b class="form-${v}">${v}</b>`).join(''):'<span>Sem jogos disputados</span>'}</div></section>
    <div class="club-snapshot"><button onclick="go('finance')"><small>Caixa</small><b>${fmtM(me.money)}</b><span>Finanças ›</span></button><button onclick="go('board')"><small>Confiança</small><b>${conf}/100</b><span>Diretoria ›</span></button></div>
    <details class="central-block schedule"><summary>Agenda <small>Próximos jogos</small></summary>${upcoming}<button class="btn ghost" onclick="go('competitions')">Ver Competições</button></details>
    ${recent?`<section class="news-brief"><div class="section-heading"><h2>Notícias</h2><button class="text-button" onclick="go('news')">Todas ›</button></div><h3>${esc(recent.t)}</h3><p>${esc(recent.m)}</p></section>`:''}
    <details class="central-block season-tools"><summary>Temporada <small>Simulação</small></summary><p class="hint">Avance até o fim da temporada.</p>${nm?'<button class="btn ghost" onclick="simulateSeason()">Simular temporada inteira</button>':'<p class="hint">Temporada concluída.</p>'}</details>
  </aside></div>`;
}
function squadOptions(me,xi,index){
  const starter=xi[index];
  if(!starter)return [];
  const used=new Set(xi.map(x=>x.id)),adj=selectionAdjustments(me);
  return me.squad.map((p,i)=>({p,i,score:scoreForSlot(starter.slot.r,p)+adj[i]}))
    .filter(({p})=>!used.has(p.id)&&!p.injured&&((starter.slot.r==='GK')===(p.pos==='GK')))
    .sort((a,b)=>b.score-a.score);
}
function commitSquadSwap(index,from,to,formation){
  const me=S.clubs[S.clubId],xi=pickLineup(me,me.formation);
  if(me.formation!==formation||xi.length!==11||xi[index]?.id!==from||
    !squadOptions(me,xi,index).some(({p})=>p.id===to))return false;
  const previous=me.startingXI;
  me.startingXI={formation,ids:xi.map((x,i)=>i===index?to:x.id)};
  if(save())return true;
  if(previous)me.startingXI=previous;else delete me.startingXI;
  return false;
}
function openSquadSwap(index){
  const me=S.clubs[S.clubId],formation=me.formation,xi=pickLineup(me,formation);
  const starter=xi[index]?.player,dialog=document.getElementById('xiSwap');
  if(!starter||!dialog||xi.length!==11)return;
  const options=squadOptions(me,xi,index);
  const stat=p=>esc(p.name)+' · '+esc(p.pos)+' · '+p.ovr+' OVR · '+Math.round(p.fatigue||0)+'% desgaste';
  dialog.innerHTML=`<form method="dialog"><button class="xi-close">Fechar</button></form>
    <div class="xi-tag">SAI · TITULAR</div><h3 id="swapTitle">${stat(starter)}</h3>
    <div class="xi-tag">ENTRA · RESERVAS APTOS</div>
    <p>Ordem sugerida pela comissão para esta vaga.</p>
    <div class="xi-list">${options.map(({p},n)=>`<button type="button" aria-pressed="false" data-choice="${n}">${stat(p)}</button>`).join('')||'Sem reserva apto para esta vaga.'}</div>
    <div role="status"></div><button class="btn green" disabled>Confirmar e salvar o XI</button>`;
  const submit=dialog.querySelector('.green'),status=dialog.querySelector('[role=status]');
  let selected;
  dialog.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=()=>{
    dialog.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    selected=options[Number(btn.dataset.choice)].p;
    const diff=n=>(n>0?'+':'')+n;
    status.textContent='Entra '+selected.name+' · '+diff(selected.ovr-starter.ovr)+' OVR · '+diff(Math.round(selected.fatigue||0)-Math.round(starter.fatigue||0))+' p.p. de desgaste';
    submit.disabled=false;
  });
  submit.onclick=()=>{
    if(!selected||!commitSquadSwap(index,starter.id,selected.id,formation)){
      status.textContent='Troca não salva. Verifique o elenco e o espaço disponível.';return;
    }
    dialog.close();render();
    document.getElementById('xiSlot'+index)?.focus({preventScroll:true});
  };
  dialog.showModal();
}
function squadPitch(me,formation,xi,saved){
  const slots=FORMATIONS_POS[formation].h,used=new Set(xi.map(x=>x.id));
  const bench=me.squad.filter(p=>!used.has(p.id)&&!p.injured).sort((a,b)=>b.ovr-a.ovr);
  const surname=p=>p.name.trim().split(/\s+/).pop();
  function shortName(p){
    const same=xi.filter(x=>surname(x.player)===surname(p));
    if(same.length===1)return surname(p);
    const initial=p.name.trim()[0];
    if(same.filter(x=>x.player.name.trim()[0]===initial).length===1)return initial+'. '+surname(p);
    return (1+same.findIndex(x=>x.id===p.id))+'· '+surname(p);
  }
  const rows=[1,...formation.split('-').map(Number)];
  let cursor=0;
  const lines=rows.map(size=>{
    const line=slots.slice(cursor,cursor+size);cursor+=size;
    return '<div class="xi-line">'+line.map(slot=>{
      const idx=xi.findIndex(x=>x.slot===slot),p=xi[idx]?.player;
      if(!p)return '<span class="xi-empty">Vaga</span>';
      const wear=Math.round(p.fatigue||0);
      return `<button id="xiSlot${idx}" class="xi-man" ${xi.length<11?'disabled':''} onclick="openSquadSwap(${idx})" aria-label="${esc(p.name)}, ${esc(p.pos)}, ${p.ovr} OVR, ${wear}% desgaste. Ver reservas">
        <span><i>${esc(p.pos)}</i> ${p.ovr}</span><b>${esc(shortName(p))}</b>
        <small class="${wear>60?'xi-hot':''}">${wear>60?'! ':''}${wear}%</small></button>`;
    }).join('')+'</div>';
  }).reverse().join('');
  return `<section class="xi-board"><div class="xi-head"><div><div class="xi-tag">PRÓXIMO JOGO · ${saved?'XI SALVO':me.startingXI?'XI AJUSTADO':'AUTOMÁTICO'}</div><h2>Titulares <small>${xi.length}/11</small></h2></div>
    <button onclick="go('tactics')">${esc(formation)} ↗</button></div>
    <div class="xi-grass"><div class="xi-circle"></div>${lines}</div>
    <p>${xi.length===11?'Toque em um titular para trocar.':'Faltam atletas aptos.'} % = desgaste.</p>
    <details><summary>Reservas aptos · ${bench.length}</summary>${bench.map(p=>`<div class="xi-sub"><span>${esc(p.pos)} · ${esc(p.name)}</span><b>${p.ovr} OVR · ${Math.round(p.fatigue||0)}%</b></div>`).join('')}</details>
    <dialog id="xiSwap" aria-labelledby="swapTitle"></dialog></section>`;
}
function scrSquad(){
  const me=S.clubs[S.clubId];
  const order={GK:0,ZAG:1,LAT:2,VOL:3,MEI:4,PON:5,ATA:6};
  const sq=[...me.squad].sort((a,b)=>order[a.pos]-order[b.pos]||b.ovr-a.ovr);
  const requests=sq.filter(p=>p.transferRequest);
  const formation=FORMATIONS_POS[me.formation]?me.formation:'4-3-3';
  const suggested=pickLineup(me,formation,true);
  const hasSaved=Array.isArray(me.startingXI?.ids);
  const savedFormationMatches=hasSaved&&me.startingXI.formation===formation;
  const activeLineup=savedFormationMatches?pickLineup(me,formation):suggested;
  const savedComplete=savedFormationMatches&&me.startingXI.ids.length===11&&activeLineup.length===11&&activeLineup.every((x,i)=>x.id===me.startingXI.ids[i]);
  const lineupWarning=hasSaved&&!savedComplete
    ?savedFormationMatches
      ?'Sua escalação salva contém atleta indisponível ou está incompleta. O campo acima mostra a seleção segura.'
      :'A formação mudou desde a última escalação salva. O campo acima usa a formação atual; aplique para salvar os onze novamente.'
    :'';
  const injured=sq.filter(p=>p.injured).length;
  const tired=sq.filter(p=>!p.injured&&Number(p.fatigue||0)>60).length;
  const lineupCard=`${squadPitch(me,formation,activeLineup,savedComplete)}
    ${lineupWarning?'<p class="hint" style="color:var(--gold)">'+lineupWarning+'</p>':''}
    <div class="card"><h3>Escalação sugerida</h3>
    <label for="lineupPlan">Estratégia de escalação</label>
    <select id="lineupPlan" style="width:100%;min-height:44px;font-size:16px" onchange="setLineupPlan(this.value)">
      ${Object.entries(LINEUP_PLANS).map(([key,plan])=>`<option value="${key}" ${lineupPlan(me)===key?'selected':''}>${plan.name}</option>`).join('')}
    </select>
    <p class="hint">${LINEUP_PLANS[lineupPlan(me)].description}</p>
    <p class="hint"><b>Comissão técnica</b> · ${rotationAdvice(me,activeLineup)}</p>
    ${savedFormationMatches?`<p class="hint">O XI salvo tem prioridade. A sugestão troca ${suggested.filter(x=>!activeLineup.some(a=>a.id===x.id)).length} atleta(s).</p>
    <details><summary>Ver sugestão antes de aplicar</summary>${suggested.map(x=>esc(x.player.name)).join(' · ')}</details>`:''}
    <p class="hint">Formação ${esc(formation)}. A sugestão considera posição, overall, moral, forma, desgaste e lesões. Jogadores lesionados não entram.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
      <span class="st" style="padding:7px 10px;border-radius:10px">✅ ${suggested.length}/11 aptos selecionados</span>
      <span class="st" style="padding:7px 10px;border-radius:10px">${injured?'🚑 '+injured+' lesionado(s)':'✅ Sem lesionados'}</span>
      <span class="st" style="padding:7px 10px;border-radius:10px">${tired?'⚠️ '+tired+' com desgaste alto':'💚 Desgaste controlado'}</span>
    </div>
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">
      <button class="btn green sm2" onclick="applySuggestedLineup()" ${suggested.length!==11?'disabled':''}>${savedComplete?'Aplicar sugestão ao XI':'Aplicar escalação sugerida'}</button>
      ${hasSaved?'<button class="btn ghost sm2" onclick="clearSavedLineup()">Voltar à seleção automática</button>':''}
    </div>
    <p class="hint">Sem escalação salva, o jogo continua escolhendo automaticamente a cada partida. O desgaste influencia a prioridade, mas não bloqueia sozinho um atleta.</p>
  </div>`;
  return `<div class="squad-layout"><div class="squad-field">${lineupCard}</div><aside class="squad-aside">
  <div class="squad-status"><div><small>Disponíveis</small><b>${sq.length-injured}/${sq.length}</b></div><div><small>Desgastados</small><b>${tired}</b></div><div><small>Lesionados</small><b>${injured}</b></div></div>
  ${requests.length?`<div class="card"><h3>Insatisfação no elenco (${requests.length})</h3>${requests.map(p=>`<div class="st"><span>${esc(p.name)}</span><b>${esc(p.requestReason||'Quer sair')}</b></div>`).join('')}</div>`:''}
  <button class="area-link" onclick="go('roster')"><div><b>Todos os jogadores</b><small>${sq.length} atletas · Contratos e condição</small></div><span>›</span></button>
  <button class="area-link" onclick="go('tactics')"><div><b>Tática de jogo</b><small>${esc(formation)} · Ajustar estilo</small></div><span>›</span></button>
  <button class="area-link" onclick="go('academy')"><div><b>Categorias de base</b><small>Descoberta e promoção</small></div><span>›</span></button></aside></div>`;
}
function setRosterFilter(value){UI.rosterFilter=value;render();}
function scrRoster(){
  const me=S.clubs[S.clubId],order={GK:0,ZAG:1,LAT:2,VOL:3,MEI:4,PON:5,ATA:6};
  const all=[...me.squad].sort((a,b)=>order[a.pos]-order[b.pos]||b.ovr-a.ovr);
  const filter=UI.rosterFilter||'all',xi=new Set(pickLineup(me,me.formation).map(x=>x.id));
  const sq=all.filter(p=>filter==='all'||filter==='xi'&&xi.has(p.id)||filter==='bench'&&!xi.has(p.id)||filter==='injured'&&p.injured||filter===p.pos);
  return `<div class="roster-filter"><label for="rosterFilter">Mostrar jogadores</label><select id="rosterFilter" onchange="setRosterFilter(this.value)">${[['all','Todos'],['xi','Titulares'],['bench','Reservas'],['injured','Lesionados'],...Object.keys(order).map(p=>[p,p])].map(([k,l])=>`<option value="${k}" ${filter===k?'selected':''}>${l}</option>`).join('')}</select></div>
  <div class="card">
    <h3>${sq.length} / ${all.length} jogadores</h3>
    <div style="font-size:11px;color:#7c8aa0;margin-bottom:6px">
      Folha mensal: <b style="color:#e9edf2">${fmtCash(clubPayroll(me))}</b>
    </div>
    ${sq.map(p=>`<div class="p">
      <div class="pos ${p.pos}">${p.pos}</div>
      <div class="inf">
        <div class="pn">${esc(p.name)} ${p.injured?'🚑':''} ${p.injured&&Number.isFinite(p.fitOnDay)&&S.agenda?'Retorno em '+agendaDate({day:p.fitOnDay}).toLocaleDateString('pt-BR'):''}</div>
        <div class="ps">${xi.has(p.id)?'Titular':'Reserva'} · ${p.age}a · ${fmtM(p.value)} · ${fmtCash(p.wage)}/mês · moral ${p.morale}</div>
        <div class="ps">${esc(p.personality?.label||'Perfil indefinido')} · ${p.playingTimeStatus||'Rotação'} · ${p.seasonAppearances||0} jogos/${p.seasonMinutes||0} min${p.transferRequest?' · ⚠️ Pediu para sair':''}</div>
        <div class="bar"><i style="width:${p.fatigue}%;background:${p.fatigue>60?'#ff7b7b':'#4d8dff'}"></i></div>
      </div>
      <div class="ovr ${ovrCls(p.ovr)}">${p.ovr}</div>
    </div>`).join('')}
  </div>`;
}
function scrTactics(){
  const me=S.clubs[S.clubId];
  const r=ratings(me);
  const mName=me.mentality<=-0.6?'Muito retranqueiro':me.mentality<=-0.2?'Defensivo':
    me.mentality<0.2?'Equilibrado':me.mentality<0.6?'Ofensivo':'Muito ofensivo';
  const presets=[{value:-55,label:'🛡 Defensiva',hint:'Mais proteção atrás'},{value:0,label:'⚖ Equilibrada',hint:'Sem priorizar um lado'},{value:55,label:'⚡ Ofensiva',hint:'Mais presença no ataque'}];
  return `<div class="card">
    <h3>Formação padrão</h3>
    <div class="tabs formation-grid">
      ${FORMACOES.map(f=>`<button class="${me.formation===f?'on':''}" onclick="setForm('${f}')">${f}</button>`).join('')}
    </div>
    <p class="hint">Escolha a formação. O time também pode mudar durante a partida.</p>
  </div>
  <div class="card">
    <h3>Estilo de jogo</h3>
    <div class="tabs">${Object.entries(MATCH_STYLES).map(([key,label])=>`<button class="${clubStyle(me)===key?'on':''}" onclick="setMatchStyle('${key}')">${label}</button>`).join('')}</div>
    <h3>Postura</h3><div class="tabs">
      ${presets.map(p=>`<button class="${Math.abs(me.mentality-p.value/100)<0.12?'on':''}" style="padding:10px 4px;font-size:11px" onclick="setMent(${p.value})">${p.label}<small style="display:block;font-size:9px;opacity:.75;margin-top:3px">${p.hint}</small></button>`).join('')}
    </div>
    <div style="text-align:center;font-size:12px;font-weight:800;margin-top:10px">Atual: ${mName}</div>
    <details style="margin-top:12px">
      <summary style="cursor:pointer;font-size:11px;color:#9eb0c7;padding:6px 0">Ajuste fino (opcional)</summary>
      <p class="hint">Ajuste manual para quem quiser personalizar além dos três estilos.</p>
      <input type="range" min="-100" max="100" value="${me.mentality*100}" onchange="setMent(this.value)">
    </details>
  </div>
  <div class="card">
    <h3>Força estimada</h3>
    <div class="st"><span>Ataque</span><b>${r.atk.toFixed(1)}</b></div>
    <div class="st"><span>Defesa</span><b>${r.def.toFixed(1)}</b></div>
    <div class="st"><span>Moral</span><b>${me.morale}</b></div>
  </div>`;
}
const setForm=f=>{S.clubs[S.clubId].formation=f;save();render();};
const setMent=v=>{S.clubs[S.clubId].mentality=Number(v)/100;save();render();};

function scrTable(){
  const comp=UI.comp,st=standings(comp);
  return `<div class="tabs">
    <button class="${comp==='A'?'on':''}" onclick="setComp('A')">Série A</button>
    <button class="${comp==='B'?'on':''}" onclick="setComp('B')">Série B</button>
  </div>
  <div class="card" style="padding:8px">
    <table>
      <tr><th style="width:24px">#</th><th class="t">Clube</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th>SG</th></tr>
      ${st.map((x,i)=>{
        const c=S.clubs[x.id];
        const cls=(i===0?'z1':i<4?'z4':i>=st.length-4?'zr':'')+(x.id===S.clubId?' me':'');
        return `<tr class="${cls}"><td>${i+1}</td>
          <td class="t" style="font-size:11px">${esc(c.name)}</td>
          <td><b>${x.pts}</b></td><td>${x.p}</td><td>${x.w}</td><td>${x.d}</td><td>${x.l}</td>
          <td>${x.gf-x.ga>0?'+':''}${x.gf-x.ga}</td></tr>`;
      }).join('')}
    </table>
  </div>
  <p class="hint">🟩 1º · 🟦 G4 · 🟥 Z4 · Top 16 = Libertadores</p>`;
}
const setComp=c=>{UI.comp=c;render();};

function scrFixtures(){
  if(S.agenda)return '<div class="card"><h3>Calendário · '+S.season+'</h3>'+agendaList()+'</div>';
  const me=S.clubs[S.clubId];
  const mine=(me.div==='B'?S.fixturesB:S.fixturesA).filter(m=>m.h===me.id||m.a===me.id);
  const next=nextUserMatch();
  return `<div class="card">
    <h3>Calendário</h3>
    <div style="max-height:60vh;overflow-y:auto">
    ${mine.map(m=>{
      const home=m.h===me.id,opp=S.clubs[home?m.a:m.h];
      const isNext=next&&next.r===m.r&&!m.played;
      return `<div class="p" style="${isNext?'background:#17233a;border-radius:8px':''}">
        <div style="font-size:10px;color:#5b6a80;width:22px;font-weight:800">${m.r+1}</div>
        ${badge(opp.id,true)}
        <div class="inf"><div class="pn" style="font-size:12px">${home?'vs':'@'} ${esc(opp.name)}</div>
          <div class="ps">${m.played?'Encerrado':'A jogar'}</div></div>
        <div style="font-weight:900;font-size:14px">${m.played?(home?`${m.gh}-${m.ga}`:`${m.ga}-${m.gh}`):'–'}</div>
      </div>`;
    }).join('')}
    </div>
  </div>`;
}

function financeOutlook(me,p){
  const series=cashPath(me,p),minimum=series.reduce((a,b)=>a.cash<=b.cash?a:b);
  const high=Math.max(0,...series.map(r=>r.cash)),low=Math.min(0,...series.map(r=>r.cash));
  const range=Math.max(1,high-low),zero=100*high/range;
  const hit=series.find(r=>r.cash<0);
  const status=hit?'Falta caixa em '+hit.label:p.buffer<0?'Reserva insuficiente':p.monthlyNet<0?'Mês em déficit':'Caixa coberto';
  return `<section class="money-lab">
    <div class="ml-title"><span>PLANO FINANCEIRO</span><strong class="${hit||p.buffer<0?'risk':''}">${status}</strong></div>
    <h2>${fmtCash(me.money)}</h2><p>Caixa hoje · ${Math.round(p.payroll*1200/Math.max(1,p.annualIncome))}% da receita anual vai para salários</p>
    <div class="ml-chart" aria-hidden="true">${series.map(r=>`<div><i class="${r.cash<0?'loss':''}" style="top:${zero-100*Math.max(0,r.cash)/range}%;height:${Math.abs(r.cash)*100/range}%"></i><small>${r.label.slice(0,2)}</small></div>`).join('')}</div>
    <div class="ml-title"><span>Menor saldo · ${minimum.label}</span><b>${fmtCash(minimum.cash)}</b></div>
    <div class="ml-title"><span>Em 12 meses</span><b>${fmtCash(series[11].cash)}</b></div>
    <details><summary>Fluxo mês a mês</summary>
      ${series.map(r=>`<div class="ml-title"><span>${r.label}</span><b class="${r.cash<0?'risk':''}">${fmtCash(r.cash)}</b></div>`).join('')}
    </details>
    <p>Projeção com receitas e elenco atuais, sem novas vendas ou crédito. Saldo negativo indica quanto faltaria para pagar em dia.</p>
    <details id="dealLab" ontoggle="if(this.open)this.scrollIntoView({block:'center'})"><summary>Simular uma contratação</summary>
      <label>Compra e luvas (R$ mil)<input id="dealFee" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 5000" oninput="previewDeal()"></label>
      <label>Salário mensal (R$ mil)<input id="dealWage" type="number" min="0" step="1" inputmode="numeric" placeholder="Ex. 120" oninput="previewDeal()"></label>
      <output id="dealResult" aria-live="polite">Digite os valores para testar sem gastar.</output>
    </details></section>`;
}
function dealImpact(club,fee,wage){
  const p=financeProjection(club),cost=fee+14*1.12*wage;
  return {cash:club.money-fee,margin:p.buffer-cost,monthly:p.monthlyNet-wage*1.12,
    fits:club.money>=fee&&canCoverNewWage(club,wage,fee)};
}
function previewDeal(){
  const inputs=['dealFee','dealWage'].map(id=>document.getElementById(id));
  const out=document.getElementById('dealResult');
  if(inputs.some(el=>!el.validity.valid||!Number.isSafeInteger(Number(el.value)*1000))){
    out.textContent='Use milhares inteiros, sem sinal negativo.';return;
  }
  if(inputs.every(el=>!el.value)){out.textContent='Digite os valores para testar sem gastar.';return;}
  const result=dealImpact(S.clubs[S.clubId],...inputs.map(el=>Number(el.value)*1000));
  out.className=result.fits?'':'risk';
  out.textContent=[result.cash<0?'Falta caixa para a entrada':result.fits?'Cabe no orçamento':'Compromete a reserva',
    'Caixa após a compra: '+fmtCash(result.cash),'Próximo mês: '+fmtCash(result.monthly),
    'Margem após reserva: '+fmtCash(result.margin),'Simulação financeira. Janelas e sanções são verificadas no Mercado.'].join('\n');
}

function scrFinance(){
  const me=S.clubs[S.clubId],f=me.finance,p=financeProjection(me),credit=availableCredit(me),rate=loanRate(me);
  const loans=f.loans||[];
  const bufferColor=p.buffer>=0?'#3ddc84':'#ff7b7b';
  const ban=f.transferBanMonths>0;
  const offers=credit>=1e6?[
    {portion:25,months:12,label:'Crédito curto'},
    {portion:55,months:24,label:'Capital de giro'},
    {portion:100,months:36,label:'Crédito longo'}
  ].map(o=>({...o,...creditQuote(me,o.portion,o.months)})).filter(o=>o.amount>=1e6):[];
  return `${financeOutlook(me,p)}<div class="card">
    <h3>Caixa e projeção anual</h3>
    <div class="st"><span>Saldo em caixa</span><b style="color:#3ddc84">${fmtCash(me.money)}</b></div>
    <div class="st"><span>Receitas previstas · 12 meses</span><b>${fmtCash(p.annualIncome)}</b></div>
    <div class="st"><span>Despesas previstas · 12 meses</span><b>${fmtCash(p.annualExpenses)}</b></div>
    <div class="st"><span>Resultado projetado</span><b style="color:${p.annualIncome-p.annualExpenses>=0?'#3ddc84':'#ff7b7b'}">${fmtCash(p.annualIncome-p.annualExpenses)}</b></div>
    <div class="st"><span>Reserva de segurança</span><b>${fmtCash(p.reserve)}</b></div>
    <div style="margin-top:12px;padding:12px;background:#101923;border:1px solid #263548;border-radius:10px">
      <div style="font-size:10px;color:#8fa3bd;font-weight:800;text-transform:uppercase">Margem após reserva</div>
      <div style="font-size:24px;font-weight:900;color:${bufferColor};margin-top:3px">${fmtCash(p.buffer)}</div>
      <div class="hint">Estimativa do que pode ser comprometido após receitas, salários, despesas, parcelas e reserva de caixa. O limite de uma compra também depende do dinheiro disponível hoje.</div>
    </div>
  </div>
  <div class="card">
    <h3>Receitas recorrentes</h3>
    <div class="st"><span>Patrocínio master · ${esc(f.primarySponsor.name)} <small>até ${f.primarySponsor.expiresSeason}</small></span><b>${fmtCash(f.primarySponsor.annual)}/ano</b></div>
    <div class="st"><span>Patrocínio secundário · ${esc(f.secondarySponsor.name)} <small>até ${f.secondarySponsor.expiresSeason}</small></span><b>${fmtCash(f.secondarySponsor.annual)}/ano</b></div>
    <div class="st"><span>Direitos fixos</span><b>${fmtCash(p.income.mediaFixed)}/ano</b></div>
    <div class="st"><span>Desempenho ${p.income.performance?`· ${me.memory.lastPosition}º na Série ${esc(me.memory.lastDivision)}`:"· sem campanha anterior"}</span><b>${fmtCash(p.income.performance)}/ano</b></div>
    <div class="st"><span>Bilheteria e estádio</span><b>${fmtCash(p.income.matchday)}/ano</b></div>
    <div class="st"><span>Sócio-torcedor e comercial</span><b>${fmtCash(p.income.membership)}/ano</b></div>
    <p class="hint">Contratos de 2 temporadas, pagos mensalmente. Valores e associações são simulados pelo jogo, não representam acordos oficiais.</p>
  </div>
  <div class="card">
    <h3>Despesas mensais</h3>
    <div class="st"><span>Folha salarial</span><b>${fmtCash(p.payroll)}</b></div>
    <div class="st"><span>Operação do clube</span><b>${fmtCash(p.operations)}</b></div>
    <div class="st"><span>Parcelas bancárias</span><b>${fmtCash(p.loanMonthly)}</b></div>
    <div class="st"><span>Próximo mês após atrasos</span><b style="color:${p.monthlyNet>=0?'#3ddc84':'#ff7b7b'}">${fmtCash(p.monthlyNet)}</b></div>
  </div>
  <div class="card">
    <h3>Crédito bancário</h3>
    <div class="st"><span>Dívida total</span><b>${fmtCash(p.debt)}</b></div>
    <div class="st"><span>Limite de crédito disponível</span><b>${fmtCash(credit)}</b></div>
    <div class="st"><span>Taxa estimada</span><b>${(rate*100).toFixed(2).replace('.',',')}% ao mês</b></div>
    ${loans.length?`<div style="margin-top:10px;font-size:11px;font-weight:800;color:#9fb0c7">EMPRÉSTIMOS ATIVOS</div>${loans.map(l=>`<div class="st"><span>${esc(l.lender||'Banco')} · ${l.monthsLeft} parcelas · saldo ${fmtCash(l.balance)}</span><b>${fmtCash(l.installment)}/mês</b></div>${l.overdue>0?`<div class="hint" style="color:#ff9b72">Em atraso: ${fmtCash(l.overdue)}</div>`:''}`).join('')}`:'<p class="hint">Nenhum empréstimo ativo.</p>'}
    ${offers.length?`<div style="margin-top:12px;font-size:11px;font-weight:800;color:#9fb0c7">SIMULAR E CONTRATAR</div>${offers.map(o=>`<div class="off"><div class="inf"><div class="pn">${o.label} · ${fmtCash(o.amount)}</div><div class="ps">${o.months} meses · parcela ${fmtCash(o.payment)}/mês · total ${fmtCash(o.total)} · juros ${fmtCash(o.total-o.amount)}</div></div><button class="btn sm2" style="margin:0;padding:8px 10px;width:auto" onclick="takeLoan(${o.portion},${o.months})">Contratar</button></div>`).join('')}`:'<p class="hint">Sem limite disponível no momento. Reduza dívidas ou melhore as receitas para recuperar crédito.</p>'}
  </div>
  <div class="card">
    <h3>Saúde financeira e registro</h3>
    <div class="st"><span>Salários em atraso</span><b style="color:${f.wageArrears>0?'#ff7b7b':'#3ddc84'}">${fmtCash(f.wageArrears)}</b></div>
    <div class="st"><span>Outras contas em atraso</span><b>${fmtCash(f.operatingArrears)}</b></div>
    <div class="st"><span>Meses com inadimplência</span><b>${f.missedPayments}</b></div>
    <div class="st"><span>Transfer Ban</span><b style="color:${ban?'#ff7b7b':'#3ddc84'}">${ban?`${f.transferBanMonths} meses restantes`:'Não aplicado'}</b></div>
    ${ban?'<p class="hint" style="color:#ff9b72">O clube está impedido de registrar novos jogadores. Regularize os atrasos para cumprir o período de sanção.</p>':''}
    ${f.history.length?`<div style="margin-top:12px;font-size:11px;font-weight:800;color:#9fb0c7">ÚLTIMO FECHAMENTO</div>${f.history.slice(-3).reverse().map(h=>`<div class="st"><span>${h.key} · ${h.missed?'⚠️ atraso':'Regular'}</span><b>${fmtCash(h.cash)} em caixa</b></div>`).join('')}`:''}
  </div>`;
}
function scrNews(){
  return `<div class="card"><h3>Notícias</h3>
    ${S.news.slice().reverse().slice(0,30).map(n=>`
      <div style="padding:9px 0;border-bottom:1px solid #171e28">
        <div style="font-size:12px;font-weight:800">${esc(n.t)}</div>
        <div style="font-size:11px;color:#8fa3bd;margin-top:2px;line-height:1.4">${esc(n.m)}</div>
      </div>`).join('')}
  </div>`;
}

function areaLink(route,title,description,extra=''){
  return `<button class="area-link" onclick="go('${route}')"><div><b>${title}</b><small>${description}</small></div>${extra?`<span class="area-extra">${extra}</span>`:''}<span>›</span></button>`;
}
function scrCompetitions(){
  const me=S.clubs[S.clubId],copa=S.copaBrasil,regional=S.regionais,lib=S.libertadores,table=standings(me.div);
  const pos=table.findIndex(x=>x.id===me.id)+1,row=table.find(x=>x.id===me.id);
  const regionalLabel=regional?(regional.status==='finished'?'Temporada concluída':'Em andamento'):'Não iniciadas';
  const copaLabel=copa?(copa.stage==='finished'?'Campeão definido':copaStageName(copa.stage)):'Aguardando início';
  const libLabel=lib?(lib.stage==='finished'?'Torneio concluído':lib.stage==='knockout'?'Mata-mata':'Fase de grupos'):'Aguardando classificação';
  return `<div class="competition-feature"><div class="competition-type">CAMPEONATO BRASILEIRO</div><h2>Série ${me.div}</h2><div class="competition-stats"><div><b>${row?.p?pos+'º':'—'}</b><small>Classificação</small></div><div><b>${row?.pts||0}</b><small>Pontos</small></div><div><b>${row?.p||0}/38</b><small>Jogos</small></div></div><div class="competition-actions"><button class="btn green" onclick="go('table')">Ver classificação</button><button class="btn ghost" onclick="go('fixtures')">Calendário</button></div></div>
  <div class="section-heading"><h2>Copas</h2></div><div class="cup-grid">
    <button class="cup-link national" onclick="go('copa')"><small>NACIONAL</small><b>Copa do Brasil</b><span>${esc(copaLabel)} ›</span></button>
    <button class="cup-link regional" onclick="go('regionais')"><small>REGIONAL</small><b>Copas regionais</b><span>${esc(regionalLabel)} ›</span></button>
    <button class="cup-link continental" onclick="go('libertadores')"><small>CONTINENTAL</small><b>Libertadores</b><span>${esc(libLabel)} ›</span></button>
  </div>`;
}
function scrClub(){
  const me=S.clubs[S.clubId],p=financeProjection(me),trust=Math.round(S.boardConfidence||0);
  return `<section class="club-overview"><div class="club-overview-head">${badge(me.id,false,true)}<div><h2>${esc(me.name)}</h2><small>${esc(me.project?.label||'Projeto esportivo')} · Série ${me.div}</small></div></div><div class="club-overview-stats"><div><small>Caixa</small><b>${fmtM(me.money)}</b></div><div><small>Folha mensal</small><b>${fmtCash(p.payroll)}</b></div><div><small>Confiança</small><b>${trust}/100</b><div class="standing-track"><i style="width:${clamp(trust,0,100)}%"></i></div></div><div><small>Margem financeira</small><b>${fmtM(p.buffer)}</b></div></div></section>
  <div class="section-heading"><h2>Administração</h2></div><div class="area-list">${areaLink('finance','Finanças','Fluxo de caixa, crédito e orçamento')}${areaLink('board','Diretoria','Objetivos, confiança e histórico')}${areaLink('news','Notícias','Eventos e mensagens do clube')}${areaLink('save','Salvar e recuperar','Exportar ou importar arquivo de carreira')}</div>
  <section class="coach-profile"><div><small>Projeto esportivo</small><b>${esc(me.project?.label||'Crescimento sustentável')}</b></div><div><small>Treinador</small><b>${esc(me.coach?.name||S.managerName)}</b></div><div><small>Filosofia</small><b>${esc(me.coach?.philosophy||'Equilíbrio')}</b></div><div><small>Formação</small><b>${esc(me.coach?.preferredFormation||'4-3-3')}</b></div></section>
  <button class="area-link career-exit" onclick="openCareerMenu()"><div><b>Minhas carreiras</b><small>Troque de time ou comece um novo save</small></div><span>›</span></button>`;
}

function scrTransfers(){
  const f=S.clubs[S.clubId].finance;
  const banNotice=f.transferBanMonths>0?`<div class="warn">🚫 <b>TRANSFER BAN</b><br>O clube não pode registrar reforços por ${f.transferBanMonths} mês(es). Regularize os atrasos e cumpra o período de sanção.</div>`:'';
  const tab=UI.transTab||'targets';
  const me=S.clubs[S.clubId],p=financeProjection(me);
  const marketHead=`<section class="market-overview"><div class="market-status"><span>${S.transferWindow?'Janela aberta':'Janela fechada'}</span><small>${S.transferWindow?'Até a rodada '+(S.transferWindow==='mid'?35:38):'Contratos e livres disponíveis'}</small></div><div class="market-figures"><div><small>Caixa</small><b>${fmtM(me.money)}</b></div><div><small>Margem após reserva</small><b>${fmtM(p.buffer)}</b></div></div><button class="text-button" onclick="go('finance')">Planejamento financeiro ›</button></section>`;
  return `${banNotice}${marketHead}
  <div class="tabs market-tabs">
    <button class="${tab==='targets'?'on':''}" onclick="setTransTab('targets')">Alvos (${S.transferTargets.length})</button>
    <button class="${tab==='offers'?'on':''}" onclick="setTransTab('offers')">Propostas (${S.incomingOffers.length})</button>
    <button class="${tab==='free'?'on':''}" onclick="setTransTab('free')">Livres (${(S.freeAgents||[]).length})</button>
    <button class="${tab==='contracts'?'on':''}" onclick="setTransTab('contracts')">Contratos</button>
  </div>
  ${tab==='targets'?(S.transferWindow?renderTargets():`<div class="card"><p class="hint">Os alvos estarão disponíveis na próxima janela.</p></div>`):tab==='offers'?renderOffers():tab==='free'?renderFreeAgents():renderContracts()}
  <details class="history-fold"><summary>Movimentações da liga</summary>${renderAIMarketHistory()}</details>`;
}
function renderAIMarketHistory(){
  const items=(S.aiTransferHistory||[]).slice(-8).reverse();
  return `<div class="card"><h3>🌎 Movimentações da liga</h3>
    ${items.length?items.map(x=>`<div class="st"><span><b>${esc(x.player)}</b><small> · ${esc(S.clubs[x.from]?.name||'Clube')} → ${esc(S.clubs[x.to]?.name||'Clube')}</small></span><b>${fmtM(x.fee)}</b></div>`).join(''):'<p class="hint">Ainda não houve negociações da IA. A primeira janela abre na rodada 10.</p>'}
  </div>`;
}
function renderTargets(){
  if(!S.transferTargets.length) return `<div class="card"><p class="hint">Sem alvos.</p></div>`;
  return `<div class="card">${S.transferTargets.map((t,i)=>{
    const player=S.clubs[t.clubId].squad.find(p=>p.id===t.playerId);
    if(!player) return '';
    return `<div class="off">
      <div class="pos ${player.pos}">${player.pos}</div>
      <div class="inf">
        <div class="pn">${esc(player.name)} <span class="ovr ${ovrCls(player.ovr)}" style="font-size:12px">${player.ovr}</span></div>
        <div class="ps">${esc(S.clubs[t.clubId].name)} · ${player.age}a · ${fmtM(t.askPrice)}</div>
      </div>
      <button class="btn sm2" style="margin:0;padding:8px 12px;width:auto;font-size:12px" onclick="doOffer(${i})">Ofertar</button>
    </div>
    ${canLend(S.clubs[t.clubId],player)?`<button class="btn ghost sm2" onclick="borrowPlayer(${player.id})">Empréstimo · 50% do salário · ${fmtM(Math.ceil(player.wage/2))}/mês</button>`:''}`;
  }).join('')}</div>`;
}
function renderBid(player,{offer,index},highest){
  const buyer=S.clubs[offer.clubId];
  const reason=saleBlocker(player,buyer,offer.amount);
  const revised=Number.isSafeInteger(offer.previousAmount)&&offer.previousAmount>0;
  const disabled=reason?' disabled':'';
  return `<div class="market-bid">
    <div class="bid-details">
      ${badge(offer.clubId,true)}
      <b>${esc(buyer.name)}</b>
      <div class="bid-value">${highest?'<small>Maior oferta</small>':''}${offerPrice(offer.amount)}
        ${revised?`<small>Antes ${offerPrice(offer.previousAmount)}</small>`:''}
      </div>
    </div>
    ${reason?`<div class="bid-reason">${esc(reason)}</div>`:''}
    <div class="bid-actions">
      <button class="btn green sm2" onclick="acceptOffer(${index})"${disabled}>Aceitar</button>
      <button class="btn ghost sm2" onclick="counterOffer(${index})"${disabled}>Negociar</button>
      <button class="btn ghost sm2" onclick="rejectOffer(${index})">Recusar</button>
    </div>
  </div>`;
}
function renderOffers(){
  if(!S.incomingOffers.length)return '<div class="card"><p class="hint">Sem propostas pendentes.</p></div>';
  // Sort a view of the bids, keeping the original action indices intact.
  const groups=new Map();
  S.incomingOffers.forEach((offer,index)=>{
    if(!groups.has(offer.playerId))groups.set(offer.playerId,[]);
    groups.get(offer.playerId).push({offer,index});
  });
  return [...groups].map(([playerId,bids])=>{
    const p=S.clubs[S.clubId].squad.find(player=>player.id===playerId);
    if(!p)return '';
    bids.sort((a,b)=>b.offer.amount-a.offer.amount);
    return `<section class="card bid-group">
      <div class="bid-player"><span class="pos ${esc(p.pos)}">${esc(p.pos)}</span>
        <b>${esc(p.name)}</b><span class="ovr ${ovrCls(p.ovr)}">${p.ovr}</span>
      </div>
      <div class="bid-info">${p.age} anos · Valor de mercado ${fmtCash(p.value)}<br>
        ${p.contractYears} ${p.contractYears===1?'temporada':'temporadas'} de contrato · ${fmtCash(p.wage)}/mês</div>
      ${bids.map(bid=>renderBid(p,bid,bids.length>1&&bid.offer.amount===bids[0].offer.amount)).join('')}
    </section>`;
  }).join('');
}

function scrLibertadores(){
  if(!S.libertadores) return `<div class="card"><h3>Libertadores</h3>
    <p class="hint">Começa após a Série A. Top 16 se classificam.</p></div>`;
  const lib=S.libertadores;
  const agendaButton=`<button class="btn" onclick="go('hub')">Próximo compromisso</button>`;
  if(lib.stage==='groups'){
    return `<div class="card" style="border-color:#f2c400">
      <h3><span class="tag-lib">LIBERTADORES</span> Grupos</h3>
    </div>
    ${lib.groups.map(g=>{
      const st=libStandings(g);
      const hasUser=g.teams.includes(S.clubId);
      return `<div class="card" style="${hasUser?'border-color:#1d5fd6':''}">
        <h3>Grupo ${String.fromCharCode(65+g.id)}</h3>
        <table>
          <tr><th class="t">Time</th><th>P</th><th>J</th><th>SG</th></tr>
          ${st.map((x,i)=>{
            const c=S.clubs[x.id];
            const cls=(i<2?'z1':'zr')+(x.id===S.clubId?' me':'');
            return `<tr class="${cls}"><td class="t" style="font-size:11px">${esc(c.name)}</td>
              <td><b>${x.pts}</b></td><td>${x.p}</td><td>${x.gf-x.ga>0?'+':''}${x.gf-x.ga}</td></tr>`;
          }).join('')}
        </table>
      </div>`;
    }).join('')}
    ${S.agenda?agendaButton:nextLibMatch()?`<button class="btn" style="background:#c8a000" onclick="playLibUser()">▶ Jogar minha partida</button>`:
      `<button class="btn ghost" onclick="playLibGroupRound();render()">⏭ Avançar rodada</button>`}`;
  }
  if(lib.stage==='knockout'){
    const rname={R16:'Oitavas',QF:'Quartas',SF:'Semifinal',F:'Final'}[lib.knockoutRound]||'';
    return `<div class="card" style="border-color:#f2c400">
      <h3><span class="tag-lib">LIBERTADORES</span> ${rname}</h3>
    </div>
    <div class="card">${lib.knockout.map(m=>{
      const H=S.clubs[m.h],A=S.clubs[m.a];
      const hWin=m.played&&(m.winner?m.winner===m.h:m.gh>m.ga),aWin=m.played&&(m.winner?m.winner===m.a:m.ga>m.gh);
      const pensLabel=Number.isInteger(m.pensH)&&Number.isInteger(m.pensA)?'Pênaltis '+m.pensH+' × '+m.pensA:'';
      return `<div style="margin-bottom:6px;padding:6px;background:#1c2330;border-radius:8px;font-size:11px">
        <div style="display:flex;justify-content:space-between"><span class="${hWin?'gl':''}">${esc(H.name)}</span><b>${m.gh??'-'}</b></div>
        <div style="display:flex;justify-content:space-between"><span class="${aWin?'gl':''}">${esc(A.name)}</span><b>${m.ga??'-'}</b></div>
        ${pensLabel?'<div style="margin-top:5px;text-align:right;color:#c7f36b;font-size:10px;font-weight:800">'+pensLabel+'</div>':''}
      </div>`;
    }).join('')}</div>
    ${S.agenda?agendaButton:nextLibKnockoutMatch()?`<button class="btn" style="background:#c8a000" onclick="playLibUserKnockout()">▶ Jogar</button>`:
      `<button class="btn ghost" onclick="playLibKnockoutRound();render()">⏭ Avançar</button>`}`;
  }
  return `<div class="card" style="border-color:#f2c400">
    <h3><span class="tag-lib">LIBERTADORES</span> Campeão</h3>
    <div style="text-align:center;padding:20px 0">
      ${badge(lib.winner,false,true)}
      <div style="font-size:18px;font-weight:900;margin-top:10px">${esc(S.clubs[lib.winner].name)}</div>
      <div style="font-size:12px;color:#c8a000;font-weight:800;margin-top:4px">🏆 CAMPEÃO</div>
    </div>
  </div>
  <button class="btn green" onclick="newSeason()">▶ Nova temporada</button>`;
}
function playLibUser(){
  const nm=nextLibMatch();
  if(!nm) return;
  const r=simulateMatch(nm.match.h,nm.match.a);
  nm.match.gh=r.gh;nm.match.ga=r.ga;nm.match.played=true;
  playLibGroupRound();
  S.lastMatch=r;UI.screen='match';render();
}
function playLibUserKnockout(){playLibKnockoutRound();render();}

function scrBoard(){
  const conf=S.boardConfidence;
  const me=S.clubs[S.clubId],memory=me.memory||{},project=me.project||{label:'Crescimento sustentável',targetMin:1,targetMax:20};
  const confColor=conf>=60?'#3ddc84':conf>=35?'#ffd75e':'#ff7b7b';
  const history=(memory.history||[]).slice().reverse().slice(0,4);
  return `<div class="card">
    <h3>Diretoria</h3>
    <div class="st"><span>Confiança no treinador</span><b style="color:${confColor}">${conf}/100</b></div>
    <div class="conf-bar"><i style="width:${conf}%;background:${confColor}"></i></div>
    <div class="st"><span>Confiança no projeto</span><b>${Math.round(memory.boardTrust||65)}/100</b></div>
    <p class="hint">${conf>=70?'A diretoria está satisfeita.':conf>=40?'A diretoria acompanha os resultados.':conf>=20?'A pressão aumentou.':'O cargo está em risco.'}</p>
  </div>
  <div class="card">
    <h3>Projeto esportivo</h3>
    <div class="st"><span>Projeto</span><b>${esc(project.label)}</b></div>
    <div class="st"><span>Meta de posição</span><b>${project.targetMin}º a ${project.targetMax}º</b></div>
    <div class="st"><span>Objetivos cumpridos</span><b>${project.successes||0} de ${project.seasonsEvaluated||0}</b></div>
    <div class="st"><span>Temporada</span><b>${S.season}</b></div>
  </div>
  <div class="card"><h3>Memória do clube</h3>${history.length?history.map(x=>`<div class="st"><span>${x.season} · ${x.division==='A'?'Série A':'Série B'} · ${x.position}º</span><b>${x.objectiveMet?'Meta cumprida':'Meta não cumprida'}</b></div>`).join(''):'<p class="hint">O clube ainda não tem temporadas registradas.</p>'}</div>
  <div class="card"><h3>Treinador atual</h3><div class="st"><span>${esc(me.coach?.name||S.managerName)}</span><b>${esc(me.coach?.personality?.label||'Equilibrado')}</b></div><div class="st"><span>Filosofia</span><b>${esc(me.coach?.philosophy||'Equilíbrio e gestão')}</b></div><div class="st"><span>Reputação</span><b>${me.coach?.reputation||55}/100</b></div><div class="st"><span>Temporadas no clube</span><b>${me.coach?.seasonsAtClub||0}</b></div></div>`;
}

function scrFired(){
  return `<div class="card" style="border-color:#c8102e">
    <h3 style="color:#ff7b7b">🚨 Demitido</h3>
    <p style="font-size:13px;line-height:1.6">A diretoria do ${esc(S.clubs[S.clubId].name)} encerrou seu contrato.</p>
    <button class="btn green" style="margin-top:14px" onclick="openCareerMenu()">▶ Nova carreira</button>
  </div>`;
}

function scrMatch(){
  const r=S.lastMatch;
  if(!r) return `<div class="card"><h3>Sem partidas</h3></div>`;
  const H=S.clubs[r.h],A=S.clubs[r.a];
  return `<div class="card">
    <h3>Resultado</h3>
    <div class="sc">
      <div class="tm">${badge(r.h)}<div class="nm">${esc(H.abbr)}</div></div>
      <div class="go">${r.gh} - ${r.ga}</div>
      <div class="tm">${badge(r.a)}<div class="nm">${esc(A.abbr)}</div></div>
    </div>
    ${r.pensH!=null?`<div class="st">Pênaltis <b>${r.pensH} × ${r.pensA}</b></div>`:''}
    <div class="st"><span>Posse</span><b>${r.stats.posH}% - ${100-r.stats.posH}%</b></div>
    <div class="st"><span>Finalizações</span><b>${r.stats.shH} - ${r.stats.shA}</b></div>
    <div class="st"><span>No alvo</span><b>${r.stats.soH} - ${r.stats.soA}</b></div>
    <div class="st"><span>Amarelos</span><b>${r.stats.ycH} - ${r.stats.ycA}</b></div>
  </div>
  <div class="card">
    <h3>Narração</h3>
    <div class="log">${r.log.length?r.log.map(e=>`<div><span class="mn">${e.m}'</span><span class="${e.c||''}">${esc(e.t)}</span></div>`).join(''):'<div style="color:#68758a">Sem emoções.</div>'}</div>
  </div>
  <button class="btn" onclick="go('hub')">Voltar à Central</button>`;
}

function importMarkup(){return `<div class="card">
    <h3>Importar backup</h3>
    <label class="btn ghost" for="loadFile" style="display:flex;align-items:center;justify-content:center">Escolher backup .json</label>
    <input id="loadFile" type="file" accept=".json,application/json" onchange="importSaveFile(this)" style="display:none">
    <p class="hint">Também é possível colar um backup manualmente:</p>
    <textarea id="loadTxt" class="jsonbox" placeholder="Cole o JSON..."></textarea>
    <button class="btn" style="margin-top:8px" onclick="doLoad()">Carregar texto</button>
  </div>`;}
function scrSaveLoad(){
  const me=S.clubs[S.clubId];
  return `<div class="card">
    <h3>Salvar uma cópia</h3>
    <button class="btn green" onclick="downloadSaveJSON()">Baixar backup .json</button>
    <button class="btn ghost" onclick="genSaveJSON()">Gerar JSON para copiar</button>
    <div id="saveOut" style="display:none;margin-top:10px">
      <textarea id="saveTxt" readonly class="jsonbox"></textarea>
      <div class="row" style="margin-top:8px">
        <button class="btn ghost sm2" onclick="copySave()">Copiar</button>
      </div>
      <p class="hint" id="saveSize"></p>
    </div>
  </div>
  ${importMarkup()}
  <div class="card">
    <h3>Save atual</h3>
    <div class="st"><span>Treinador</span><b>${esc(S.managerName||'Treinador')}</b></div>
    <div class="st"><span>Clube</span><b>${esc(me.name)}</b></div>
    <div class="st"><span>Temporada</span><b>${S.season}</b></div>
    <div class="st"><span>Rodada</span><b>${(me.div==='B'?S.roundB:S.roundA)+1}</b></div>
    <div class="st"><span>Confiança</span><b>${S.boardConfidence}</b></div>
  </div>
  <div class="card">
    <h3>Gerenciar carreira</h3><button class="btn" onclick="openCareerMenu()">Minhas carreiras</button>
    <button class="btn ghost" style="color:#ff7b7b;border:1px solid #ff7b7b" onclick="wipeSave()">Excluir esta carreira</button>
  </div>`;
}
function genSaveJSON(){
  const txt=JSON.stringify(S);
  document.getElementById('saveTxt').value=txt;
  document.getElementById('saveOut').style.display='block';
  document.getElementById('saveSize').textContent=`${(txt.length/1024).toFixed(1)} KB`;
  const ta=document.getElementById('saveTxt');ta.focus();ta.setSelectionRange(0,txt.length);
}
function downloadSaveJSON(){
  try{
    if(!S)throw new Error('Nenhuma carreira ativa.');
    const blob=new Blob([JSON.stringify(S)],{type:'application/json;charset=utf-8'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=`BR-Foot-save-${S.season||'carreira'}-${Date.now()}.json`;
    link.style.display='none';document.body.appendChild(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
    return true;
  }catch(e){alert('Não foi possível gerar o arquivo. Use "Gerar JSON para copiar" como alternativa.');return false;}
}
function importSaveFile(input){
  const file=input&&input.files&&input.files[0];
  if(!file)return;
  if(file.size>10*1024*1024){alert('O backup excede o limite de 10 MB.');input.value='';return;}
  const reader=new FileReader();
  reader.onload=()=>{
    const field=document.getElementById('loadTxt');
    if(!field){alert('Abra a tela Carregar Save antes de importar.');input.value='';return;}
    field.value=String(reader.result||'');
    doLoad();
    input.value='';
  };
  reader.onerror=()=>{alert('Não foi possível ler o arquivo. Tente selecionar o backup novamente.');input.value='';};
  reader.readAsText(file);
}
function copySave(){
  const ta=document.getElementById('saveTxt');ta.focus();ta.setSelectionRange(0,ta.value.length);
  try{if(navigator.clipboard){navigator.clipboard.writeText(ta.value).then(()=>alert('✅ Copiado!')).catch(()=>{document.execCommand('copy');alert('✅ Copiado!');});}
  else{document.execCommand('copy');alert('✅ Copiado!');}}catch(e){alert('Selecione e copie.');}
}
function doLoad(){
  const txt=document.getElementById('loadTxt').value.trim();
  if(!txt)return alert('Cole o JSON');
  let data;try{data=JSON.parse(txt);}catch(e){return alert('JSON inválido.');}
  if(!validSaveData(data))return alert('Arquivo incompatível ou incompleto.');
  const inMenu=UI.screen==='menu'||!S,slot=inMenu?careerSlots().find(x=>x.empty):{key:KEY};
  if(!slot)return alert('Não há vaga livre. Exporte um backup e libere uma vaga antes de importar.');
  if(!inMenu&&!confirm('Substituir somente esta carreira pelo backup?'))return;
  const previous=S,previousKey=KEY,previousUI={...UI},previousPid=pid,previousWarning=SAVE_WARNING;
  try{KEY=slot.key;migrateSaveData(data);resetCareerUI();if(!save())throw Error('Falha ao salvar');rememberCareer();render();alert('Carreira carregada.');}
  catch(e){S=previous;KEY=previousKey;Object.assign(UI,previousUI);pid=previousPid;SAVE_WARNING=previousWarning;render();alert('Não foi possível importar. O save anterior foi preservado.');}
}

function wipeSave(){
  deleteCareer(CAREER_KEYS.indexOf(KEY));
}

function bootGame(){
  try{
    KEY=initialCareerKey();S=null;UI.screen='menu';renderMenu();
  }catch(err){showAppError(err);}
}
if(typeof window!=='undefined'&&window.addEventListener){
  window.addEventListener('error',ev=>{if(!APP_ERROR)showAppError(ev.error||ev.message||'Erro inesperado');});
  window.addEventListener('unhandledrejection',ev=>{if(!APP_ERROR)showAppError(ev.reason||'Falha inesperada');});
}
bootGame();

