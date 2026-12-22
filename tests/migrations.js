const fs=require('fs'),vm=require('vm'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
const files=[
 ['v2',path.join(ROOT,'archive','Brasil-Manager-26-v2.html')],
 ['v3',path.join(ROOT,'archive','Brasil-Manager-26-v3.html')],
 ['v4',path.join(ROOT,'archive','Brasil-Manager-26-v4.html')],
 ['v5',path.join(ROOT,'archive','Brasil-Manager-26-v5.html')],
 ['v6',path.join(ROOT,'archive','Brasil-Manager-26-v6.html')],
 ['v6.1',path.join(ROOT,'archive','Brasil-Manager-26-v6.1.html')],
 ['v7',path.join(ROOT,'archive','Brasil-Manager-26-v7.html')],
 ['v8',path.join(ROOT,'archive','Brasil-Manager-26-v8.html')],
 ['v9',path.join(ROOT,'archive','Brasil-Manager-26-v9.html')],
];
const mkCtx=()=>({console,Math,Date,JSON,Intl,URL,Blob:class{},FileReader:class{},navigator:{},alert(){},confirm(){return true},setTimeout,clearTimeout,requestAnimationFrame:()=>1,cancelAnimationFrame(){},document:{querySelector:()=>null,getElementById:()=>null,createElement:()=>({}),body:{appendChild(){}}},localStorage:{_:{},setItem(k,v){this._[k]=String(v)},getItem(k){return this._[k]??null},removeItem(k){delete this._[k]}},window:undefined});
function extract(src){const m=src.match(/<script[^>]*>([\s\S]*?)<\/script>/i);if(!m)throw Error('script missing');let s=m[1];const boot=s.indexOf('function bootGame(){');if(boot>=0)s=s.slice(0,boot);else{let ix=s.lastIndexOf('if(!load())');if(ix<0)ix=s.lastIndexOf('bootGame();');if(ix>=0)s=s.slice(0,ix);}return s;}
function loadLegacy(label,file){const html=fs.readFileSync(file,'utf8'),s=extract(html);const ctx=mkCtx();vm.createContext(ctx);vm.runInContext(s+'\nglobalThis.__newGame=newGame;globalThis.__getS=()=>S;',ctx,{timeout:30000});ctx.render=()=>{};if(label==='v2')ctx.__newGame(0);else ctx.__newGame(0,'A','Legacy Test');return JSON.parse(JSON.stringify(ctx.__getS()));}
function loadV10(){let s=fs.readFileSync(path.join(ROOT,'src/game.js'),'utf8');s=s.slice(0,s.indexOf('function bootGame(){'));s+='\nglobalThis.__api={migrateSaveData,validSaveData,getS:()=>S};';const ctx=mkCtx();vm.createContext(ctx);vm.runInContext(s,ctx,{timeout:30000});return ctx.__api;}
const A=loadV10(),out=[];
for(const [label,file] of files){try{const legacy=loadLegacy(label,file);const sourceVersion=legacy.v;const sourceClubCount=Object.keys(legacy.clubs||{}).length;const pre=A.validSaveData(legacy);A.migrateSaveData(legacy);const migrated=A.getS();const post=A.validSaveData(migrated);const active=migrated.clubs[migrated.clubId];const checks={validBefore:pre,validAfter:post,hasClubProject:!!active.project,hasCoachPersonality:!!active.coach?.personality,hasManager:!!migrated.manager,hasFinances:Number.isFinite(active.money),hasRegionais:Array.isArray(migrated.regionais?.tournaments)&&migrated.regionais.tournaments.length>0&&migrated.regionais.season===migrated.season,hasRegionalHistory:Array.isArray(migrated.regionalHistory),hasYouthAcademy:migrated.youthAcademy?.season===migrated.season,saveVersion:migrated.v,fixturesA:migrated.fixturesA.length,fixturesB:migrated.fixturesB.length};if(!post||!checks.hasClubProject||!checks.hasCoachPersonality||!checks.hasManager||!checks.hasFinances||!checks.hasRegionais||!checks.hasRegionalHistory||!checks.hasYouthAcademy||checks.saveVersion!==15)throw Error(JSON.stringify(checks));out.push({version:label,ok:true,sourceSaveVersion:sourceVersion,sourceClubCount,checks});}catch(e){out.push({version:label,ok:false,error:String(e.stack||e)});}}
console.log(JSON.stringify({ok:out.every(x=>x.ok),total:out.length,passed:out.filter(x=>x.ok).length,failed:out.filter(x=>!x.ok).length,results:out},null,2));

if(out.some(x=>!x.ok))process.exitCode=1;
