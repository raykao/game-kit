# Tasks: Turn-Based Card Game Engine

**Input**: Design documents from `/specs/001-card-game-engine/`  
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓

**Tests**: Per Constitution Principle I (Test-First Development), tests are MANDATORY and must be written BEFORE implementation. All test tasks must be completed and failing before implementation tasks begin (Red-Green-Refactor cycle).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project directory structure per plan.md (src/models/, src/services/, src/ui/, src/utils/, src/styles/, tests/unit/, tests/integration/)
- [X] T002 Initialize npm project with package.json
- [X] T003 [P] Install dev dependencies (vitest, @vitest/coverage-v8, jsdom)
- [X] T004 [P] Create vitest.config.js with jsdom environment
- [X] T005 [P] Create src/index.html entry point with module script tag
- [X] T006 [P] Create src/styles/game.css with base styles

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Tests for Foundational Components (MANDATORY) ⚠️

- [ ] T007 [P] Write unit tests for Card model in tests/unit/models/card.test.js
- [ ] T008 [P] Write unit tests for Player model in tests/unit/models/player.test.js
- [ ] T009 [P] Write unit tests for shuffle algorithm in tests/unit/services/shuffle.test.js

### Implementation for Foundational Components

- [ ] T010 [P] Implement Card model with CardType and TargetType enums in src/models/card.js
- [ ] T011 [P] Implement Player model with stats (health, attack, defense) in src/models/player.js
- [ ] T012 [P] Implement Fisher-Yates shuffle algorithm in src/services/shuffle.js
- [ ] T013 [P] Create UUID generator utility in src/utils/random.js

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Game Setup and Card Distribution (Priority: P1) 🎯 MVP

**Goal**: Initialize game with 2-5 players, shuffle deck, distribute 8 cards each in round-robin order

**Independent Test**: Start a new game with 2-5 players and verify each player receives exactly 8 cards drawn one at a time in sequential order

### Tests for User Story 1 (MANDATORY) ⚠️

- [ ] T014 [P] [US1] Write unit tests for Deck model (create, shuffle, draw, isEmpty) in tests/unit/models/deck.test.js
- [ ] T015 [P] [US1] Write unit tests for GameSession model in tests/unit/models/game-session.test.js
- [ ] T016 [P] [US1] Write unit tests for GameEngine.createGame() in tests/unit/services/game-engine.test.js
- [ ] T017 [US1] Write integration test for game setup flow in tests/integration/game-setup.test.js

### Implementation for User Story 1

- [ ] T018 [P] [US1] Implement Deck model with create/shuffle/draw/isEmpty/size in src/models/deck.js
- [ ] T019 [P] [US1] Implement DiscardPile model with add/getAll/size in src/models/discard-pile.js
- [ ] T020 [US1] Implement GameSession model with player management and state tracking in src/models/game-session.js
- [ ] T021 [US1] Implement GameEngine.createGame() with player validation (2-5) in src/services/game-engine.js
- [ ] T022 [US1] Implement round-robin card distribution (8 cards each) in src/services/game-engine.js
- [ ] T023 [US1] Add sample card deck for testing (minimum 40 cards) in src/data/sample-deck.js

**Checkpoint**: User Story 1 complete - game can be initialized with distributed hands

---

## Phase 4: User Story 2 - Turn-Based Card Play (Priority: P1) 🎯 MVP

**Goal**: Enable turn-based gameplay where each player plays exactly 1 card per turn, with proper turn advancement and round cycling

**Independent Test**: Have players take turns and verify only one card per turn, correct turn order, and round cycling

### Tests for User Story 2 (MANDATORY) ⚠️

- [ ] T024 [P] [US2] Write unit tests for GameEngine.playCard() in tests/unit/services/game-engine-play.test.js
- [ ] T025 [P] [US2] Write unit tests for GameEngine.advanceTurn() and skipTurn() in tests/unit/services/game-engine-turn.test.js
- [ ] T026 [US2] Write integration test for turn flow (play card → advance → round cycle) in tests/integration/turn-flow.test.js

