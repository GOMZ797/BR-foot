const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../src/game.js'), 'utf8').split('function bootGame(){')[0];
const load = new Function('Math', 'document', 'localStorage', source + `
  render=()=>{};
  // Exercise every date even if the board would dismiss this manager.
  updateBoardAfter=()=>{};
  return {pickLineup, simulateMatch, newGame, newSeason, simulateDate, migrateSaveData, recoverClubForMatch,
    slots:SEASON_SLOTS, state:()=>S, nextUserMatch, agendaRows, dayFixtures};
`);
for (const division of ['A','B']) {
  let seed = division==='A' ? 302 : 508;
  const math = Object.create(Math);
  math.random = () => (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const game = load(math, {querySelector:()=>null}, {setItem(){}});
  game.newGame(0, division, 'Teste');
  const slots = game.slots;
  assert.equal(slots.length,72);
  assert.equal(slots.at(-1).day,315);
  for (let i=1;i<slots.length;i++) assert(slots[i].day-slots[i-1].day>=3);
  for (const [days,recovered] of [[3,8],[4,11],[7,20]]) {
    const club = {lastMatchDay:0,squad:[{fatigue:50}]};
    game.recoverClubForMatch(club,days);
    assert.equal(club.squad[0].fatigue,50-recovered);
  }
  let state=game.state();
  while (state.agenda.index<slots.length) {
    const index=state.agenda.index;
    assert.equal(game.agendaRows(1)[0].match,game.nextUserMatch());
    const fixtures=game.dayFixtures(slots[index]);
    assert.equal(new Set(fixtures.flatMap(m=>[m.h,m.a])).size,fixtures.length*2);
    game.simulateDate();
    assert(state.agenda.index>index);
    assert(fixtures.every(m=>m.played));
    if (state.agenda.results.length===3) {
      const snapshot=JSON.stringify(state);
      game.migrateSaveData(JSON.parse(snapshot));
      state=game.state();
      assert.deepEqual(state.agenda,JSON.parse(snapshot).agenda);
    }
  }
  assert.equal(state.agenda.results.filter(m=>slots[m.index].kind==='league').length,38);
  assert.equal(state.copaBrasil.rounds.flatMap(r=>r.fixtures).length,39);
  assert(state.libertadores.winner);
  assert(state.libertadores.groups.every(g=>g.matches.length===12&&g.matches.every(m=>m.played)));
  assert.equal(state.regionais.status,'finished');
  assert.equal(state.roundA,38);
  assert.equal(state.roundB,38);
  const end=state.day;
  game.newSeason();
  assert(state.day>end);
  assert.equal(state.agenda.results.length,0);
  console.log('Calendário validado para a Série '+division);
}

// A pre-calendar save keeps its remaining season and adopts the new opening on rollover.
const legacy = load(Math,{querySelector:()=>null},{setItem(){}});
legacy.newGame(0,'A','Legado');
const old = structuredClone(legacy.state());
delete old.agenda;
old.day = new Date(2026,11,27).getTime();
for (const club of Object.values(old.clubs)) delete club.lastMatchDay;
for (const match of [...old.fixturesA,...old.fixturesB]) {
  Object.assign(match,{played:true,gh:1,ga:0});
}
legacy.migrateSaveData(old);
assert.equal(legacy.nextUserMatch(),null);
legacy.newSeason();
assert.equal(legacy.state().season,2027);
assert.equal(legacy.state().agenda.index,0);
assert.equal(new Date(legacy.state().day).getMonth(),0);

// Compare identical squads and random streams with only the time between games changed.
function fiveMatchLoad(interval) {
  let seed=43;
  const math=Object.create(Math);
  math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const game=load(math,{querySelector:()=>null},{setItem(){}});
  game.newGame(0,'A','Desgaste');
  const club=game.state().clubs.A0;
  const ids=game.pickLineup(club,club.formation).map(x=>x.id);
  club.startingXI={formation:club.formation,ids};
  for(let i=0;i<5;i++)game.simulateMatch('A0','A1',i*interval);
  return club.squad.filter(p=>ids.includes(p.id)).reduce((total,p)=>total+p.fatigue,0)/11;
}
const compact=fiveMatchLoad(3);
const weekly=fiveMatchLoad(7);
assert(compact>weekly);
console.log({compact,weekly});
