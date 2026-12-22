const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
let js=read('src/game.js');
const begin='/* BRFOOT EXPERIENCE BEGIN */',end='/* BRFOOT EXPERIENCE END */';
const assembled=js.includes(begin);
if(js.includes(begin)){
  let after=js.indexOf(end)+end.length;
  if(js[after]==='\n')after++;
  js=js.slice(0,js.indexOf(begin))+js.slice(after);
}
if(!assembled){
for(const name of ['scrNews','scrTable','scrTransfers','scrFinance','renderTargets','drawField']){
  const legacy='legacy'+name[0].toUpperCase()+name.slice(1);
  js=js.replace('function '+name+'(', 'function '+legacy+'(');
}
js=js.replace('function doOffer(idx){','function doOffer(idx,confirmedInput){')
  .replace('const input=prompt(`Oferta por','const input=confirmedInput??prompt(`Oferta por')
  .replace('<img alt="" src="','<img alt="" onload="cleanCrest(this)" src="')
  .replace("UI.screen='live';UI.liveTab='events';SUB_STATE=null;","prepareOtherMatches();\n  UI.screen='live';UI.liveTab='events';SUB_STATE=null;")
  .replace('function refreshLiveData(){','function refreshLiveData(){\n  updateOtherGoals();')
  .replace('<div id="liveDuel">','<section class="other-feed"><h3>Gols em outros jogos</h3><div id="otherGoals"></div></section>\n    <div id="liveDuel">')
  .replace('<section class="match-stage">','<section class="match-stage" style="background-image:linear-gradient(90deg,rgba(13,35,55,.72),rgba(13,35,55,.18)),url(\'${COVER_ART}\')!important">')
  .replace('<div class="competition-feature"><div class="competition-type">','<div class="competition-feature">${competitionMark(me.div,true)}<div class="competition-type">');
js=js.replaceAll('<span class="tag-lib">LIBERTADORES</span>','${competitionMark(\'lib\',true)} <span class="tag-lib">LIBERTADORES</span>')
  .replaceAll('<span class="tag-lib">COPA DO BRASIL</span>','${competitionMark(\'cup\',true)} <span class="tag-lib">COPA DO BRASIL</span>')
  .replace('<h3>Campeonatos regionais</h3>','<h3>${competitionMark(\'regional\',true)} Campeonatos regionais</h3>')
  .replace('<button class="cup-link national" onclick="go(\'copa\')">','<button class="cup-link national" onclick="go(\'copa\')">${competitionMark(\'cup\')}')
  .replace('<button class="cup-link regional" onclick="go(\'regionais\')">','<button class="cup-link regional" onclick="go(\'regionais\')">${competitionMark(\'regional\')}')
  .replace('<button class="cup-link continental" onclick="go(\'libertadores\')">','<button class="cup-link continental" onclick="go(\'libertadores\')">${competitionMark(\'lib\')}');
}
const ext=read('src/experience.js')
  .replace('__COVER_DATA__','data:image/jpeg;base64,'+read('src/cover-art.b64').trim())
  .replace('__NEWS_DATA__',()=>read('src/news-images.json').trim());
const at=js.indexOf('function bootGame(){');if(at<0)throw Error('bootGame missing');
js=js.slice(0,at)+begin+'\n'+ext+'\n'+end+'\n'+js.slice(at);
fs.writeFileSync(path.join(root,'src/game.js'),js);
let html=read('index.html');
html=html.replace(/(<script[^>]*>)[\s\S]*?(<\/script>)/i,(_,a,b)=>a+'\n'+js.trim()+'\n'+b);
html=html.replace(/(<style id="matchday-design">)[\s\S]*?(<\/style>)/i,(_,a,b)=>a+read('src/matchday.css')+b);
const style=/<style id="experience-design">[\s\S]*?<\/style>/i;
const block='<style id="experience-design">'+read('src/experience.css')+'</style>';
html=style.test(html)?html.replace(style,()=>block):html.replace('</head>',block+'\n</head>');
fs.writeFileSync(path.join(root,'index.html'),html);
