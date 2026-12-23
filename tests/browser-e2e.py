import requests, websocket, json, time, itertools, os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
html=(ROOT/'index.html').read_text(encoding='utf-8')
cdp_url=os.environ.get('BR_FOOT_CDP_URL','http://127.0.0.1:9222')
version=requests.get(f'{cdp_url}/json/version',timeout=10).json()
browser=websocket.create_connection(version['webSocketDebuggerUrl'],timeout=10,suppress_origin=True)
browser.send(json.dumps({'id':1,'method':'Target.createTarget','params':{'url':'about:blank'}}))
while True:
 msg=json.loads(browser.recv())
 if msg.get('id')==1:
  target_id=msg['result']['targetId'];break
browser.close()
page=next(x for x in requests.get(f'{cdp_url}/json/list',timeout=10).json() if x['id']==target_id)
ws=websocket.create_connection(page['webSocketDebuggerUrl'],timeout=10,suppress_origin=True)
seq=itertools.count(1); events=[]
def cmd(method,params=None,timeout=20):
 i=next(seq);ws.send(json.dumps({'id':i,'method':method,'params':params or {}}));end=time.time()+timeout
 while time.time()<end:
  msg=json.loads(ws.recv())
  if 'method' in msg:
   if msg['method'] in ('Runtime.exceptionThrown','Runtime.consoleAPICalled','Log.entryAdded','Page.loadEventFired'):
    events.append(msg)
   continue
  if msg.get('id')==i:
   if 'error' in msg:raise RuntimeError(msg['error'])
   return msg.get('result',{})
 raise TimeoutError(method)
def ev(expr,timeout=20):
 r=cmd('Runtime.evaluate',{'expression':expr,'returnByValue':True,'awaitPromise':True,'userGesture':True},timeout)
 if r.get('exceptionDetails'):raise RuntimeError(r['exceptionDetails'])
 return r.get('result',{}).get('value')
def click(sel):return ev(f"(()=>{{const e=document.querySelector({json.dumps(sel)});if(!e)throw new Error('missing selector: '+{json.dumps(sel)});e.click();return e.innerText.slice(0,100)}})()")
def body():return ev('document.body.innerText') or ''
def noerr():return 'O jogo encontrou um erro' not in body()
checks=[]
def ck(name,ok,detail=''):
 checks.append({'name':name,'ok':bool(ok),'detail':str(detail)[:180]})
 if not ok: print('FAIL',name,detail)
cmd('Runtime.enable');cmd('Log.enable');cmd('Page.enable');cmd('Emulation.setDeviceMetricsOverride',{'width':390,'height':844,'deviceScaleFactor':1,'mobile':True})
cmd('Page.navigate',{'url':'about:blank'});time.sleep(.2)
shim="Object.defineProperty(window,'localStorage',{configurable:true,value:(()=>{let d={};return {getItem:k=>Object.prototype.hasOwnProperty.call(d,k)?d[k]:null,setItem:(k,v)=>d[k]=String(v),removeItem:k=>delete d[k],clear:()=>d={}}})()});window.__alerts=[];window.alert=(m)=>window.__alerts.push(String(m));window.confirm=()=>true;window.requestAnimationFrame=(cb)=>{window.__rafN=(window.__rafN||0)+1;return window.__rafN};window.cancelAnimationFrame=()=>{};"
ev(shim+'void 0');ev('document.open();document.write('+json.dumps(html,ensure_ascii=False)+');document.close();',25);time.sleep(.4)
ck('menu_initial','BRFOOT' in body() and 'Nova carreira' in body() and 'Suas carreiras' in body(),body()[:150])
# start career via actual controls
click('button[onclick="startSetup()"]');ck('setup_step1','PASSO 1 DE 3' in body(),body()[:120])
click('button[onclick="chooseDivision(\'A\')"]');ck('setup_step2','PASSO 2 DE 3' in body() and 'Flamengo' in body(),body()[:150])
click('[onclick="chooseClub(0)"]');ck('setup_step3','PASSO 3 DE 3' in body(),body()[:120])
click('button[onclick="beginCareer()"]');time.sleep(.2);ck('career_creation','PRÓXIMA PARTIDA' in body().upper() and 'Flamengo' in body() and ev("UI.screen==='hub' && !!nextUserMatch()"),body()[:250]);ck('career_no_error',noerr())
ck('agenda_opener', 'CARIOCÃO' in body().upper(), body()[:250])
click('button[onclick="simulateDate()"]')
ck('agenda_short_rest', '3 dias desde o último jogo' in body() and '8 pontos' in body(), body()[:400])
ev("go('fixtures');void 0")
ck('agenda_next_match', 'Cariocão' in body() and 'Copa do Brasil' in body() and 'Libertadores' in body(), body()[:400])
ev("go('hub');void 0")
# Primary navigation groups detailed screens into five casual career areas.
nav_labels=ev('[...document.querySelectorAll(".workspace-nav button")].map(x=>x.innerText.trim())')
ck('workspace_navigation_routes',all(any(name in label for label in nav_labels) for name in ['Central','Escalação','Jogadores','Tática','Base','Competições','Classificação','Mercado','Finanças','Diretoria','Notícias','Salvar e recuperar']),nav_labels)
ev("go('competitions');void 0")
ck('grouped_competitions_screen','Competições' in body() and 'Copa do Brasil' in body(),body()[:180])
ev("go('table');void 0")
active_nav=ev("document.querySelector('.workspace-nav button[aria-current=page]')?.innerText.trim()")
ck('competition_route_active','Classificação' in (active_nav or ''),active_nav)
ev("go('club');void 0")
club_text=body().upper(); club_markup=ev("document.getElementById('app').innerHTML"); ck('grouped_club_screen','GESTÃO DO CLUBE' in club_text and 'Projeto esportivo' in club_markup,club_text[-240:])
ev("go('hub');void 0")

