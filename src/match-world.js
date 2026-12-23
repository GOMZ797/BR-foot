/* Match world and newsroom. Built into the standalone game by world-assemble.cjs. */
const WORLD_DAY=86400000;
// Shirt, trim, pattern, shorts, socks, third color. Stylized club identities.
const WORLD_KITS={
  "Flamengo":["#cc1831","#151922","bands","#f8f8f3","#151922","#151922"],
  "Palmeiras":["#007746","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Botafogo":["#f8f8f3","#151922","stripe","#151922","#f8f8f3","#151922"],
  "Cruzeiro":["#154ab0","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Internacional":["#cc1831","#f8f8f3","solid","#f8f8f3","#cc1831","#f8f8f3"],
  "São Paulo":["#f8f8f3","#cc1831","chest","#f8f8f3","#f8f8f3","#151922"],
  "Corinthians":["#f8f8f3","#151922","solid","#151922","#f8f8f3","#151922"],
  "Atlético-MG":["#151922","#f8f8f3","stripe","#f8f8f3","#151922","#f8f8f3"],
  "Grêmio":["#49afe4","#151922","stripe","#151922","#f8f8f3","#f8f8f3"],
  "Bahia":["#f8f8f3","#154ab0","solid","#154ab0","#f8f8f3","#cc1831"],
  "Fluminense":["#801f39","#007746","stripe","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Vasco":["#151922","#f8f8f3","sash","#f8f8f3","#151922","#f8f8f3"],
  "Santos":["#f8f8f3","#151922","solid","#f8f8f3","#f8f8f3","#151922"],
  "Fortaleza":["#154ab0","#cc1831","bands","#154ab0","#154ab0","#f8f8f3"],
  "Bragantino":["#f8f8f3","#cc1831","solid","#cc1831","#f8f8f3","#cc1831"],
  "Ceará":["#f8f8f3","#151922","stripe","#151922","#151922","#151922"],
  "Vitória":["#cc1831","#151922","bands","#f8f8f3","#151922","#151922"],
  "Juventude":["#007746","#f8f8f3","stripe","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Mirassol":["#ffce20","#007746","solid","#007746","#ffce20","#007746"],
  "Sport":["#cc1831","#151922","bands","#151922","#151922","#151922"],
  "Athletico-PR":["#cc1831","#151922","diag","#151922","#151922","#151922"],
  "Coritiba":["#f8f8f3","#007746","chest","#f8f8f3","#f8f8f3","#007746"],
  "Cuiabá":["#007746","#ffce20","solid","#007746","#007746","#ffce20"],
  "América-MG":["#007746","#151922","stripe","#151922","#007746","#151922"],
  "Atlético-GO":["#cc1831","#151922","bands","#f8f8f3","#f8f8f3","#151922"],
  "Criciúma":["#ffce20","#151922","chest","#151922","#ffce20","#f8f8f3"],
  "Goiás":["#007746","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Novorizontino":["#ffce20","#151922","stripe","#151922","#ffce20","#151922"],
  "Chapecoense":["#007746","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Avaí":["#154ab0","#f8f8f3","stripe","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Remo":["#102856","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "CRB":["#f8f8f3","#cc1831","chest","#cc1831","#f8f8f3","#cc1831"],
  "Paysandu":["#49afe4","#f8f8f3","stripe","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Operário-PR":["#151922","#f8f8f3","stripe","#f8f8f3","#151922","#f8f8f3"],
  "Vila Nova":["#cc1831","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Amazonas":["#ffce20","#151922","solid","#151922","#ffce20","#151922"],
  "Athletic-MG":["#151922","#f8f8f3","stripe","#f8f8f3","#151922","#f8f8f3"],
  "Ferroviária":["#801f39","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Botafogo-SP":["#f8f8f3","#cc1831","chest","#151922","#f8f8f3","#151922"],
  "Volta Redonda":["#ffce20","#151922","stripe","#151922","#ffce20","#151922"],
  "Boca Juniors":["#154ab0","#ffce20","bar","#154ab0","#154ab0","#ffce20"],
  "River Plate":["#f8f8f3","#cc1831","sash","#151922","#f8f8f3","#cc1831"],
  "Racing":["#49afe4","#f8f8f3","stripe","#151922","#151922","#f8f8f3"],
  "Independiente":["#cc1831","#f8f8f3","solid","#f8f8f3","#cc1831","#f8f8f3"],
  "San Lorenzo":["#154ab0","#cc1831","stripe","#154ab0","#154ab0","#cc1831"],
  "Vélez":["#f8f8f3","#154ab0","vee","#f8f8f3","#f8f8f3","#154ab0"],
  "Nacional":["#f8f8f3","#cc1831","solid","#154ab0","#f8f8f3","#cc1831"],
  "Peñarol":["#ffce20","#151922","stripe","#151922","#151922","#151922"],
  "Colo-Colo":["#f8f8f3","#151922","solid","#151922","#f8f8f3","#151922"],
  "U. Católica":["#f8f8f3","#154ab0","bar","#f8f8f3","#f8f8f3","#154ab0"],
  "Atlético Nacional":["#007746","#f8f8f3","stripe","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Millonarios":["#154ab0","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "Barcelona SC":["#ffce20","#cc1831","solid","#151922","#cc1831","#cc1831"],
  "Emelec":["#154ab0","#49afe4","sash","#154ab0","#154ab0","#49afe4"],
  "Alianza Lima":["#102856","#f8f8f3","stripe","#f8f8f3","#102856","#f8f8f3"],
  "Bolívar":["#49afe4","#f8f8f3","solid","#f8f8f3","#f8f8f3","#f8f8f3"],
  "The Strongest":["#ffce20","#151922","stripe","#151922","#151922","#151922"],
  "Cerro Porteño":["#cc1831","#154ab0","stripe","#f8f8f3","#154ab0","#154ab0"],
  "Libertad":["#151922","#f8f8f3","stripe","#f8f8f3","#151922","#f8f8f3"],
  "Olimpia":["#f8f8f3","#151922","bar","#f8f8f3","#f8f8f3","#151922"]
};
const WORLD_THEMES={
 league:['#075d8c','#14b8a6','#e1f7ff'],cup:['#006b9d','#38d9f5','#e7fbff'],
 lib:['#78500d','#f1c65c','#fff3cd'],regional:['#753965','#ff895e','#fff0e8'],
 access:['#23558f','#5b8fe8','#e9f2ff']
};
let WORLD_NEWS_CONTEXT=null;
function worldHash(value){
  let h=2166136261;
  for(const c of String(value)){h^=c.codePointAt(0);h=Math.imul(h,16777619);}
  return h>>>0;
}
function athleteProfile(p){
  const n=worldHash(p.id+':'+p.name);
  const fis=Number(p.fis)||65,vel=Number(p.vel)||65,tec=Number(p.tec)||65;
  const build=fis-vel>7?'forte':vel-fis>7?'leve':'regular';
  const role=p.pos==='GK'?'goleiro':p.pos==='ZAG'?'zagueiro':p.pos==='LAT'?'lateral':
    p.pos==='VOL'?'volante':p.pos==='MEI'?'criador':p.pos==='PON'?'ponta':'finalizador';
  return {build,role,pace:clamp(vel/70,.72,1.35),touch:clamp(tec/75,.65,1.3),
    preferred:n%2?1:-1,run:(n%101)/100,
    strength:clamp(fis/75,.65,1.35),agility:clamp(tec/75,.65,1.35),
    passing:clamp((Number(p.pas)||65)/75,.65,1.35),defending:clamp((Number(p.def)||65)/75,.65,1.35),
    initiative:clamp(.35*(n%101)/100+.65*(Number(p.pas)||65)/100,.2,1),
    finishing:clamp((Number(p.fin)||65)/75,.65,1.35)};
}
// Individual movement within the sector shape. The same athlete keeps the same preferences.
function worldMovementIntent(slot,role,trait,line,ballX,ballY,dir){
  const distance=Math.hypot(line.x-ballX,line.y-ballY);
  const depth=clamp(dir*(line.y-ballY)/25,-1,1);
  const wideRole=trait.role==='ponta'||trait.role==='lateral';
  const scores={
    run:.42*trait.pace+.35*trait.finishing+.18*trait.initiative+.08*depth+(role==='ATT'?.10:0),
    support:.50*trait.passing+.25*trait.touch+.15*clamp(1-distance/80,0,1)+(role==='MID'?.14:0),
    wide:.42*trait.pace+.30*trait.agility+(wideRole?.22:0)+.08*Math.abs(slot.x-50)/45
  };
  if(role==='DEF'){scores.run-=.32;scores.wide-=wideRole?.05:.22;scores.support+=.08;}
  return Object.keys(scores).reduce((best,k)=>scores[k]>scores[best]?k:best,'support');
}
function worldRunTarget(slot,role,trait,line,ballX,ballY,dir,clock,id){
  const wave=Math.sin(clock*(.65+trait.run*.6)+id*1.7);
  const intent=worldMovementIntent(slot,role,trait,line,ballX,ballY,dir);
  const movement=role==='ATT'?8:role==='MID'?5:2.5;
  const depth=role==='ATT'?7+trait.initiative*4:role==='MID'?4+trait.initiative*3:1.5;
  let x=line.x+trait.preferred*wave*movement*trait.agility,y=line.y+dir*(depth+wave*2.5);
  if(intent==='support'){
    x=line.x+clamp((ballX-line.x)*.18,-5,5)+wave*1.5;
    y=line.y+clamp((ballY-line.y)*.18,-4,4)+dir*wave;
  }else if(intent==='wide'){
    const flank=Math.sign(slot.x-50)||trait.preferred;
    x=line.x+flank*(3+trait.pace*3)+wave*1.5;
    y=line.y+dir*(depth*.65+wave*1.5);
  }
  return {x:clamp(x,5,95),y:clamp(y,7,93)};
}
function teamMatchProfile(lineup){
  const out={finish:0,pace:0,creation:0,cover:0},groups={finish:0,pace:0,creation:0,cover:0};
  for(const x of lineup||[]){
    const p=x.player;if(!p)continue;
    const keys=x.slot.r==='ATT'?['finish','pace']:x.slot.r==='MID'?['creation','cover']:
      x.slot.r==='DEF'?['cover']:['cover'];
    for(const k of keys){
      const attr=({finish:'fin',pace:'vel',creation:'pas',cover:'def'})[k];
      out[k]+=Number(p[attr])||Number(p.ovr)||65;groups[k]++;
    }
  }
  for(const k of Object.keys(out))out[k]=groups[k]?out[k]/groups[k]:65;
  return out;
}
// A possession carries its progress between minutes. A shot or turnover ends the move.
function matchMinute(home,away,minute,previousSide=null){
  const prev=typeof previousSide==='object'&&previousSide?previousSide:
    {side:typeof previousSide==='string'?previousSide:null,progress:35,sequence:0};
  const edge=tacticalEdge(home.style,away.style);
  const intensity=s=>s.style==='press'?1-0.12*minute/95:1;
  const h=Math.max(25,home.atk*intensity(home)),a=Math.max(25,away.atk*intensity(away));
  const base=clamp(.5+.36*Math.log(h/a)+.025*edge+
    .018*((home.style==='control'?1:0)-(away.style==='control'?1:0)),.28,.72);
  const inDuel=!!prev.side&&!prev.shot&&prev.progress>=55;
  const possessionTeam=prev.side==='h'?home:away,pressingTeam=prev.side==='h'?away:home;
  const duelEdge=clamp(((possessionTeam.profile?.creation||65)-
    (pressingTeam.profile?.cover||65))/350,-.065,.065);
  const retain=clamp(.69+(prev.side==='h'?base-.5:.5-base)*.7+
    (prev.progress<55?.045:-.05)+(inDuel?duelEdge:0),.50,.84);
  const side=prev.side?(Math.random()<retain?prev.side:prev.side==='h'?'a':'h'):(Math.random()<base?'h':'a');
  const team=side==='h'?home:away,op=side==='h'?away:home;
  const same=side===prev.side&&!prev.shot;
  const sequence=same?(prev.sequence||0)+1:0;
  const profile=team.profile||{},cover=op.profile?.cover||65;
  const direct=team.style==='direct',press=op.style==='press';
  // Recycle a crowded attack instead of repeating 100% progress at the goal line.
  const recycle=same&&prev.progress>=95;
  const progress=recycle?rnd(64,72):same?clamp((prev.progress||38)+rnd(18,36)+(direct?5:0),0,100):
    clamp(rnd(38,62)+(direct?6:0)+(press?3:0),0,80);
  const phase=(!same&&progress>=50)||(same&&prev.phase==='transition'&&sequence<=1)?
    'transition':progress>=73?'final_third':progress<35?'build':'advance';
  const ratio=clamp(team.atk/Math.max(25,op.def),.62,1.55);
  const shotChance=progress<50?.035:clamp((.19+(progress-50)/100)*
    Math.pow(ratio,.8)*(team.style==='block'?.85:1),.05,.65);
  const space=clamp(((profile.creation||65)-cover)/160,-.12,.12);
  const opening=progress>=73?clamp((progress-73)/22,0,1):0;
  const shot=Math.random()<(recycle?0:shotChance*.65+opening*(.085+space));
  const quality=clamp(.80*(.095+(progress-65)*.0017+(phase==='transition'?.025:0))*
    Math.pow(ratio,.35)*(1+((profile.finish||65)-65)/350)*
    (1-(cover-65)/500),.045,.32);
  const on=shot&&Math.random()<clamp(.35+((profile.finish||65)-65)/230,.25,.60);
  const goal=on&&Math.random()<clamp(quality/.40,.10,.72);
  const chanceType=progress>=77&&sequence<=1?'one_on_one':progress<53?'long':
    team.style==='direct'?'through_ball':progress>=85?'box':'combination';
  const duel=inDuel?(side===prev.side?'won':'lost'):null;
  return {side,phase,progress,sequence,shot,on,goal,chanceType,duel,recycle,xg:shot?quality:0};
}
function resolveShot(side,attacker,minute,event,slot){
  priorResolveShot(side,attacker,minute,event,slot);
  const list=LV.staging?LV.stageEvents:LV.log,entry=list?.at(-1);
  if(!entry?.type?.startsWith('shot_'))return;
  const labels={one_on_one:'cara a cara com o goleiro',long:'de fora da área',
    through_ball:'após receber em profundidade',box:'dentro da área',combination:'após a troca de passes'};
  const detail=labels[event.chanceType];
  if(detail)entry.t=entry.t.replace(/\.$/,'')+' · '+detail+'.';
}
// Store only sector partnerships and tactics used in recent matches.
function partnershipKeys(lineup){
  const keys=[];
  for(let i=0;i<lineup.length;i++)for(let j=i+1;j<lineup.length;j++){
    const a=lineup[i],b=lineup[j],x=a.slot,y=b.slot;
    if(x.r==='GK'||y.r==='GK')continue;
    const flank=(x.x<35&&y.x<35)||(x.x>65&&y.x>65);
    const group=flank?'wide':x.r===y.r?x.r:
      (x.r==='MID'||y.r==='MID')&&Math.abs(x.x-y.x)<=20?
        (x.r==='ATT'||y.r==='ATT'?'ATT':'MID'):null;
    if(group)keys.push(group+':'+Math.min(a.id,b.id)+':'+Math.max(a.id,b.id));
  }
  return keys;
}
function tacticalKey(formation,style){return 'plan:'+formation+':'+style;}
function chemistryReport(club,lineup,formation=club.formation,style=clubStyle(club)){
  const book=club.partnerships||{},sum={DEF:0,wide:0,MID:0,ATT:0},n={};
  const value=k=>clamp((Number(book[k])||0)/540,0,1);
  for(const key of partnershipKeys(lineup)){
    const sector=key.split(':')[0];sum[sector]+=value(key);n[sector]=(n[sector]||0)+1;
  }
  for(const k of Object.keys(sum))sum[k]=n[k]?sum[k]/n[k]:null;
  const plan=value(tacticalKey(formation,style));
  const rating=(k)=>sum[k]??.5;
  const factor=k=>1+.04*(.5*rating(k)+.2*rating('wide')+.15*rating('MID')+.15*plan-.5);
  return {...sum,plan,atk:factor('ATT'),def:factor('DEF')};
}
function recordPartnerships(tally,lineup,formation,style,minutes){
  if(minutes<=0)return;
  for(const key of [...partnershipKeys(lineup),tacticalKey(formation,style)])
    tally[key]=(tally[key]||0)+minutes;
}
function chemistryLine(club,lineup){
  const c=chemistryReport(club,lineup);
  const pct=v=>v==null?'—':Math.round(v*100)+'%';
  return '<details class="central-block"><summary>Entrosamento · '+esc(club.formation)+' · '+pct(c.plan)+' de adaptação</summary>'+
    '<p class="hint">Zaga '+pct(c.DEF)+' · Corredores '+pct(c.wide)+' · Meio '+pct(c.MID)+' · Ataque '+pct(c.ATT)+'</p>'+
    '<p class="hint">O esquema e o estilo de jogo ganham familiaridade com os minutos em campo. Cada dupla acumula experiência no seu setor. O traço indica que não há dupla nesse setor.</p></details>';
}
function lineupContinuity(club,lineup){
  const retained=Array.isArray(club.previousStarters)?
    lineup.filter(x=>club.previousStarters.includes(x.id)).length/Math.max(1,lineup.length):.5;
  return clamp(.55*retained+.45*((Number(club.cohesion)||50)/100),0,1);
}
function updateCohesion(club,lineup,tally={}){
  if(!club||!lineup?.length)return;
  const old=Number.isFinite(club.cohesion)?club.cohesion:50;
  const retained=Array.isArray(club.previousStarters)?
    lineup.filter(x=>club.previousStarters.includes(x.id)).length/lineup.length:.5;
  club.cohesion=clamp(old+1.8*retained-1.2,20,95);
  const next={};
  for(const [key,v] of Object.entries(club.partnerships||{})){
    const prior=clamp(Number(v)||0,0,540);
    if(prior>18&&!tally[key])next[key]=prior-18;
  }
  for(const [key,v] of Object.entries(tally))
    next[key]=Math.min(540,(Number(club.partnerships?.[key])||0)+v);
  club.partnerships=next;
  club.cohesionGames=(Number(club.cohesionGames)||0)+1;
}
function registerWorldInjury(item,side,minute){
  const club=S.clubs[LV[side]],p=item.player;
  if(p.injured||club.squad.filter(x=>!x.injured).length<=11)return;
  const days=ri(3,9)+(p.loadMemory>1.5?4:0),slot=S.agenda&&SEASON_SLOTS[S.agenda.index];
  if(slot)physicalSetback(p,slot.day,days);
  else{p.injured=true;p.fitOnDay=S.day+days*WORLD_DAY;}
  if(club.id===S.clubId)addNews({category:'injury',t:'Boletim médico · '+p.name,
    m:club.name+' informou uma lesão durante a partida aos '+minute+"'. Previsão de "+days+' dias fora.'});
}
function simulateMatch(h,a,day){
  const H=S.clubs[h],A=S.clubs[a];
  const result=priorSimulateMatch(h,a,day);
  if(h===S.clubId||a===S.clubId){
    const slot=S.agenda&&SEASON_SLOTS[S.agenda.index],previous=WORLD_NEWS_CONTEXT;
    WORLD_NEWS_CONTEXT={kind:'match',h,a,gh:result.gh,ga:result.ga,
      competition:slot?agendaLabel(slot):'Série '+H.div,
      shots:{h:result.stats.shH,a:result.stats.shA},events:result.log||[],season:S.season};
    try{addNews({category:'match',t:H.name+' '+result.gh+'-'+result.ga+' '+A.name,
      m:WORLD_NEWS_CONTEXT.competition+' · Resultado da partida.'});}
    finally{WORLD_NEWS_CONTEXT=previous;}
  }
  return result;
}
function finishLive(){
  if(!LV||LV.finished)return;
  const live=LV;
  for(const side of ['h','a'])updateCohesion(S.clubs[live[side]],live[side+'Starters']?.map(id=>({id}))||live[side+'Lineup'],live[side+'Shared']);
  WORLD_NEWS_CONTEXT={kind:'match',h:live.h,a:live.a,gh:live.gh,ga:live.ga,
    competition:live.competitionName,events:live.log||[],shots:{h:live.hShots,a:live.aShots},season:S.season};
  try{return priorFinishLive();}finally{WORLD_NEWS_CONTEXT=null;}
}
function newSeason(){
  const old=S?.season;
  if(!S)return;
  priorNewSeason();
  if(S.season===old)return;
  for(const club of Object.values(S.clubs)){
    club.cohesion=clamp((Number(club.cohesion)||50)*.90+5,20,95);
    const squad=[...club.squad].sort((a,b)=>b.ovr-a.ovr).slice(0,16);
    if(squad.length){
      const quality=squad.reduce((n,p)=>n+p.ovr,0)/squad.length;
      const history=club.memory?.history||[],last=history.at(-1);
      if(!last||last.season!==old){
        club.s=clamp(Math.round((club.s*.8+quality*.2)*10)/10,45,93);
        continue;
      }
      // Recent finishes count more. Reward exceeding expectations, never force rotation.
      const recent=history.slice(-3).reverse();
      let form=0,weight=0;
      for(const [i,row] of recent.entries()){
        const gap=row.expectedPosition-row.position;
        if(!Number.isFinite(gap))continue;
        form+=clamp(gap*.2,-1.5,1.5)*(3-i);weight+=3-i;
      }
      const movement=last.division===club.div?0:club.div==='A'?1:-1;
      const debt=(Number(club.finance?.wageArrears)||0)+(Number(club.finance?.operatingArrears)||0);
      const pressure=clamp((debt+Math.max(0,-club.money||0))/12000000,0,.8);
      const before=club.s;
      const delta=clamp((quality-before)*.18+form/(weight||1)+movement*.8-pressure,-3,3);
      club.s=clamp(Math.round((before+delta)*10)/10,45,93);
      last.progress={before,after:club.s,movement,pressure:Math.round(pressure*10)/10};
    }
  }
  save();
}
function updateLivePossession(minute,homePossessionChance,countMinute=true,event=null){
  if(!LV)return;
  const previous=LV.possessionSide;
  const side=event?.side||((Math.random()<homePossessionChance)?'h':'a');
  LV.possessionSide=side;LV.attackSide=side;
  if(countMinute&&side==='h')LV.hPoss++;
  LV.attackProgress=event?.progress??(previous===side?35:15);
  const support=event?.recycle&&LV[side+'Lineup']?.filter(x=>x.slot.r==='MID')
    .sort((a,b)=>Math.abs((LV.positions?.[side]?.[a.id]||a.slot).y-(side==='h'?35:65))-
      Math.abs((LV.positions?.[side]?.[b.id]||b.slot).y-(side==='h'?35:65)))[0];
  const carrier=support||(event?.shot?pickScorerSide(side):chooseLiveCarrier(side,LV.attackProgress));
  if(!carrier)return;
  LV.possessionPlayerId=carrier.id;LV.possessionPlayerName=carrier.player.name;
  const club=S.clubs[LV[side]];
  const phase=LV.attackProgress<35?'saída de bola':LV.attackProgress<73?'avanço no meio':'último terço';
  LV.possessionLabel=club.abbr+' · '+carrier.player.name+' · '+phase;
  const p=LV.positions?.[side]?.[carrier.id]||carrier.slot;
  LV.targetX=clamp(p.x,8,92);
  LV.targetY=side==='h'?92-LV.attackProgress*.84:8+LV.attackProgress*.84;
  if(previous!==side)pushLog(minute,club.abbr+' recupera a bola com '+carrier.player.name+'.');
  else if(minute%5===0)pushLog(minute,carrier.player.name+' participa da construção.');
  return carrier;
}
// Finishing selection uses the assigned role, location and individual attributes.
// Receiver preference depends on the phase, passing skill and space from the ball.
function worldReceiverWeight(item,side,progress,ball,position,opponents=[]){
  const p=item.player,role=item.slot.r;
  const weights=progress<22?{GK:1.8,DEF:4,MID:2.5,ATT:.5}:
    progress<62?{GK:.1,DEF:1.5,MID:4,ATT:2}:
    {GK:.03,DEF:.5,MID:3,ATT:4.5};
  const skill=clamp((Number(p.tec)||65)/75,.65,1.35);
  const vision=clamp((Number(p.pas)||65)/75,.65,1.35);
  const fatigue=clamp(1-(Number(p.fatigue)||0)/220,.5,1);
  const pos=position||item.slot;
  const distance=ball?Math.hypot(pos.x-ball.x,pos.y-ball.y):12;
  const proximity=clamp(1.15-distance/100,.65,1.15);
  let nearest=18,lane=12;
  for(const o of opponents){
    nearest=Math.min(nearest,Math.hypot(o.x-pos.x,o.y-pos.y));
    if(!ball||distance<1)continue;
    const dx=pos.x-ball.x,dy=pos.y-ball.y;
    const t=((o.x-ball.x)*dx+(o.y-ball.y)*dy)/(distance*distance);
    if(t>.15&&t<.85)lane=Math.min(lane,Math.hypot(o.x-ball.x-t*dx,o.y-ball.y-t*dy));
  }
  const space=clamp(1+(nearest-12)/60-(12-lane)/55,.65,1.10);
  const forward=ball?clamp((side==='h'?ball.y-pos.y:pos.y-ball.y)/35,-1,1):0;
  const progression=1+forward*.10*vision;
  return (weights[role]||.1)*skill*vision*fatigue*proximity*space*progression;
}
function worldFinisherWeight(item,side,position){
  const p=item.player,role=item.slot.r;
  if(role==='GK')return 0;
  const natural=({ATA:'ATT',PON:'ATT',MEI:'MID',VOL:'MID',LAT:'DEF',ZAG:'DEF'})[p.pos]||'MID';
  const roleWeight=({ATT:8,MID:3,DEF:1})[role]||1;
  const y=position?.y??item.slot.y,depth=clamp(side==='h'?100-y:y,0,100);
  const finish=clamp((Number(p.fin)||65)/75,.65,1.35);
  const touch=clamp((Number(p.tec)||65)/75,.65,1.35);
  const fatigue=clamp(1-(Number(p.fatigue)||0)/220,.5,1);
  return roleWeight*(natural===role?1:.82)*(.55+depth/100)*finish*finish*touch*fatigue;
}
function pickScorerSide(side){
  const lineup=LV[side+'Lineup']||[];
  const weighted=lineup.map(x=>({x,w:worldFinisherWeight(x,side,LV.positions?.[side]?.[x.id])}));
  let n=Math.random()*weighted.reduce((a,b)=>a+b.w,0);
  for(const v of weighted){if(v.w>0&&(n-=v.w)<=0)return v.x;}
  return weighted.find(v=>v.w>0)?.x||lineup[0]||null;
}
// At 4x a capped 100ms frame advances 0.12 minutes. Leave room for the last frame.
const WORLD_SHOT_END=.875;
// Replay the result picked by matchMinute without consuming simulation randomness.
function planBreakaway(side,start,runner,shot){
  const home=side==='h',other=home?'a':'h',depth=d=>home?d:100-d;
  const keeper=LV[other+'Lineup']?.find(x=>x.slot.r==='GK');
  if(!keeper)return null;
  const k=LV.positions?.[other]?.[keeper.id]||keeper.slot;
  const lane=clamp(runner.x,40,60),sign=shot.x<50?-1:1;
  const receive={...runner,x:lane,y:depth(25)};
  const hit={...runner,x:50+(lane-50)*.55,y:depth(13)};
  const close={x:50+(hit.x-50)*.6,y:depth(8)};
  const save=shot.type==='shot_save',miss=shot.type==='shot_miss';
  const reach={x:close.x+sign*2,y:depth(7)};
  const end=save?{...reach}:{x:50+sign*(miss?12:4),y:depth(0)};
  return {path:[start,receive,hit,end,end],runner,other,keeperId:keeper.id,
    origin:{x:k.x,y:k.y},close,reach};
}
function advanceBreakaway(v,phase){
  const b=v.breakaway,[start,receive,hit,end]=v.path;
  const blend=(a,z,t)=>{
    t=clamp(t,0,1);
    return {x:a.x+(z.x-a.x)*t,y:a.y+(z.y-a.y)*t};
  };
  const pass=phase<.46,dribble=phase<.70,flight=(phase-.70)/(WORLD_SHOT_END-.70);
  const runner=pass?blend(b.runner,receive,phase/.46):blend(receive,hit,(phase-.46)/.24);
  const keeper=dribble?blend(b.origin,b.close,phase/.70):blend(b.close,b.reach,flight);
  const ball=pass?blend(start,receive,phase/.46):dribble?runner:blend(hit,end,flight);
  LV.ballX=ball.x;LV.ballY=ball.y;
  v.actors={runner,keeper};
  v.playerId=!pass&&dribble?receive.id:null;
  v.action=phase>=WORLD_SHOT_END?({shot_goal:'Gol',shot_save:'Defesa do goleiro',shot_miss:'Bola fora'})[v.shot]:
    pass?'Passe em profundidade':dribble?'Cara a cara':'Finalização';
  v.label=S.clubs[LV[v.side]].abbr+' · '+receive.name+' · '+v.action;
  if(phase>=WORLD_SHOT_END&&LV.stageEvents?.length)flushLiveEvents();
}
function buildVisualPlay(minute,events){
  if(!LV)return;
  const shot=events.find(e=>e.type?.startsWith('shot_'));
  const side=shot?.team||LV.possessionSide;if(!side)return;
  const lineup=LV[side+'Lineup']||[];
  const final=lineup.find(x=>x.id===(shot?.playerId??LV.possessionPlayerId))||lineup[0];
  if(!final)return;
  const point=x=>{const p=LV.positions?.[side]?.[x.id]||x.slot;
    return {x:clamp(p.x,5,95),y:clamp(p.y,5,95),id:x.id,name:x.player.name};};
  const start={x:LV.ballX,y:LV.ballY,id:null};
  const target=point(final);
  if(shot&&LV.playState?.chanceType==='one_on_one'&&shot.playerId===final.id){
    const breakaway=planBreakaway(side,start,target,shot);
    if(breakaway){
      LV.visual={side,minute,breakaway,path:breakaway.path,playerId:null,shot:shot.type,
        phase:LV.lastPhase||'transition',action:'',label:''};
      return;
    }
  }
  let finish=null;
  if(shot){
    const home=side==='h',other=home?'a':'h',depth=d=>home?d:100-d;
    const keeper=LV[other+'Lineup']?.find(x=>x.slot.r==='GK');
    const distant=LV.playState?.chanceType==='long';
    const distance=distant?31:clamp(45-(LV.playState?.progress??70)*.34,11,27);
    const origin={...target};
    target.x=clamp(origin.x,32,68);target.y=depth(distance);
    if(keeper&&shot.playerId===final.id){
      const k=LV.positions?.[other]?.[keeper.id]||keeper.slot;
      const sign=shot.x<50?-1:1,save=shot.type==='shot_save';
      const reach={x:50+sign*3,y:depth(5)};
      const end=save?{...reach}:{x:50+sign*(shot.type==='shot_miss'?12:5),y:depth(0)};
      finish={runner:origin,other,keeperId:keeper.id,origin:{x:k.x,y:k.y},reach,end};
    }
  }
  const outlet=!shot&&LV.playState?.recycle?{...target}:null;
  if(!shot)target.y=clamp(LV.targetY,7,93);
  const candidates=lineup.filter(x=>x.id!==final.id&&x.slot.r!=='GK');
  const nearest=(x,y,skip)=>candidates.filter(v=>v.id!==skip).sort((a,b)=>{
    const A=point(a),B=point(b);
    return Math.hypot(A.x-x,A.y-y)-Math.hypot(B.x-x,B.y-y);
  })[0];
  const first=nearest(start.x,start.y)||final;
  const second=nearest((start.x+target.x)/2,(start.y+target.y)/2,first.id)||final;
  const support=point(second),lead=point(first);
  const phase=LV.playState?.phase,home=side==='h',dir=home?-1:1;
  // Select a route from the available space without changing simulation randomness.
  const width=Math.abs(target.x-50),advance=dir*(target.y-start.y);
  const route=outlet?'recycle':width>17&&advance>8?'cross':
    phase==='transition'&&advance>12?'through':
    Math.abs(lead.x-target.x)<16&&advance>5?'give_go':'carry';
  if(route==='cross'){
    lead.x=clamp(start.x+(start.x<50?-4:4),6,94);
    support.x=clamp((lead.x+target.x)/2,8,92);
    support.y=clamp(target.y-dir*4,6,94);
  }else if(route==='through'){
    support.x=target.x;
    support.y=clamp(target.y-dir*5,6,94);
  }else if(route==='give_go'){
    support.x=target.x;
    support.y=target.y;
  }else if(route==='carry'){
    lead.x=target.x;lead.y=target.y;lead.id=target.id;lead.name=target.name;
    support.x=target.x;support.y=target.y;support.id=target.id;support.name=target.name;
  }
  LV.visual={side,minute,finish,outlet,route,path:[start,lead,support,target,
    finish?finish.end:shot?{x:shot.x,y:shot.y,id:null}:target],playerId:final.id,shot:shot?.type||null,
    phase:LV.lastPhase||'build',duel:LV.playState?.duel||null,action:'',label:''};
}
function advanceVisualPlay(){
  if(!LV?.visual)return;
  const v=LV.visual,phase=clamp(LV.curMin-Math.max(0,v.minute-1),0,1);
  if(v.breakaway){advanceBreakaway(v,phase);return;}
  if(v.outlet){
    const start=v.path[0],target=v.path[3],k=clamp(phase/.85,0,1);
    const t=k*k*(3-2*k);
    LV.ballX=start.x+(target.x-start.x)*t;LV.ballY=start.y+(target.y-start.y)*t;
    v.receiver={x:v.outlet.x+(target.x-v.outlet.x)*k,y:v.outlet.y+(target.y-v.outlet.y)*k};
    v.playerId=k===1?target.id:null;
    v.action='Recuo para reorganizar';
    v.label=S.clubs[LV[v.side]].abbr+' · '+target.name+' · '+v.action;
    if(phase>=.85&&LV.stageEvents?.length)flushLiveEvents();
    return;
  }
  const times=[0,.23,.48,.73,v.shot ? WORLD_SHOT_END : 1];let seg=0;
  while(seg<3&&phase>times[seg+1])seg++;
  const a=v.path[seg],b=v.path[seg+1];
  const raw=clamp((phase-times[seg])/(times[seg+1]-times[seg]),0,1);
  const t=raw*raw*(3-2*raw);
  LV.ballX=a.x+(b.x-a.x)*t;LV.ballY=a.y+(b.y-a.y)*t;
  if(v.finish){
    const f=v.finish,hit=v.path[3],run=clamp(phase/.73,0,1);
    const move=(from,to,k)=>({x:from.x+(to.x-from.x)*k,y:from.y+(to.y-from.y)*k});
    v.actors={runner:move(f.runner,hit,run),keeper:move(f.origin,f.reach,seg===3?t:0)};
  }
  const carrier=seg===3?v.path[3]:b;
  v.playerId=(seg===3&&v.shot)||(v.finish&&seg===2&&raw<.96)?null:carrier.id;
  v.action=seg===3&&v.shot?'Finaliza\u00e7\u00e3o':seg===0&&v.duel==='lost'?'Desarme e recupera\u00e7\u00e3o':
    seg===0&&v.duel==='won'?'Prote\u00e7\u00e3o da bola':seg===0?'Recupera\u00e7\u00e3o e apoio':
    seg===1?'Passe entre linhas':v.phase==='transition'?'Contra-ataque':'Entrada no ataque';
  if(v.finish&&seg===2)v.action=({cross:'Cruzamento',through:'Passe em profundidade',give_go:'Tabela',carry:'Condução'})[v.route]||'Passe para finalizar';
  if(v.shot&&phase>=WORLD_SHOT_END)v.action=({shot_goal:'Gol',shot_save:'Defesa do goleiro',shot_miss:'Bola fora'})[v.shot];
  v.label=S.clubs[LV[v.side]].abbr+' · '+(carrier.name||'Bola em disputa')+' · '+v.action;
  if(phase>=(v.shot ? WORLD_SHOT_END : .82)&&LV.stageEvents?.length)flushLiveEvents();
}
// Assign distinct opponents to defenders, prioritising threats near their own goal.
function assignWorldMarks(defenders,opponents,home,pressers){
  const marks={},used=new Set(),available=opponents.filter(p=>p.role!=='GK');
  const pairs=[];
  for(const d of defenders){
    if(d.role==='GK'||pressers.includes(d.id))continue;
    for(const o of available){
      const horizon=clamp((d.vision||1)*.45,.2,.7);
      const ox=clamp(o.x+(o.vx||0)*horizon,4,96),oy=clamp(o.y+(o.vy||0)*horizon,4,96);
      const distance=Math.hypot(d.x-ox,d.y-oy);
      const danger=home?o.y:100-o.y;
      const rolePenalty=(d.role==='ATT'?5:d.role==='MID'?2:0)-clamp((d.coverSkill||1)-1,-.35,.35)*4;
      pairs.push({d,o,cost:distance-danger*.06+rolePenalty});
    }
  }
  pairs.sort((a,b)=>a.cost-b.cost);
  for(const {d,o} of pairs){
    if(marks[d.id]||used.has(o.id))continue;
    marks[d.id]=o;used.add(o.id);
  }
  return marks;
}
// Velocity changes gradually and never overshoots the target, even after a slow frame.
function steerWorldPlayer(p,tx,ty,pace,dt,agility=1){
  dt=clamp(Number(dt)||0,0,.1);
  if(!dt)return;
  tx=clamp(tx,4,96);ty=clamp(ty,4,96);
  const dx=tx-p.x,dy=ty-p.y,dist=Math.hypot(dx,dy);
  if(dist<.015){p.vx=0;p.vy=0;return;}
  const speed=Math.min(pace,dist/dt,Math.sqrt(52*clamp(pace/10,.75,1.3)*dist));
  const vx=dx/dist*speed,vy=dy/dist*speed;
  const oldX=Number(p.vx)||0,oldY=Number(p.vy)||0;
  const ax=vx-oldX,ay=vy-oldY,change=Math.hypot(ax,ay);
  const mix=change?Math.min(1,26*clamp(pace/10,.75,1.3)*clamp(agility,.65,1.35)*dt/change):1;
  let nx=oldX+ax*mix,ny=oldY+ay*mix;
  const magnitude=Math.hypot(nx,ny);
  if(magnitude>pace){nx*=pace/magnitude;ny*=pace/magnitude;}
  let mx=nx*dt,my=ny*dt;
  if(mx*dx+my*dy>dist*dist){mx=dx;my=dy;nx=0;ny=0;}
  p.x=clamp(p.x+mx,4,96);p.y=clamp(p.y+my,4,96);
  p.vx=nx;p.vy=ny;
}
// Shared line targets keep the team compact while leaving individual movement to steering.
function worldSectorShape(side,ballX,ballY,attack,style='balanced',mentality=0){
  const home=side==='h',dir=home?-1:1;
  const depth=home?100-ballY:ballY;
  const shift=clamp((depth-50)*.24,-12,12);
  const risk=clamp(Number(mentality)||0,-1,1);
  const width=(attack?1.12:.82)*(style==='control'&&attack ? .94:style==='direct'&&attack?1.07:1);
  const posture=dir*risk*(attack?5:3);

  return (slot,role)=>{
    if(role==='GK')return {x:50+(ballX-50)*.23,y:home?94:6};
    const line=role==='DEF'?0:role==='MID'?1:2;
    const base=slot.y+dir*shift;
    const support=attack?line*2:-line*1.5;
    return {x:clamp(50+(slot.x-50)*width+(ballX-50)*.20,5,95),
      y:clamp(base+dir*support+posture,7,93)};
  };
}
// Pose is visual only. Sample actual displacement, including scripted runs.
function worldBody(p,old,dt,trait,dir,contact){
  const b=p.body||(p.body={angle:dir*Math.PI/2,phase:0,speed:0,lean:0,turn:0,brace:0});
  const dx=p.x-old.x,dy=p.y-old.y,d=Math.min(16*dt,Math.hypot(dx,dy));
  const speed=d/dt,k=1-Math.exp(-12*dt);
  const delta=speed>.25?Math.atan2(dy,dx)-b.angle:0;
  const turn=clamp(Math.atan2(Math.sin(delta),Math.cos(delta)),-7*dt*trait.agility,7*dt*trait.agility);
  b.angle+=turn;
  b.phase=(b.phase+d*1.35)%(2*Math.PI);
  b.turn+=(clamp(turn/(7*dt),-1,1)-b.turn)*k;
  b.lean+=(clamp((speed-b.speed)*.38+speed*.07,-1,1)-b.lean)*k;
  b.speed+=(speed-b.speed)*k;
  b.brace+=(contact/trait.strength-b.brace)*k;
  return b;
}
function updatePlayerMotion(dt){
  if(!LV)return;
  dt=clamp(Number(dt)||0,0,.1);
  if(!dt)return;
  LV.positions=LV.positions||{};LV.motionClock=(LV.motionClock||0)+dt;
  const attackingSide=LV.visual?.side||LV.possessionSide;
  const snapshot={h:[],a:[]};
  for(const side of ['h','a']){
    const positions=LV.positions[side]||(LV.positions[side]={});
    for(const item of LV[side+'Lineup']||[]){
      const p=positions[item.id]||(positions[item.id]={x:item.slot.x,y:item.slot.y});
      snapshot[side].push({id:item.id,x:p.x,y:p.y,vx:p.vx||0,vy:p.vy||0,vision:clamp((Number(item.player.pas)||65)/75,.65,1.35),coverSkill:clamp((Number(item.player.def)||65)/75,.65,1.35),pace:clamp((Number(item.player.vel)||65)/70,.72,1.35),role:item.slot.r});
    }
  }
  for(const side of ['h','a']){
    const home=side==='h',dir=home?-1:1,attack=side===attackingSide;
    const shape=worldSectorShape(side,LV.ballX,LV.ballY,attack,LV[side+'Style'],LV[side+'Mentality']);
    const opposition=snapshot[home?'a':'h'];
    const pressure=attack?[]:snapshot[side].filter(p=>p.role!=='GK').sort((a,b)=>
      Math.hypot(a.x-LV.ballX,a.y-LV.ballY)/a.pace-a.coverSkill*1.5-(Math.hypot(b.x-LV.ballX,b.y-LV.ballY)/b.pace-b.coverSkill*1.5)).slice(0,2).map(p=>p.id);
    const marks=attack?{}:assignWorldMarks(snapshot[side],opposition,home,pressure);
    for(const item of LV[side+'Lineup']||[]){
      const slot=item.slot,role=slot.r,p=LV.positions[side][item.id];
      const v=LV.visual,b=v?.breakaway||v?.finish;
      if(v?.receiver&&side===v.side&&item.id===v.outlet.id){
        Object.assign(p,v.receiver,{vx:0,vy:0});
        continue;
      }
      if(b&&v.actors){
        const pose=side===v.side&&item.id===b.runner.id?v.actors.runner:
          side===b.other&&item.id===b.keeperId?v.actors.keeper:null;
        if(pose){
          p.x=pose.x;p.y=pose.y;p.vx=0;p.vy=0;
          continue;
        }
      }
      const trait=athleteProfile(item.player),clock=LV.motionClock;
      const wave=Math.sin(clock*(.65+trait.run*.6)+item.id*1.7);
      const carrier=LV.visual?.side===side&&LV.visual.playerId===item.id;
      let tx=slot.x,ty=slot.y;
      if(role==='GK'){
        tx=50+(LV.ballX-50)*.23;ty=home?94:6;
        if(LV.visual?.shot&&LV.visual.side!==side&&LV.visual.playerId===null){
          tx=clamp(LV.ballX,37,63);ty=home?94:6;
        }
      }else if(carrier){tx=LV.ballX;ty=LV.ballY;}
      else if(attack){
        const line=shape(slot,role);
        const runTarget=worldRunTarget(slot,role,trait,line,LV.ballX,LV.ballY,dir,clock,item.id);
        tx=runTarget.x;ty=runTarget.y;
        if(role==='ATT'&&slot.x!==50)tx+=Math.sign(slot.x-50)*3;
      }else if(pressure.includes(item.id)){
        // First defender challenges. The second covers the inside lane toward goal.
        const first=pressure[0]===item.id;
        const contest=LV.visual?.duel && LV.curMin-Math.max(0,LV.visual.minute-1)<=.23;
        const gap=first?(contest?1:2.4):7;
        const length=Math.hypot(50-LV.ballX,(home?100:0)-LV.ballY)||1;
        tx=LV.ballX+(50-LV.ballX)*gap/length;
        ty=LV.ballY+((home?100:0)-LV.ballY)*gap/length;
        if(!first)tx+=clamp((slot.x-LV.ballX)*.3,-5,5);
      }else{
        const mark=marks[item.id];
        const line=shape(slot,role);
        tx=line.x;
        ty=line.y-dir*3+wave*1.3;
        if(mark){
          tx=tx*.58+clamp(mark.x,slot.x-16,slot.x+16)*.42;
          ty=ty*.58+clamp(mark.y-dir*3,slot.y-16,slot.y+16)*.42;
        }
      }
      if(role!=='GK'&&!carrier){
        let sx=0,sy=0;
        for(const mate of snapshot[side]){
          if(mate.id===item.id)continue;
          const dx=p.x-mate.x,dy=p.y-mate.y,d=Math.hypot(dx,dy);
          if(d>0&&d<3.8){const force=(3.8-d)/3.8*3;sx+=dx/d*force;sy+=dy/d*force;}
        }
        tx+=sx;ty+=sy;
      }
      const pace=(carrier?12:role==='GK'?4:pressure.includes(item.id)?9:7.2)*trait.pace*
        Math.max(.60,1-(item.player.fatigue||0)/220);
      steerWorldPlayer(p,tx,ty,pace,dt,trait.agility);
    }
  }
  for(const side of ['h','a']){
    const rivals=snapshot[side==='h'?'a':'h'];
    for(const [i,item] of (LV[side+'Lineup']||[]).entries()){
      const old=snapshot[side][i],p=LV.positions[side][item.id];
      let contact=0;
      if(Math.hypot(old.x-LV.ballX,old.y-LV.ballY)<6){
        for(const o of rivals){
          const dx=old.x-o.x,r=Math.hypot(dx,old.y-o.y);
          if(r<4)contact+=Math.sign(dx||1)*(1-r/4);
        }
      }
      worldBody(p,old,dt,athleteProfile(item.player),side==='h'?-1:1,clamp(contact,-1,1));
    }
  }
}
function kitDistance(a,b){
  const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
  const d=rgb(a).map((x,i)=>x-rgb(b)[i]);
  return Math.hypot(...d);
}
function clubStrip(c){
  const color=(v,f)=>/^#[a-f0-9]{6}$/i.test(v)?v:f;
  const main=color(c.c1,'#245697'),trim=color(c.c2,'#f8f8f3');
  return WORLD_KITS[c.name]||[main,trim,'solid',trim,main,trim];
}
function matchKit(club,side,other){
  const raw=clubStrip(club);
  if(side==='h')return raw;
  const home=clubStrip(other);
  const patterned=k=>['bands','stripe','diag'].includes(k[2]);
  const clash=kitDistance(raw[0],home[0])<125||
    (patterned(raw)&&kitDistance(raw[1],home[0])<105)||
    (patterned(home)&&kitDistance(raw[0],home[1])<105);
  if(!clash)return raw;
  const options=[raw[1],raw[5],'#f8f8f3','#151922'];
  const score=c=>kitDistance(c,home[0])+(patterned(home) ? .55*kitDistance(c,home[1]):0);
  const main=options.filter(c=>kitDistance(c,home[0])>=125).sort((a,b)=>score(b)-score(a))[0];
  const trim=kitDistance(main,raw[0])>95?raw[0]:raw[1];
  return [main,trim,'solid',main,main,trim];
}
let lastFieldKits;
function fieldKits(h,a){
  if(lastFieldKits?.home===h&&lastFieldKits.away===a)return lastFieldKits.value;
  const home=matchKit(h,'h',a),away=matchKit(a,'a',h);
  const used=[home[0],away[0],home[1],away[1]];
  const keeper=()=>{
    const palette=['#ffbe18','#ff62bb','#45efff','#b0ff42','#9352ff','#ff7226'];
    const score=c=>Math.min(...used.map(v=>kitDistance(c,v)));
    const shirt=palette.sort((a,b)=>score(b)-score(a))[0];
    used.push(shirt);
    return [shirt,'#122232','solid',shirt,shirt,'#122232'];
  };
  const value={h:home,a:away,hGK:keeper(),aGK:keeper()};
  lastFieldKits={home:h,away:a,value};return value;
}
function kitMark(k){
  const [main,trim,pattern,,,third]=k;
  const angle={stripe:'90deg',bands:'0deg',sash:'135deg',diag:'120deg',chest:'0deg',bar:'0deg',vee:'45deg'}[pattern];
  const paint=angle?'linear-gradient('+angle+','+main+' 33%,'+trim+' 33% 53%,'+third+' 53% 68%,'+main+' 68%)':main;
  return '<i aria-hidden="true" class="kit-swatch" style="background:'+paint+'"></i>';
}
function worldKitLegend(){
  if(!LV)return '';
  const h=S.clubs[LV.h],a=S.clubs[LV.a],kits=fieldKits(h,a);
  const team=(c,key)=>'<span>'+kitMark(kits[key])+esc(c.abbr)+' <small>GK '+kitMark(kits[key+'GK'])+'</small></span>';
  return '<div class="mini-pitch-legend">'+team(h,'h')+'<span>⚽</span>'+team(a,'a')+'</div>';
}
// Screen-space touches never change the simulation or its shot endpoints.
function worldTouch(v,phase,trait,body,dx,dy,owner,challenger){
  const near=clamp((10-Math.hypot(dx,dy))/6,0,1);
  const pulse=(at,width)=>clamp(1-Math.abs(phase-at)/width,0,1);
  const duel=v?.duel&&phase<.23?near*pulse(.12,.11):0;
  const active=owner&&v&&!v.outlet&&phase>=0&&phase<=(v.breakaway ? .70 : .73);
  const receive=active?near*(v.breakaway?pulse(.46,.065):
    Math.max(pulse(.23,.065),pulse(.48,.065),pulse(.73,.065))):0;
  const carry=active&&(v.route==='carry'||v.breakaway&&phase>=.46);
  const t=carry?clamp((phase-(v.breakaway ? .46 : 0))/(v.breakaway ? .24 : .73),0,1):0;
  const cut=near*Math.sin(Math.PI*t)*Math.sin(4*Math.PI*t)*trait.preferred*trait.touch;
  const tap=carry?near*Math.sin(Math.PI*t)*(.6+.4*Math.cos(body.phase*2)):0;
  const shield=owner?duel:0,tackle=challenger?duel:0;
  const pass=active&&!carry?near*Math.max(pulse(.23,.04),pulse(.48,.04)):0;
  const weight=Math.max(receive,tap,shield,tackle,pass);
  const foot=Math.abs(dx)>1?Math.sign(dx):trait.preferred;
  return {foot,weight,cut,shield,tackle,pass,
    x:cut*2.1+tap*Math.cos(body.angle)*2.4,
    y:tap*Math.sin(body.angle)*1.7-receive*.8};
}
function drawField(){
  const c=document.getElementById('field');if(!c||!LV)return;
  const ctx=c.getContext('2d');if(!ctx)return;
  const W=c.width/DPR,H=c.height/DPR,P=(x,y)=>projectPitch(x,y,W,H);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#24567a');bg.addColorStop(.25,'#163b4b');bg.addColorStop(1,'#122b36');
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  const poly=pts=>{ctx.beginPath();pts.forEach(([x,y],i)=>{const p=P(x,y);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.closePath();};
  const line=pts=>{ctx.beginPath();pts.forEach(([x,y],i)=>{const p=P(x,y);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.stroke();};
  for(let i=0;i<12;i++){poly([[0,i*100/12],[100,i*100/12],[100,(i+1)*100/12],[0,(i+1)*100/12]]);
    ctx.fillStyle=i%2?'#288153':'#31915c';ctx.fill();}
  ctx.strokeStyle='#d9f6df';ctx.lineWidth=1.3;
  const rect=(x,y,w,h)=>line([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]);
  rect(0,0,100,100);line([[0,50],[100,50]]);
  line(Array.from({length:49},(_,i)=>[50+10*Math.cos(i*Math.PI/24),50+7*Math.sin(i*Math.PI/24)]));
  for(const y of [0,87])rect(23,y,54,13);
  for(const y of [0,95])rect(36,y,28,5);
  const kits=fieldKits(S.clubs[LV.h],S.clubs[LV.a]);
  const players=[];
  for(const side of ['h','a'])for(const item of LV[side+'Lineup']||[]){
    const pos=LV.positions?.[side]?.[item.id]||item.slot;
    players.push({side,item,pos,p:P(pos.x,pos.y)});
  }
  players.sort((a,b)=>a.p.y-b.p.y);
  const ball=P(LV.ballX,LV.ballY);
  const rival=LV.visual?.duel?players.filter(q=>q.side!==LV.visual.side&&q.item.slot.r!=='GK')
    .sort((a,b)=>Math.hypot(a.p.x-ball.x,a.p.y-ball.y)-Math.hypot(b.p.x-ball.x,b.p.y-ball.y))[0]:null;
  let offsetX=0,offsetY=0;
  for(const {side,item,pos,p} of players){
    const carrier=LV.visual?LV.visual.side===side&&LV.visual.playerId===item.id:LV.possessionPlayerId===item.id;
    const s=p.scale*Math.max(.75,Math.min(1.28,W/440)),x=p.x,y=p.y;
    const trait=athleteProfile(item.player),bulk=trait.build==='forte'?1.2:trait.build==='leve'?.87:1;
    const kit=item.slot.r==='GK'?kits[side+'GK']:kits[side];
    const body=pos.body||{angle:side==='h'?-Math.PI/2:Math.PI/2,phase:0,speed:0,turn:0,lean:0,brace:0};
    const moving=clamp(body.speed/6,0,1),gait=Math.sin(body.phase)*moving;
    const fx=Math.cos(body.angle),fy=Math.sin(body.angle);
    const v=LV.visual,phase=v?LV.curMin-Math.max(0,v.minute-1):0;
    const hit=v?.breakaway?.runner.id??v?.finish?.runner.id??v?.path?.[3]?.id;
    const kick=v?.shot&&side===v.side&&item.id===hit?clamp(1-Math.abs(phase-(v.breakaway ? .70 : .73))/.105,0,1):0;
    const dx=(ball.x-x)/s,dy=(ball.y-y)/s;
    const releasing=v?.side===side&&!v.breakaway&&!v.outlet&&
      ((phase>.23&&phase<.27&&v.path?.[1]?.id===item.id)||(phase>.48&&phase<.52&&v.path?.[2]?.id===item.id));
    const touch=worldTouch(v,phase,trait,body,dx,dy,carrier||releasing,rival?.item===item);
    if(carrier&&v&&phase<(v.breakaway ? .70 : .73)){offsetX=s*touch.x;offsetY=s*touch.y;}
    const sway=Math.cos(body.phase)*moving*.75+touch.cut-touch.foot*touch.weight*.8;
    const hip=x+s*(sway+body.brace),chest=hip+s*(fx*body.lean*2.2-body.turn*fy*1.9+body.brace+touch.foot*(touch.tackle*2-touch.shield*1.6)-touch.cut*1.25);
    const lift=s*(Math.abs(gait)*.85-Math.abs(body.turn)*.8-Math.abs(body.brace)-kick*.6-touch.tackle*2-touch.shield);
    const shoulder=y-15*s-lift,twist=s*(gait*.7+body.turn+kick+touch.foot*touch.pass);
    ctx.fillStyle='rgba(0,25,26,.38)';ctx.beginPath();ctx.ellipse(x+2*s,y+2*s,8*s*bulk,3.4*s,0,0,Math.PI*2);ctx.fill();
    if(carrier){ctx.strokeStyle='#ffeb83';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,10*s,4.7*s,0,0,Math.PI*2);ctx.stroke();}
    const limb=(color,width,pts)=>{ctx.strokeStyle=color;ctx.lineWidth=width*s;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.stroke();};
    const skin=['#e7b38a','#c88a5d','#955d3e','#75452f'][worldHash(item.player.name)%4];
    for(const sign of [-1,1]){
      const strike=sign===trait.preferred?kick:0;
      const blend=sign===touch.foot?touch.weight*(1-kick):0;
      const reach=sign*gait*3.7,baseFoot=x+s*(sign*(3.1-Math.abs(fx))+fx*reach+strike*sign*2);
      const baseGround=y+s*(fy*reach*.65-Math.max(0,sign*Math.cos(body.phase))*moving*2-strike*3.6);
      const foot=baseFoot+blend*(x+s*clamp(dx+touch.x,-6,6)-baseFoot);
      const ground=baseGround+blend*(y+s*clamp(dy+touch.y,-4,3)-baseGround);
      limb(kit[4],2.8,[[hip+sign*2*s,y-7*s-lift],[(hip+foot)/2+s*(sign+fx*moving),ground-3.4*s],[foot,ground]]);
      limb('#172937',2.2,[[foot,ground],[foot+s*(fx*2+sign),ground+s*fy]]);
      const arm=chest+sign*4*s*bulk;
      limb(skin,2.5,[[arm,shoulder+sign*twist],[arm+s*(sign*2.6-fx*reach*.6),shoulder+4*s],[arm+s*(sign*2-fx*reach),shoulder+s*(7-moving*2-fy*reach*.6)]]);
    }
    ctx.fillStyle=kit[3];ctx.fillRect(hip-4*s*bulk,y-9*s-lift,8*s*bulk,3.5*s);
    ctx.beginPath();ctx.moveTo(chest-5*s*bulk,shoulder-s-twist);ctx.lineTo(chest+5*s*bulk,shoulder-s+twist);
    ctx.lineTo(hip+4*s*bulk,y-9*s-lift);ctx.lineTo(hip-4*s*bulk,y-9*s-lift);ctx.closePath();
    ctx.fillStyle=kit[0];ctx.fill();
    ctx.save();ctx.clip();ctx.fillStyle=kit[1];
    const panel=(color,left,top,width,height)=>{
      ctx.fillStyle=color;ctx.fillRect(chest+left*s*bulk,shoulder+top*s,width*s*bulk,height*s);
    };
    if(kit[2]==='bands'||kit[2]==='stripe'){
      for(const i of [-4,0,4]){
        if(kit[2]==='stripe'){
          panel(kit[1],i-1,-3,2,13);
          if(kit[5]!==kit[1])panel(kit[5],i+1,-3,.65,13);
        }else{
          panel(kit[1],-8,i+2,16,2);
          if(kit[5]!==kit[1])panel(kit[5],-8,i+4,16,.7);
        }
      }
    }else if(kit[2]==='chest'||kit[2]==='bar'){
      panel(kit[1],-8,1,16,1.55);panel(kit[5],-8,2.95,16,1.55);
    }else if(kit[2]==='sash'||kit[2]==='diag'){
      ctx.translate(chest,shoulder+2*s);ctx.rotate(kit[2]==='diag'?-.55:.72);
      for(const i of (kit[2]==='diag'?[-4,0,4]:[0]))ctx.fillRect((i-1.3)*s,-9*s,2.6*s,18*s);
    }else if(kit[2]==='vee'){
      limb(kit[1],1.7,[[chest-5*s,shoulder],[chest,shoulder+4*s],[chest+5*s,shoulder]]);
    }else{
      panel(kit[1],-1.6,-1,3.2,1.6);panel(kit[5],-7,5,14,1);
    }
    ctx.restore();
    ctx.fillStyle=skin;ctx.beginPath();ctx.arc(chest+fx*s,shoulder-4*s,3.2*s,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#30252a';ctx.beginPath();ctx.arc(chest+fx*s,shoulder-5*s,2.9*s,Math.PI,Math.PI*2);ctx.fill();
    if(carrier){ctx.font='bold '+Math.max(10,11*s)+'px system-ui';ctx.textAlign='center';
      ctx.fillStyle='#fff5bf';ctx.fillText(item.player.name.split(' ').pop(),hip,Math.max(12,y-27*s));}
  }
  ball.x+=offsetX;ball.y+=offsetY;
  const r=Math.max(3,4*ball.scale);
  ctx.fillStyle='#162c35';ctx.beginPath();ctx.ellipse(ball.x,ball.y+2,r+1,r*.5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ball.x,ball.y-r*.6,r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#263c4a';ctx.beginPath();ctx.arc(ball.x,ball.y-r*.6,r*.35,0,Math.PI*2);ctx.fill();
  if(LV.goalFlash>0){ctx.fillStyle='rgba(255,208,76,'+(LV.goalFlash*.25)+')';ctx.fillRect(0,0,W,H);}
}
const NEWS_DESK={
 match:'Campo',injury:'Departamento médico',market:'Mercado',tactics:'Análise tática',
 fans:'Arquibancada',cup:'Copas',season:'Temporada',club:'Bastidores'
};
function newsCategory(n){
  const t=(String(n.t||'')+' '+String(n.m||'')).toLowerCase();
  return /les[ãa]o|lesion|sobrecarga|recupera[çc][ãa]o|departamento m[ée]dico/.test(t)?'injury':
    /contrat|mercado|proposta|transfer|renov|empr[ée]stimo/.test(t)?'market':
    /t[áa]tica|treinador|t[ée]cnic|an[áa]lise|forma[çc][ãa]o/.test(t)?'tactics':
    /libertadores|copa|carioc[ãa]o|paulist[ãa]o|gauch[ãa]o/.test(t)?'cup':
    /temporada|promo[çc][ãa]o|rebaixamento/.test(t)?'season':
    /gol|rodada|vit[óo]ria|derrota|empate|\d\s*[-x–]\s*\d/.test(t)?'match':'club';
}
function contextualArticle(entry){
  const ctx=WORLD_NEWS_CONTEXT;
  const category=entry.category||(ctx&&/\d+\s*[-–]\s*\d+/.test(entry.t||'')?'match':newsCategory(entry));
  const n={...entry,category,season:S?.season,day:S?.day};
  n.artSeed=worldHash([n.t,n.m,n.day,category].join('|'));
  if(ctx&&category==='match'){
    const h=S.clubs[ctx.h],a=S.clubs[ctx.a],mine=S.clubId===ctx.h?h:a;
    const gf=mine===h?ctx.gh:ctx.ga,ga=mine===h?ctx.ga:ctx.gh;
    const rival=mine===h?a:h;
    const key=gf>ga?'win':gf<ga?'loss':'draw';
    const reactions={
      win:['A arquibancada já pede sequência nesse time.','Hoje a vitória veio com cara de decisão.','Esse resultado muda o clima para a próxima rodada.'],
      loss:['A torcida vai cobrar uma resposta no próximo jogo.','Tem que rever a marcação antes da próxima rodada.','A cobrança agora vai cair no banco também.'],
      draw:['Faltou caprichar na última bola.','Ponto somado, mas a tabela segue apertada.','A disputa no meio foi dura até o fim.']
    };
    const choice=n.artSeed%reactions[key].length;
    const derby=isDerby(ctx.h,ctx.a);
    const rivalLine=gf===ga?'No clássico, ficou para a próxima.':gf>ga?
      'O placar do clássico já virou assunto na arquibancada.':
      'Hoje a festa é do rival. Na próxima tem resposta.';
    const lastGoal=ctx.events?.filter(e=>e.type==='shot_goal').at(-1);
    n.context={competition:ctx.competition,home:h.name,away:a.name,score:ctx.gh+' × '+ctx.ga,
      analysis:mine.name+' '+(key==='win'?'venceu':key==='loss'?'perdeu para':'empatou com')+
        (key==='win'?' '+rival.name:' '+rival.name)+'. '+(ctx.shots?
          'Finalizações: '+ctx.shots.h+' a '+ctx.shots.a+'.':'O resultado entra na conta da sequência da temporada.'),
      highlight:lastGoal?.t||null,
      reactions:[reactions[key][choice],derby?rivalLine:reactions[key][(choice+1)%3]]
        .map((text,i)=>({handle:'Torcida'+(i&&derby?rival.abbr:mine.abbr)+'_'+(12+i*7),text}))};
  }
  return n;
}
function addNews(entry){
  if(!S)return;
  const n=contextualArticle(entry);
  priorAddNews(n);
  if(n.context&&WORLD_NEWS_CONTEXT&&n.category==='match'){
    const duel=WORLD_NEWS_CONTEXT.events?.filter(e=>e.type==='tactic'||e.c==='tactical').at(-1);
    if(duel)priorAddNews(contextualArticle({category:'tactics',
      t:'O duelo de bancos em '+n.context.home+' × '+n.context.away,
      m:duel.m+"' · "+duel.t,context:n.context}));
  }
  if(n.context&&WORLD_NEWS_CONTEXT&&isDerby(WORLD_NEWS_CONTEXT.h,WORLD_NEWS_CONTEXT.a)){
    priorAddNews(contextualArticle({t:'Arquibancada repercute o clássico',
      m:n.context.home+' '+n.context.score+' '+n.context.away+' · Reações das torcidas.',
      category:'fans',context:n.context}));
  }
}
// 384 locally rendered editorial illustrations, with distinct subjects, palettes and framing.
const WORLD_ART_PALETTES=[
  ['#143d63','#37b6cb','#f7bd65'],['#4d235c','#e56480','#f8ca71'],
  ['#104b44','#44b99b','#ecdb83'],['#263e78','#7498f1','#fb965c'],
  ['#53321e','#d48040','#f2d782'],['#27354e','#9caedf','#ef739a'],
  ['#492342','#ba4a75','#83e5d0'],['#174e64','#53a7d5','#f1a852']
];
const WORLD_ART_KINDS=['match','injury','market','tactics','fans','cup','season','club','night','training','stadium','travel'];
function editorialArt(category,seed=0){
  const base=Math.max(0,WORLD_ART_KINDS.indexOf(category));
  const variant=(seed>>>0)%48,pal=WORLD_ART_PALETTES[variant%8], [dark,mid,light]=pal;
  const kind=WORLD_ART_KINDS[(base+Math.floor(variant/8)*4)%WORLD_ART_KINDS.length];
  const sx=30+(variant%5)*14, horizon=54+(variant%4)*4;
  const figure=(x,y,k=1,col=light)=>`<g transform="translate(${x} ${y}) scale(${k})">
    <circle cx="0" cy="-20" r="5" fill="${light}"/><path d="M-7 -13 Q0 -18 7 -13 L5 1 H-5Z" fill="${col}"/>
    <path d="M-5 -10l-7 10 M5 -10l8 7 M-3 1l-5 15 M3 1l6 14" stroke="${col}" stroke-width="4" stroke-linecap="round" fill="none"/>
    </g>`;
  const skyline=Array.from({length:17},(_,i)=>{
    const h=9+((i*13+variant*7)%25),x=i*12;
    return `<rect x="${x}" y="${horizon-h}" width="${8+i%4}" height="${h}" fill="${dark}" opacity=".85"/>
      <path d="M${x+2} ${horizon-h+4}h4m-4 4h4" stroke="${light}" opacity=".6"/>`;
  }).join('');
  let subject='';
  if(['match','training','night'].includes(kind)){
    subject=`<path d="M0 111L95 58 192 111 M29 111l68-52 63 52 M0 89h192" stroke="${light}" opacity=".42" fill="none"/>
      ${figure(sx+13,84,1.15,mid)}${figure(sx+55,91,1.5,light)}${figure(sx+98,78,.85,mid)}
      <circle cx="${sx+68}" cy="109" r="4" fill="#fff"/>`;
  }else if(kind==='injury'){
    subject=`<rect x="25" y="52" width="142" height="54" rx="5" fill="${dark}"/><path d="M38 82h22l8-14 10 27 10-20 8 7h48" stroke="${light}" stroke-width="3" fill="none"/>
      <path d="M137 53v18m-9-9h18" stroke="${mid}" stroke-width="6"/>`;
  }else if(kind==='market'||kind==='travel'){
    subject=`${figure(57,91,1.5,mid)}${figure(131,91,1.5,light)}
      <path d="M78 56h39l-6-6m6 6-6 6 M115 69H77l6-6m-6 6 6 6" stroke="${light}" stroke-width="3" fill="none"/>`;
  }else if(kind==='tactics'){
    subject=`<path d="M27 48l134 6 13 51-151-3Z M94 51l3 53" fill="${mid}" opacity=".55" stroke="${light}"/>
      ${Array.from({length:9},(_,i)=>`<circle cx="${40+(i%3)*46}" cy="${60+Math.floor(i/3)*17}" r="4" fill="${i%2?light:dark}"/>`).join('')}
      <path d="M49 94l42-25 24 7" fill="none" stroke="${light}" stroke-width="2"/>`;
  }else if(kind==='cup'){
    subject=`<g transform="translate(${sx+36} 49)"><path d="M-19 0h38l-5 25L0 38l-14-13Z M-19 5h-12q0 21 19 22 M19 5h12q0 21-19 22 M0 38v12m-15 4h30" fill="${light}" stroke="${light}" stroke-width="3"/></g>`;
  }else if(kind==='fans'||kind==='stadium'){
    subject=Array.from({length:13},(_,i)=>figure(9+i*15,91+(i%3)*7,.65+(i%3)*.12,i%2?mid:light)).join('')+
      `<path d="M18 47l30 4 20-6 18 5v19l-18-5-20 6-30-4Z" fill="${mid}" stroke="${light}"/>`;
  }else if(kind==='season'){
    subject=`<path d="M28 102V58m0 44h140" stroke="${light}" stroke-width="2"/>
      ${Array.from({length:6},(_,i)=>`<rect x="${39+i*21}" y="${98-(15+i*6+(variant%3)*3)}" width="12" height="${15+i*6+(variant%3)*3}" fill="${i%2?light:mid}"/>`).join('')}`;
  }else{
    subject=`${figure(sx+20,94,1.45,mid)}${figure(sx+70,94,1.3,light)}
      <path d="M29 48h134v5H29z" fill="${light}" opacity=".8"/>`;
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 112">
    <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>
    <path fill="url(#g)" d="M0 0h192v112H0z"/><circle cx="${155-variant*3}" cy="22" r="13" fill="${light}" opacity=".65"/>
    ${skyline}<path d="M0 ${horizon}h192v56H0z" fill="${dark}" opacity=".44"/>
    <g transform="translate(${(variant%7)*.45+base*.3} ${(variant%5)*.35}) translate(96 78) scale(${.92+variant*.002}) translate(-96 -78)">${subject}</g>
    <path d="M0 110h192" stroke="${light}" stroke-width="3"/></svg>`;
  return 'data:image/svg+xml,'+encodeURIComponent(svg);
}
function newsArt(n,i=0){
  const category=n.category||newsCategory(n),seed=n.artSeed??worldHash((n.t||'')+(n.m||''));
  const photoIndex=({match:0,market:1,club:2,cup:3})[category];
  const image=photoIndex!==undefined&&seed%4===0?NEWS_IMAGES[photoIndex]:editorialArt(category,seed);
  return `<div class="news-art photo world-art" role="img" aria-label="Ilustração editorial de ${esc(NEWS_DESK[category]||'futebol')}" style="background-image:url('${image}')"></div>`;
}
function setNewsDesk(value){UI.newsDesk=value;render();}
function scrNews(){
  const filter=UI.newsDesk||'all';
  const all=(S.news||[]).slice().reverse();
  const rows=all.filter(n=>filter==='all'||(n.category||newsCategory(n))===filter).slice(0,60);
  return `<section class="news-board world-news"><header><p class="eyebrow">BR FOOT · REDAÇÃO</p><h2>Notícias do futebol</h2></header>
    <div class="world-desk" aria-label="Editorias">${[['all','Todas'],...Object.entries(NEWS_DESK)].map(([k,v])=>
      `<button class="${filter===k?'on':''}" aria-pressed="${filter===k}" onclick="setNewsDesk('${k}')">${v}</button>`).join('')}</div>
    ${rows.length?rows.map((n,i)=>`<article class="news-story world-story">${newsArt(n,i)}<div>
      <small>${esc(NEWS_DESK[n.category||newsCategory(n)]||'Bastidores')}${n.day?' · '+new Date(n.day).toLocaleDateString('pt-BR'):''}</small>
      <h3>${esc(n.t)}</h3><p>${esc(n.m)}</p>
      ${n.context?.analysis?`<p class="story-analysis"><b>Análise</b> · ${esc(n.context.analysis)}</p>`:''}
      ${n.category==='match'&&n.context?.highlight?`<p><b>Momento do jogo</b> · ${esc(n.context.highlight)}</p>`:''}
      ${n.context?.reactions?.length?`<details class="story-reactions"><summary>Reações da torcida</summary>
      <small>Comentários fictícios do universo do jogo</small>${n.context.reactions.map(r=>`<p><b>@${esc(r.handle)}</b> · ${esc(r.text)}</p>`).join('')}</details>`:''}
      </div></article>`).join(''):'<p class="empty-state">Nenhuma notícia nesta editoria ainda.</p>'}</section>`;
}
function render(){
  priorRender();
  if(typeof document==='undefined')return;
  const root=document.getElementById('app');if(!root)return;
  const slot=S?.agenda&&SEASON_SLOTS[S.agenda.index];
  const kind=slot?.kind||'league',theme=WORLD_THEMES[kind]||WORLD_THEMES.league;
  root.dataset.competition=kind;
  root.style.setProperty('--world-a',theme[0]);root.style.setProperty('--world-b',theme[1]);
  root.style.setProperty('--world-ink',theme[2]);
  if(LV){
    const h=S.clubs[LV.h],a=S.clubs[LV.a];
    root.style.setProperty('--kit-home',matchKit(h,'h',a)[0]);
    root.style.setProperty('--kit-away',matchKit(a,'a',h)[0]);
  }
}
