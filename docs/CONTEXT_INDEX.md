# BR Foot — índice de consulta por assunto

Gerado de fontes reais por scripts/context-index.cjs. Leia uma seção por tarefa. Localizações são pontos de entrada; confirme corpo, chamadas e overrides antes de editar.
GitHub: fetch_file com start_line/end_line ou busca por nome. Checkout: node scripts/context-index.cjs <assunto>. Não carregue graph.json inteiro.
Em alterações de fonte, regenere com node scripts/context-index.cjs --write e valide com --check.

## partidas
- matchMinute — src/match-world.js:134
- simulateMinute — src/game.js:1557
- buildVisualPlay — src/match-world.js:413
- advanceVisualPlay — src/match-world.js:482
- planBreakaway — src/match-world.js:380
- advanceBreakaway — src/match-world.js:395
- worldBody — src/match-world.js:579
- updatePlayerMotion — src/match-world.js:593
- worldRunTarget — src/match-world.js:103
- worldMovementIntent — src/match-world.js:91
- worldReceiverWeight — src/match-world.js:335
- athleteProfile — src/match-world.js:77
- worldSectorShape — src/match-world.js:561
- assignWorldMarks — src/match-world.js:519
- steerWorldPlayer — src/match-world.js:541
- resolveShot — src/match-world.js:176
- worldTouch — src/match-world.js:745
- drawField — src/match-world.js:764
- liveLoop — src/game.js:2076
Verificar: tests/matchday-balance.js, tests/matchday-visual.js, tests/breakaway.cjs, tests/chance-creation.cjs, tests/shot-alignment.cjs, tests/world.cjs, tests/world-motion.cjs

## tatica
- aiReact — src/game.js:1607
- renderLiveTactics — src/game.js:1820
- setLiveFormation — src/game.js:1912
- pickLineup — src/game.js:1371
- applySuggestedLineup — src/game.js:1397
- openSquadSwap — src/game.js:4040
- scrSquad — src/game.js:4103
Verificar: tests/tactical-balance.js, tests/rotation.js, tests/matchday-depth.js

## carreira
- newGame — src/game.js:421
- beginCareer — src/game.js:3890
- save — src/game.js:547
- doLoad — src/game.js:4707
- deleteCareer — src/game.js:402
- importSaveFile — src/game.js:4687
- newSeason — src/match-world.js:276
Verificar: tests/career-slots.js, tests/migrations.js, tests/career-flow.js

## calendario
- advanceAgenda — src/game.js:3271
- advanceCopaBrasil — src/game.js:2612
- advanceLibKnockout — src/game.js:2991
- scrRegionais — src/game.js:2923
- scrTable — src/experience.js:34
- finishLive — src/match-world.js:268
Verificar: tests/calendar.js, tests/copa-brasil.js, tests/regionais-base.js

## mercado
- financeProjection — src/game.js:741
- borrowPlayer — src/game.js:665
- aiMarketCandidates — src/game.js:2270
- acceptOffer — src/game.js:2470
- scrFinance — src/experience.js:104
Verificar: tests/finance.js, tests/player-loans.js, tests/competing-offers.js

## imersao
- matchKit — src/match-world.js:702
- worldKitLegend — src/match-world.js:738
- addNews — src/match-world.js:914
- scrNews — src/match-world.js:994
- render — src/match-world.js:1010
- editorialArt — src/match-world.js:938
Verificar: src/match-world.css, src/experience.css, tests/experience.cjs, tests/world.cjs

## evolucao
- updateCohesion — src/match-world.js:229
- lineupContinuity — src/match-world.js:224
- registerWorldInjury — src/match-world.js:245
- checkOverload — src/game.js:1353
- recordClubMatchParticipation — src/game.js:1086
- newSeason — src/match-world.js:276
Verificar: tests/rotation.js, tests/ten-year.js, tests/world.cjs
