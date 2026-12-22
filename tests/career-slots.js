const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
let quota=Infinity,accept=true;const disk={},alerts=[],root={innerHTML:'',className:'',value:''};
const storage={setItem(k,v){v=String(v);const used=Object.entries(disk).filter(([key])=>key!==k).reduce((n,[key,value])=>n+key.length+value.length,0);if(used+k.length+v.length>quota)throw Error('QuotaExceededError');disk[k]=v;},getItem(k){return disk[k]??null;},removeItem(k){delete disk[k];}};
const api=new Function('document','localStorage','window','alert','confirm','requestAnimationFrame','cancelAnimationFrame',src+`
 render=()=>{};return {newGame,save,load,careerSlots,openCareerMenu,startSetup,chooseDivision,chooseClub,backSetup,beginCareer,selectCareer,deleteCareer,confirmDeleteCareer,cancelDeleteCareer,initialCareerKey,doLoad,simulateDate,validSaveData,scrRoster,state:()=>S,key:()=>KEY,ui:()=>UI,setKey:key=>KEY=key};
`)({querySelector:()=>root,getElementById:()=>root},storage,{scrollTo(){}},msg=>alerts.push(msg),()=>accept,()=>1,()=>{});
function start(div,index,slot){api.startSetup(slot);api.chooseDivision(div);api.chooseClub(index);api.beginCareer();}
start('A',0);assert.equal(api.key(),'bm26_v1');api.simulateDate();const first=storage.getItem('bm26_v1'),saved=JSON.parse(first);
api.openCareerMenu();start('B',4);assert.equal(api.state().clubId,'B4');assert(api.state().agenda.index>=0&&api.state().agenda.index<18);assert.equal(api.initialCareerKey(),'bm26_v1_slot2');assert.equal(storage.getItem('bm26_v1'),first);
api.simulateDate();const second=storage.getItem('bm26_v1_slot2');api.openCareerMenu();assert(api.selectCareer(0));assert.equal(api.state().clubId,saved.clubId);assert.equal(api.state().agenda.index,saved.agenda.index);assert.equal(api.state().clubs[saved.clubId].money,saved.clubs[saved.clubId].money);
assert(api.selectCareer(1));assert.equal(api.state().clubId,'B4');assert.equal(storage.getItem('bm26_v1_slot2'),second);
api.openCareerMenu();api.startSetup();api.chooseDivision('B');api.chooseClub(7);api.backSetup();api.backSetup();api.backSetup();assert.equal(api.ui().screen,'menu');assert.equal(api.state().clubId,'B4');
quota=Object.entries(disk).reduce((sum,[k,v])=>sum+k.length+v.length,0)+100;start('A',1);assert.equal(api.state().clubId,'B4');assert.equal(api.key(),'bm26_v1_slot2');assert(!storage.getItem('bm26_v1_slot3'));assert(alerts.some(x=>x.includes('Nenhuma carreira anterior')));
quota=Infinity;api.openCareerMenu();start('A',1);assert.equal(api.state().clubId,'A1');assert.equal(api.initialCareerKey(),'bm26_v1_slot3');assert.equal(api.careerSlots().filter(x=>!x.empty).length,3);
api.openCareerMenu();api.startSetup();assert.equal(api.ui().screen,'menu');api.deleteCareer(1);api.cancelDeleteCareer();assert(storage.getItem('bm26_v1_slot2'));api.deleteCareer(1);api.confirmDeleteCareer(1);assert(!storage.getItem('bm26_v1_slot2'));assert(storage.getItem('bm26_v1'));assert(storage.getItem('bm26_v1_slot3'));
api.setKey(api.initialCareerKey());assert(api.load());assert.equal(api.state().clubId,'A1');assert(api.validSaveData(api.state()));assert(api.scrRoster().includes('Mostrar jogadores'));console.log('Career slots: independent saves, cancel, reload, quota, explicit deletion OK');
