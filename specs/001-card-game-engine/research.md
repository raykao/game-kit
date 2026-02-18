# Research: Turn-Based Card Game Engine

**Feature Branch**: `001-card-game-engine`  
**Date**: 2026-02-18

## Research Tasks

This document consolidates research findings for implementing the card game engine with vanilla JavaScript.

---

## 1. Game State Machine Pattern

**Task**: Determine best approach for managing turn-based game flow in vanilla JS.

### Decision: Finite State Machine with Event-Driven Transitions

**Rationale**: FSM provides clear state boundaries, prevents invalid transitions, and maps directly to game phases (setup → play → resolution → next turn).

**Implementation Pattern**:
```javascript
const GameState = {
  SETUP: 'setup',
  WAITING_FOR_PLAY: 'waiting_for_play',
  RESOLVING_EFFECT: 'resolving_effect',
  TURN_END: 'turn_end',
  GAME_OVER: 'game_over'
};

class GameStateMachine {
  constructor() {
    this.state = GameState.SETUP;
    this.transitions = {
      [GameState.SETUP]: [GameState.WAITING_FOR_PLAY],
      [GameState.WAITING_FOR_PLAY]: [GameState.RESOLVING_EFFECT, GameState.TURN_END],
      [GameState.RESOLVING_EFFECT]: [GameState.TURN_END],
      [GameState.TURN_END]: [GameState.WAITING_FOR_PLAY, GameState.GAME_OVER]
    };
  }
  
  canTransition(newState) {
    return this.transitions[this.state]?.includes(newState) ?? false;
  }
  
  transition(newState) {
    if (!this.canTransition(newState)) {
      throw new Error(`Invalid transition: ${this.state} → ${newState}`);
    }
    this.state = newState;
    return this.state;
  }
}
```

**Alternatives Considered**:
- Redux-style reducers: Overkill for local game, adds complexity
- Simple flags: Error-prone, doesn't encode valid transitions
- Third-party FSM library: Unnecessary dependency for this scope

---

## 2. Deck Shuffling Algorithm

**Task**: Implement unbiased random shuffling for card deck.

### Decision: Fisher-Yates (Durstenfeld) Shuffle

**Rationale**: O(n) time complexity, O(1) extra space, proven unbiased distribution. Industry standard for card games.

**Implementation**:
```javascript
function shuffle(array) {
  const result = [...array]; // Don't mutate original
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
```

**Cryptographic Note**: `Math.random()` is sufficient for gameplay randomness. For competitive/online play, consider `crypto.getRandomValues()` for stronger randomness, but this is out of scope for local play.

**Alternatives Considered**:
- Sort with random comparator: Biased distribution, O(n log n)
- Naive swaps: Can create biased shuffles if not implemented correctly

---

## 3. LocalStorage Persistence Pattern

**Task**: Persist game state for continuation after browser refresh (FR-022).

### Decision: JSON Serialization with Versioned Schema

**Rationale**: LocalStorage is synchronous, simple, and universally supported. JSON serialization handles all game entities. Schema versioning enables future migrations.

**Implementation Pattern**:
```javascript
const STORAGE_KEY = 'trilema_game_state';
const SCHEMA_VERSION = 1;

const StateManager = {
  save(gameSession) {
    const serialized = {
      version: SCHEMA_VERSION,
      timestamp: Date.now(),
      data: {
        players: gameSession.players.map(p => p.toJSON()),
        deck: gameSession.deck.toJSON(),
        discardPile: gameSession.discardPile,
        currentPlayerIndex: gameSession.currentPlayerIndex,
        roundNumber: gameSession.roundNumber
      }
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
  },
  
  load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    
    const parsed = JSON.parse(raw);
    if (parsed.version !== SCHEMA_VERSION) {
      // Handle migration or return null
      return null;
    }
    return parsed.data;
  },
  
  clear() {
    localStorage.removeItem(STORAGE_KEY);
  }
};
```

