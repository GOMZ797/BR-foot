const fs = require('fs');
const vm = require('vm');
const path = require('path');

let source = fs.readFileSync(path.join(__dirname, '../src/game.js'), 'utf8');
source = source.slice(0, source.indexOf('function bootGame(){'));
source += "\nglobalThis.__api = { newGame, pickLineup, applySuggestedLineup, clearSavedLineup, validSaveData, getS: () => S, getFormations: () => Object.keys(FORMATIONS_POS) };";

const seedLabel = process.env.LINEUP_STRESS_SEED || '0xB12F007';
let seed = Number(seedLabel) >>> 0;
if (!seed) throw new Error('LINEUP_STRESS_SEED must be a non-zero integer');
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
function randInt(max) {
  return Math.floor(mockMath.random() * max);
}
function validateXI(lineup, club, label) {
  assert(Array.isArray(lineup), label + ': lineup is not an array');
  assert(lineup.length === 11, label + ': expected 11 players, received ' + lineup.length);
  const ids = lineup.map(item => item.id);
  assert(new Set(ids).size === 11, label + ': duplicate player IDs');
  const available = new Set(club.squad.filter(player => !player.injured).map(player => player.id));
  for (let index = 0; index < lineup.length; index++) {
    const item = lineup[index];
    assert(available.has(item.id), label + ': injured/missing player selected (' + item.id + ')');
    assert(item.player && item.player.id === item.id, label + ': player reference mismatch');
    assert(Number.isFinite(item.player.ovr), label + ': invalid OVR');
    assert(item.slot && item.slot.r, label + ': missing formation slot');
  }
}

api.newGame(0, 'A', 'Million Lineup Stress');
const state = api.getS();
const clubs = Object.values(state.clubs);
const formations = api.getFormations();
assert(clubs.length >= 40, 'Expected at least 40 clubs, found ' + clubs.length);
assert(formations.length >= 5, 'Expected at least five formations, found ' + formations.length);

const TARGET_DECISIONS = 1000000;
const perClub = Math.floor(TARGET_DECISIONS / clubs.length);
const remainder = TARGET_DECISIONS % clubs.length;
const STRESS_BLOCK = 64;
let decisions = 0;
let savedDecisionCount = 0;
let automaticDecisionCount = 0;
let fallbackDecisions = 0;
let staleIdCases = 0;
let duplicateSavedIdCases = 0;
let injuredSavedPlayerCases = 0;
let shortSavedListCases = 0;
let formationMismatchCases = 0;
let maxObservedInjuryCount = 0;
const startedAt = Date.now();

for (let clubIndex = 0; clubIndex < clubs.length; clubIndex++) {
  const club = clubs[clubIndex];
  const iterations = perClub + (clubIndex < remainder ? 1 : 0);
  assert(club.squad.length >= 11, 'Club ' + club.name + ' has fewer than 11 squad members');

  for (let blockStart = 0; blockStart < iterations; blockStart += STRESS_BLOCK) {
    const blockSize = Math.min(STRESS_BLOCK, iterations - blockStart);
    const formation = formations[(clubIndex + Math.floor(blockStart / STRESS_BLOCK)) % formations.length];

    // Refresh player condition and form for each deterministic scenario block.
    for (const player of club.squad) {
      player.injured = false;
      player.fatigue = randInt(101);
      player.morale = 20 + randInt(80);
      player.form = mockMath.random() * 2 - 1;
    }
    const maxInjuries = Math.max(0, Math.min(6, club.squad.length - 11));
    const injuryCount = maxInjuries ? randInt(maxInjuries + 1) : 0;
    const injuredIndexes = new Set();
    while (injuredIndexes.size < injuryCount) injuredIndexes.add(randInt(club.squad.length));
    for (const index of injuredIndexes) club.squad[index].injured = true;
    maxObservedInjuryCount = Math.max(maxObservedInjuryCount, injuryCount);

    // Begin with a valid XI, then corrupt saved data in repeatable edge cases.
    const validBase = api.pickLineup(club, formation, true);
    validateXI(validBase, club, 'base ' + club.name);
    const savedIds = validBase.map(item => item.id);
    const corruption = randInt(6);
    if (corruption === 1) {
      savedIds[randInt(11)] = -900000000 - clubIndex - blockStart;
      staleIdCases++;
    } else if (corruption === 2) {
      const at = 1 + randInt(10);
      savedIds[at] = savedIds[0];
      duplicateSavedIdCases++;
    } else if (corruption === 3) {
      const at = randInt(11);
      const selected = club.squad.find(player => player.id === savedIds[at]);
      if (selected) selected.injured = true;
      injuredSavedPlayerCases++;
    } else if (corruption === 4) {
      savedIds.length = 7 + randInt(4);
      shortSavedListCases++;
    } else if (corruption === 5) {
      const otherFormation = formations[(formations.indexOf(formation) + 1) % formations.length];
      club.startingXI = { formation: otherFormation, ids: savedIds.slice() };
      formationMismatchCases++;
    }
    if (corruption !== 5) club.startingXI = { formation: formation, ids: savedIds };

    for (let n = 0; n < blockSize; n++) {
      const useSaved = ((decisions + n) & 1) === 1;
      const lineup = api.pickLineup(club, formation, !useSaved);
      validateXI(lineup, club, 'decision ' + (decisions + n) + ' ' + club.name);
      if (useSaved) savedDecisionCount++;
      else automaticDecisionCount++;
      if (corruption !== 0 && useSaved) fallbackDecisions++;
    }
    decisions += blockSize;
  }
}

