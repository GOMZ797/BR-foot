// Run separately with node tests/market-windows.js to measure normal market activity.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../src/game.js'), 'utf8').split('function bootGame(){')[0];
let seed;
const math = Object.create(Math);
math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
class FixedDate extends Date {
  static now() { return 1797073200000 + seed; }
}
const game = new Function('Math', 'Date', 'document', 'localStorage', source + `
  render = () => {};
  return {newGame, simulateDate, saleBlocker, state: () => S};
`)(math, FixedDate, {querySelector: () => null}, {setItem() {}});

for (const division of ['A', 'B']) {
  const windows = {mid: {reached: 0, offers: 0, competing: 0}, end: {reached: 0, offers: 0, competing: 0}};
  for (const start of [10000, 10100]) {
    for (let team = 0; team < 20; team++) {
      seed = start + team;
      game.newGame(team, division);
      const state = game.state();
      const me = state.clubs[state.clubId];
      for (const [round, kind] of [[10, 'mid'], [35, 'end']]) {
        while (!state.fired && state.roundA < round) {
          const index = state.agenda.index;
          game.simulateDate();
          assert(state.agenda.index > index);
        }
        if (state.roundA < round) break;
        assert.equal(state.transferWindow, kind);
        const bids = state.incomingOffers;
        const stats = windows[kind];
        stats.reached++;
        stats.offers += bids.length;
        if (new Set(bids.map(bid => bid.playerId)).size < bids.length) stats.competing++;
        for (const bid of bids) {
          const player = me.squad.find(p => p.id === bid.playerId);
          assert.equal(game.saleBlocker(player, state.clubs[bid.clubId], bid.amount), '');
        }
      }
    }
  }
  for (const stats of Object.values(windows)) assert(stats.competing > 0);
  console.log(division, windows);
}