# Mobile width at dashboard
m=ev('({w:innerWidth,doc:document.documentElement.scrollWidth,body:document.body.scrollWidth,app:document.getElementById("app").getBoundingClientRect().width})')
ck('mobile_no_overflow',m['doc']<=m['w']+1 and m['body']<=m['w']+1,m)
# Core pages
for screen,needle in [('squad','ELENCO'),('transfers','MERCADO'),('table','Série A'),('fixtures','CALENDÁRIO'),('save','SALVAR'),('finance','FINANÇAS DO CLUBE'),('tactics','FORMAÇÃO PADRÃO'),('board','DIRETORIA'),('news','NOTÍCIAS'),('libertadores','LIBERTADORES')]:
 try:
  ev(f"go('{screen}');void 0"); txt=body();ck('screen_'+screen,needle.lower() in txt.lower(),txt[:140]);ck('no_error_'+screen,noerr())
 except Exception as e:ck('screen_'+screen,False,str(e))
# The roster has its own route and filter; it does not alter the XI.
ev("go('roster');void 0")
ck('roster_filter_present',ev("!!document.getElementById('rosterFilter') && document.querySelector('.section-nav button.selected').innerText==='Jogadores'"))
ev("document.getElementById('rosterFilter').value='xi';document.getElementById('rosterFilter').dispatchEvent(new Event('change'));void 0")
ck('roster_filter_starters',ev("document.querySelectorAll('.screen-roster .roster-athlete').length===11"))
# Squad automation: suggested XI is visible, can be applied, and persists.
ev("go('squad');void 0")
squad_text=body().upper(); ck('squad_lineup_suggestion_visible','ESCALAÇÃO SUGERIDA' in squad_text and 'APLICAR ESCALAÇÃO SUGERIDA' in squad_text,squad_text[:260])
ck('default_lineup_plan',ev("document.querySelector('#lineupPlan').value")=='balanced')
for plan in ['strongest','develop','rotate','balanced']:
 ev(f"document.querySelector('#lineupPlan').value='{plan}';document.querySelector('#lineupPlan').dispatchEvent(new Event('change'));void 0")
 ck('lineup_plan_'+plan,ev("JSON.parse(localStorage.getItem(KEY)).clubs[S.clubId].lineupPlan")==plan and ev("document.querySelector('#lineupPlan').value")==plan)
