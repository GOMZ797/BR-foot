/* BR Foot match presentation. Assembled into src/game.js by scripts/assemble.cjs. */
const COVER_ART='__COVER_DATA__';
const NEWS_IMAGES=__NEWS_DATA__;
const COMP_MARKS={
  A:['BRASILEIRÃO','A','#55d9f6'],B:['BRASILEIRÃO','B','#48d6ac'],
  lib:['LIBERTADORES','L','#f5c64b'],cup:['COPA DO BRASIL','CB','#59c9ff'],
  regional:['ESTADUAIS','E','#ff9d4d'],sula:['SUL-AMERICANA','S','#69aaff']
};
function competitionMark(key,large=false){
  const [name,letter,color]=COMP_MARKS[key]||COMP_MARKS.regional;
  const silhouette=key==='lib'?'<path d="M24 3 38 11 34 28 24 39 14 28 10 11Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 39v6 M16 47h16" stroke="currentColor" stroke-width="3"/>':
    key==='cup'?'<path d="M12 8h24l-3 18-9 9-9-9Z M24 35v10 M14 47h20 M12 12H5l4 13 8 4 M36 12h7l-4 13-8 4" fill="none" stroke="currentColor" stroke-width="3"/>':
    key==='sula'?'<path d="M8 12 38 5 29 24 38 30 16 45 20 29Z" fill="none" stroke="currentColor" stroke-width="3"/>':
    '<path d="M24 5 42 15 36 36 24 48 12 36 6 15Z M10 18l14 8 14-8 M24 26v20" fill="none" stroke="currentColor" stroke-width="3"/>';
  return `<span class="competition-mark ${large?'large':''}" style="--mark:${color}" aria-label="${name}">
    <svg viewBox="0 0 48 56" aria-hidden="true"><path d="M24 2 43 11 39 34 24 51 9 34 5 11Z" fill="currentColor" opacity=".16"/>
    ${silhouette}</svg>
    <b>${letter}</b></span>`;
}
function newsArt(n,i=0){
  const t=(n.t+' '+n.m).toLowerCase();
  const type=/contrat|mercado|proposta|transfer/.test(t)?'market':/gol|rodada|partida|vitória|derrota|empate/.test(t)?'match':/libertadores|copa|campe/.test(t)?'cup':'club';
  const image=NEWS_IMAGES[({match:0,market:1,club:2,cup:3})[type]];
  return `<div class="news-art photo" role="img" aria-label="Imagem ilustrativa de futebol" style="background-image:url('${image}')"></div>`;
}
function scrNews(){
  const rows=(S.news||[]).slice().reverse().slice(0,30);
  return `<section class="news-board"><header><p class="eyebrow">BR FOOT · REDAÇÃO</p><h2>Notícias do futebol</h2></header>
    ${rows.length?rows.map((n,i)=>`<article class="news-story">${newsArt(n,i)}<div><small>${i===0?'Última notícia':'Arquivo'}</small><h3>${esc(n.t)}</h3><p>${esc(n.m)}</p></div></article>`).join(''):'<p>As notícias aparecem conforme a temporada avança.</p>'}</section>`;
}
function zoneColor(key){
  return ({lib:'#38cfff',prelib:'#43a4ff',sula:'#36d3ac',relegation:'#ff5977',promotion:'#38d9a2',playoff:'#f9b94f',middle:'#455c71'})[key]||'#455c71';
}
function scrTable(){
  const comp=UI.comp,rows=standings(comp);
  const legend=comp==='A'?[['lib','Libertadores · grupos'],['prelib','Libertadores · pré'],['sula','Sul-Americana'],['relegation','Rebaixamento']]:
    [['promotion','Acesso direto'],['playoff','Playoff de acesso'],['relegation','Rebaixamento']];
  return `<div class="tabs"><button class="${comp==='A'?'on':''}" onclick="setComp('A')">Série A</button>
    <button class="${comp==='B'?'on':''}" onclick="setComp('B')">Série B</button></div>
    <section class="standings-panel zone-table"><header class="standings-head">${competitionMark(comp,true)}<div><small>BRASILEIRÃO</small><h2>Série ${comp}</h2></div>
    <button class="btn ghost sm2" onclick="go('scorers')">Artilharia ›</button></header>
    <div class="standings-scroll"><table class="standings-table"><thead><tr><th>Pos</th><th class="t">Clube</th><th>Pts</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th></tr></thead><tbody>
    ${rows.map((r,i)=>{const z=leagueZone(comp,i,rows.length),gd=r.gf-r.ga;
      return `<tr class="zone-${z.key} ${r.id===S.clubId?'my-row':''}" style="--zone:${zoneColor(z.key)}">
      <td class="rank-cell"><span>${i+1}º</span></td><td class="t"><div class="table-club">${badge(r.id,true)}<span>${esc(S.clubs[r.id].name)}${z.key!=='middle'? `<small class="zone-label">${z.label}</small>`:''}</span></div></td>
      <td><b>${r.pts}</b></td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf}</td><td>${r.ga}</td><td>${gd>0?'+':''}${gd}</td></tr>`;}).join('')}
    </tbody></table></div><div class="zone-legend">${legend.map(([k,l])=>`<span><i style="background:${zoneColor(k)}"></i>${l}</span>`).join('')}</div>
    <p class="hint">${comp==='A'?'Vagas indicativas. Campeões de copas podem alterar a distribuição.':'Dois acessos diretos e dois via playoffs entre 3º e 6º.'}</p></section>
    ${comp==='B'&&S.accessPlayoffs?.season===S.season?`<section class="card"><h3>Playoffs de acesso</h3>${S.accessPlayoffs.pairs.map(t=>`<div class="st"><span>${esc(S.clubs[t.seed].name)} × ${esc(S.clubs[t.other].name)}</span><b>${t.winner?esc(S.clubs[t.winner].name):'Em disputa'}</b></div>`).join('')}</section>`:''}`;
}
function marketDealPreview(i){
  const t=S.transferTargets[i],p=t&&S.clubs[t.clubId].squad.find(x=>x.id===t.playerId);
  if(!p)return;
  const el=document.createElement('div');el.className='deal-overlay';el.id='marketDealOverlay';
  el.innerHTML=`<section class="deal-dialog" role="dialog" aria-modal="true" aria-labelledby="dealTitle">
    <button class="deal-close" onclick="closeMarketDeal()" aria-label="Fechar">×</button>
    <p class="eyebrow">NEGOCIAÇÃO</p><h2 id="dealTitle">${esc(p.name)}</h2>
    <p>${esc(S.clubs[t.clubId].name)} · ${esc(p.pos)} · OVR ${p.ovr}</p>
    <label>Oferta ao clube · R$ milhões<input id="bidAmount" type="number" min="0" step=".01" inputmode="decimal" value="${t.askPrice/1e6}" oninput="updateMarketDeal(${i})"></label>
    <div id="marketImpact" aria-live="polite"></div>
    <button class="deal-confirm" id="confirmMarketDeal" onclick="confirmMarketDeal(${i})">Enviar oferta</button>
    <button class="text-button" onclick="closeMarketDeal()">Cancelar</button></section>`;
  document.body.appendChild(el);updateMarketDeal(i);document.getElementById('bidAmount').focus();
}
function closeMarketDeal(){document.getElementById('marketDealOverlay')?.remove();}
function updateMarketDeal(i){
  const t=S.transferTargets[i],p=t&&S.clubs[t.clubId].squad.find(x=>x.id===t.playerId);
  const input=document.getElementById('bidAmount'),out=document.getElementById('marketImpact'),btn=document.getElementById('confirmMarketDeal');
  if(!p||!input||!out||!btn)return;
  const fee=bidInReais(input.value),me=S.clubs[S.clubId];
  if(!fee){out.textContent='Informe uma oferta válida.';btn.disabled=true;return;}
  const impact=dealImpact(me,fee,p.wage);
  out.innerHTML=`<div class="impact-row"><span>Pedido do clube</span><b>${fmtCash(t.askPrice)}</b></div>
    <div class="impact-row"><span>Saída do caixa agora</span><b>− ${fmtCash(fee)}</b></div>
    <div class="impact-row"><span>Salário mensal estimado</span><b>${fmtCash(p.wage)}</b></div>
    <div class="impact-row"><span>Caixa após compra</span><b>${fmtCash(impact.cash)}</b></div>
    <div class="impact-row"><span>Salário em 12 meses</span><b>${fmtCash(p.wage*12)}</b></div>
    <p class="${impact.fits?'deal-ok':'deal-risk'}">${impact.fits?'Dentro da capacidade financeira':'Caixa ou reserva insuficiente'}</p>`;
  btn.disabled=!impact.fits||!S.transferWindow||me.finance.transferBanMonths>0;
}
function confirmMarketDeal(i){
  const input=document.getElementById('bidAmount')?.value;
  if(!input)return;
  closeMarketDeal();doOffer(i,input);
}
function renderTargets(){
  if(!S.transferTargets.length)return '<p class="hint">Sem alvos disponíveis.</p>';
  return `<div class="market-list">${S.transferTargets.map((t,i)=>{
    const c=S.clubs[t.clubId],p=c?.squad.find(x=>x.id===t.playerId);if(!p)return '';
    return `<article class="market-player">${badge(c.id,true)}<div><small>${esc(c.name)} · ${esc(p.pos)}</small><h3>${esc(p.name)}</h3><p>Pedido ${fmtCash(t.askPrice)} · ${fmtCash(p.wage)}/mês</p></div>
    <b class="market-ovr">${p.ovr}</b><div class="market-actions"><button onclick="marketDealPreview(${i})">Negociar</button>
    ${canLend(c,p)?`<button class="market-loan" onclick="borrowPlayer(${p.id})">Empréstimo</button>`:''}</div></article>`;
  }).join('')}</div>`;
}
function scrTransfers(){
  const me=S.clubs[S.clubId],p=financeProjection(me),tab=UI.transTab||'targets';
  return `<section class="market-summary"><p class="eyebrow">MERCADO · ${S.transferWindow?'JANELA ABERTA':'JANELA FECHADA'}</p><h2>Contratações</h2>
    <div class="market-numbers"><div><small>Caixa hoje</small><b>${fmtCash(me.money)}</b></div><div><small>Margem após reserva</small><b class="${p.buffer<0?'deal-risk':'deal-ok'}">${fmtCash(p.buffer)}</b></div></div>
    <button class="text-button" onclick="go('finance')">Ver finanças</button></section>
    <div class="tabs market-tabs">${[['targets','Alvos'],['offers','Propostas'],['free','Livres'],['contracts','Contratos']].map(([k,l])=>`<button class="${tab===k?'on':''}" onclick="setTransTab('${k}')">${l}</button>`).join('')}</div>
    ${tab==='targets'?(S.transferWindow?renderTargets():'<p class="hint">Alvos disponíveis na próxima janela.</p>'):tab==='offers'?renderOffers():tab==='free'?renderFreeAgents():renderContracts()}
    <details class="history-fold"><summary>Movimentações da liga</summary>${renderAIMarketHistory()}</details>`;
}
function scrFinance(){
  const me=S.clubs[S.clubId],p=financeProjection(me);
  return `<section class="finance-simple"><p class="eyebrow">FINANÇAS DO CLUBE</p><h2>${fmtCash(me.money)}</h2><p>Caixa disponível hoje</p>
    <div class="market-numbers"><div><small>Entradas médias / mês</small><b class="deal-ok">${fmtCash(p.annualIncome/12)}</b></div>
    <div><small>Saídas médias / mês</small><b>${fmtCash(p.annualExpenses/12)}</b></div>
    <div><small>Saldo mensal estimado</small><b class="${p.monthlyNet<0?'deal-risk':'deal-ok'}">${fmtCash(p.monthlyNet)}</b></div></div>
    <p>Reserva de segurança ${fmtCash(p.reserve)} · Margem projetada ${fmtCash(p.buffer)}</p></section>
    ${financeOutlook(me,p)}
    <details class="finance-details"><summary>Receitas, despesas e crédito</summary>${legacyScrFinance().replace(financeOutlook(me,p),'')}</details>`;
}
function prepareOtherMatches(){
  if(!LV||!S.agenda)return;
  const slot=SEASON_SLOTS[S.agenda.index];if(!slot)return;
  const feed=[];
  for(const m of dayFixtures(slot)){
    if(!m||involvesManager(m)||m.played)continue;
    const r=simulateMatch(m.h,m.a,slot.day);
    Object.assign(m,{gh:r.gh,ga:r.ga,played:true,details:r.details});
    for(const g of r.details.goals||[])feed.push({...g,h:m.h,a:m.a});
  }
  LV.otherGoals=feed.sort((a,b)=>a.minute-b.minute);LV.otherGoalIndex=0;LV.otherScores={};LV.otherHistory=[];
}
function updateOtherGoals(){
  if(!LV?.otherGoals)return;
  const list=document.getElementById('otherGoals');if(!list)return;
  if(!list.children.length)for(const text of LV.otherHistory||[]){
    const row=document.createElement('div');row.className='other-goal';row.textContent=text;list.prepend(row);
  }
  while(LV.otherGoalIndex<LV.otherGoals.length&&LV.otherGoals[LV.otherGoalIndex].minute<=LV.curMin){
    const g=LV.otherGoals[LV.otherGoalIndex++],row=document.createElement('div');
    const key=g.h+':'+g.a,score=LV.otherScores[key]||(LV.otherScores[key]=[0,0]);
    score[g.clubId===g.h?0:1]++;
    row.className='other-goal';row.textContent=`⚽ ${g.minute}' · ${S.clubs[g.h].abbr} ${score[0]} × ${score[1]} ${S.clubs[g.a].abbr} · ${g.name}`;
    LV.otherHistory.push(row.textContent);if(LV.otherHistory.length>5)LV.otherHistory.shift();
    list.prepend(row);while(list.children.length>5)list.lastElementChild.remove();
  }
}
function projectPitch(x,y,W,H){
  const d=y/100,span=W*(.64+.30*d);
  return {x:W/2+(x/100-.5)*span,y:H*(.16+.76*d),scale:.63+.46*d};
}
function drawField(){
  const c=document.getElementById('field');if(!c||!LV)return;
  const ctx=c.getContext('2d');if(!ctx)return;
  const W=c.width/DPR,H=c.height/DPR,P=(x,y)=>projectPitch(x,y,W,H);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#19375a');sky.addColorStop(.18,'#0e2837');sky.addColorStop(1,'#12293b');
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  for(let i=0;i<80;i++){ctx.fillStyle=['#53a5b6','#d39b60','#6c7c98','#d3578c'][i%4];ctx.globalAlpha=.5;ctx.fillRect(W*i/80,H*.08+(i%3)*3,Math.max(1,W/110),2);}
  ctx.globalAlpha=1;
  const poly=pts=>{ctx.beginPath();pts.forEach(([x,y],i)=>{const p=P(x,y);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.closePath();};
  poly([[0,0],[100,0],[100,100],[0,100]]);ctx.fillStyle='#237344';ctx.fill();
  for(let i=0;i<10;i++){poly([[0,i*10],[100,i*10],[100,i*10+10],[0,i*10+10]]);ctx.fillStyle=i%2?'#28784a':'#318450';ctx.fill();}
  ctx.strokeStyle='rgba(225,255,225,.82)';ctx.lineWidth=1.3;
  const line=pts=>{ctx.beginPath();pts.forEach(([x,y],i)=>{const p=P(x,y);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.stroke();};
  const rect=(x,y,w,h)=>line([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]);
  rect(0,0,100,100);line([[0,50],[100,50]]);
  line(Array.from({length:49},(_,i)=>[50+10*Math.cos(i*Math.PI/24),50+7*Math.sin(i*Math.PI/24)]));
  for(const y of [0,87])rect(23,y,54,13);
  for(const y of [0,95])rect(36,y,28,5);
  const players=[];
  for(const side of ['h','a'])for(const item of LV[side+'Lineup']||[]){
    const pos=LV.positions?.[side]?.[item.id]||item.slot;
    players.push({side,item,pos,p:P(pos.x,pos.y)});
  }
  players.sort((a,b)=>a.p.y-b.p.y);
  const tick=Date.now()/130;
  for(const {side,item,pos,p} of players){
    const carrier=LV.visual?(LV.visual.side===side&&LV.visual.playerId===item.id):LV.possessionPlayerId===item.id;
    const s=p.scale*Math.max(.7,Math.min(1.15,W/480)),x=p.x,y=p.y;
    const team=S.clubs[LV[side]],color=item.slot.r==='GK'?'#ffd05c':side==='h'?'#39adff':'#ff685b';
    const phase=Math.sin(tick+item.id)*2.3*s,dir=side==='h'?-1:1;
    ctx.fillStyle='rgba(0,20,25,.35)';ctx.beginPath();ctx.ellipse(x+3*s,y+2*s,8*s,3.3*s,0,0,Math.PI*2);ctx.fill();
    if(carrier){ctx.strokeStyle='#ffde6b';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,9*s,4.5*s,0,0,Math.PI*2);ctx.stroke();}
    ctx.lineCap='round';ctx.lineWidth=2.5*s;ctx.strokeStyle='#e3ae85';ctx.beginPath();
    ctx.moveTo(x-3*s,y-10*s);ctx.lineTo(x-6*s,y-5*s+phase*.4);
    ctx.moveTo(x+3*s,y-10*s);ctx.lineTo(x+6*s,y-5*s-phase*.4);ctx.stroke();
    ctx.strokeStyle='#e9c09a';ctx.lineWidth=2.6*s;ctx.beginPath();
    ctx.moveTo(x-2*s,y-5*s);ctx.lineTo(x-3*s+phase,y);
    ctx.moveTo(x+2*s,y-5*s);ctx.lineTo(x+3*s-phase,y);ctx.stroke();
    ctx.fillStyle='#20344b';ctx.fillRect(x-4*s,y-7*s,8*s,4*s);
    const shirt=ctx.createLinearGradient(x-5*s,0,x+5*s,0);shirt.addColorStop(0,'#16375b');shirt.addColorStop(.4,color);shirt.addColorStop(1,color);
    ctx.fillStyle=shirt;ctx.beginPath();ctx.moveTo(x-4*s,y-14*s);ctx.lineTo(x+4*s,y-14*s);ctx.lineTo(x+4*s,y-7*s);ctx.lineTo(x-4*s,y-7*s);ctx.closePath();ctx.fill();
    ctx.fillStyle='#e9bd96';ctx.beginPath();ctx.arc(x,y-17*s,3*s,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#332d30';ctx.beginPath();ctx.arc(x,y-18*s,2.6*s,Math.PI,Math.PI*2);ctx.fill();
    if(carrier){ctx.font='bold '+Math.max(10,11*s)+'px system-ui';ctx.textAlign='center';ctx.fillStyle='#fff3b0';
      ctx.fillText(item.player.name.split(' ').pop(),x,Math.max(12,y-23*s));
      ctx.fillStyle='#ffe06b';ctx.beginPath();ctx.moveTo(x-4*s,y-32*s);ctx.lineTo(x+4*s,y-32*s);ctx.lineTo(x,y-27*s);ctx.fill();}
  }
  const ball=P(LV.ballX,LV.ballY),r=Math.max(3,4*ball.scale);
  ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(ball.x,ball.y+2,r+1,r*.55,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ball.x,ball.y-r*.6,r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#263c4a';ctx.beginPath();ctx.arc(ball.x,ball.y-r*.6,r*.35,0,Math.PI*2);ctx.fill();
  if(LV.goalFlash>0){ctx.fillStyle='rgba(255,208,76,'+(LV.goalFlash*.25)+')';ctx.fillRect(0,0,W,H);}
}
function cleanCrest(img){
  if(img.dataset.cleaned)return;
  img.dataset.cleaned='1';
  try{
    const canvas=document.createElement('canvas'),w=img.naturalWidth,h=img.naturalHeight;
    if(!w||!h)return;
    canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');
    ctx.drawImage(img,0,0);const data=ctx.getImageData(0,0,w,h),a=data.data;
    const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let head=0,tail=0;
    const add=i=>{if(i<0||i>=w*h||seen[i])return;seen[i]=1;
      const k=i*4,r=a[k],g=a[k+1],b=a[k+2];
      if(Math.min(r,g,b)>224&&Math.max(r,g,b)-Math.min(r,g,b)<24){queue[tail++]=i;a[k+3]=0;}};
    for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}
    for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
    while(head<tail){const i=queue[head++],x=i%w;if(x>0)add(i-1);if(x<w-1)add(i+1);add(i-w);add(i+w);}
    if(tail){ctx.putImageData(data,0,0);img.src=canvas.toDataURL('image/png');}
  }catch(e){}
}
