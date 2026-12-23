// Lightweight source locator. No dependencies or model calls.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const sources = ['src/match-world.js','src/experience.js','src/game.js'];
const topics = {
  partidas: ['matchMinute','simulateMinute','buildVisualPlay','advanceVisualPlay','planBreakaway','advanceBreakaway','worldBody','updatePlayerMotion','worldRunTarget','worldMovementIntent','worldReceiverWeight','athleteProfile','worldSectorShape','assignWorldMarks','steerWorldPlayer','resolveShot','worldTouch','drawField','liveLoop'],
  tatica: ['aiReact','renderLiveTactics','setLiveFormation','pickLineup','applySuggestedLineup','openSquadSwap','scrSquad'],
  carreira: ['newGame','beginCareer','save','doLoad','deleteCareer','importSaveFile','newSeason'],
  calendario: ['advanceAgenda','advanceCopaBrasil','advanceLibKnockout','scrRegionais','scrTable','finishLive'],
  mercado: ['financeProjection','borrowPlayer','aiMarketCandidates','acceptOffer','scrFinance'],
  imersao: ['matchKit','worldKitLegend','addNews','scrNews','render','editorialArt'],
  evolucao: ['updateCohesion','lineupContinuity','registerWorldInjury','checkOverload','recordClubMatchParticipation','newSeason']
};
const related = {
  partidas:'tests/matchday-balance.js, tests/matchday-visual.js, tests/breakaway.cjs, tests/chance-creation.cjs, tests/shot-alignment.cjs, tests/world.cjs, tests/world-motion.cjs',
  tatica:'tests/tactical-balance.js, tests/rotation.js, tests/matchday-depth.js',
  carreira:'tests/career-slots.js, tests/migrations.js, tests/career-flow.js',
  calendario:'tests/calendar.js, tests/copa-brasil.js, tests/regionais-base.js',
  mercado:'tests/finance.js, tests/player-loans.js, tests/competing-offers.js',
  imersao:'src/match-world.css, src/experience.css, tests/experience.cjs, tests/world.cjs',
  evolucao:'tests/rotation.js, tests/ten-year.js, tests/world.cjs'
};
function build(read) {
  const map = new Map();
  for (const file of sources) {
    const lines = read(file).split(/\r?\n/);
    for (let i=0;i<lines.length;i++) {
      const m = lines[i].match(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|^(?:const|let)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>/);
      if (!m) continue;
      const name = m[1] || m[2];
      if (!map.has(name)) map.set(name,[]);
      map.get(name).push({file,line:i+1});
    }
  }
  return map;
}
function section(topic,map) {
  if (!topics[topic]) throw new Error('Unknown topic: '+topic);
  const rows = topics[topic].map(name=>{
    const matches=map.get(name);
    if (!matches?.length) throw new Error('Missing source symbol: '+name);
    // Standalone world/experience override the generated game declarations.
    // Within a file, the last declaration wins; verify call-site semantics.
    const primary=matches.filter(x=>x.file===matches[0].file).at(-1);
    return '- '+name+' — '+primary.file+':'+primary.line;
  });
  return ['## '+topic,...rows,'Verificar: '+related[topic]].join('\n');
}
function generate(read) {
  const map=build(read);
  return [
    '# BR Foot — índice de consulta por assunto',
    '',
    'Gerado de fontes reais por scripts/context-index.cjs. Leia uma seção por tarefa. Localizações são pontos de entrada; confirme corpo, chamadas e overrides antes de editar.',
    'GitHub: fetch_file com start_line/end_line ou busca por nome. Checkout: node scripts/context-index.cjs <assunto>. Não carregue graph.json inteiro.',
    'Em alterações de fonte, regenere com node scripts/context-index.cjs --write e valide com --check.',
    '',
    ...Object.keys(topics).map(x=>section(x,map)+'\n')
  ].join('\n');
}
function main() {
  const read=file=>fs.readFileSync(path.join(root,file),'utf8');
  const target=path.join(root,'docs/CONTEXT_INDEX.md');
  const arg=process.argv[2]||'partidas';
  if(arg==='--write') fs.writeFileSync(target,generate(read),'utf8');
  else if(arg==='--check') {
    if(fs.readFileSync(target,'utf8')!==generate(read)) throw new Error('Context index is stale');
    console.log('Context index matches source');
  } else console.log(section(arg,build(read)));
}
if(require.main===module) main();
module.exports={build,section,generate,topics};