suggested_ids=ev("S.clubs[S.clubId].startingXI?.ids || []")
click('button[onclick="applySuggestedLineup()"]')
ck('squad_lineup_applied',ev("Array.isArray(S.clubs[S.clubId].startingXI?.ids) && S.clubs[S.clubId].startingXI.ids.length===11") is True,ev("S.clubs[S.clubId].startingXI"))
saved_ids=ev("S.clubs[S.clubId].startingXI.ids")
ck('squad_lineup_unique',len(set(saved_ids))==11,saved_ids)
ck('squad_lineup_available',ev("S.clubs[S.clubId].startingXI.ids.every(id=>S.clubs[S.clubId].squad.some(p=>p.id===id&&!p.injured))") is True,saved_ids)
injury_id=saved_ids[0]
ev(f"S.clubs[S.clubId].squad.find(p=>p.id==={injury_id}).injured=true;render();void 0")
ck('squad_injury_fallback_visible','ATLETA INDISPONÍVEL' in body().upper(),body()[-250:])
ck('squad_injury_fallback_safe',ev("pickLineup(S.clubs[S.clubId],S.clubs[S.clubId].formation).length===11 && pickLineup(S.clubs[S.clubId],S.clubs[S.clubId].formation).every(x=>!x.player.injured)") is True,ev("S.clubs[S.clubId].startingXI.ids"))
click('button[onclick="applySuggestedLineup()"]')
ck('squad_injury_replacement_saved',ev("S.clubs[S.clubId].startingXI.ids.length===11 && S.clubs[S.clubId].startingXI.ids.every(id=>S.clubs[S.clubId].squad.some(p=>p.id===id&&!p.injured))") is True,ev("S.clubs[S.clubId].startingXI.ids"))
# Changing the default formation must invalidate the saved XI visibly and safely.
ev("go('tactics');void 0")
current_formation=ev("S.clubs[S.clubId].formation")
new_formation='4-4-2' if current_formation!='4-4-2' else '4-3-3'
click("button[onclick=\"setForm('" + new_formation + "')\"]")
ev("go('squad');void 0")
ck('squad_formation_change_warning','A FORMAÇÃO MUDOU' in body().upper(),body()[-260:])
ck('squad_formation_fallback_safe',ev("S.clubs[S.clubId].startingXI.formation!==S.clubs[S.clubId].formation && pickLineup(S.clubs[S.clubId],S.clubs[S.clubId].formation).length===11 && pickLineup(S.clubs[S.clubId],S.clubs[S.clubId].formation).every(x=>!x.player.injured)") is True,ev("({saved:S.clubs[S.clubId].startingXI.formation,current:S.clubs[S.clubId].formation})"))
click('button[onclick="applySuggestedLineup()"]')
ck('squad_formation_replacement_saved',ev("S.clubs[S.clubId].startingXI.formation===S.clubs[S.clubId].formation && S.clubs[S.clubId].startingXI.ids.length===11") is True,ev("S.clubs[S.clubId].startingXI"))
click('button[onclick="clearSavedLineup()"]')
ck('squad_lineup_reset',ev("!S.clubs[S.clubId].startingXI") is True,ev("S.clubs[S.clubId].startingXI"))
# National cup: 40 Brazilian clubs, with preliminary stage and 24 byes
ev("go('copa');void 0")
ck('screen_copa','COPA DO BRASIL' in body(),body()[:140])
click('button[onclick="startCopaBrasil();render()"]')
ck('copa_40_entrants',ev('S.copaBrasil.entrants.length===40') is True,ev('S.copaBrasil.entrants.length'))
ck('copa_preliminary_bracket',ev('S.copaBrasil.fixtures.length===8 && S.copaBrasil.byeTeams.length===24') is True,{'fixtures':ev('S.copaBrasil.fixtures.length'),'byes':ev('S.copaBrasil.byeTeams.length')})
# State championships use the 2026 participants for SP, RJ and RS.
ev("go('regionais');void 0")
ck('screen_regionais','CAMPEONATOS REGIONAIS' in body().upper() and 'PAULISTÃO' in body().upper(),body()[:180])
ck('regionais_official_participants',ev("[['SP',16],['RJ',12],['RS',12]].every(([uf,n])=>S.regionais.tournaments.find(t=>t.id===uf)?.teams.length===n) && S.regionais.tournaments.every(t=>t.teams.every(id=>S.clubs[id].uf===t.id))") is True,ev("S.regionais.tournaments.map(t=>({id:t.id,teams:t.teams.length,groupGames:t.fixtures.length}))"))
ck('regionais_schedule_valid',ev("S.regionais.tournaments.every(t=>t.fixtures.length===t.teams.length*(t.teams.length-1)/2 && t.fixtures.every(m=>m.h!==m.a))") is True,ev("S.regionais.tournaments.reduce((n,t)=>n+t.fixtures.length+1,0)"))
click('button[onclick="simulateFullRegionais();save();render()"]')
ck('regionais_champions_defined',ev("S.regionais.status==='finished' && S.regionais.tournaments.every(t=>t.winner&&t.final.played&&t.fixtures.every(m=>m.played))") is True,ev("S.regionais.tournaments.map(t=>({name:t.name,winner:t.winner,final:t.final}))"))
ck('regionais_matches_completed',ev("S.regionais.tournaments.reduce((n,t)=>n+t.fixtures.filter(m=>m.played).length+(t.final.played?1:0),0)===S.regionais.tournaments.reduce((n,t)=>n+t.fixtures.length+1,0)") is True,ev("S.regionais.tournaments.reduce((n,t)=>n+t.fixtures.filter(m=>m.played).length+(t.final.played?1:0),0)"))
# Youth academy: reveal once, then promote.
ev("go('academy');void 0")
ck('screen_academy','BASE DE JOVENS' in body().upper() and 'CATEGORIAS DE BASE' in body().upper(),body()[:140])
click('button[onclick="revealYouthProspect()"]')
ck('youth_prospect_revealed',ev("S.youthAcademy.status==='revealed' && S.youthAcademy.prospect.age>=16 && S.youthAcademy.prospect.age<=18") is True,ev("({status:S.youthAcademy.status,age:S.youthAcademy.prospect?.age,ovr:S.youthAcademy.prospect?.ovr})"))
ck('youth_potential_report',ev("Number.isFinite(S.youthAcademy.prospect.potential) && S.youthAcademy.prospect.potential>=S.youthAcademy.prospect.ovr && Array.isArray(S.youthAcademy.prospect.potentialRange) && S.youthAcademy.prospect.potentialRange[0]<=S.youthAcademy.prospect.potential && S.youthAcademy.prospect.potentialRange[1]>=S.youthAcademy.prospect.potential") is True,ev("({ovr:S.youthAcademy.prospect.ovr,potential:S.youthAcademy.prospect.potential,range:S.youthAcademy.prospect.potentialRange})"))
ck('youth_potential_visible','Potencial estimado' in body(),body()[:200])
ck('youth_single_annual_reveal',ev("revealYouthProspect()===false") is True,ev("S.youthAcademy.status"))
before_youth=ev("S.clubs[S.clubId].squad.length")
youth_id=ev("S.youthAcademy.prospect.id")
click('button[onclick="promoteYouthProspect()"]')
ck('youth_promoted',ev(f"S.youthAcademy.status==='promoted' && S.clubs[S.clubId].squad.length==={before_youth+1} && S.clubs[S.clubId].squad.some(p=>p.id==={youth_id})") is True,ev("({status:S.youthAcademy.status,clubSize:S.clubs[S.clubId].squad.length})"))
# Casual tactical presets: simple choices first, detail only when requested.
try:
 ev("go('tactics');void 0")
 ck('tactical_presets_visible',all(x in body().upper() for x in ['DEFENSIVA','EQUILIBRADA','OFENSIVA']),body()[:180])
 ck('tactical_advanced_collapsed',ev("!!document.querySelector('details') && !document.querySelector('details').open") is True,body()[:120])
 click('button[onclick="setMent(-55)"]')
 ck('tactical_preset_action',abs(ev('S.clubs[S.clubId].mentality')+.55)<.001,ev('S.clubs[S.clubId].mentality'))
 click('details summary')
 ck('tactical_advanced_openable',ev("document.querySelector('details').open") is True,body()[:120])
 oldform=ev('S.clubs[S.clubId].formation')
 target='4-4-2' if oldform!='4-4-2' else '5-3-2'
 click(f'button[onclick="setForm(\\\'{target}\\\')"]')
 ck('formation_change',ev('S.clubs[S.clubId].formation')==target,ev('S.clubs[S.clubId].formation'))
 click('details summary')
 ck('tactical_advanced_reopen_after_formation',ev("document.querySelector('details').open") is True,body()[:120])
 ev("document.querySelector('details input[type=range]').value='37';document.querySelector('details input[type=range]').dispatchEvent(new Event('input',{bubbles:true}));void 0")
 ck('tactical_slider_stays_open_during_drag',ev("document.querySelector('details').open && Math.abs(S.clubs[S.clubId].mentality+.55)<.001") is True,body()[:120])
 ev("document.querySelector('details input[type=range]').dispatchEvent(new Event('change',{bubbles:true}));void 0")
 ck('mentality_change',abs(ev('S.clubs[S.clubId].mentality')-.37)<.001,ev('S.clubs[S.clubId].mentality'))
