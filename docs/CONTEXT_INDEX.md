# BR Foot — índice de consulta por assunto

Gerado de fontes reais por scripts/context-index.cjs. Leia uma seção por tarefa. Localizações são pontos de entrada; confirme corpo, chamadas e overrides antes de editar.
GitHub: fetch_file com start_line/end_line ou busca por nome. Checkout: node scripts/context-index.cjs <assunto>. Não carregue graph.json inteiro.
Em alterações de fonte, regenere com node scripts/context-index.cjs --write e valide com --check.

## partidas
- matchMinute — src/match-world.js:60
- simulateMinute — src/game.js:1511
- buildVisualPlay — src/match-world.js:245
- advanceVisualPlay — src/match-world.js:314
- planBreakaway — src/match-world.js:212
- advanceBreakaway — src/match-world.js:227
- updatePlayerMotion — src/match-world.js:408
- worldRunTarget — src/match-world.js:37
- athleteProfile — src/match-world.js:24
- worldSectorShape — src/match-world.js:391
- assignWorldMarks — src/match-world.js:351
- steerWorldPlayer — src/match-world.js:371
- resolveShot — src/match-world.js:102
- drawField — src/match-world.js:511
- liveLoop — src/game.js:2026
Verificar: tests/matchday-balance.js, tests/matchday-visual.js, tests/breakaway.cjs, tests/chance-creation.cjs, tests/shot-alignment.cjs, tests/world.cjs, tests/world-motion.cjs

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
- newSeason — src/match-world.js:157
Verificar: tests/career-slots.js, tests/migrations.js, tests/career-flow.js

## calendario
- advanceAgenda — src/game.js:3223
- advanceCopaBrasil — src/game.js:2564
- advanceLibKnockout — src/game.js:2943
- scrRegionais — src/game.js:2875
- scrTable — src/experience.js:34
- finishLive — src/match-world.js:149
Verificar: tests/calendar.js, tests/copa-brasil.js, tests/regionais-base.js

## mercado
- financeProjection — src/game.js:741
- borrowPlayer — src/game.js:665
- aiMarketCandidates — src/game.js:2222
- acceptOffer — src/game.js:2422
- scrFinance — src/experience.js:104
Verificar: tests/finance.js, tests/player-loans.js, tests/competing-offers.js

## imersao
- matchKit — src/match-world.js:493
- worldKitLegend — src/match-world.js:503
- addNews — src/match-world.js:618
- scrNews — src/match-world.js:698
- render — src/match-world.js:714
- editorialArt — src/match-world.js:642
Verificar: src/match-world.css, src/experience.css, tests/experience.cjs, tests/world.cjs

## evolucao
- updateCohesion — src/match-world.js:116
- lineupContinuity — src/match-world.js:111
- registerWorldInjury — src/match-world.js:124
- checkOverload — src/game.js:1304
- recordClubMatchParticipation — src/game.js:1054
- newSeason — src/match-world.js:157
Verificar: tests/rotation.js, tests/ten-year.js, tests/world.cjs
