# BR Foot — índice de consulta por assunto

Gerado de fontes reais por scripts/context-index.cjs. Leia uma seção por tarefa. Localizações são pontos de entrada; confirme corpo, chamadas e overrides antes de editar.
GitHub: fetch_file com start_line/end_line ou busca por nome. Checkout: node scripts/context-index.cjs <assunto>. Não carregue graph.json inteiro.
Em alterações de fonte, regenere com node scripts/context-index.cjs --write e valide com --check.

## partidas
- matchMinute — src/match-world.js:134
- simulateMinute — src/game.js:1507
- buildVisualPlay — src/match-world.js:351
- advanceVisualPlay — src/match-world.js:420
- planBreakaway — src/match-world.js:318
- advanceBreakaway — src/match-world.js:333
- worldBody — src/match-world.js:517
- updatePlayerMotion — src/match-world.js:531
- worldRunTarget — src/match-world.js:103
- worldMovementIntent — src/match-world.js:91
- worldReceiverWeight — src/match-world.js:273
- athleteProfile — src/match-world.js:77
- worldSectorShape — src/match-world.js:499
- assignWorldMarks — src/match-world.js:457
- steerWorldPlayer — src/match-world.js:479
- resolveShot — src/match-world.js:176
- worldTouch — src/match-world.js:683
- drawField — src/match-world.js:702
- liveLoop — src/game.js:2022
Verificar: tests/matchday-balance.js, tests/matchday-visual.js, tests/breakaway.cjs, tests/chance-creation.cjs, tests/shot-alignment.cjs, tests/world.cjs, tests/world-motion.cjs

## tatica
- aiReact — src/game.js:1554
- renderLiveTactics — src/game.js:1767
- setLiveFormation — src/game.js:1859
- pickLineup — src/game.js:1323
- applySuggestedLineup — src/game.js:1349
- openSquadSwap — src/game.js:3988
- scrSquad — src/game.js:4051
Verificar: tests/tactical-balance.js, tests/rotation.js, tests/matchday-depth.js

## carreira
- newGame — src/game.js:421
- beginCareer — src/game.js:3838
- save — src/game.js:547
- doLoad — src/game.js:4654
- deleteCareer — src/game.js:402
- importSaveFile — src/game.js:4634
- newSeason — src/match-world.js:231
Verificar: tests/career-slots.js, tests/migrations.js, tests/career-flow.js

## calendario
- advanceAgenda — src/game.js:3219
- advanceCopaBrasil — src/game.js:2560
- advanceLibKnockout — src/game.js:2939
- scrRegionais — src/game.js:2871
- scrTable — src/experience.js:34
- finishLive — src/match-world.js:223
Verificar: tests/calendar.js, tests/copa-brasil.js, tests/regionais-base.js

## mercado
- financeProjection — src/game.js:741
- borrowPlayer — src/game.js:665
- aiMarketCandidates — src/game.js:2218
- acceptOffer — src/game.js:2418
- scrFinance — src/experience.js:104
Verificar: tests/finance.js, tests/player-loans.js, tests/competing-offers.js

## imersao
- matchKit — src/match-world.js:640
- worldKitLegend — src/match-world.js:676
- addNews — src/match-world.js:852
- scrNews — src/match-world.js:932
- render — src/match-world.js:948
- editorialArt — src/match-world.js:876
Verificar: src/match-world.css, src/experience.css, tests/experience.cjs, tests/world.cjs

## evolucao
- updateCohesion — src/match-world.js:190
- lineupContinuity — src/match-world.js:185
- registerWorldInjury — src/match-world.js:198
- checkOverload — src/game.js:1304
- recordClubMatchParticipation — src/game.js:1054
- newSeason — src/match-world.js:231
Verificar: tests/rotation.js, tests/ten-year.js, tests/world.cjs
