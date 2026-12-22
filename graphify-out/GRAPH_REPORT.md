# Graph Report - graphwork  (2026-12-22)

## Corpus Check
- 1 files · ~12,212 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 325 nodes · 1074 edges · 15 communities (13 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- render
- save
- game.js
- financeProjection
- ri
- clamp
- addNews
- doLoad
- pickLineup
- focusLive
- getSubstitutionCandidates
- clubStyle
- recordClubMatchParticipation
- deleteCareer
- skipLive

## God Nodes (most connected - your core abstractions)
1. `render()` - 86 edges
2. `clamp()` - 40 edges
3. `esc()` - 38 edges
4. `save()` - 36 edges
5. `newSeason()` - 26 edges
6. `addNews()` - 23 edges
7. `simulateMatch()` - 22 edges
8. `ri()` - 19 edges
9. `newGame()` - 18 edges
10. `finishLive()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `render()` --indirect_call--> `scrRegionais()`  [INFERRED]
  src/game.js → src/game.js  _Bridges community 1 → community 0_
- `render()` --indirect_call--> `scrFinance()`  [INFERRED]
  src/game.js → src/game.js  _Bridges community 0 → community 3_
- `render()` --indirect_call--> `scrTactics()`  [INFERRED]
  src/game.js → src/game.js  _Bridges community 0 → community 11_
- `generateIncomingOffers()` --calls--> `rnd()`  [EXTRACTED]
  src/game.js → src/game.js  _Bridges community 4 → community 6_
- `openTransferWindow()` --calls--> `rnd()`  [EXTRACTED]
  src/game.js → src/game.js  _Bridges community 4 → community 1_

## Import Cycles
- None detected.

## Communities (15 total, 2 thin omitted)

### Community 0 - "render"
Cohesion: 0.07
Nodes (61): agendaCaption(), agendaLabel(), agendaList(), areaLink(), backSetup(), badge(), bootGame(), cancelDeleteCareer() (+53 more)

### Community 1 - "save"
Cohesion: 0.07
Nodes (55): adaptedPlan(), advanceAgenda(), advanceCopaBrasil(), advanceLibKnockout(), agendaDate(), agendaRows(), altitudeMod(), archiveRegionalSeason() (+47 more)

### Community 2 - "game.js"
Cohesion: 0.05
Nodes (31): AI_POSITION_MIN, ALTITUDES, AREA_TITLES, BANKS, CAREER_KEYS, CLUB_ARCHETYPES, CLUB_PROJECTS, COACH_ARCHETYPES (+23 more)

### Community 3 - "financeProjection"
Cohesion: 0.10
Nodes (37): aiClubReserve(), annualFinanceIncome(), availableCredit(), buyLoanedPlayer(), canCoverNewWage(), cashPath(), chooseYouthPosition(), clubDebt() (+29 more)

### Community 4 - "ri"
Cohesion: 0.10
Nodes (32): aiReact(), aiSub(), chooseLiveCarrier(), dismissYouthProspect(), doMatch(), drawField(), drawTeamCircles(), ensureYouthAcademy() (+24 more)

### Community 5 - "clamp"
Cohesion: 0.15
Nodes (31): addFreeAgent(), aiPlayerFit(), clamp(), coachClubFit(), createClubProject(), ensureClubIdentity(), ensureClubMemory(), ensureClubProject() (+23 more)

### Community 6 - "addNews"
Cohesion: 0.13
Nodes (27): acceptOffer(), activeNegotiation(), addNews(), aiClubTransferBudget(), aiMarketCandidates(), aiSquadCounts(), bidInReais(), borrowPlayer() (+19 more)

### Community 7 - "doLoad"
Cohesion: 0.23
Nodes (12): beginCareer(), careerSlots(), cont(), doLoad(), importSaveFile(), load(), rememberCareer(), resetCareerUI() (+4 more)

### Community 8 - "pickLineup"
Cohesion: 0.29
Nodes (10): applySuggestedLineup(), assignSlots(), commitSquadSwap(), lineupPlan(), openSquadSwap(), pickLineup(), scoreForSlot(), selectionAdjustments() (+2 more)

### Community 9 - "focusLive"
Cohesion: 0.40
Nodes (5): cancelSub(), focusLive(), pickOut(), setLiveTab(), showSubs()

### Community 10 - "getSubstitutionCandidates"
Cohesion: 0.50
Nodes (4): getSubstitutionCandidates(), playerRoleGroup(), renderLiveTactics(), renderSubPanel()

### Community 11 - "clubStyle"
Cohesion: 0.67
Nodes (3): clubStyle(), ratings(), scrTactics()

### Community 12 - "recordClubMatchParticipation"
Cohesion: 0.67
Nodes (3): finishLiveParticipation(), recordClubMatchParticipation(), recordPlayerAppearance()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `render()` connect `render` to `save`, `game.js`, `financeProjection`, `ri`, `clamp`, `addNews`, `doLoad`, `pickLineup`, `focusLive`, `clubStyle`, `deleteCareer`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Are the 20 inferred relationships involving `render()` (e.g. with `scrAcademy()` and `scrBoard()`) actually correct?**
  _`render()` has 20 INFERRED edges - model-reasoned connections that need verification._
- **Should `render` be split into smaller, more focused modules?**
  _Cohesion score 0.06504494976203067 - nodes in this community are weakly interconnected._
- **Why does `squadPitch()` connect `render` to `game.js`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Should `save` be split into smaller, more focused modules?**
  _Cohesion score 0.0707070707070707 - nodes in this community are weakly interconnected._
- **Why does `clamp()` connect `clamp` to `render`, `save`, `game.js`, `financeProjection`, `ri`, `addNews`, `pickLineup`, `clubStyle`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Should `game.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._