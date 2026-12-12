const fs = require('fs');
const vm = require('vm');
const path = require('path');

let source = fs.readFileSync(path.join(__dirname, '../src/game.js'), 'utf8');
source = source.slice(0, source.indexOf('function bootGame(){'));
source += "\nglobalThis.__api = { newGame, simulateMatch, getS: () => S, getFormations: () => Object.keys(FORMATIONS_POS) };";

const seedLabel = process.env.MATCH_STRESS_SEED || '0xCAFE2026';
let seed = Number(seedLabel) >>> 0;
if (!seed) throw new Error('MATCH_STRESS_SEED must be a non-zero integer');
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
function randomInt(max) {
  return Math.floor(mockMath.random() * max);
}

api.newGame(0, 'A', 'Match Engine Stress');
const state = api.getS();
const activeClubs = Object.values(state.clubs).filter(club => club.div === 'A' || club.div === 'B');
const formations = api.getFormations();
assert(activeClubs.length >= 40, 'Expected at least 40 active A/B clubs');
assert(formations.length >= 5, 'Expected at least five formations');

const MATCHES = 100000;
let goals = 0;
let homeGoals = 0;
let awayGoals = 0;
let shots = 0;
let shotsOnTarget = 0;
let homePossession = 0;
let homeWins = 0;
let draws = 0;
let awayWins = 0;
let yellowCards = 0;
let maxGoalsInOneMatch = 0;
const startedAt = Date.now();

for (let i = 0; i < MATCHES; i++) {
  const home = activeClubs[i % activeClubs.length];
  let away = activeClubs[(i * 7 + 1) % activeClubs.length];
  if (home.id === away.id) away = activeClubs[(i + 1) % activeClubs.length];
  assert(home.id !== away.id, 'A club cannot play itself');

  // Cycle every active club through every formation and a broad range of pre-match states.
  home.formation = formations[i % formations.length];
  away.formation = formations[(i * 3 + 1) % formations.length];
  home.morale = 40 + randomInt(56);
  away.morale = 40 + randomInt(56);
  for (const player of home.squad) {
    player.injured = false;
    player.fatigue = randomInt(101);
    player.morale = 20 + randomInt(80);
    player.form = mockMath.random() * 2 - 1;
    if (mockMath.random() < 0.035) player.injured = true;
  }
  for (const player of away.squad) {
    player.injured = false;
    player.fatigue = randomInt(101);
    player.morale = 20 + randomInt(80);
    player.form = mockMath.random() * 2 - 1;
    if (mockMath.random() < 0.035) player.injured = true;
  }
  // Keep at least eleven available players, including in deliberately adverse scenarios.
  for (const club of [home, away]) {
    let available = club.squad.filter(player => !player.injured).length;
    for (const player of club.squad) {
      if (available >= 11) break;
      if (player.injured) {
        player.injured = false;
        available++;
      }
    }
  }

  const result = api.simulateMatch(home.id, away.id);
  assert(result && result.h === home.id && result.a === away.id, 'Match result has invalid club IDs');
  assert(Number.isInteger(result.gh) && result.gh >= 0, 'Invalid home score');
  assert(Number.isInteger(result.ga) && result.ga >= 0, 'Invalid away score');
  assert(result.stats && Number.isFinite(result.stats.posH), 'Missing possession stat');
  assert(result.stats.posH >= 0 && result.stats.posH <= 100, 'Possession outside 0-100');
  assert(Number.isInteger(result.stats.shH) && result.stats.shH >= 0, 'Invalid home shots');
  assert(Number.isInteger(result.stats.shA) && result.stats.shA >= 0, 'Invalid away shots');
  assert(Number.isInteger(result.stats.soH) && result.stats.soH >= 0 && result.stats.soH <= result.stats.shH, 'Invalid home shots on target');
  assert(Number.isInteger(result.stats.soA) && result.stats.soA >= 0 && result.stats.soA <= result.stats.shA, 'Invalid away shots on target');
  assert(Number.isInteger(result.stats.ycH) && result.stats.ycH >= 0, 'Invalid home yellow cards');
  assert(Number.isInteger(result.stats.ycA) && result.stats.ycA >= 0, 'Invalid away yellow cards');

  const matchGoals = result.gh + result.ga;
  goals += matchGoals;
  homeGoals += result.gh;
  awayGoals += result.ga;
  shots += result.stats.shH + result.stats.shA;
  shotsOnTarget += result.stats.soH + result.stats.soA;
  homePossession += result.stats.posH;
  yellowCards += result.stats.ycH + result.stats.ycA;
  maxGoalsInOneMatch = Math.max(maxGoalsInOneMatch, matchGoals);
  if (result.gh > result.ga) homeWins++;
  else if (result.gh === result.ga) draws++;
  else awayWins++;
}

const elapsedMs = Date.now() - startedAt;
const avgGoals = goals / MATCHES;
const avgShots = shots / MATCHES;
const avgHomePossession = homePossession / MATCHES;
const homeWinRate = homeWins / MATCHES;
const drawRate = draws / MATCHES;
const awayWinRate = awayWins / MATCHES;

// Broad sanity bands catch broken probability/strength logic without overfitting a single seed.
assert(avgGoals >= 1.4 && avgGoals <= 4.8, 'Average goals outside broad football sanity band: ' + avgGoals);
assert(avgShots >= 7 && avgShots <= 28, 'Average shots outside broad sanity band: ' + avgShots);
assert(avgHomePossession >= 38 && avgHomePossession <= 68, 'Home possession outside broad sanity band: ' + avgHomePossession);
assert(homeWinRate >= 0.22 && homeWinRate <= 0.78, 'Home win rate outside broad sanity band: ' + homeWinRate);
assert(drawRate >= 0.07 && drawRate <= 0.42, 'Draw rate outside broad sanity band: ' + drawRate);
assert(awayWinRate >= 0.12 && awayWinRate <= 0.66, 'Away win rate outside broad sanity band: ' + awayWinRate);
assert(Math.abs(homeWinRate + drawRate + awayWinRate - 1) < 0.000001, 'Outcome rates do not sum to one');

console.log(JSON.stringify({
  ok: true,
  seed: seedLabel,
  completeMatches: MATCHES,
  clubsTested: activeClubs.length,
  formationsTested: formations.length,
  statistics: {
    averageGoals: Number(avgGoals.toFixed(3)),
    averageHomeGoals: Number((homeGoals / MATCHES).toFixed(3)),
    averageAwayGoals: Number((awayGoals / MATCHES).toFixed(3)),
    averageShots: Number(avgShots.toFixed(3)),
    shotsOnTargetRate: Number((shotsOnTarget / Math.max(1, shots)).toFixed(3)),
    averageHomePossession: Number(avgHomePossession.toFixed(2)),
    homeWinRate: Number(homeWinRate.toFixed(3)),
    drawRate: Number(drawRate.toFixed(3)),
    awayWinRate: Number(awayWinRate.toFixed(3)),
    averageYellowCards: Number((yellowCards / MATCHES).toFixed(3)),
    maxGoalsInOneMatch
  },
  elapsedMs,
  matchesPerSecond: Math.round(MATCHES / (elapsedMs / 1000))
}));