**Storage Limit**: LocalStorage has ~5MB limit per origin. Our game state is estimated at <50KB, well within limits.

**Alternatives Considered**:
- IndexedDB: Async API, more complex, unnecessary for this data size
- SessionStorage: Doesn't persist across browser restarts
- Cookies: Size limits, sent with requests (wasteful)

---

## 4. Effect Resolution System

**Task**: Implement additive stacking for buffs/debuffs with duration tracking.

### Decision: Effect Registry with Per-Turn Lifecycle Hooks

**Rationale**: Centralized registry allows efficient stacking calculations, duration decrements, and removal. Lifecycle hooks align with turn structure.

**Implementation Pattern**:
```javascript
class Effect {
  constructor({ id, type, stat, magnitude, duration = Infinity, sourceCardId }) {
    this.id = id;
    this.type = type; // 'buff' | 'debuff'
    this.stat = stat; // Which stat this affects
    this.magnitude = magnitude; // Positive for buff, negative for debuff
    this.duration = duration; // Turns remaining (Infinity = permanent)
    this.sourceCardId = sourceCardId;
  }
  
  isExpired() {
    return this.duration <= 0;
  }
  
  tick() {
    if (this.duration !== Infinity) {
      this.duration--;
    }
  }
}

class EffectRegistry {
  constructor() {
    this.effects = new Map(); // playerId -> Effect[]
  }
  
  add(playerId, effect) {
    if (!this.effects.has(playerId)) {
      this.effects.set(playerId, []);
    }
    this.effects.get(playerId).push(effect);
  }
  
  getStackedValue(playerId, stat) {
    const playerEffects = this.effects.get(playerId) || [];
    return playerEffects
      .filter(e => e.stat === stat && !e.isExpired())
      .reduce((sum, e) => sum + e.magnitude, 0);
  }
  
  tickForPlayer(playerId) {
    const playerEffects = this.effects.get(playerId) || [];
    playerEffects.forEach(e => e.tick());
    // Remove expired effects
    this.effects.set(playerId, playerEffects.filter(e => !e.isExpired()));
  }
  
  removeByCardId(playerId, cardId) {
    const playerEffects = this.effects.get(playerId) || [];
    this.effects.set(playerId, playerEffects.filter(e => e.sourceCardId !== cardId));
  }
}
```

**Stacking Rules** (from clarifications):
- Same-type effects stack additively: +2 attack + +3 attack = +5 attack
- Buffs and debuffs are independent: +2 attack buff and -1 attack debuff = +1 net

**Alternatives Considered**:
- Per-entity effect arrays: Duplicates logic, harder to query
- Event-sourcing: Overkill for local game state

---

## 5. Testing Vanilla JS with Vitest

**Task**: Configure Vitest for testing vanilla JS modules without TypeScript.

### Decision: Vitest with jsdom Environment

**Rationale**: Vitest is fast, modern, and works with ES modules out of the box. jsdom provides DOM APIs for UI testing without a browser.

**Configuration** (`vitest.config.js`):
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

**Test Example**:
```javascript
import { describe, it, expect, beforeEach } from 'vitest';
import { shuffle } from '../src/services/shuffle.js';

describe('shuffle', () => {
  it('should return array of same length', () => {
    const deck = [1, 2, 3, 4, 5];
    const shuffled = shuffle(deck);
    expect(shuffled).toHaveLength(5);
  });
  
  it('should contain all original elements', () => {
    const deck = [1, 2, 3, 4, 5];
    const shuffled = shuffle(deck);
    expect(shuffled.sort()).toEqual(deck.sort());
  });
  
  it('should not mutate original array', () => {
    const deck = [1, 2, 3, 4, 5];
    const original = [...deck];
    shuffle(deck);
    expect(deck).toEqual(original);
  });
});
```

**Alternatives Considered**:
- Jest: Slower, more configuration needed for ES modules
- Mocha + Chai: More setup, less integrated experience
- Browser-based testing: Slower, requires browser automation

