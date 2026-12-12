const fs = require('fs');
const vm = require('vm');
const path = require('path');

let source = fs.readFileSync(path.join(__dirname, '../src/game.js'), 'utf8');
source = source.slice(0, source.indexOf('function bootGame(){'));
source += "\nglobalThis.__api = { newGame, simulateMatch, getS: () => S, getFormations: () => Object.keys(FORMATIONS_POS) };";

const seedLabel = process.env.MATRIX_SEED || '0x1A0F007';
let seed = Number(seedLabel) >>> 0;
if (!seed) throw new Error('MATRIX_SEED must be a non-zero integer');
const mockMath = Object.create(Math);
mockMath.random = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};

const localStorage = {
  data: {},
  setItem(key, value) { this.data[key] = String(value); },
  getItem(key) { return Object.prototype.hasOwnProperty.call(this.data, key) ? this.data[key] : null; },
  removeItem(key) { delete this.data[key]; }
};
const document = {
  querySelector: () => null,
  getElementById: () => null,
  createElement: () => ({}),
  body: { appendChild() {} }
};
const context = {
  console, Math: mockMath, document, localStorage,
  alert() {}, confirm() { return true; }, navigator: {},
  setTimeout, clearTimeout, Date, JSON, Intl, URL,
  Blob: class {}, FileReader: class {}, window: undefined,
  requestAnimationFrame: () => 1, cancelAnimationFrame() {}
};

vm.createContext(context);
vm.runInContext(source, context, { timeout: 30000 });
context.render = () => {};
const api = context.__api;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function prepareClub(club, profile, salt) {
  club.morale = profile.morale;
  club.squad.forEach((player, index) => {
    player.injured = false;
    player.fatigue = profile.fatigue(index, salt);
    player.morale = profile.playerMorale(index, salt);
    player.form = profile.form(index, salt);
  });
  if (profile.injuryRate > 0) {
    const desired = Math.min(Math.floor(club.squad.length * profile.injuryRate), club.squad.length - 11);
    for (let index = 0; index < desired; index++) {
      const at = (index * 7 + salt * 3) % club.squad.length;
      club.squad[at].injured = true;
    }
  }
  assert(club.squad.filter(player => !player.injured).length >= 11,
    'Scenario left fewer than 11 available players at ' + club.name);
}
function validateMatch(result, home, away, label) {
  assert(result && result.h === home.id && result.a === away.id, label + ': invalid club IDs');
  assert(Number.isInteger(result.gh) && result.gh >= 0, label + ': invalid home goals');
  assert(Number.isInteger(result.ga) && result.ga >= 0, label + ': invalid away goals');
  assert(result.stats && Number.isInteger(result.stats.posH) && result.stats.posH >= 0 && result.stats.posH <= 100,
    label + ': invalid possession');
  for (const side of ['H','A']) {
    const shots = result.stats['sh' + side], onTarget = result.stats['so' + side], yellows = result.stats['yc' + side];
    assert(Number.isInteger(shots) && shots >= 0, label + ': invalid shots ' + side);
    assert(Number.isInteger(onTarget) && onTarget >= 0 && onTarget <= shots, label + ': invalid shots on target ' + side);
    assert(Number.isInteger(yellows) && yellows >= 0, label + ': invalid yellow cards ' + side);
  }
  assert(Array.isArray(result.log), label + ': missing match log');
}

api.newGame(0, 'A', 'Exhaustive Matrix');
const state = api.getS();
const clubs = Object.values(state.clubs).filter(club => club.div === 'A' || club.div === 'B');
const formations = api.getFormations();
assert(clubs.length === 40, 'Expected exactly 40 active A/B clubs, got ' + clubs.length);
assert(formations.length >= 5, 'Expected at least five formations, got ' + formations.length);

const profiles = [
  {
    name: 'healthy-rested', morale: 82, injuryRate: 0,
    fatigue: () => 0, playerMorale: () => 85, form: () => 0.65
  },
  {
    name: 'exhausted-low-morale', morale: 28, injuryRate: 0,
    fatigue: () => 100, playerMorale: () => 22, form: () => -1
  },
  {
    name: 'mixed-injuries', morale: 58, injuryRate: 0.15,
    fatigue: (i, salt) => (i * 17 + salt * 13) % 101,
    playerMorale: (i, salt) => 20 + ((i * 19 + salt * 7) % 80),
    form: (i, salt) => (((i * 11 + salt * 5) % 201) - 100) / 100
  },
  {
    name: 'heavy-rotation', morale: 48, injuryRate: 0.25,
    fatigue: (i, salt) => (i * 29 + salt * 23) % 101,
    playerMorale: (i, salt) => 20 + ((i * 31 + salt * 3) % 80),
    form: (i, salt) => (((i * 7 + salt * 17) % 201) - 100) / 100
  }
];