except Exception as e:ck('tactical_controls',False,str(e))
# Market tabs
try:
 ev("go('transfers');void 0")
 for tab in ['free','contracts','offers','targets']:
  click(f'button[onclick="setTransTab(\\\'{tab}\\\')"]')
  ck('market_tab_'+tab,not err_screen if False else noerr(),body()[:100])
except Exception as e:ck('market_tabs',False,str(e))
# Two competing buyers and a third offer for another player, entered from the hub.
ev('''window.marketTestState=JSON.stringify(S);
S.transferWindow='mid';
const marketSquad=S.clubs[S.clubId].squad;
const listedPlayer=marketSquad.find(p=>p.pos==='MEI');
listedPlayer.value=5000000;
const secondPlayer=marketSquad.find(p=>p.pos==='ZAG');
for(const id of ['A1','A2','A3'])S.clubs[id].money=500000000;
S.incomingOffers=[
  {playerId:listedPlayer.id,clubId:'A1',amount:5000000},
  {playerId:listedPlayer.id,clubId:'A2',amount:5100000},
  {playerId:secondPlayer.id,clubId:'A3',amount:4000000}
];
go('hub');void 0''')
click('button[onclick="go(\'offers\')"]')
ck('offer_priority_opens_comparison',ev('''UI.transTab==='offers' && document.querySelectorAll('.bid-group').length===2 &&
  document.querySelector('.bid-group').querySelectorAll('.market-bid').length===2 &&
  document.querySelector('.bid-actions button').getAttribute('onclick')==='acceptOffer(1)' '''),body()[:350])
ck('bid_touch_targets',ev('''[...document.querySelectorAll('.bid-actions button')].every(b=>b.offsetHeight>=44 && b.scrollWidth<=b.clientWidth) &&
  document.documentElement.scrollWidth<=innerWidth'''),body()[:300])
ev('window.originalPrompt=window.prompt;window.originalRandom=Math.random;window.prompt=()=>"5,25";Math.random=()=>0;void 0')
try:
 click('button[onclick="counterOffer(0)"]')
finally:
 ev('window.prompt=window.originalPrompt;Math.random=window.originalRandom;delete window.originalPrompt;delete window.originalRandom;void 0')
ck('offer_pending_reload',ev('load() && S.incomingOffers.length===3 && S.clubs[S.clubId].squad.some(p=>p.id===listedPlayer.id)'))
ev("go('offers');void 0")
ck('revised_bid_first',ev('''document.querySelector('.bid-actions button').getAttribute('onclick')==='acceptOffer(0)' &&
  document.querySelector('.bid-value').innerText.includes('5.250.000') &&
  document.querySelector('.bid-value').innerText.includes('5.000.000')'''),body()[:380])
time.sleep(.25)
market_shot=ROOT/'tests'/'artifacts'/'market-offers-mobile.png'
market_shot.parent.mkdir(parents=True,exist_ok=True)
market_shot.write_bytes(__import__('base64').b64decode(cmd('Page.captureScreenshot',{'format':'png'})['data']))
click('.bid-actions button')
ck('sale_closes_only_competitors',ev('''S.incomingOffers.length===1 && S.incomingOffers[0].clubId==='A3' &&
  S.clubs.A1.squad.some(p=>p.id===listedPlayer.id) && S.clubs.A1.money===494750000 &&
  S.clubs.A2.money===500000000 && document.querySelectorAll('.market-bid').length===1'''),body()[:300])
ev("S.clubs.A3.finance.transferBanMonths=1;render();void 0")
ck('bid_sanction_disables_sale',ev('''document.querySelectorAll('.bid-actions button:disabled').length===2 &&
  document.querySelector('.bid-reason').innerText.includes('impedido')'''),body()[:320])
click('button[onclick="rejectOffer(0)"]')
ck('reject_blocked_bid',ev('S.incomingOffers.length===0 && !document.querySelector(".market-bid")'))
ev("S=JSON.parse(window.marketTestState);delete window.marketTestState;save();go('transfers');void 0")
# Use a temporary window to exercise the rendered loan and purchase buttons.
ev('''window.loanTestState=JSON.stringify(S);
S.transferWindow='mid';
S.clubs[S.clubId].money=1e9;
const lender=Object.values(S.clubs).find(c=>c.div==='A'&&c.id!==S.clubId&&c.squad.some(p=>canLend(c,{...p,contractYears:3})));
const loanee=lender.squad.find(p=>canLend(lender,{...p,contractYears:3}));
loanee.contractYears=3;
S.transferTargets=[{playerId:loanee.id,clubId:lender.id,askPrice:5000000}];
setTransTab('targets');void 0''')
click('button[onclick^="borrowPlayer("]')
ck('loan_in_contracts',ev('S.playerLoans.length===1 && UI.transTab==="contracts"'),body()[:160])
click('button[onclick^="buyLoanedPlayer("]')
ck('buy_loan_once',ev('S.playerLoans.length===0 && S.clubs[S.clubId].money===995000000'),body()[:160])
ev('S=JSON.parse(window.loanTestState);delete window.loanTestState;save();void 0')
# Financial loan action, if credit is offered
try:
 ev("go('finance');void 0")
 loans=ev('[...document.querySelectorAll("button[onclick^=\\\"takeLoan(\\\"]")].map(x=>x.getAttribute("onclick"))')
 ck('finance_loan_offers_available',len(loans)>0,loans)
 if loans:
  before=ev('S.clubs[S.clubId].money'); click('button[onclick^="takeLoan("]');after=ev('S.clubs[S.clubId].money')
  ck('loan_contract_increases_cash',after>before,{'before':before,'after':after})
except Exception as e:ck('loan_flow',False,str(e))
# Table competition toggle
try:
 ev("go('table');void 0");click('button[onclick="setComp(\'B\')"]')
 ck('table_division_switch','Série B' in body(),body()[:100]);
