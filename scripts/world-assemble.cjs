const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const write=(p,s)=>fs.writeFileSync(path.join(root,p),s);
const begin='/* BRFOOT WORLD BEGIN */',end='/* BRFOOT WORLD END */';
const wrappers=['addNews','simulateMatch','finishLive','newSeason','render','resolveShot'];
let js=read('src/game.js');
if(js.includes(begin)){
  const a=js.indexOf(begin),b=js.indexOf(end,a);
  if(b<0)throw Error('World block is incomplete');
  js=js.slice(0,a)+js.slice(b+end.length).replace(/^\r?\n/,'');
}
for(const name of wrappers){
  const prior='prior'+name[0].toUpperCase()+name.slice(1);
  if(js.includes('function '+prior+'('))js=js.replace('function '+prior+'(','function '+name+'(');
}
write('src/game.js',js);
cp.execFileSync(process.execPath,[path.join(__dirname,'assemble.cjs')],{cwd:root,stdio:'inherit'});
js=read('src/game.js');
for(const name of wrappers){
  const marker='function '+name+'(';
  if(!js.includes(marker))throw Error('Missing '+name);
  js=js.replace(marker,'function prior'+name[0].toUpperCase()+name.slice(1)+'(');
}
const replace=(a,b)=>{if(js.includes(b))return;if(!js.includes(a))throw Error('Missing patch '+a.slice(0,75));js=js.replace(a,b);};
replace("const effective={atk:Math.max(25,atk),def:Math.max(25,def),style};",
  "const effective={atk:Math.max(25,atk),def:Math.max(25,def),style,profile:teamMatchProfile(lineup)};");
replace("const home={atk:hAtk,def:hDef,style:clubStyle(H)},away={atk:aAtk,def:aDef,style:clubStyle(A)};",
  "const home={atk:hAtk,def:hDef,style:clubStyle(H),profile:teamMatchProfile(hParticipants)},away={atk:aAtk,def:aDef,style:clubStyle(A),profile:teamMatchProfile(aParticipants)};");
replace("previousSide=event.shot?null:event.side;","previousSide=event;");
replace("const event=matchMinute(h.effective,a.effective,m,LV.possessionSide);",
  "const event=matchMinute(h.effective,a.effective,m,LV.playState||null);LV.playState=event;");
replace("inj.player.fatigue=clamp(inj.player.fatigue+50,0,100);",
  "inj.player.fatigue=clamp(inj.player.fatigue+50,0,100);registerWorldInjury(inj,side,m);");
replace('<div class="mini-pitch-legend"><span>🔵 ${esc(H.abbr)}</span><span>⚽ Bola</span><span>🔴 ${esc(A.abbr)}</span></div>',
  '${worldKitLegend()}');
const at=js.indexOf('function bootGame()');if(at<0)throw Error('Missing boot');
js=js.slice(0,at)+begin+'\n'+read('src/match-world.js')+'\n'+end+'\n'+js.slice(at);
write('src/game.js',js);
let html=read('index.html');
html=html.replace(/(<script[^>]*>)[\s\S]*?(<\/script>)/i,(_,a,b)=>a+'\n'+js.trim()+'\n'+b);
const style='<style id="world-design">'+read('src/match-world.css')+'</style>';
html=/<style id="world-design">[\s\S]*?<\/style>/.test(html)?
  html.replace(/<style id="world-design">[\s\S]*?<\/style>/,()=>style):html.replace('</head>',style+'\n</head>');
write('index.html',html);