### Implementation for User Story 2

- [ ] T027 [US2] Implement GameEngine.playCard() - remove card from hand, validate ownership in src/services/game-engine.js
- [ ] T028 [US2] Implement GameEngine.advanceTurn() - move to next player in src/services/game-engine.js
- [ ] T029 [US2] Implement GameEngine.skipTurn() - handle empty hand case (FR-007a) in src/services/game-engine.js
- [ ] T030 [US2] Implement round cycling - increment roundNumber, reset to Player 1 (FR-009) in src/services/game-engine.js
- [ ] T031 [US2] Implement GameEngine.isPlayerTurn() validation in src/services/game-engine.js
- [ ] T032 [US2] Add card to discard pile after play (FR-016) in src/services/game-engine.js

**Checkpoint**: User Stories 1 & 2 complete - core game loop functional

---

## Phase 5: User Story 3 - Offensive Card Effects (Priority: P2)

**Goal**: Allow playing offensive cards that reduce target player's stats or resources

**Independent Test**: Play an offensive card targeting another player and verify stats are reduced correctly

### Tests for User Story 3 (MANDATORY) ⚠️

- [ ] T033 [P] [US3] Write unit tests for CardEffects.resolve() with offensive cards in tests/unit/services/card-effects-offensive.test.js
- [ ] T034 [P] [US3] Write unit tests for stat floor enforcement (no negative values) in tests/unit/services/card-effects-offensive.test.js

### Implementation for User Story 3

- [ ] T035 [US3] Implement CardEffects.resolve() for offensive card type in src/services/card-effects.js
- [ ] T036 [US3] Implement Player.modifyStat() with floor enforcement (min 0) in src/models/player.js
- [ ] T037 [US3] Integrate CardEffects.resolve() into GameEngine.playCard() in src/services/game-engine.js
- [ ] T038 [US3] Add target validation for offensive cards (any player including self per FR-011) in src/services/card-effects.js

**Checkpoint**: User Story 3 complete - offensive cards functional

---

## Phase 6: User Story 4 - Defensive Card Effects (Priority: P2)

**Goal**: Allow playing defensive cards that protect player's stats from attacks

**Independent Test**: Play a defensive card and verify protection is applied when attacked

### Tests for User Story 4 (MANDATORY) ⚠️

- [ ] T039 [P] [US4] Write unit tests for CardEffects.resolve() with defensive cards in tests/unit/services/card-effects-defensive.test.js
- [ ] T040 [P] [US4] Write unit tests for defense stat application in damage calculation in tests/unit/services/card-effects-defensive.test.js

### Implementation for User Story 4

- [ ] T041 [US4] Implement CardEffects.resolve() for defensive card type in src/services/card-effects.js
- [ ] T042 [US4] Implement defense modifier application in damage calculation in src/services/card-effects.js
- [ ] T043 [US4] Add defensive self-targeting validation (defensive cards target self) in src/services/card-effects.js

**Checkpoint**: User Stories 3 & 4 complete - attack/defend mechanics functional

---

## Phase 7: User Story 5 - Buff Card Effects (Priority: P3)

**Goal**: Enable persistent positive effects that stack additively and persist across turns

**Independent Test**: Play a buff card and verify enhancement persists across multiple turns until removed

### Tests for User Story 5 (MANDATORY) ⚠️

- [ ] T044 [P] [US5] Write unit tests for Effect model in tests/unit/models/effect.test.js
- [ ] T045 [P] [US5] Write unit tests for EffectRegistry (add, getStackedValue, tick) in tests/unit/services/effect-registry.test.js
- [ ] T046 [P] [US5] Write unit tests for additive stacking (FR-013a) in tests/unit/services/effect-registry.test.js
- [ ] T047 [US5] Write integration test for buff persistence across turns in tests/integration/buff-persistence.test.js

### Implementation for User Story 5