except Exception as e:ck('table_switch',False,str(e))
# Save export and load, reject invalid JSON
try:
 ev("go('save');void 0");click('button[onclick="genSaveJSON()"]')
 sv=ev("document.getElementById('saveTxt').value")
 obj=json.loads(sv)
 save_valid=ev('validSaveData(JSON.parse(document.getElementById("saveTxt").value))')
 export_ok=(obj.get('v')==15 and save_valid is True and obj.get('season')==2026)
 ck('json_export_valid',export_ok,{'len':len(sv),'save_v':obj.get('v'),'season':obj.get('season'),'validSaveData':save_valid,'keys':list(obj.keys())[:12]})
 ev("document.getElementById('loadTxt').value=document.getElementById('saveTxt').value;void 0");click('button[onclick="doLoad()"]')
 ck('json_import_roundtrip',ev("[UI.screen,S.clubId,S.season,S.agenda.index,S.clubs[S.clubId].money]")==['hub',obj['clubId'],obj['season'],obj['agenda']['index'],obj['clubs'][obj['clubId']]['money']] and noerr(),body()[:100])
 ev("go('save');document.getElementById('loadTxt').value='{invalid';void 0");click('button[onclick="doLoad()"]')
 ck('bad_json_rejected','JSON inválido' in ev('window.__alerts.join(" | ")'),ev('window.__alerts.join(" | ")'))
 ck('state_preserved_after_bad_json','Flamengo' in body() and noerr(),body()[:100])
except Exception as e:ck('save_load_flow',False,str(e))
# Live: real controls, tactical changes, substitution, halftime and final whistle
try:
 ev("go('hub');void 0");click('button[onclick="doMatch()"]');time.sleep(.1)
 ck('kickoff_waits',ev('!LV.playing && LV.curMin===0 && LV.lastSimMin===0') and 'Iniciar partida' in body(),body()[:180])
 click('button[onclick="toggleLive()"]')
 ck('live_ui_started','Pausar' in body(),body()[:180])
 ck('live_possession_visible','POSSE DA BOLA' in body(),body()[:250])
 ck('live_possession_identifies_player',ev("!!LV.possessionPlayerName && document.getElementById('livePossession').innerText.includes(LV.possessionPlayerName)") is True,body()[:250])
 ck('paced_default_speed',ev('LV.speed===1') is True,ev('LV.speed'))
 click('button[onclick="toggleLive()"]')
 click('button[onclick="setSpeed(4)"]')
 ev("setLiveTab('tactics');void 0")
 ck('live_tactics_tab',ev("UI.liveTab==='tactics' && document.querySelector('h3') && document.body.innerText.toUpperCase().includes('SUBSTITUIÇÕES') && document.body.innerText.toUpperCase().includes('FORMAÇÃO ·')") is True,body()[:200])
 ck('starter_reserve_labels','TITULARES EM CAMPO' in body() and 'TITULARES' in body(),body()[:220])
 ck('formation_touch_targets',ev("[...document.querySelectorAll('.live-formation-grid button')].length>0 && [...document.querySelectorAll('.live-formation-grid button')].every(b=>b.getBoundingClientRect().height>=48)") is True,ev("[...document.querySelectorAll('.live-formation-grid button')].map(b=>b.getBoundingClientRect().height)"))
 oldLiveForm=ev("LV[LV.h===S.clubId?'hFormation':'aFormation']")
 liveTarget='4-4-2' if oldLiveForm!='4-4-2' else '5-3-2'
 click(f'button[onclick="setLiveFormation(\\\'{liveTarget}\\\')"]')
 ck('live_formation_change',ev("LV[LV.h===S.clubId?'hFormation':'aFormation']")==liveTarget,liveTarget)
 # Choose a non-goalkeeper to leave and a reserve to enter.
 outs=ev('[...document.querySelectorAll("[onclick^=\\\"pickOut(\\\"]")].map(e=>e.getAttribute("onclick"))')
 ck('substitution_candidates',len(outs)>0,outs[:2])
 if outs:
  eligible=ev("""(() => {const side=LV.h===S.clubId?'h':'a', club=S.clubs[LV[side]];return LV[side+'Lineup'].findIndex(x=>x.slot.r!=='GK'&&getSubstitutionCandidates(x,club,LV[side+'Lineup']).length>0)})()""")
  if eligible>=0:
   click(f'[onclick="pickOut({eligible})"]')
  else:
   ck('substitution_eligible_outfield',False,'No eligible reserve')
  ck('reserve_list_labeled','RESERVAS DISPONÍVEIS' in body(),body()[:240])
  ins=ev('[...document.querySelectorAll("[onclick^=\\\"pickIn(\\\"]")].map(e=>e.getAttribute("onclick"))')
  ck('substitution_bench',len(ins)>0,ins[:2])
  if ins: click('[onclick^="pickIn("]')
  side='h' if ev('LV.h===S.clubId') else 'a'
  ck('substitution_executed',ev(f'LV.{side}SubsLeft')==4,ev(f'LV.{side}SubsLeft'))
 # Validate range update and stats tab
 ev("document.getElementById('liveMentalityRange').value='55';document.getElementById('liveMentalityRange').dispatchEvent(new Event('input',{bubbles:true}));void 0")
 ck('live_mentality_control',abs(ev("LV[LV.h===S.clubId?'hMentality':'aMentality']")-.55)<.01,ev("LV[LV.h===S.clubId?'hMentality':'aMentality']"))
 ev("setLiveTab('stats');void 0")
 ck('live_stats_tab','Finalizações' in body() and 'Posse' in body(),body()[:180])
 # Run first half by ticking liveLoop with a fake 100 ms frame and 4x speed.
 ev("LV.playing=true;LV.halftime=false;LV.secondHalf=false;LV.speed=4;LV.lastTime=0;LV.rafId=1;for(let i=1;i<500&&!LV.halftime;i++)liveLoop(i*100);void 0",15)
 ck('halftime_reached',ev('!!LV&&LV.halftime') is True,body()[:200])
 ck('halftime_ui','INTERVALO' in body() and 'Começar 2º tempo' in body(),body()[:250])
 click('button[onclick="startSecondHalf()"]')
 ck('second_half_started',ev('!!LV&&LV.secondHalf&&!LV.halftime') is True,body()[:150])
 ev("LV.playing=true;LV.speed=4;LV.lastTime=0;LV.rafId=1;for(let i=1;i<600&&!(!LV);i++){if(!LV)break;liveLoop(i*100);}void 0",15)
 ck('final_whistle',ev("UI.screen==='match' && !LV") and 'RESULTADO' in body().upper(),body()[:250])
 ck('post_match_valid',noerr(),body()[:250])
