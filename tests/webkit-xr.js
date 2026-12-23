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
    ...devices['iPhone XR'],
    userAgent:devices['iPhone XR']?.userAgent||'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',viewport:{width:414,height:896},
    isMobile:true,hasTouch:true,deviceScaleFactor:2,acceptDownloads:true
  });
  await ctx.route('**/*',route=>{const u=new URL(route.request().url());return u.hostname==='127.0.0.1'?route.continue():route.abort();});
  page=ctx.pages()[0]||await ctx.newPage();
  page.setDefaultTimeout(12000);
  page.on('pageerror',err=>errors.push(err.message));
  page.on('dialog',d=>d.accept());
  await page.goto('http://127.0.0.1:'+server.address().port+'/');
  await page.evaluate(()=>{
    window.xrTouches=0;
    document.addEventListener('touchstart',e=>{if(e.isTrusted)window.xrTouches++},{passive:true});
  });
}
const tap=async fn=>{
  const target=page.locator('[onclick="'+fn+'"]').first();
  if(!await target.isVisible() && fn.startsWith("go(")) await page.locator('.workspace-toggle').tap();
  await target.tap();
};
const snapshot=()=>page.evaluate(()=>{
  const c=S.clubs[S.clubId];
  return [S.managerName,S.clubId,S.season,S.agenda.index,c.money,c.squad.map(p=>[p.id,p.wage,p.contractYears])];
});
async function check(name){
  await page.waitForFunction(()=>!APP_ERROR && document.body.innerText.trim().length>40);
  const [width,content]=await page.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);
  console.log(name,width,content);
  await page.screenshot({path:'tests/artifacts/xr-'+name+'.png'});
  if(content>width+1){
    console.error(name,'overflow',await page.evaluate(()=>Array.from(document.querySelectorAll('*')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,6).map(e=>e.tagName+'.'+e.className)));
    process.exitCode=1;
  }
  assert.deepEqual(errors,[]);
}
async function run(){
  fs.mkdirSync('tests/artifacts',{recursive:true});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  await open('career');
  for(const [width,height] of [[896,414],[375,812],[414,896]]){
    await page.setViewportSize({width,height});
    await check('menu-'+width);
    for(const selector of ['.v3-primary','.v3-slot']){
      const box=await page.locator(selector).first().boundingBox();
      assert.ok(box.width>=width*.73 && Math.abs(box.x+box.width/2-width/2)<24,selector+' compressed');
    }
  }
  await tap('startSetup()');
  await tap("chooseDivision('A')");
  await tap('chooseClub(0)');
  await tap('beginCareer()');
  assert.ok(await page.evaluate(()=>window.xrTouches>=4),'Missing trusted touch events');
  await check('hub');
  for(const route of ['competitions','transfers','club','roster','board','news','tactics','academy']){
    await page.evaluate(route=>go(route),route);
    await check('area-'+route);
  }
  await page.evaluate(()=>go('hub'));
  await page.evaluate(()=>{go('finance')});
  await check('finance');
  const prior=await snapshot();
  await page.locator('#dealLab summary').tap();
  await page.fill('#dealFee','5000');
  await page.fill('#dealWage','120');
  assert.match(await page.innerText('#dealResult'),/Margem após reserva/);
  assert.deepEqual(await snapshot(),prior);
  await page.locator('#dealResult').evaluate(el=>el.scrollIntoView({block:'center'}));
  await page.waitForFunction(()=>document.getElementById('dealResult').getBoundingClientRect().bottom<innerHeight-90);
  await check('finance-preview');
  await page.evaluate(()=>{go('hub')});
  await tap("go('squad')");
  await check('pitch');
  assert.equal(await page.locator('.xi-man').count(),11);
  for(const size of [{width:414,height:896},{width:896,height:414}]){
    await page.setViewportSize(size);
    const areas=await page.locator('.xi-man').evaluateAll(nodes=>nodes.map(el=>{
      const {width,height,left,top,right,bottom}=el.getBoundingClientRect();
      return {width,height,left,top,right,bottom};
    }));
    for(const [i,a] of areas.entries()){
      assert.ok(a.width>=44 && a.height>=44);
      for(const b of areas.slice(i+1))assert.ok(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top);
    }
    await check('pitch-'+size.width);
  }
  await page.setViewportSize({width:414,height:896});
  await tap('openSquadSwap(1)');
  await page.locator('[data-choice="0"]').tap();
  await check('pitch-compare');
  await page.locator('#xiSwap .green').tap();
  const saved=await page.evaluate(()=>S.clubs[S.clubId].startingXI.ids);
  assert.equal(new Set(saved).size,11);
  await page.reload();
  await page.locator('[onclick="selectCareer(0)"]').tap();
  await page.waitForFunction(()=>S&&UI.screen==='hub');
  assert.deepEqual(await page.evaluate(()=>S.clubs[S.clubId].startingXI.ids),saved);
  const start=await snapshot();
  for(const block of ['schedule','season-tools']){
    const panel=page.locator('details.'+block);
    const toggle=panel.locator('summary');
    assert.ok((await toggle.boundingBox()).height>=44);
    assert.equal(await panel.locator('button').isVisible(),false);
    await toggle.tap();
    assert.equal(await panel.locator('button').isVisible(),true);
    await check(block);
    await toggle.tap();
    assert.equal(await panel.locator('button').isVisible(),false);
    assert.deepEqual(await snapshot(),start);
  }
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
  await page.locator('[onclick="selectCareer(0)"]').tap();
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
  await page.locator('[onclick="selectCareer(0)"]').tap();
  await check('restored');
  assert.deepEqual(await snapshot(),expected);
  await tap('simulateDate()');
  assert.ok((await snapshot())[3]>expected[3]);
  await check('continued');
  await page.locator('.hub-decisions .decision-row').filter({hasText:'Último jogo'}).tap();
  await check('result');
  await page.locator('.route-bar button').first().tap();
  await tap('doMatch()');
  await page.waitForTimeout(400);
  assert.ok(await page.evaluate(()=>!LV.playing&&LV.curMin===0&&LV.lastSimMin===0));
  await page.locator('#btnPlay').tap();
  await page.waitForFunction(()=>LV.curMin>0);
  await tap('showSubs()');
  assert.equal(await page.evaluate(()=>LV.playing),false);
  await check('live-substitutions');
  await tap('pickOut(1)');
  await tap("setLiveFormation('3-5-2')");
  assert.equal(await page.evaluate(()=>SUB_STATE),null);
  await tap('requestFinish()');
  await page.waitForFunction(()=>UI.screen==='match'&&!LV);
  await check('live-result');
  const careerBefore=await snapshot();
  await tap('openCareerMenu()');
  await check('career-library');
  await tap('startSetup()');
  await tap("chooseDivision('B')");
  await tap('chooseClub(4)');
  await tap('beginCareer()');
  assert.equal((await snapshot())[1],'B4');
  assert.ok((await snapshot())[3]>=0);
  await check('career-fresh');
  await tap('openCareerMenu()');
  await check('career-two-saves');
  await tap('selectCareer(0)');
  assert.deepEqual(await snapshot(),careerBefore);
  await tap('openCareerMenu()');
  await tap('selectCareer(1)');
  await page.reload();
  await page.locator('[onclick="selectCareer(1)"]').tap();
  await page.waitForFunction(()=>S&&UI.screen==='hub');
  assert.equal((await snapshot())[1],'B4');
  await check('career-switch-reload');
  console.log('WebKit XR: touch, rotation, backup, independent career slots, import and next match passed');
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

