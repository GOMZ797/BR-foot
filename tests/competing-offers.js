const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../src/game.js'), 'utf8').split('function bootGame(){')[0];

let seed = 12062026;
const math = Object.create(Math);
math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
const storage = new Map();
let ask = null;
let confirmSale = true;
const game = new Function('Math', 'document', 'localStorage', 'prompt', 'confirm', 'alert', source + `
  render = () => {};
  return {newGame, openTransferWindow, doOffer, acceptOffer, rejectOffer, counterOffer, completeDate, SEASON_SLOTS,
    save, load, financeProjection, aiClubTransferBudget, clubPayroll, canCoverNewWage, state: () => S};
`)(math, {querySelector: () => null}, {
  setItem: (key, value) => storage.set(key, value),
  getItem: key => storage.get(key),
  removeItem: key => storage.delete(key)
}, () => ask, () => confirmSale, () => {});

// Exercise the actual generator, including new buyers at the second window.
let competitionSeen = false;
for (const division of ['A', 'B']) {
  game.newGame(0, division);
  const state = game.state();
  const target = state.clubs[state.clubId].squad.find(p => p.pos === 'ATA');
  Object.assign(target, {transferRequest: true, ovr: 90, age: 24, value: 5000000});
  for (const window of ['mid', 'end']) {
    game.openTransferWindow(window);
    const bids = structuredClone(state.incomingOffers);
    game.openTransferWindow(window);
    assert.deepEqual(state.incomingOffers, bids, 'Reopening the same window rerolled bids');
    assert(bids.length <= 12);
    assert.equal(new Set(bids.map(bid => bid.clubId)).size, bids.length);
    const pairs = new Set();
    const players = new Set();
    for (const offer of state.incomingOffers) {
      const pair = [offer.playerId, offer.clubId].join('/');
      assert(!pairs.has(pair), 'Duplicate offer by the same club');
      pairs.add(pair);
      if (players.has(offer.playerId)) competitionSeen = true;
      players.add(offer.playerId);
    }
    for (const id of players) {
      assert(state.incomingOffers.filter(o => o.playerId === id).length <= 3);
    }
  }
  state.agenda.index = game.SEASON_SLOTS.findIndex(s => s.kind === 'league' && s.round === 38);
  game.completeDate(game.SEASON_SLOTS[state.agenda.index]);
  assert.equal(state.transferWindow, null);
  assert.deepEqual(state.incomingOffers, []);
  assert.deepEqual(state.transferTargets, []);
}
assert(competitionSeen, 'The market never generated two buyers for one player');

// Load a window in the original three-field format with two rival bids and one unrelated bid.
game.newGame(0);
const original = game.state();
original.transferWindow = 'mid';
const seller = original.clubs[original.clubId];
const player = seller.squad.find(p => p.pos === 'MEI');
const other = seller.squad.find(p => p.pos === 'ZAG');
const fee = 5000000;
player.value = fee;
for (const id of ['A1', 'A2', 'A3']) original.clubs[id].money = 500000000;
original.incomingOffers = [
  {clubId: 'A1', playerId: player.id, amount: fee},
  {clubId: 'A2', playerId: player.id, amount: fee + 100000},
  {clubId: 'A3', playerId: other.id, amount: fee}
];
assert(game.save());
const saved = new Map(storage);
function restore() {
  for (const [key, value] of saved) storage.set(key, value);
  assert(game.load());
  return game.state();
}
function indexOfBid(clubId) {
  const index = game.state().incomingOffers.findIndex(o => o.clubId === clubId);
  assert(index >= 0, 'Missing bid from ' + clubId);
  return index;
}
function clubsWithBids() {
  return game.state().incomingOffers.map(o => o.clubId).sort();
}
function balancesAndRosters() {
  return [seller.id, 'A1', 'A2', 'A3'].map(id => {
    const club = game.state().clubs[id];
    return {id, money: club.money, payroll: game.clubPayroll(club), roster: club.squad.map(p => p.id)};
  });
}

const legacy = restore();
legacy.incomingOffers.push(
  {...legacy.incomingOffers[0]},
  {clubId: 'A4', playerId: -1, amount: fee},
  {clubId: 'unknown', playerId: player.id, amount: fee},
  {clubId: seller.id, playerId: player.id, amount: fee},
  {clubId: 'A5', playerId: player.id, amount: -1}
);
assert(game.save());
assert(game.load());
assert.deepEqual(game.state().incomingOffers, original.incomingOffers);

restore();
const before = balancesAndRosters();
confirmSale = false;
game.acceptOffer(indexOfBid('A1'));
game.counterOffer(indexOfBid('A1')); // Cancel the prompt.
assert.deepEqual(balancesAndRosters(), before);
assert.deepEqual(clubsWithBids(), ['A1', 'A2', 'A3']);
confirmSale = true;
for (const invalidAsk of ['5', '-2', '6abc', 'Infinity']) {
  ask = invalidAsk;
  game.counterOffer(indexOfBid('A1'));
  assert.deepEqual(game.state().incomingOffers, original.incomingOffers);
}
ask = '5,25';
math.random = () => 0;
game.counterOffer(indexOfBid('A1'));
assert.deepEqual(balancesAndRosters(), before);
// Reload without an explicit save to catch lost decisions.
assert(game.load());
const revised = game.state();
assert.deepEqual(clubsWithBids(), ['A1', 'A2', 'A3']);
assert.equal(revised.incomingOffers[indexOfBid('A1')].amount, 5250000);
assert.equal(revised.incomingOffers[indexOfBid('A1')].previousAmount, fee);
assert.equal(revised.incomingOffers[indexOfBid('A2')].amount, fee + 100000);
game.acceptOffer(indexOfBid('A1'));
assert(game.load());
const sold = game.state();
assert.deepEqual(clubsWithBids(), ['A3']);
assert.equal(sold.clubs[seller.id].money, seller.money + 5250000);
assert.equal(sold.clubs.A1.money, original.clubs.A1.money - 5250000);
assert.equal(sold.clubs.A2.money, original.clubs.A2.money);
assert.equal(game.clubPayroll(sold.clubs[seller.id]), before[0].payroll - player.wage);
assert.equal(game.clubPayroll(sold.clubs.A1), before[1].payroll + player.wage);
assert(!sold.clubs[seller.id].squad.some(p => p.id === player.id));
assert.equal(sold.clubs.A1.squad.filter(p => p.id === player.id).length, 1);

for (const action of [game.rejectOffer, game.counterOffer]) {
  restore();
  math.random = () => 0.999999;
  action(indexOfBid('A1'));
  assert(game.load());
  assert.deepEqual(balancesAndRosters(), before);
  assert.deepEqual(clubsWithBids(), ['A2', 'A3']);
}

// An excessive counter loses only this suitor, even with a favorable random draw.
restore();
math.random = () => 0;
ask = '10.5';
game.counterOffer(indexOfBid('A1'));
assert.deepEqual(clubsWithBids(), ['A2', 'A3']);
assert.deepEqual(balancesAndRosters(), before);

for (const blockSale of [
  state => { state.clubs.A1.finance.transferBanMonths = 1; },
  state => { state.clubs.A1.money = fee - 1; },
  state => { state.incomingOffers[indexOfBid('A1')].amount = -1; },
  state => {
    const buyer = state.clubs.A1;
    const overBudget = Math.floor(game.aiClubTransferBudget(buyer)) + 1;
    assert(buyer.money > overBudget && game.canCoverNewWage(buyer, player.wage, overBudget));
    state.incomingOffers[indexOfBid('A1')].amount = overBudget;
  },
  state => { state.clubs[seller.id].squad.length = 18; },
  state => { state.clubs.A1.squad.push(...state.clubs.A5.squad.splice(0, 4)); },
  state => {
    state.clubs.A1.finance.wageArrears = 1000000000;
    assert(state.clubs.A1.money > fee && game.financeProjection(state.clubs.A1).buffer < 0);
  },
  state => {
    state.playerLoans = [{id: player.id, owner: 'A4', ownerWage: Math.floor(player.wage / 2), price: fee}];
  },
  state => { state.transferWindow = null; }
]) {
  const state = restore();
  blockSale(state);
  const beforeAttempt = balancesAndRosters();
  game.acceptOffer(indexOfBid('A1'));
  assert.deepEqual(balancesAndRosters(), beforeAttempt);
}
// A purchase must cover the salary as well as the fee, including operating costs.
const buying = restore();
const me = buying.clubs[seller.id];
const selling = buying.clubs.A2;
const signing = selling.squad[0];
buying.transferTargets = [{clubId: selling.id, playerId: signing.id, askPrice: fee}];
const arrears = me.finance.wageArrears;
me.finance.wageArrears += Math.floor(game.financeProjection(me).buffer - fee - 1);
assert(game.financeProjection(me).buffer > fee);
ask = '5,0';
const beforePurchase = balancesAndRosters();
game.doOffer(0);
assert.deepEqual(balancesAndRosters(), beforePurchase);
me.finance.wageArrears = arrears;
game.doOffer(0);
assert(me.squad.includes(signing) && !selling.squad.includes(signing));
assert.equal(me.money, beforePurchase[0].money - fee);
assert.equal(selling.money, beforePurchase[2].money + fee);

console.log('Propostas concorrentes, contrapropostas, recarga e validação da venda aprovadas');
