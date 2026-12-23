# BR Foot — índice de consulta por assunto

Gerado de fontes reais por scripts/context-index.cjs. Leia uma seção por tarefa. Localizações são pontos de entrada; confirme corpo, chamadas e overrides antes de editar.
GitHub: fetch_file com start_line/end_line ou busca por nome. Checkout: node scripts/context-index.cjs <assunto>. Não carregue graph.json inteiro.
Em alterações de fonte, regenere com node scripts/context-index.cjs --write e valide com --check.

## partidas
- matchMinute — src/match-world.js:134
- simulateMinute — src/game.js:1539
- buildVisualPlay — src/match-world.js:352
- advanceVisualPlay — src/match-world.js:421
- planBreakaway — src/match-world.js:319
- advanceBreakaway — src/match-world.js:334
- worldBody — src/match-world.js:518
- updatePlayerMotion — src/match-world.js:532
- worldRunTarget — src/match-world.js:103
- worldMovementIntent — src/match-world.js:91
- worldReceiverWeight — src/match-world.js:274
- athleteProfile — src/match-world.js:77
- worldSectorShape — src/match-world.js:500
- assignWorldMarks — src/match-world.js:458
- steerWorldPlayer — src/match-world.js:480
- resolveShot — src/match-world.js:176
- worldTouch — src/match-world.js:684
- drawField — src/match-world.js:703
- liveLoop — src/game.js:2056
Verificar: tests/matchday-balance.js, tests/matchday-visual.js, tests/breakaway.cjs, tests/chance-creation.cjs, tests/shot-alignment.cjs, tests/world.cjs, tests/world-motion.cjs

## tatica
- aiReact — src/game.js:1588
- renderLiveTactics — src/game.js:1801
- setLiveFormation — src/game.js:1893
- pickLineup — src/game.js:1355
- applySuggestedLineup — src/game.js:1381
- openSquadSwap — src/game.js:4020
- scrSquad — src/game.js:4083
Verificar: tests/tactical-balance.js, tests/rotation.js, tests/matchday-depth.js

## carreira
- newGame — src/game.js:421
- beginCareer — src/game.js:3870
- save — src/game.js:547
- doLoad — src/game.js:4686
- deleteCareer — src/game.js:402
- importSaveFile — src/game.js:4666
- newSeason — src/match-world.js:232
Verificar: tests/career-slots.js, tests/migrations.js, tests/career-flow.js

## calendario
- advanceAgenda — src/game.js:3251
- advanceCopaBrasil — src/game.js:2592
- advanceLibKnockout — src/game.js:2971
- scrRegionais — src/game.js:2903
- scrTable — src/experience.js:34
- finishLive — src/match-world.js:224
Verificar: tests/calendar.js, tests/copa-brasil.js, tests/regionais-base.js

## mercado
- financeProjection — src/game.js:741
- borrowPlayer — src/game.js:665
- aiMarketCandidates — src/game.js:2250
- acceptOffer — src/game.js:2450
- scrFinance — src/experience.js:104
Verificar: tests/finance.js, tests/player-loans.js, tests/competing-offers.js

## imersao
- matchKit — src/match-world.js:641
- worldKitLegend — src/match-world.js:677
- addNews — src/match-world.js:853
- scrNews — src/match-world.js:933
- render — src/match-world.js:949
- editorialArt — src/match-world.js:877
Verificar: src/match-world.css, src/experience.css, tests/experience.cjs, tests/world.cjs

## evolucao
- updateCohesion — src/match-world.js:190
- lineupContinuity — src/match-world.js:185
- registerWorldInjury — src/match-world.js:198
- checkOverload — src/game.js:1337
- recordClubMatchParticipation — src/game.js:1086
- newSeason — src/match-world.js:232
Verificar: tests/rotation.js, tests/ten-year.js, tests/world.cjs
