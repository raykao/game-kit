# Quickstart: Turn-Based Card Game Engine

**Feature Branch**: `001-card-game-engine`  
**Date**: 2026-02-18

## Prerequisites

- **Node.js**: 18+ (for running tests with Vitest)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (latest versions)
- **Text Editor**: VS Code recommended

## Project Setup

### 1. Clone and Switch to Feature Branch

```bash
git clone <repository-url>
cd trilema
git checkout 001-card-game-engine
```

### 2. Install Development Dependencies

```bash
npm init -y  # If package.json doesn't exist
npm install --save-dev vitest @vitest/coverage-v8 jsdom
```

### 3. Configure Vitest

Create `vitest.config.js` in project root:

```javascript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.test.js'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      exclude: ['tests/**', 'node_modules/**']
    }
  }
});
```

### 4. Add npm Scripts

Add to `package.json`:

```json
{
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage",
    "dev": "npx serve src"
  }
}
```

---

## Development Workflow (TDD)

This project follows **Test-Driven Development** as mandated by the constitution.

### Red-Green-Refactor Cycle

1. **Red**: Write a failing test for the next requirement
2. **Green**: Implement minimum code to pass the test
3. **Refactor**: Clean up code while keeping tests green

### Running Tests

```bash
# Watch mode (re-runs on file changes)
npm test

# Single run (for CI)
npm run test:run

# With coverage report
npm run test:coverage
```

---

## File Structure

```
trilema/
├── src/
│   ├── models/           # Data entities
│   │   ├── card.js       # Card entity
│   │   ├── player.js     # Player entity
│   │   ├── game-session.js
│   │   ├── deck.js
│   │   └── effect.js
│   ├── services/         # Business logic
│   │   ├── game-engine.js
│   │   ├── card-effects.js
│   │   ├── state-manager.js
│   │   └── shuffle.js
│   ├── ui/               # DOM rendering
│   │   ├── game-board.js
│   │   ├── player-hand.js
│   │   └── card-renderer.js
│   ├── utils/
│   │   └── random.js
│   ├── styles/
│   │   └── game.css
│   ├── index.html
│   └── main.js
├── tests/
│   ├── unit/
│   │   ├── models/
│   │   └── services/
│   └── integration/
├── specs/
│   └── 001-card-game-engine/
│       ├── spec.md
│       ├── plan.md
│       ├── research.md
│       ├── data-model.md
│       ├── quickstart.md
│       └── contracts/
├── vitest.config.js
└── package.json
```

---

## Implementing Features

### Order of Implementation

Based on user story priorities and dependencies:

| Phase | Stories | What to Build |
|-------|---------|---------------|
| 1 | US1, US2 | Core models (Card, Player, Deck), shuffle, game setup, turn flow |
| 2 | US3, US4 | Offensive/defensive card effects, stat modification |
| 3 | US5, US6 | Buff/debuff system, effect registry, duration tracking |
| 4 | - | UI layer, state persistence |

### Starting Point: shuffle.js

Begin with the simplest testable unit:

```javascript
// tests/unit/services/shuffle.test.js
import { describe, it, expect } from 'vitest';
import { shuffle } from '../../../src/services/shuffle.js';

describe('shuffle', () => {
  it('should return array of same length', () => {
    const deck = [1, 2, 3, 4, 5];
    const result = shuffle(deck);
    expect(result).toHaveLength(5);
  });

  it('should contain all original elements', () => {
    const deck = [1, 2, 3, 4, 5];
    const result = shuffle(deck);
    expect(result.sort()).toEqual([1, 2, 3, 4, 5]);
  });

  it('should not mutate original array', () => {
    const deck = [1, 2, 3, 4, 5];
    shuffle(deck);
    expect(deck).toEqual([1, 2, 3, 4, 5]);
  });
});
```

```javascript
// src/services/shuffle.js
export function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
```

---

## Running the Game

### Development Server

```bash
npm run dev
# Opens http://localhost:3000
```

### No-Build Development

Since we're using vanilla JS with ES modules, you can also:

```bash
# Option 1: Use VS Code Live Server extension
# Right-click src/index.html → "Open with Live Server"

# Option 2: Python simple server
cd src && python -m http.server 8000
```

---

## Key Specifications Reference

| Requirement | Value |
|-------------|-------|
| Players | 2-5 per game |
| Starting hand | 8 cards each |
| Cards per turn | 1 |
| Card types | Offensive, Defensive, Buff, Debuff |
| Effect stacking | Additive |
| Default effect duration | Permanent (unless specified) |
| Deck exhaustion | Game continues, no draws |
| Empty hand | Skip play, stay in game |

---

## Debugging Tips

### Check Game State

In browser console:
```javascript
// Get current game state
const state = JSON.parse(localStorage.getItem('trilema_game_state'));
console.log(state);

// Clear saved game
localStorage.removeItem('trilema_game_state');
```

### Common Issues

| Issue | Solution |
|-------|----------|
| Tests fail to import | Check file paths are relative (`../../../src/`) |
| DOM not available | Ensure Vitest config has `environment: 'jsdom'` |
| Modules not loading | Ensure `type="module"` on script tags |
| LocalStorage errors | Clear storage, check quota |

---

## Next Steps After Setup

1. Create initial file structure (directories only)
2. Write first failing test (shuffle.test.js)
3. Implement to pass test
4. Continue with next smallest testable unit
5. Reference `data-model.md` for entity specifications
6. Reference `contracts/module-interfaces.md` for function signatures
