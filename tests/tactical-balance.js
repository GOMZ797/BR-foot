// Exercise the career entry points with fixed lineups, paired seeds and alternating venues.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8').split('function bootGame(){')[0];
const batchSeed=Number(process.env.BALANCE_SEED||0x9e3779b9)>>>0;
let seed=123456;
const math=Object.create(Math);
math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const loadGame=new Function('Math','document','window','localStorage',code+`
  render=()=>{};
  return {newGame,simulateMatch,simulateMinute,doMatch,pickLineup,styles:Object.keys(MATCH_STYLES),
    state:()=>S,live:()=>LV};
`);
const game=loadGame(math,{querySelector:()=>null,getElementById:()=>null},{scrollTo(){}},{setItem(){}});
game.newGame(0,'A','Balance');
const state=game.state();
// The paired experiment supplies its own single league fixture.
delete state.agenda;
const template=structuredClone(state.clubs[state.clubId]);
const matrix={};
function makeClub(id,rating,style){
  const club=structuredClone(template);
  club.id=id;club.name='Clube '+id;club.matchStyle=style;club.city='';
  club.coach.personality.adaptability=0;
  for(const p of club.squad){
    p.id+=id*10000;p.ovr=rating;p.fatigue=0;p.form=0;p.injured=false;
  }
  return club;
}
function fixtures(i,home,away){
  seed=(batchSeed^Math.imul(i+1,2654435761))>>>0;
  return i%2?[away,home]:[home,away];
}
function record(row,gf,ga){
  row[gf>ga?0:gf===ga?1:2]++;
}
const runs=Number(process.env.BALANCE_RUNS||2000);
assert(Number.isInteger(runs)&&runs>=1000&&runs%2===0);
function scenario(style,opponent,low=71,high=85,prepared=false){
  const clubs=[makeClub(0,low,style),makeClub(1,high,opponent)];
  if(prepared){
    clubs[0].previousStarters=game.pickLineup(clubs[0],clubs[0].formation).map(x=>x.id);
    clubs[1].previousStarters=[];
    clubs[0].coach.personality.tactical=84;clubs[1].coach.personality.tactical=62;
  }
  const originals=clubs.map(c=>JSON.stringify(c));
  const row=[0,0,0];
  for(let i=0;i<runs;i++){
    state.clubs[0]=JSON.parse(originals[0]);state.clubs[1]=JSON.parse(originals[1]);
    const [h,a]=fixtures(i,0,1);
    const result=game.simulateMatch(h,a);
    record(row,h?result.ga:result.gh,h?result.gh:result.ga);
    assert(result.stats.posH>=0&&result.stats.posH<=100);
  }
  return row;
}
for(const style of game.styles){
  matrix[style]={};
  for(const opponent of game.styles)matrix[style][opponent]=scenario(style,opponent);
}
const equal=scenario('balanced','balanced',78,78);
const prepared=scenario('direct','press',71,85,true);
assert(prepared[0]>matrix.direct.press[0]&&prepared[0]<prepared[2]);
const neutral=matrix.balanced.balanced[0];
assert(Math.abs(equal[0]-equal[2])/runs<0.07);
assert(matrix.direct.press[0]>neutral&&matrix.press.direct[0]<neutral);
assert(Math.max(...Object.values(matrix).flatMap(row=>Object.values(row).map(v=>v[0])))/runs<0.40);
console.log(JSON.stringify({batchSeed,runsPerCell:runs,order:['wins','draws','losses'],matrix,equal,prepared}));
// Compare the same underdog coach with and without tactical changes.
// Both variants retain substitution decisions. Restart each minute's random stream
// so an extra log or a substituted player cannot shift every subsequent minute.
const liveRuns=1000;
const rows=[[0,0,0],[0,0,0]];
const paired=[];
let verifiedMinutes=0;
for(let i=0;i<liveRuns;i++){
  const points=[];
  for(const adaptive of [0,1]){
    const [h,a]=fixtures(i,'A0','A1');
    state.clubId='A1';
    state.clubs.A0=makeClub(0,71,'press');
    state.clubs.A1=makeClub(1,85,'direct');
    state.clubs.A0.id='A0';state.clubs.A1.id='A1';
    state.clubs.A0.coach.personality.adaptability=adaptive?82:0;
    state.fixturesA=[{h,a,r:0,played:false}];
    game.doMatch();
    const live=game.live();
    const end=90+live.stoppage;
    for(let minute=1;minute<=end;minute++){
      seed=(batchSeed^0x9e3779b9^Math.imul(i+1,0x9e3779b1)^Math.imul(minute,0x85ebca77))>>>0;
      game.simulateMinute(minute);
      if(live.possessionPlayerId!==null){
        assert(live[live.possessionSide+'Lineup'].some(x=>x.id===live.possessionPlayerId));
        assert(live.possessionLabel.includes(live.possessionPlayerName));
      }else assert.equal(live.possessionSide,null);
      verifiedMinutes++;
    }
    const gf=h==='A0'?live.gh:live.ga,ga=h==='A0'?live.ga:live.gh;
    record(rows[adaptive],gf,ga);points.push(gf>ga?3:gf===ga?1:0);
  }
  paired.push(points[1]-points[0]);
}
const gain=paired.reduce((a,b)=>a+b,0)/liveRuns;
const se=Math.sqrt(paired.reduce((a,b)=>a+(b-gain)**2,0)/(liveRuns-1)/liveRuns);
console.log(JSON.stringify({liveRuns,rows,verifiedMinutes,pairedPointGain:gain,confidence95:[gain-1.96*se,gain+1.96*se]}));