assert(decisions === TARGET_DECISIONS, 'Expected ' + TARGET_DECISIONS + ' decisions, got ' + decisions);
assert(savedDecisionCount > 0 && automaticDecisionCount > 0, 'Both saved and automatic lineups must be exercised');
assert(staleIdCases > 0, 'Stale-ID scenario was not exercised');
assert(duplicateSavedIdCases > 0, 'Duplicate-ID scenario was not exercised');
assert(injuredSavedPlayerCases > 0, 'Saved injured-player scenario was not exercised');
assert(shortSavedListCases > 0, 'Short saved-lineup scenario was not exercised');
assert(formationMismatchCases > 0, 'Formation-mismatch scenario was not exercised');

// Applying an XI with fewer than 11 available players must fail without destroying the previous save.
const userClub = state.clubs[state.clubId];
const originalInjuries = userClub.squad.map(player => player.injured);
const originalSaved = userClub.startingXI ? JSON.stringify(userClub.startingXI) : null;
userClub.squad.forEach((player, index) => { player.injured = index >= 10; });
const blockedXI = api.pickLineup(userClub, userClub.formation, true);
assert(blockedXI.length < 11, 'Unavailable-squad scenario unexpectedly produced a full XI');
assert(api.applySuggestedLineup() === false, 'Applying fewer than 11 players should fail safely');
assert((userClub.startingXI ? JSON.stringify(userClub.startingXI) : null) === originalSaved,
  'Failed apply must not overwrite the existing saved lineup');
userClub.squad.forEach((player, index) => { player.injured = originalInjuries[index]; });

// The optional starting XI must survive ordinary JSON save serialization without a schema migration.
assert(api.applySuggestedLineup() === true, 'Could not apply a complete lineup after restoring availability');
const serialized = JSON.parse(JSON.stringify(api.getS()));
const restoredClub = serialized.clubs[serialized.clubId];
assert(restoredClub.startingXI && restoredClub.startingXI.ids.length === 11, 'Starting XI missing after save serialization');
assert(new Set(restoredClub.startingXI.ids).size === 11, 'Serialized starting XI has duplicate IDs');
assert(api.validSaveData(serialized), 'Save with starting XI failed existing save validation');

const elapsedMs = Date.now() - startedAt;
console.log(JSON.stringify({
  ok: true,
  clubsTested: clubs.length,
  formationsTested: formations.length,
  lineupDecisions: decisions,
  savedDecisions: savedDecisionCount,
  automaticDecisions: automaticDecisionCount,
  edgeCases: {
    staleIds: staleIdCases,
    duplicateSavedIds: duplicateSavedIdCases,
    savedPlayerInjured: injuredSavedPlayerCases,
    shortSavedLists: shortSavedListCases,
    formationMismatch: formationMismatchCases,
    fallbackDecisions: fallbackDecisions,
    maxInjuriesInScenario: maxObservedInjuryCount,
    insufficientAvailablePlayers: true,
    saveSerialization: true
  },
  elapsedMs: elapsedMs,
  decisionsPerSecond: Math.round(decisions / (elapsedMs / 1000)),
  seed: seedLabel
}));
