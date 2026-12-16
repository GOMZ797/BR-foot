// Run from repo root with Playwright's WebKit installed.
const {webkit,devices}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const os=require('node:os');
const path=require('node:path');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'br-xr-'));
const html=fs.readFileSync('index.html');
const server=http.createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
  res.end(html);
});
const errors=[];
let ctx,page;
async function open(profile){
  ctx=await webkit.launchPersistentContext(path.join(dir,profile),{
    ...devices['iPhone XR'],viewport:{width:414,height:896},
    isMobile:true,hasTouch:true,deviceScaleFactor:2,acceptDownloads:true
  });
  page=ctx.pages()[0]||await ctx.newPage();
  page.setDefaultTimeout(12000);
  page.on('pageerror',err=>errors.push(err.message));
  page.on('dialog',d=>d.accept());
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  assert.ok(await page.evaluate(()=>navigator.maxTouchPoints>0));
}
const tap=fn=>page.locator('[onclick="'+fn+'"]').first().tap();
const snapshot=()=>page.evaluate(()=>{
  const c=S.clubs[S.clubId];
  return [S.managerName,S.clubId,S.season,S.agenda.index,c.money,c.squad.map(p=>[p.id,p.wage,p.contractYears])];
});
async function check(name){
  await page.waitForFunction(()=>!APP_ERROR && document.body.innerText.trim().length>40);
  const [width,content]=await page.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);
  console.log(name,width,content);
  await page.screenshot({path:'tests/artifacts/xr-'+name+'.png'});
  assert.ok(content<=width+1,name+' overflow');
  assert.deepEqual(errors,[]);
}
async function run(){
  fs.mkdirSync('tests/artifacts',{recursive:true});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  await open('career');
  await check('menu');
  await tap('startSetup()');
  await tap("chooseDivision('A')");
  await tap('chooseClub(0)');
  await tap('beginCareer()');
  await check('hub');
  const start=await snapshot();
  await tap('simulateDate()');
  const expected=await snapshot();
  assert.equal(expected[3],start[3]+1);
  await page.setViewportSize({width:896,height:414});
  await check('landscape');
  await page.setViewportSize({width:414,height:896});
  await page.evaluate(()=>{go('save')});
  await check('backup');
  const pending=page.waitForEvent('download');
  await tap('downloadSaveJSON()');
  const file=path.join(dir,'backup.json');
  await (await pending).saveAs(file);
  assert.equal(JSON.parse(fs.readFileSync(file,'utf8')).agenda.index,expected[3]);
  await ctx.close();
  await open('career');
  await check('reopened');
  assert.deepEqual(await snapshot(),expected);
  await ctx.close();
  await open('clean');
  await tap('startSetup()');
  await tap("chooseDivision('A')");
  await tap('chooseClub(0)');
  await tap('beginCareer()');
  assert.notEqual((await snapshot())[3],expected[3]);
  await page.evaluate(()=>{go('save')});
  await page.locator('#loadFile').setInputFiles(file);
  await page.waitForFunction(i=>UI.screen==='hub'&&S.agenda.index===i,expected[3]);
  await page.reload();
  await check('restored');
  assert.deepEqual(await snapshot(),expected);
  await tap('simulateDate()');
  assert.equal((await snapshot())[3],expected[3]+1);
  await check('continued');
  console.log('WebKit XR: touch, rotation, restart, backup, import and next match passed');
}
run().catch(async err=>{
  console.error(err);
  if(page&&!page.isClosed())await page.screenshot({path:'tests/artifacts/xr-failure.png'}).catch(()=>{});
  process.exitCode=1;
}).finally(async()=>{
  await ctx?.close();
  server.close();
  fs.rmSync(dir,{recursive:true,force:true});
});
