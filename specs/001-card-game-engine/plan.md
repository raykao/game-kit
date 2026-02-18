# Implementation Plan: Turn-Based Card Game Engine

**Branch**: `001-card-game-engine` | **Date**: 2026-02-18 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-card-game-engine/spec.md`

## Summary

Core game mechanics engine for a turn-based strategic card game supporting 2-5 players. Implements game setup with deck shuffling and round-robin card distribution, turn-based card play with one card per turn, and four card effect types (offensive, defensive, buff, debuff) with additive stacking. Built with vanilla HTML/CSS/JS for maximum portability and simplicity.

## Technical Context

**Language/Version**: JavaScript ES2022+ (vanilla, no framework)  
**Primary Dependencies**: None (vanilla HTML5, CSS3, JavaScript)  
**Storage**: LocalStorage for game state persistence (FR-022)  
**Testing**: Vitest for unit tests (constitution-compliant)  
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge)  
**Project Type**: Web application (single-page)  
**Performance Goals**: Game setup <10 seconds (SC-001), 60 FPS during gameplay (constitution)  
**Constraints**: <2MB initial load, <512MB memory, works offline after load  
**Scale/Scope**: 2-5 players per session, local play (single browser)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Test-First Development | ✅ PASS | Vitest for unit tests; TDD workflow will be enforced |
| II. Web Performance & 60 FPS | ✅ PASS | Turn-based game; no continuous render loop required. Card animations will respect 16ms frame budget |
| III. UX Consistency | ✅ PASS | Single-page app with consistent card UI patterns, immediate visual feedback on interactions |
| IV. Code Quality | ⚠️ DEVIATION | Using vanilla JS instead of TypeScript (see Complexity Tracking) |
| V. Browser Compatibility | ✅ PASS | Vanilla JS ensures broad compatibility; ES2022 features with graceful fallback |

**Gate Result**: PASS with documented deviation

## Project Structure

### Documentation (this feature)

```text
specs/001-card-game-engine/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (created by /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── models/              # Game entities (Card, Player, GameSession, Effect)
│   ├── card.js
│   ├── player.js
│   ├── game-session.js
│   ├── deck.js
│   └── effect.js
├── services/            # Game logic and state management
│   ├── game-engine.js   # Core turn/round logic
│   ├── card-effects.js  # Effect resolution system
│   ├── state-manager.js # LocalStorage persistence
│   └── shuffle.js       # Deck shuffling algorithm
├── ui/                  # DOM manipulation and rendering
│   ├── game-board.js
│   ├── player-hand.js
│   ├── card-renderer.js
│   └── effects-display.js
├── utils/               # Shared utilities
│   └── random.js
├── styles/              # CSS
│   └── game.css
├── index.html           # Entry point
└── main.js              # App initialization

tests/
├── unit/                # Unit tests (Vitest)
│   ├── models/
│   ├── services/
│   └── utils/
└── integration/         # Integration tests
    └── game-flow.test.js
```

**Structure Decision**: Single-page web application with vanilla JS. Modular structure separates concerns (models, services, UI) for testability. No framework, no build step required for development (optional Vite for testing/bundling).

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Vanilla JS instead of TypeScript | User explicitly requested vanilla JS for learning and maximum portability | TypeScript adds build complexity; vanilla JS sufficient for this scope, can migrate later |