except Exception as e:ck('live_full_workflow',False,str(e))
# Complete remaining league season through actual game action, preserving board trust for deterministic continuation
try:
 ev("if(S){S.boardConfidence=100;S.clubs[S.clubId].memory.boardTrust=100;S.clubs[S.clubId].memory.consecutiveObjectiveMisses=0;}go('hub');void 0")
 click('details.season-tools > summary')
 ck('season_panel_opens',ev("document.querySelector('details.season-tools').open") is True)
 if 'Simular temporada inteira' in body():
  t0=ev('performance.now()');click('button[onclick="simulateSeason()"]');time.sleep(.2);season_elapsed=ev('performance.now()')-t0
  ck('full_season_finishes',ev('S.fixturesA.filter(x=>!x.played).length')==0 and ev('S.fixturesB.filter(x=>!x.played).length')==0,{'ms':season_elapsed,'season':ev('S.season'),'lib':ev('S.libertadores?.stage||null'),'fired':ev('S.fired')})
  ck('season_end_not_error',noerr(),body()[:250])
  # Force the end-state UI if the user is not in Libertadores or the tournament is finished.
  ev("go('hub');void 0")
  if ev("!!document.querySelector('button[onclick=\\\"newSeason()\\\"]')"):
   click('button[onclick="newSeason()"]')
   ck('new_season_transition',ev('S.season')==2027 and ev('S.fixturesA.length')==380 and ev('S.fixturesB.length')==380,{'season':ev('S.season'),'fixturesA':ev('S.fixturesA.length'),'fixturesB':ev('S.fixturesB.length')})
   ck('regional_schedule_reset',ev("S.regionais.season===S.season && S.regionais.status==='scheduled'") is True,ev("({season:S.regionais.season,status:S.regionais.status})"))
   ck('regional_history_persisted',ev("S.regionalHistory.some(r=>r.season===2026 && r.tournaments.length>0 && r.tournaments.every(t=>t.winnerId && t.winnerName))") is True,ev("S.regionalHistory"))
   ck('youth_opportunity_reset',ev("S.youthAcademy.season===S.season && S.youthAcademy.status==='available'") is True,ev("({season:S.youthAcademy.season,status:S.youthAcademy.status})"))
  else: ck('new_season_transition',False,'new season button missing; possible Libertadores flow or fired state')
 else:ck('full_season_finishes',False,'simulate season action missing')
except Exception as e:ck('full_season_workflow',False,str(e))
# Desktop viewport layout
cmd('Emulation.setDeviceMetricsOverride',{'width':1440,'height':900,'deviceScaleFactor':1,'mobile':False})
ev("go('hub');void 0")
d=ev('({w:innerWidth,doc:document.documentElement.scrollWidth,body:document.body.scrollWidth,app:document.getElementById("app").getBoundingClientRect().width})')
ck('desktop_no_horizontal_overflow',d['doc']<=d['w']+1 and d['body']<=d['w']+1,d)
desktop_nav=ev("({position:getComputedStyle(document.querySelector('.workspace-nav')).position,display:getComputedStyle(document.querySelector('.workspace-nav')).display})")
ck('desktop_side_navigation',desktop_nav['position']=='sticky' and desktop_nav['display']=='block',desktop_nav)
desktop_grid=ev("({display:getComputedStyle(document.querySelector('.v9-feature-grid')).display,columns:getComputedStyle(document.querySelector('.v9-feature-grid')).gridTemplateColumns})")
ck('desktop_content_grid',desktop_grid['display']=='grid' and len(desktop_grid['columns'].split(' '))>=2,desktop_grid)
# Capture actual browser screenshot after game load
ss=cmd('Page.captureScreenshot',{'format':'png','captureBeyondViewport':False})
shot=ROOT/'tests'/'artifacts'/'dashboard-desktop.png'
shot.parent.mkdir(parents=True,exist_ok=True)
shot.write_bytes(__import__('base64').b64decode(ss['data']))

# iPhone XR target: 414 x 896 CSS pixels, DPR 2. Test all major routes in portrait.
cmd('Emulation.setDeviceMetricsOverride',{'width':414,'height':896,'deviceScaleFactor':2,'mobile':True})
ev("go('hub');void 0")
xr=ev('({w:innerWidth,h:innerHeight,dpr:devicePixelRatio,doc:document.documentElement.scrollWidth,body:document.body.scrollWidth,app:document.getElementById("app").getBoundingClientRect().width})')
ck('iphone_xr_portrait_viewport',xr['w']==414 and xr['h']==896 and xr['dpr']==2,xr)
xr_routes=['hub','squad','roster','competitions','club','tactics','table','fixtures','match','finance','news','save','transfers','copa','regionais','academy','libertadores','board','fired']
for route in xr_routes:
 try:
  ev("go("+json.dumps(route)+");void 0")
  metrics=ev('''(()=>{const offenders=[...document.querySelectorAll('#app *')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&s.position!=='fixed'&&(r.left < -1 || r.right > innerWidth+1)}).slice(0,4).map(e=>({tag:e.tagName,cls:String(e.className).slice(0,50),left:e.getBoundingClientRect().left,right:e.getBoundingClientRect().right}));return {doc:document.documentElement.scrollWidth,body:document.body.scrollWidth,offenders}})()''')
  ck('iphone_xr_portrait_'+route,metrics['doc']<=414 and metrics['body']<=414 and len(metrics['offenders'])==0,metrics)
  ck('iphone_xr_no_error_'+route,noerr(),body()[:120])
 except Exception as e:ck('iphone_xr_portrait_'+route,False,str(e))
