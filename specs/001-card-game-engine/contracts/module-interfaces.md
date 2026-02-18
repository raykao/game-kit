# Module Contracts: Turn-Based Card Game Engine

**Feature Branch**: `001-card-game-engine`  
**Date**: 2026-02-18

This document defines the public interfaces (contracts) for each module in the game engine. Since this is vanilla JavaScript, contracts are defined using JSDoc type annotations.

---

## Core Modules

### 1. GameEngine (`src/services/game-engine.js`)

The central orchestrator for game flow and state management.

```javascript
/**
 * @typedef {Object} GameEngineConfig
 * @property {number} cardsPerPlayer - Cards to deal at start (default: 8)
 * @property {number} minPlayers - Minimum players (default: 2)
 * @property {number} maxPlayers - Maximum players (default: 5)
 */

/**
 * @typedef {Object} PlayCardResult
 * @property {boolean} success - Whether the play was valid
 * @property {string} [error] - Error message if unsuccessful
 * @property {Effect[]} [appliedEffects] - Effects that were applied
 * @property {Player} [targetPlayer] - Player who was targeted
 */

/**
 * Game Engine Module
 */
const GameEngine = {
  /**
   * Create a new game session
   * @param {string[]} playerNames - Names of players (2-5)
   * @param {Card[]} deck - Full deck of cards to use
   * @param {GameEngineConfig} [config] - Optional configuration
   * @returns {GameSession} - Initialized game session
   * @throws {Error} If player count invalid or deck too small
   */
  createGame(playerNames, deck, config) {},

  /**
   * Play a card from current player's hand
   * @param {GameSession} session - Current game session
   * @param {string} cardId - ID of card to play
   * @param {string} [targetPlayerId] - ID of target player (if required)
   * @returns {PlayCardResult} - Result of the play
   */
  playCard(session, cardId, targetPlayerId) {},

  /**
   * Skip current player's turn (when hand is empty)
   * @param {GameSession} session - Current game session
   * @returns {GameSession} - Updated session with turn advanced
   */
  skipTurn(session) {},

  /**
   * Advance to next player's turn
   * @param {GameSession} session - Current game session
   * @returns {GameSession} - Updated session
   */
  advanceTurn(session) {},

  /**
   * Get current game state
   * @param {GameSession} session - Current game session
   * @returns {GameState} - Current state enum value
   */
  getState(session) {},

  /**
   * Check if it's a specific player's turn
   * @param {GameSession} session - Current game session
   * @param {string} playerId - Player to check
   * @returns {boolean} - True if it's their turn
   */
  isPlayerTurn(session, playerId) {}
};
```

---

### 2. CardEffects (`src/services/card-effects.js`)

Resolves card effects and manages the effect registry.

```javascript
/**
 * @typedef {Object} EffectResult
 * @property {boolean} applied - Whether effect was applied
 * @property {number} [oldValue] - Stat value before effect
 * @property {number} [newValue] - Stat value after effect
 * @property {Effect} [createdEffect] - For buff/debuff, the persistent effect created
 */

/**
 * Card Effects Module
 */
const CardEffects = {
  /**
   * Resolve a card's effect on target
   * @param {Card} card - Card being played
   * @param {Player} sourcePlayer - Player who played the card
   * @param {Player} targetPlayer - Player being targeted
   * @param {EffectRegistry} effectRegistry - Current effect registry
   * @returns {EffectResult} - Result of effect resolution
   */
  resolve(card, sourcePlayer, targetPlayer, effectRegistry) {},

  /**
   * Calculate stacked effect value for a stat
   * @param {Player} player - Player to calculate for
   * @param {string} stat - Stat name (e.g., 'attack', 'defense')
   * @param {EffectRegistry} effectRegistry - Effect registry
   * @returns {number} - Total stacked modifier
   */
  getStackedValue(player, stat, effectRegistry) {},

  /**
   * Process start-of-turn effects (tick durations, apply DoT, etc.)
   * @param {Player} player - Player whose turn is starting
   * @param {EffectRegistry} effectRegistry - Effect registry
   * @returns {EffectTickResult} - Results of processing
   */
  processStartOfTurn(player, effectRegistry) {},

  /**
   * Remove all effects from a specific source card
   * @param {Player} player - Affected player
   * @param {string} cardId - Source card ID
   * @param {EffectRegistry} effectRegistry - Effect registry
   * @returns {number} - Number of effects removed
   */
  removeBySource(player, cardId, effectRegistry) {}
};
```

---

### 3. StateManager (`src/services/state-manager.js`)

Handles persistence to LocalStorage.

```javascript
/**
 * @typedef {Object} SavedState
 * @property {number} version - Schema version
 * @property {number} timestamp - When saved
 * @property {Object} data - Serialized game session
 */

/**
 * State Manager Module
 */
const StateManager = {
  /**
   * Save game session to LocalStorage
   * @param {GameSession} session - Session to save
   * @returns {boolean} - True if saved successfully
   */
  save(session) {},

  /**
   * Load game session from LocalStorage
   * @returns {GameSession|null} - Loaded session or null if none
   */
  load() {},

  /**
   * Clear saved game
   * @returns {void}
   */
  clear() {},

  /**
   * Check if a saved game exists
   * @returns {boolean} - True if save exists
   */
  hasSavedGame() {},

  /**
   * Get save metadata without loading full state
   * @returns {SaveMetadata|null} - Metadata or null
   */
  getSaveMetadata() {}
};
```