- [ ] T048 [P] [US5] Implement Effect model with duration tracking in src/models/effect.js
- [ ] T049 [US5] Implement EffectRegistry with add/getStackedValue/tickForPlayer in src/services/effect-registry.js
- [ ] T050 [US5] Implement CardEffects.resolve() for buff card type in src/services/card-effects.js
- [ ] T051 [US5] Implement CardEffects.getStackedValue() for additive stacking in src/services/card-effects.js
- [ ] T052 [US5] Integrate EffectRegistry into GameSession in src/models/game-session.js
- [ ] T053 [US5] Call processStartOfTurn() at turn start to tick durations (FR-015b) in src/services/game-engine.js

**Checkpoint**: User Story 5 complete - buff system functional

---

## Phase 8: User Story 6 - Debuff Card Effects (Priority: P3)

**Goal**: Enable persistent negative effects targeting self or opponents

**Independent Test**: Play a debuff card and verify negative effect persists across turns until removed

### Tests for User Story 6 (MANDATORY) ⚠️

- [ ] T054 [P] [US6] Write unit tests for CardEffects.resolve() with debuff cards in tests/unit/services/card-effects-debuff.test.js
- [ ] T055 [P] [US6] Write unit tests for debuff duration expiration in tests/unit/services/effect-registry-debuff.test.js

### Implementation for User Story 6

- [ ] T056 [US6] Implement CardEffects.resolve() for debuff card type in src/services/card-effects.js
- [ ] T057 [US6] Implement effect removal by card source in EffectRegistry.removeBySource() in src/services/effect-registry.js
- [ ] T058 [US6] Implement CardEffects.removeBySource() for dispel mechanics in src/services/card-effects.js
- [ ] T059 [US6] Add permanent vs timed duration handling (permanent by default per clarification) in src/models/effect.js

**Checkpoint**: User Stories 5 & 6 complete - full effect system functional

---

## Phase 9: State Persistence

**Goal**: Enable game state save/resume (FR-022)

**Independent Test**: Save game state, reload browser, resume game with no data loss

### Tests for State Persistence (MANDATORY) ⚠️

- [ ] T060 [P] Write unit tests for StateManager (save, load, clear, hasSavedGame) in tests/unit/services/state-manager.test.js
- [ ] T061 Write integration test for save/load game flow in tests/integration/state-persistence.test.js

### Implementation for State Persistence

