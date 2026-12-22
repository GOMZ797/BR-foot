const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
const doc={querySelector:()=>null,getElementById:()=>null,querySelectorAll:()=>[]};
const game=new Function('document','window','localStorage',src+`
 render=()=>{};
 return {newGame,doMatch,prepareOtherMatches,projectPitch,zoneColor,leagueZone,competitionMark,
  scrTable,scrNews,scrTransfers,scrFinance,dealImpact,live:()=>LV,state:()=>S};
`)(doc,{scrollTo(){}},{setItem(){},getItem(){return null},removeItem(){}});
game.newGame(0,'A','Teste',false);
const s=game.state();
assert(game.scrTable().includes('zone-label'));
assert(game.scrTable().includes('--zone:'));
assert(game.competitionMark('lib').includes('LIBERTADORES'));
assert(game.scrNews().includes('news-board'));
assert(game.scrTransfers().includes('market-summary'));
assert(game.scrFinance().includes('finance-simple'));
assert.equal(game.zoneColor(game.leagueZone('A',0,20).key),'#38cfff');
const far=game.projectPitch(100,0,600,400),near=game.projectPitch(100,100,600,400);
assert(near.x>far.x&&near.y>far.y&&near.scale>far.scale);
const impact=game.dealImpact(s.clubs[s.clubId],1000000,10000);
assert.equal(impact.cash,s.clubs[s.clubId].money-1000000);
game.doMatch();
const live=game.live();
assert(live.otherGoals&&Array.isArray(live.otherGoals));
assert(live.otherGoals.every((g,i,a)=>!i||g.minute>=a[i-1].minute));
assert(live.otherGoals.every(g=>g.clubId===g.h||g.clubId===g.a));
console.log('Experience: standings, marks, news, finance, perspective and live other scores passed.');