---

### 4. Deck (`src/models/deck.js`)

Manages the draw deck.

```javascript
/**
 * Deck Module
 */
const Deck = {
  /**
   * Create a new deck from cards
   * @param {Card[]} cards - Cards for the deck
   * @returns {DeckInstance} - New deck instance
   */
  create(cards) {},

  /**
   * Shuffle deck in place using Fisher-Yates
   * @param {DeckInstance} deck - Deck to shuffle
   * @returns {DeckInstance} - Shuffled deck (same reference)
   */
  shuffle(deck) {},

  /**
   * Draw a card from top of deck
   * @param {DeckInstance} deck - Deck to draw from
   * @returns {Card|null} - Drawn card or null if empty
   */
  draw(deck) {},

  /**
   * Check if deck is empty
   * @param {DeckInstance} deck - Deck to check
   * @returns {boolean} - True if no cards remain
   */
  isEmpty(deck) {},

  /**
   * Get remaining card count
   * @param {DeckInstance} deck - Deck to check
   * @returns {number} - Cards remaining
   */
  size(deck) {}
};
```

---

### 5. Player (`src/models/player.js`)

Player entity operations.

```javascript
/**
 * Player Module
 */
const Player = {
  /**
   * Create a new player
   * @param {string} name - Player name
   * @param {number} turnOrder - Position in turn order (1-based)
   * @returns {PlayerInstance} - New player
   */
  create(name, turnOrder) {},

  /**
   * Add card to player's hand
   * @param {PlayerInstance} player - Player
   * @param {Card} card - Card to add
   * @returns {void}
   */
  addToHand(player, card) {},

  /**
   * Remove card from player's hand
   * @param {PlayerInstance} player - Player
   * @param {string} cardId - Card ID to remove
   * @returns {Card|null} - Removed card or null
   */
  removeFromHand(player, cardId) {},

  /**
   * Get card from hand by ID
   * @param {PlayerInstance} player - Player
   * @param {string} cardId - Card ID
   * @returns {Card|null} - Card or null
   */
  getCard(player, cardId) {},

  /**
   * Check if player has any cards
   * @param {PlayerInstance} player - Player
   * @returns {boolean} - True if hand not empty
   */
  hasCards(player) {},

  /**
   * Apply stat modification
   * @param {PlayerInstance} player - Player
   * @param {string} stat - Stat name
   * @param {number} delta - Change amount (can be negative)
   * @returns {number} - New stat value
   */
  modifyStat(player, stat, delta) {}
};
```

---

## Event System Contract

For UI updates and extensibility, the engine emits events.

```javascript
/**
 * @typedef {'gameStart'|'turnStart'|'cardPlayed'|'effectApplied'|'turnEnd'|'roundEnd'|'gameEnd'} GameEventType
 */

/**
 * @typedef {Object} GameEvent
 * @property {GameEventType} type - Event type
 * @property {number} timestamp - When event occurred
 * @property {Object} payload - Event-specific data
 */

/**
 * Event Emitter Contract
 */
const GameEvents = {
  /**
   * Subscribe to game events
   * @param {GameEventType} eventType - Event to listen for
   * @param {function(GameEvent): void} handler - Event handler
   * @returns {function(): void} - Unsubscribe function
   */
  on(eventType, handler) {},

  /**
   * Emit a game event
   * @param {GameEventType} type - Event type
   * @param {Object} payload - Event data
   * @returns {void}
   */
  emit(type, payload) {},

  /**
   * Remove all listeners for an event type
   * @param {GameEventType} eventType - Event type
   * @returns {void}
   */
  off(eventType) {}
};
```

---

## UI Component Contracts

### GameBoard (`src/ui/game-board.js`)

```javascript
/**
 * Game Board UI Component
 */
const GameBoard = {
  /**
   * Initialize game board in container
   * @param {HTMLElement} container - DOM container
   * @param {GameSession} session - Initial game state
   * @returns {void}
   */
  init(container, session) {},

  /**
   * Update board with new game state
   * @param {GameSession} session - Updated game state
   * @returns {void}
   */
  render(session) {},

  /**
   * Set callback for card selection
   * @param {function(string): void} callback - Called with card ID
   * @returns {void}
   */
  onCardSelect(callback) {},

  /**
   * Set callback for target selection
   * @param {function(string): void} callback - Called with player ID
   * @returns {void}
   */
  onTargetSelect(callback) {},

  /**
   * Highlight valid targets for a card
   * @param {Card} card - Card being played
   * @param {Player[]} validTargets - Players that can be targeted
   * @returns {void}
   */
  showTargetSelection(card, validTargets) {},

  /**
   * Clear target selection UI
   * @returns {void}
   */
  clearTargetSelection() {}
};
```

---

## Test Contract Examples

Each module must have corresponding tests verifying the contract.

```javascript
// Example: game-engine.test.js
describe('GameEngine', () => {
  describe('createGame', () => {
    it('should create game with 2-5 players');
    it('should throw if fewer than 2 players');
    it('should throw if more than 5 players');
    it('should distribute 8 cards to each player');
    it('should shuffle deck before distribution');
  });

  describe('playCard', () => {
    it('should remove card from player hand');
    it('should add card to discard pile');
    it('should apply card effect to target');
    it('should return error if not player turn');
    it('should return error if card not in hand');
  });
});
```