---

## 6. Card Data Structure

**Task**: Define card representation that supports all four card types.

### Decision: Polymorphic Card Objects with Type Discriminator

**Rationale**: Single Card class with type-specific effect properties. Keeps data model simple while allowing type-specific behavior through the effect resolver.

**Implementation**:
```javascript
// Card types enum
const CardType = {
  OFFENSIVE: 'offensive',
  DEFENSIVE: 'defensive',
  BUFF: 'buff',
  DEBUFF: 'debuff'
};

// Card factory
function createCard({ id, name, description, type, effect }) {
  return {
    id,
    name,
    description,
    type,
    effect: {
      stat: effect.stat,        // Which stat to affect
      magnitude: effect.magnitude, // How much to affect
      duration: effect.duration,   // Turns (optional, default permanent)
      targetType: effect.targetType // 'self' | 'opponent' | 'any'
    }
  };
}

// Example cards for testing
const sampleCards = [
  createCard({
    id: 'atk-001',
    name: 'Quick Strike',
    description: 'Deal 3 damage to target player',
    type: CardType.OFFENSIVE,
    effect: { stat: 'health', magnitude: -3, targetType: 'any' }
  }),
  createCard({
    id: 'def-001',
    name: 'Shield Wall',
    description: 'Reduce incoming damage by 2 for 3 turns',
    type: CardType.DEFENSIVE,
    effect: { stat: 'defense', magnitude: 2, duration: 3, targetType: 'self' }
  }),
  createCard({
    id: 'buf-001',
    name: 'Battle Cry',
    description: 'Permanently increase attack by 1',
    type: CardType.BUFF,
    effect: { stat: 'attack', magnitude: 1, targetType: 'self' }
  }),
  createCard({
    id: 'deb-001',
    name: 'Poison',
    description: 'Target loses 1 health per turn for 3 turns',
    type: CardType.DEBUFF,
    effect: { stat: 'health', magnitude: -1, duration: 3, targetType: 'opponent' }
  })
];
```

---

## 7. Round-Robin Card Distribution

**Task**: Implement fair card distribution as specified (one card at a time, rotating through players).

### Decision: Iterator-Based Distribution

**Rationale**: Clean, testable, and matches the spec exactly. Each draw operation is explicit and can be logged/animated.

**Implementation**:
```javascript
function* distributeCards(deck, players, cardsPerPlayer) {
  let deckIndex = 0;
  
  for (let round = 0; round < cardsPerPlayer; round++) {
    for (const player of players) {
      if (deckIndex >= deck.length) {
        throw new Error('Not enough cards in deck for distribution');
      }
      const card = deck[deckIndex++];
      player.hand.push(card);
      yield { player: player.id, card, round: round + 1 };
    }
  }
  
  return deckIndex; // Return number of cards distributed
}

// Usage
function setupGame(players, deck) {
  const shuffledDeck = shuffle(deck);
  const distribution = distributeCards(shuffledDeck, players, 8);
  
  // Process all distributions (can add animation delays here)
  for (const event of distribution) {
    console.log(`Player ${event.player} received ${event.card.name}`);
  }
  
  // Remaining deck
  return shuffledDeck.slice(players.length * 8);
}
```

---

## Summary of Decisions

| Topic | Decision | Rationale |
|-------|----------|-----------|
| State Management | Finite State Machine | Clear state boundaries, prevents invalid transitions |
| Shuffling | Fisher-Yates | Unbiased O(n), industry standard |
| Persistence | LocalStorage + JSON | Simple, universal, sufficient for scope |
| Effect Stacking | Additive via registry | Matches spec, efficient calculation |
| Testing | Vitest + jsdom | Fast, modern, ES module support |
| Card Data | Type-discriminated objects | Simple, extensible, easy to serialize |
| Distribution | Generator-based iterator | Matches spec exactly, testable |

All NEEDS CLARIFICATION items from Technical Context have been resolved through this research.
