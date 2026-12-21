const fs=require('fs'),vm=require('vm'),assert=require('assert');
let data=new Map([['bm26_v1','{"sentinel":"Palmeiras"}']]),app={className:'',innerHTML:''};
let ctx={console,Date,Math,JSON,setTimeout,clearTimeout,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},document:{querySelector:()=>app,getElementById:()=>null},window:{scrollTo(){},addEventListener(){}},alert:m=>{throw Error(m)},confirm:()=>true};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('src/game.js','utf8')+`
if(UI.screen!=='menu'||S!==null)throw Error('boot resumed old save');
render=()=>{};
startTestSetup();chooseDivision('A');
if(SETUP.clubIndex!==null)throw Error('preselected club');
chooseClub(DB.A.findIndex(c=>c[0]==='Flamengo'));beginCareer();
if(KEY!==TEST_KEY||S.clubs[S.clubId].name!=='Flamengo'||!TEST_SAVE)throw Error('test failed');
if(localStorage.getItem('bm26_v1')!=='{"sentinel":"Palmeiras"}')throw Error('legacy changed: '+localStorage.getItem('bm26_v1'));
`,ctx);
console.log('PASS: boot menu, unselected club, isolated fresh Flamengo test, legacy save untouched');
