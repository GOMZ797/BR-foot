# Graph Report - brfoot-graph-cwd5c3g9  (2026-12-22)

## Corpus Check
- 1 files · ~12,282 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 330 nodes · 1081 edges · 15 communities (14 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- render
- clamp
- game.js
- financeProjection
- addNews
- simulateFullRegionais
- save
- newSeason
- pickLineup
- pickIn
- focusLive
- scrSquad
- clubStyle
- recordClubMatchParticipation
- deleteCareer

## God Nodes (most connected - your core abstractions)
1. `render()` - 87 edges
2. `clamp()` - 40 edges
3. `esc()` - 40 edges
4. `save()` - 36 edges
5. `newSeason()` - 26 edges
6. `addNews()` - 23 edges
7. `simulateMatch()` - 22 edges
8. `ri()` - 19 edges
9. `newGame()` - 18 edges
10. `finishLive()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `render()` --indirect_call--> `scrAcademy()`  [INFERRED]
  src/game.js → src/game.js  _Bridges community 4 → community 0_
- `render()` --indirect_call--> `scrRegionais()`  [INFERRED]
  src/game.js → src/game.js  _Bridges community 5 → community 0_
- `render()` --indirect_call--> `scrFinance()`  [INFERRED]
  src/game.js → src/game.js  _Bridges community 0 → community 3_
- `render()` --indirect_call--> `scrSquad()`  [INFERRED]
  src/game.js → src/game.js  _Bridges community 0 → community 11_
- `render()` --indirect_call--> `scrTactics()`  [INFERRED]
  src/game.js → src/game.js  _Bridges community 0 → community 12_

## Import Cycles
- None detected.

## Communities (15 total, 1 thin omitted)

### Community 0 - "render"
Cohesion: 0.05
Nodes (63): agendaCaption(), agendaLabel(), agendaList(), areaLink(), backSetup(), badge(), bootGame(), cancelDeleteCareer() (+55 more)

### Community 1 - "clamp"
Cohesion: 0.10
Nodes (48): adaptedPlan(), advanceLibKnockout(), aiReact(), aiSub(), altitudeMod(), chooseLiveCarrier(), clamp(), closeTransferWindow() (+40 more)

### Community 2 - "game.js"
Cohesion: 0.05
Nodes (33): AI_POSITION_MIN, ALTITUDES, AREA_DESCRIPTIONS, AREA_TITLES, BANKS, CAREER_KEYS, CLUB_ARCHETYPES, CLUB_PROJECTS (+25 more)

### Community 3 - "financeProjection"
Cohesion: 0.09
Nodes (41): aiClubReserve(), aiClubTransferBudget(), aiMarketCandidates(), aiPlayerFit(), aiSquadCounts(), annualFinanceIncome(), availableCredit(), canCoverNewWage() (+33 more)

### Community 4 - "addNews"
Cohesion: 0.12
Nodes (33): acceptOffer(), activeNegotiation(), addNews(), bidInReais(), borrowPlayer(), buyLoanedPlayer(), canLend(), checkOverload() (+25 more)

### Community 5 - "simulateFullRegionais"
Cohesion: 0.13
Nodes (24): advanceAgenda(), advanceCopaBrasil(), agendaDate(), agendaRows(), archiveRegionalSeason(), copaPenaltyShootout(), copaTeamStrength(), dayFixtures() (+16 more)

### Community 6 - "save"
Cohesion: 0.11
Nodes (24): beginCareer(), careerSlots(), clearSavedLineup(), cont(), dismissYouthProspect(), doLoad(), ensureYouthAcademy(), importSaveFile() (+16 more)

### Community 7 - "newSeason"
Cohesion: 0.20
Nodes (21): addFreeAgent(), createClubProject(), ensureClubIdentity(), ensureClubMemory(), ensureClubProject(), ensurePlayerBehavior(), ensurePlayerContract(), ensurePlayerPersonality() (+13 more)

### Community 8 - "pickLineup"
Cohesion: 0.33
Nodes (9): applySuggestedLineup(), assignSlots(), commitSquadSwap(), openSquadSwap(), pickLineup(), scoreForSlot(), selectionAdjustments(), setLiveFormation() (+1 more)

### Community 9 - "pickIn"
Cohesion: 0.33
Nodes (6): getSubstitutionCandidates(), pickIn(), playerRoleGroup(), recordLiveSubstitution(), renderLiveTactics(), renderSubPanel()

### Community 10 - "focusLive"
Cohesion: 0.40
Nodes (5): cancelSub(), focusLive(), pickOut(), setLiveTab(), showSubs()

### Community 11 - "scrSquad"
Cohesion: 0.40
Nodes (4): lineupPlan(), rotationAdvice(), scrSquad(), squadPitch()

### Community 12 - "clubStyle"
Cohesion: 0.67
Nodes (3): clubStyle(), ratings(), scrTactics()

### Community 13 - "recordClubMatchParticipation"
Cohesion: 0.67
Nodes (3): finishLiveParticipation(), recordClubMatchParticipation(), recordPlayerAppearance()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `render()` connect `render` to `clamp`, `game.js`, `financeProjection`, `addNews`, `simulateFullRegionais`, `save`, `newSeason`, `pickLineup`, `pickIn`, `focusLive`, `scrSquad`, `clubStyle`, `deleteCareer`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Are the 20 inferred relationships involving `render()` (e.g. with `scrAcademy()` and `scrBoard()`) actually correct?**
  _`render()` has 20 INFERRED edges - model-reasoned connections that need verification._
- **Should `render` be split into smaller, more focused modules?**
  _Cohesion score 0.05478750640040963 - nodes in this community are weakly interconnected._
- **Why does `squadPitch()` connect `scrSquad` to `render`, `game.js`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Should `clamp` be split into smaller, more focused modules?**
  _Cohesion score 0.09663120567375887 - nodes in this community are weakly interconnected._
- **Why does `clamp()` connect `clamp` to `render`, `game.js`, `financeProjection`, `addNews`, `save`, `newSeason`, `pickLineup`, `clubStyle`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Should `game.js` be split into smaller, more focused modules?**
  _Cohesion score 0.046511627906976744 - nodes in this community are weakly interconnected._