ev("go('hub');void 0")
nav_metrics=ev("(()=>{const n=document.querySelector('.nav');return n?{bottom:n.getBoundingClientRect().bottom,height:n.getBoundingClientRect().height,buttons:[...n.querySelectorAll('button')].map(b=>({w:b.getBoundingClientRect().width,h:b.getBoundingClientRect().height}))}:null})()")
ck('iphone_xr_nav_touch_targets',nav_metrics and len(nav_metrics['buttons'])==5 and all(b['w']>=44 and b['h']>=44 for b in nav_metrics['buttons']) and nav_metrics['bottom']<=896,nav_metrics)
ev("go('tactics');void 0")
secondary_targets=ev("([...document.querySelectorAll('.tabs button,.live-ctrl button,.btn.sm2')].filter(b=>b.getBoundingClientRect().width>0).map(b=>({label:b.innerText.trim().slice(0,32),height:b.getBoundingClientRect().height})))")
ck('iphone_xr_secondary_touch_targets',secondary_targets and all(b['height']>=44 for b in secondary_targets),secondary_targets)
ev("go('hub');void 0")
app_padding=ev("parseFloat(getComputedStyle(document.getElementById('app')).paddingBottom)")
ck('iphone_xr_content_clear_of_bottom_nav',app_padding>=nav_metrics['height'],{'appPadding':app_padding,'navHeight':nav_metrics['height']})
font_metrics=ev("(()=>{const e=document.createElement('input');e.type='text';document.body.appendChild(e);const n=parseFloat(getComputedStyle(e).fontSize);e.remove();return n})()")
ck('iphone_xr_no_input_auto_zoom',font_metrics>=16,font_metrics)
# Backup download must create a JSON file; intercept the anchor to avoid an actual CI download.
ev("go('save');window.__oldAnchorClick=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){window.__downloaded={name:this.download,href:this.href}};void 0")
download_ok=ev("downloadSaveJSON()")
ck('iphone_xr_backup_file_generated',download_ok is True and ev("!!window.__downloaded&&window.__downloaded.name.endsWith('.json')") is True,ev("window.__downloaded"))
ev("HTMLAnchorElement.prototype.click=window.__oldAnchorClick;void 0")
# FileReader import roundtrip with the current save must preserve schema and career identity.
import_result=ev("(async()=>{const before=S.managerName,backup=JSON.stringify(S),input={files:[new File([backup],'br-foot-backup.json',{type:'application/json'})],value:'br-foot-backup.json'};importSaveFile(input);await new Promise(r=>setTimeout(r,180));return {sameManager:S.managerName===before,valid:validSaveData(S),version:S.v,alert:window.__alerts.slice(-1)[0]||''}})()",10)
ck('iphone_xr_backup_file_import',import_result['sameManager'] and import_result['valid'] and import_result['version']==15,import_result)
# Storage quota/security failure must be visible during the career and clear after recovery.
ev("window.__oldStorageSet=localStorage.setItem;localStorage.setItem=function(){throw new Error('QuotaExceededError')};save();render();void 0")
ck('iphone_xr_storage_failure_warning',ev("SAVE_WARNING.includes('Safari') && document.body.innerText.includes('Abrir backups')") is True,body()[-260:])
ev("localStorage.setItem=window.__oldStorageSet;save();render();void 0")
ck('iphone_xr_storage_recovery',ev("SAVE_WARNING==='' && !document.body.innerText.includes('Abrir backups')") is True,body()[-180:])
# Landscape viewport for one-handed navigation and short screen height.
cmd('Emulation.setDeviceMetricsOverride',{'width':896,'height':414,'deviceScaleFactor':2,'mobile':True})
ev("go('hub');void 0")
xr_land=ev('({w:innerWidth,h:innerHeight,dpr:devicePixelRatio,doc:document.documentElement.scrollWidth,body:document.body.scrollWidth})')
ck('iphone_xr_landscape_viewport',xr_land['w']==896 and xr_land['h']==414 and xr_land['dpr']==2 and xr_land['doc']<=896 and xr_land['body']<=896,xr_land)
for route in ['hub','squad','table','fixtures','match','live','save','transfers','copa','regionais','academy','libertadores','finance','board']:
 try:
  ev("go("+json.dumps(route)+");void 0")
  metrics=ev("({doc:document.documentElement.scrollWidth,body:document.body.scrollWidth,navBottom:document.querySelector('.nav')?.getBoundingClientRect().bottom||0})")
  ck('iphone_xr_landscape_'+route,metrics['doc']<=896 and metrics['body']<=896 and metrics['navBottom']<=414,metrics)
 except Exception as e:ck('iphone_xr_landscape_'+route,False,str(e))
# Return the emulation to desktop before final diagnostics.
cmd('Emulation.setDeviceMetricsOverride',{'width':1440,'height':900,'deviceScaleFactor':1,'mobile':False})
ev("go('hub');void 0")

# Matchday navigation and touch-friendly squad controls.
ev("go('table');setComp('B');void 0")
ck('series_b_access_markers',ev("document.querySelectorAll('tr.zone-promotion').length===2 && document.querySelectorAll('tr.zone-playoff').length===4 && document.querySelectorAll('tr.zone-relegation').length===4") is True,body()[-180:])
ev("go('scorers');void 0")
ck('scorers_navigation',ev("!!document.querySelector('#scorerComp') && UI.screen==='scorers'") is True,body()[-180:])
ev("go('squad');void 0")
ck('squad_drag_targets',ev("document.querySelectorAll('.xi-man[data-xi-index]').length===11 && document.querySelectorAll('[data-bench-id]').length>0") is True,body()[-180:])
ck('squad_effective_rating',ev("document.querySelectorAll('.xi-fit').length===11") is True,body()[-180:])