const expected = clubs.length * (clubs.length - 1) * formations.length * formations.length * profiles.length;
let matches = 0, totalGoals = 0, totalShots = 0, totalPossession = 0;
let homeWins = 0, draws = 0, awayWins = 0;
const homeFormations = new Set(), awayFormations = new Set(), pairings = new Set();
const startedAt = Date.now();

for (let profileIndex = 0; profileIndex < profiles.length; profileIndex++) {
  const profile = profiles[profileIndex];
  for (let homeIndex = 0; homeIndex < clubs.length; homeIndex++) {
    const home = clubs[homeIndex];
    for (let awayIndex = 0; awayIndex < clubs.length; awayIndex++) {
      if (homeIndex === awayIndex) continue;
      const away = clubs[awayIndex];
      pairings.add(home.id + '>' + away.id);
      for (let homeFormationIndex = 0; homeFormationIndex < formations.length; homeFormationIndex++) {
        for (let awayFormationIndex = 0; awayFormationIndex < formations.length; awayFormationIndex++) {
          const homeFormation = formations[homeFormationIndex];
          const awayFormation = formations[awayFormationIndex];
          home.formation = homeFormation;
          away.formation = awayFormation;
          const salt = homeIndex * 37 + awayIndex * 19 + homeFormationIndex * 7 + awayFormationIndex * 11 + profileIndex * 13;
          prepareClub(home, profile, salt);
          prepareClub(away, profile, salt + 1);
          const result = api.simulateMatch(home.id, away.id);
          const label = profile.name + ' ' + home.id + '/' + homeFormation + ' vs ' + away.id + '/' + awayFormation;
          validateMatch(result, home, away, label);
          matches++;
          totalGoals += result.gh + result.ga;
          totalShots += result.stats.shH + result.stats.shA;
          totalPossession += result.stats.posH;
          if (result.gh > result.ga) homeWins++;
          else if (result.gh === result.ga) draws++;
          else awayWins++;
          homeFormations.add(homeFormation);
          awayFormations.add(awayFormation);
        }
      }
    }
  }
}

assert(matches === expected, 'Matrix incomplete: expected ' + expected + ', got ' + matches);
assert(pairings.size === 40 * 39, 'Not all ordered A/B club pairs were covered');
assert(homeFormations.size === formations.length && awayFormations.size === formations.length,
  'Not every formation was exercised for both sides');
const avgGoals = totalGoals / matches;
const avgShots = totalShots / matches;
const homePossession = totalPossession / matches;
assert(avgGoals >= 1.2 && avgGoals <= 5.0, 'Matrix goals outside sanity band: ' + avgGoals);
assert(avgShots >= 6 && avgShots <= 30, 'Matrix shots outside sanity band: ' + avgShots);
assert(homePossession >= 35 && homePossession <= 70, 'Matrix possession outside sanity band: ' + homePossession);
assert(homeWins + draws + awayWins === matches, 'Win/draw/loss totals do not equal match count');
assert(Object.values(state.clubs).every(club =>
  Number.isFinite(club.morale) && club.morale >= 20 && club.morale <= 99 &&
  club.squad.every(player => Number.isFinite(player.fatigue) && player.fatigue >= 0 && player.fatigue <= 100)),
  'Player condition or club morale escaped allowed ranges');

const elapsedMs = Date.now() - startedAt;
console.log(JSON.stringify({
  ok: true,
  seed: seedLabel,
  activeClubs: clubs.length,
  orderedClubPairings: pairings.size,
  formations: formations.length,
  formationPairsPerClubMatchup: formations.length * formations.length,
  playerConditionProfiles: profiles.map(profile => profile.name),
  expectedMatches: expected,
  completedMatches: matches,
  statistics: {
    averageGoals: Number(avgGoals.toFixed(3)),
    averageShots: Number(avgShots.toFixed(3)),
    averageHomePossession: Number(homePossession.toFixed(2)),
    homeWinRate: Number((homeWins / matches).toFixed(3)),
    drawRate: Number((draws / matches).toFixed(3)),
    awayWinRate: Number((awayWins / matches).toFixed(3))
  },
  elapsedMs,
  matchesPerSecond: Math.round(matches / (elapsedMs / 1000))
}, null, 2));
