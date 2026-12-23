# BR Foot — índice de consulta por assunto

Gerado de fontes reais por scripts/context-index.cjs. Leia uma seção por tarefa. Localizações são pontos de entrada; confirme corpo, chamadas e overrides antes de editar.
GitHub: fetch_file com start_line/end_line ou busca por nome. Checkout: node scripts/context-index.cjs <assunto>. Não carregue graph.json inteiro.
Em alterações de fonte, regenere com node scripts/context-index.cjs --write e valide com --check.

## partidas
- matchMinute — src/match-world.js:48
- simulateMinute — src/game.js:1511
- buildVisualPlay — src/match-world.js:226
- advanceVisualPlay — src/match-world.js:258
- planBreakaway — src/match-world.js:193
- advanceBreakaway — src/match-world.js:208
- updatePlayerMotion — src/match-world.js:316
- assignWorldMarks — src/match-world.js:277
- steerWorldPlayer — src/match-world.js:297
- resolveShot — src/match-world.js:86
- drawField — src/match-world.js:414
- liveLoop — src/game.js:2026
Verificar: tests/matchday-balance.js, tests/matchday-visual.js, tests/breakaway.cjs, tests/world.cjs, tests/world-motion.cjs

## tatica
- aiReact — src/game.js:1558
- renderLiveTactics — src/game.js:1771
- setLiveFormation — src/game.js:1863
- pickLineup — src/game.js:1323
- applySuggestedLineup — src/game.js:1349
- openSquadSwap — src/game.js:3992
- scrSquad — src/game.js:4055
Verificar: tests/tactical-balance.js, tests/rotation.js, tests/matchday-depth.js

## carreira
- newGame — src/game.js:421
- beginCareer — src/game.js:3842
- save — src/game.js:547
- doLoad — src/game.js:4658
- deleteCareer — src/game.js:402
- importSaveFile — src/game.js:4638
- newSeason — src/match-world.js:141
Verificar: tests/career-slots.js, tests/migrations.js, tests/career-flow.js

## calendario
- advanceAgenda — src/game.js:3223
- advanceCopaBrasil — src/game.js:2564
- advanceLibKnockout — src/game.js:2943
- scrRegionais — src/game.js:2875
- scrTable — src/experience.js:34
- finishLive — src/match-world.js:133
Verificar: tests/calendar.js, tests/copa-brasil.js, tests/regionais-base.js

## mercado
- financeProjection — src/game.js:741
- borrowPlayer — src/game.js:665
- aiMarketCandidates — src/game.js:2222
- acceptOffer — src/game.js:2422
- scrFinance — src/experience.js:104
Verificar: tests/finance.js, tests/player-loans.js, tests/competing-offers.js

## imersao
- matchKit — src/match-world.js:396
- worldKitLegend — src/match-world.js:406
- addNews — src/match-world.js:521
- scrNews — src/match-world.js:601
- render — src/match-world.js:617
- editorialArt — src/match-world.js:545
Verificar: src/match-world.css, src/experience.css, tests/experience.cjs, tests/world.cjs

## evolucao
- updateCohesion — src/match-world.js:100
- lineupContinuity — src/match-world.js:95
- registerWorldInjury — src/match-world.js:108
- checkOverload — src/game.js:1304
- recordClubMatchParticipation — src/game.js:1054
- newSeason — src/match-world.js:141
Verificar: tests/rotation.js, tests/ten-year.js, tests/world.cjs