# New matchday UI and coaching feedback.
ev("go('roster');void 0")
ck('roster_energy_meters',ev("document.querySelectorAll('.roster-athlete .energy-meter').length>0") is True)
ev("go('hub');void 0")

# Contrast regression with the actual cascading styles and mobile viewport.
for width,height in [(414,896),(896,414)]:
 cmd('Emulation.setDeviceMetricsOverride',{'width':width,'height':height,'deviceScaleFactor':2,'mobile':True})
 failures=ev("""(()=>{
 const app=document.getElementById('app'),box=document.createElement('div'),errors=[];
 const lum=c=>c.match(/[0-9.]+/g).slice(0,3).reduce((sum,n,i)=>{
   const v=n/255;return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
 },0);
 box.className='screen-live';app.append(box);
 for(const [group,state] of [['tabs','on'],['section-nav','selected'],['workspace-nav','current'],['nav live-dock','on'],['live-ctrl','on'],['world-desk','on'],['formation-grid','on'],['xi-list',''],['club-picker','active']]){
  box.innerHTML='<div class="'+group+'"><button>Normal</button><button>Ativo<small style="opacity:.75">Detalhe</small></button></div>';
  const [off,on]=box.querySelectorAll('button');
  if(group==='club-picker'){off.className=on.className='choice-card';on.lastChild.className='meta'}
  if(state)on.classList.add(state);else on.setAttribute('aria-pressed','true');
  if(getComputedStyle(off).backgroundColor===getComputedStyle(on).backgroundColor)errors.push(group+' selection');
  for(const el of [off,on,on.lastChild]){
   const style=getComputedStyle(el),button=getComputedStyle(el.closest('button'));
   const a=lum(style.color),b=lum(button.backgroundColor);
   if((Math.max(a,b)+.05)/(Math.min(a,b)+.05)<4.5||style.opacity!=='1'||parseFloat(button.height)<44)errors.push(group+' '+el.tagName);
  }
 }
 box.remove();return errors;
})()""")
 ck('contrast_'+str(width),not failures,failures)

 failures=ev("""(()=>{
 const root=document.querySelector('#app'),orig=root.getAttribute('style'),kind=root.dataset.competition;
 const sample=document.createElement('section'),overlay=document.createElement('div'),errors=[];
 sample.innerHTML='<div class="hint">Calendário</div><section class="standings-panel zone-table"><div class="standings-head"><small>Classificação</small></div><div class="standings-scroll"><table class="standings-table"><thead><tr><th>Pos</th><th>Clube</th></tr></thead><tbody><tr class="my-row" style="--zone:#e55555"><td class="rank-cell"><span>18º</span></td><td><div class="table-club"><span>Atlético Mineiro<small class="zone-label">Rebaixamento</small></span></div></td></tr></tbody></table></div></section><dialog open id="xiSwap"><p>Jogadores</p><button class="xi-close">Fechar</button></dialog>';
 overlay.className='deal-overlay';overlay.innerHTML='<section class="deal-dialog"><h2 id="dealTitle">Negociação com atleta de nome longo</h2><p class="deal-risk">Saldo insuficiente</p><label>Oferta<input type="number"></label><button disabled class="deal-confirm">Confirmar</button></section>';
 root.append(sample);document.body.append(overlay);
 const lum=c=>c.match(/[0-9.]+/g).slice(0,3).reduce((sum,n,i)=>{
 const v=n/255;return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},0);
 for(const [key,theme] of Object.entries(WORLD_THEMES)){
 root.dataset.competition=key;['a','b','ink'].forEach((name,i)=>root.style.setProperty('--world-'+name,theme[i]));
 for(const el of [...sample.querySelectorAll('.hint,small,th,td,.rank-cell span,dialog p,button'),...overlay.querySelectorAll('h2,p,label,input,button')]){
 let surface=el;
 while(surface&&getComputedStyle(surface).backgroundColor==='rgba(0, 0, 0, 0)')surface=surface.parentElement;
 const a=lum(getComputedStyle(el).color),b=lum(surface?getComputedStyle(surface).backgroundColor:'rgb(32,54,74)');
 if((Math.max(a,b)+.05)/(Math.min(a,b)+.05)<4.5)errors.push([key,el.className,el.tagName]);
 }
 for(const pane of [overlay.firstChild,sample.querySelector('dialog')])if(pane.scrollWidth>pane.clientWidth+1||pane.offsetHeight>innerHeight)errors.push([key,'overflow']);
 }
 sample.remove();overlay.remove();if(orig===null)root.removeAttribute('style');else root.setAttribute('style',orig);
 if(kind===undefined)delete root.dataset.competition;else root.dataset.competition=kind;
 return errors;
})()""")
 ck('theme_contrast_'+str(width),not failures,failures)

# runtime errors
exc=[e for e in events if e['method']=='Runtime.exceptionThrown']
console_errors=[e for e in events if e['method']=='Runtime.consoleAPICalled' and e.get('params',{}).get('type')=='error']
ck('no_uncaught_exceptions',len(exc)==0,exc[:2])
ck('no_console_errors',len(console_errors)==0,console_errors[:2])
summary={'checks':checks,'passed':sum(x['ok'] for x in checks),'failed':sum(not x['ok'] for x in checks),'mobileMetrics':m,'desktopMetrics':d,'runtimeExceptions':len(exc),'consoleErrors':len(console_errors),'alerts':ev('window.__alerts')}
print(json.dumps(summary,ensure_ascii=False))
ws.close()
if summary['failed']:
 raise SystemExit(1)

