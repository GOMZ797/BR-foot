const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
const api=new Function('document','localStorage','window','confirm','alert',src+`
render=()=>{};
return {newGame,takeLoan,creditQuote,processClubFinancialMonth,financeProjection,dealImpact,cashPath,scrFinance,state:()=>S};
`)({querySelector:()=>null,getElementById:()=>null},{setItem(){}},{scrollTo(){}},()=>true,()=>{});
function close(a,b){assert(Math.abs(a-b)<.01,a+' vs '+b)}
for(const div of ['A','B']){
  for(const [portion,months] of [[25,12],[55,24],[100,36]]){
    api.newGame(0,div,'Fluxo');
    const s=api.state(),c=s.clubs[s.clubId],cash=c.money;
    const q=api.creditQuote(c,portion,months);
    assert(q.amount>=1e6);
    api.takeLoan(portion,months);
    close(c.money,cash+q.amount);
    const p=api.financeProjection(c),series=api.cashPath(c,p),sim=api.dealImpact(c,5e6,120000);
    close(sim.margin,p.buffer-5e6-120000*14*1.12);
    close(sim.monthly,p.monthlyNet-120000*1.12);
    assert.match(api.scrFinance(),/Simular uma contratação/);
    c.money+=1e9;
    let paid=0;
    for(let n=0;n<months;n++){
      api.processClubFinancialMonth(c,'test');
      paid+=c.finance.lastMonth.loanPaid;
      if(n<12)close(series[n].cash,c.money-1e9);
      if(n===months-2)assert.equal(api.financeProjection(c).payments[1],0);
    }
    close(q.total,paid);
    assert.equal(c.finance.loans.length,0);
    const loan={balance:10000,rate:.01,monthsLeft:2,installment:5100,overdue:0};
    c.finance.loans.push(loan);
    c.money=0;c.finance.wageArrears=1e9;
    api.processClubFinancialMonth(c,'late');
    assert.equal(loan.overdue,5100);
    close(api.financeProjection(c).debt,10100+c.finance.wageArrears+c.finance.operatingArrears);
    c.money=2e9;
    api.processClubFinancialMonth(c,'settle');
    close(c.finance.lastMonth.loanPaid,10201);
    assert.equal(c.finance.loans.length,0);
    c.div=div==='A'?'B':'A';
    let sum=0;
    for(let i=1;i<=20;i++){
      c.memory={lastSeason:s.season-1,lastPosition:i,lastDivision:div};
      const amount=api.financeProjection(c).income.performance;
      close(amount,(10.5-i)*(div==='A'?1800000:450000));
      sum+=amount;
    }
    close(sum,0);
  }
}
console.log('Finance paths OK');