- [ ] T062 Implement StateManager.save() with versioned JSON schema in src/services/state-manager.js
- [ ] T063 Implement StateManager.load() with schema validation in src/services/state-manager.js
- [ ] T064 Implement StateManager.clear() and hasSavedGame() in src/services/state-manager.js
- [ ] T065 Add toJSON() methods to all models for serialization in src/models/*.js
- [ ] T066 Integrate auto-save after each turn in GameEngine in src/services/game-engine.js

**Checkpoint**: State persistence complete

---

## Phase 10: UI Layer

**Purpose**: DOM rendering and user interaction

### UI Implementation

- [ ] T067 [P] Implement GameBoard component with player areas in src/ui/game-board.js
- [ ] T068 [P] Implement PlayerHand component with card rendering in src/ui/player-hand.js
- [ ] T069 [P] Implement CardRenderer component with card visuals in src/ui/card-renderer.js
- [ ] T070 [P] Implement EffectsDisplay component for active buffs/debuffs in src/ui/effects-display.js
- [ ] T071 Implement card selection and target selection UI interactions in src/ui/game-board.js
- [ ] T072 Implement turn indicator and current player highlighting in src/ui/game-board.js
- [ ] T073 Create event emitter for UI updates (GameEvents) in src/services/game-events.js
- [ ] T074 Integrate UI with GameEngine in src/main.js
- [ ] T075 Add visual feedback for card play (<100ms response per constitution) in src/ui/game-board.js

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: Final polish and quality improvements

- [ ] T076 [P] Add JSDoc documentation to all public functions
- [ ] T077 [P] Add keyboard navigation for accessibility (constitution III)
- [ ] T078 Run all tests and verify 80%+ coverage (constitution quality gate)
- [ ] T079 Verify cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- [ ] T080 Run quickstart.md validation steps
- [ ] T081 Performance audit - verify game setup <10 seconds (SC-001)

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)
    │
    ▼
Phase 2 (Foundational) ─── BLOCKS ALL USER STORIES
    │
    ├─────────────────────────────────────────┐
    │                                         │
    ▼                                         ▼
Phase 3 (US1: Game Setup)  ────────►  Phase 4 (US2: Turn Play)
    │                                         │
    │  P1 Complete (MVP)                      │  P1 Complete (MVP)
    │                                         │
    └──────────┬──────────────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
    ▼                     ▼
Phase 5 (US3: Offensive)  Phase 6 (US4: Defensive)
    │                     │
    │  P2 Complete        │  P2 Complete
    │                     │
    └──────────┬──────────┘
               │
    ┌──────────┴──────────┐
    │                     │
    ▼                     ▼
Phase 7 (US5: Buff)       Phase 8 (US6: Debuff)
    │                     │
    │  P3 Complete        │  P3 Complete
    │                     │
    └──────────┬──────────┘
               │
               ▼
        Phase 9 (State Persistence)
               │
               ▼
        Phase 10 (UI Layer)
               │
               ▼
        Phase 11 (Polish)
```

### User Story Dependencies

| Story | Depends On | Can Parallel With |
|-------|------------|-------------------|
| US1 (Game Setup) | Foundational | - |
| US2 (Turn Play) | Foundational, US1 models | US1 (after models done) |
| US3 (Offensive) | US1, US2 | US4 |
| US4 (Defensive) | US1, US2 | US3 |
| US5 (Buff) | US3 or US4 | US6 |
| US6 (Debuff) | US3 or US4 | US5 |

### Within Each User Story

1. Tests MUST be written and FAIL before implementation (TDD Red)
2. Implement to pass tests (TDD Green)
3. Refactor while keeping tests green (TDD Refactor)
4. Models before services
5. Services before integration

### Parallel Opportunities

```bash
# Phase 2 (Foundational) - All tests in parallel
T007 & T008 & T009

# Phase 2 (Foundational) - All models in parallel
T010 & T011 & T012 & T013

# Phase 3 (US1) - Tests in parallel
T014 & T015 & T016

# Phase 5+6 (US3+US4) - Can work in parallel if separate developers
Phase 5 all tasks || Phase 6 all tasks

# Phase 7+8 (US5+US6) - Can work in parallel
Phase 7 all tasks || Phase 8 all tasks

# Phase 10 (UI) - Components in parallel
T067 & T068 & T069 & T070
```

---

## Implementation Strategy

### MVP Scope (Recommended First Delivery)

Complete Phases 1-4 for a playable game:
- Game setup with card distribution
- Turn-based card play with round cycling
- Basic card effects (without persistent effects)

**MVP Task Count**: T001-T032 (32 tasks)

### Incremental Delivery

1. **MVP**: US1 + US2 (game setup + turns) - Playable demo
2. **Combat**: US3 + US4 (offensive + defensive) - Strategic depth
3. **Persistence**: US5 + US6 + State (effects + save) - Full engine
4. **Polish**: UI + accessibility - Production ready

---

## Summary

| Metric | Value |
|--------|-------|
| **Total Tasks** | 81 |
| **Setup Phase** | 6 tasks |
| **Foundational Phase** | 7 tasks |
| **User Story 1 (P1)** | 10 tasks |
| **User Story 2 (P1)** | 9 tasks |
| **User Story 3 (P2)** | 6 tasks |
| **User Story 4 (P2)** | 5 tasks |
| **User Story 5 (P3)** | 10 tasks |
| **User Story 6 (P3)** | 6 tasks |
| **State Persistence** | 7 tasks |
| **UI Layer** | 9 tasks |
| **Polish** | 6 tasks |
| **Parallel Opportunities** | 28 tasks marked [P] |
| **MVP Task Count** | 32 (Phases 1-4) |

**Format Validation**: ✅ All tasks follow checklist format (checkbox, ID, labels, file paths)
