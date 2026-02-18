# Data Model: Turn-Based Card Game Engine

**Feature Branch**: `001-card-game-engine`  
**Date**: 2026-02-18

## Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐
│   GameSession   │       │      Card       │
├─────────────────┤       ├─────────────────┤
│ id              │       │ id              │
│ status          │       │ name            │
│ roundNumber     │       │ description     │
│ currentPlayer   │◄──────│ type            │
│ createdAt       │       │ effect          │
└────────┬────────┘       └─────────────────┘
         │ 1                       │
         │                         │ *
         │ has                     │
         │                         ▼
         │ 2-5             ┌─────────────────┐
         ▼                 │      Deck       │
┌─────────────────┐       ├─────────────────┤
│     Player      │       │ cards[]         │
├─────────────────┤       │ position        │
│ id              │       └─────────────────┘
│ name            │               │
│ hand[]          │◄──────────────┘ draw
│ stats           │
│ turnOrder       │       ┌─────────────────┐
└────────┬────────┘       │   DiscardPile   │
         │                ├─────────────────┤
         │ has *          │ cards[]         │
         ▼                └─────────────────┘
┌─────────────────┐
│     Effect      │
├─────────────────┤
│ id              │
│ type            │
│ stat            │
│ magnitude       │
│ duration        │
│ sourceCardId    │
└─────────────────┘
```

---

## Entities

### GameSession

Represents an active game instance containing all game state.

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `id` | string | ✓ | UUID format | Unique identifier for the game session |
| `status` | GameStatus | ✓ | Enum value | Current game status |
| `players` | Player[] | ✓ | 2-5 elements | Array of players in turn order |
| `deck` | Deck | ✓ | - | Remaining undrawn cards |
| `discardPile` | Card[] | ✓ | - | Cards that have been played |
| `currentPlayerIndex` | number | ✓ | 0 to players.length-1 | Index of current active player |
| `roundNumber` | number | ✓ | >= 1 | Current round number |
| `createdAt` | number | ✓ | Unix timestamp | When game was created |
| `updatedAt` | number | ✓ | Unix timestamp | Last state change |

**Derived Properties**:
- `currentPlayer`: `players[currentPlayerIndex]`
- `playerCount`: `players.length`
- `isGameOver`: computed based on win conditions (future spec)

**State Transitions**:
```
SETUP → PLAYING → GAME_OVER
         ↑___↓
      (turn cycle)
```

---

### Player

Represents a participant in the game.

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `id` | string | ✓ | UUID format | Unique identifier |
| `name` | string | ✓ | 1-20 chars, non-empty | Display name |
| `hand` | Card[] | ✓ | 0-8 cards (at start) | Cards in player's hand |
| `stats` | PlayerStats | ✓ | - | Player's resource/stat values |
| `turnOrder` | number | ✓ | 1 to playerCount | Position in turn order |
| `isActive` | boolean | ✓ | - | Whether player is still in game |

**PlayerStats** (extensible for future specs):
| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `health` | number | 20 | Player's health points |
| `attack` | number | 0 | Base attack modifier |
| `defense` | number | 0 | Base defense modifier |

**Validation Rules**:
- Stats cannot go below 0 (FR-011 scenario 3)
- Hand size starts at 8, decreases as cards are played
- Player remains in game even with 0 cards (FR-007a)

---

### Card

Represents a playable game element.

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `id` | string | ✓ | Unique, format: `TYPE-NNN` | Unique card identifier |
| `name` | string | ✓ | 1-50 chars | Display name |
| `description` | string | ✓ | 1-200 chars | Effect description |
| `type` | CardType | ✓ | Enum value | Card category |
| `effect` | CardEffect | ✓ | - | Effect configuration |

**CardType Enum**:
```javascript
const CardType = {
  OFFENSIVE: 'offensive',  // Reduces target's stats/resources
  DEFENSIVE: 'defensive',  // Protects player's stats/resources
  BUFF: 'buff',            // Persistent positive effect
  DEBUFF: 'debuff'         // Persistent negative effect
};
```

**CardEffect**:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `stat` | string | ✓ | Valid stat name | Which stat to affect |
| `magnitude` | number | ✓ | Non-zero integer | Effect strength (+ or -) |
| `duration` | number | ✗ | >= 1 or Infinity | Turns until expiration (default: Infinity/permanent) |
| `targetType` | TargetType | ✓ | Enum value | Who can be targeted |

**TargetType Enum**:
```javascript
const TargetType = {
  SELF: 'self',        // Only the playing player
  OPPONENT: 'opponent', // Any other player
  ANY: 'any'           // Any player including self (FR-011)
};
```

---

### Deck

Represents the shuffled collection of undrawn cards.

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `cards` | Card[] | ✓ | - | Remaining cards in order |
| `position` | number | ✓ | >= 0 | Current draw position |

**Operations**:
- `shuffle()`: Fisher-Yates shuffle
- `draw()`: Remove and return top card (or null if empty)
- `isEmpty()`: Check if deck exhausted (FR-005a)
- `size()`: Current card count

**Invariants**:
- Once exhausted, deck stays empty (no reshuffle per clarification)
- Cards are drawn from index 0 (top of deck)

---

### DiscardPile

Represents cards that have been played.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `cards` | Card[] | ✓ | Played cards in order |

**Operations**:
- `add(card)`: Add card to discard pile (FR-016)
- `getAll()`: Return all discarded cards
- `size()`: Current discard count

---

### Effect

Represents an active buff or debuff on a player.

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `id` | string | ✓ | UUID format | Unique effect instance ID |
| `type` | EffectType | ✓ | 'buff' or 'debuff' | Effect category |
| `stat` | string | ✓ | Valid stat name | Which stat is affected |
| `magnitude` | number | ✓ | Non-zero integer | Change amount |
| `duration` | number | ✓ | >= 1 or Infinity | Remaining turns |
| `sourceCardId` | string | ✓ | Valid card ID | Card that created this effect |
| `sourcePlayerId` | string | ✓ | Valid player ID | Player who played the card |

**EffectType Enum**:
```javascript
const EffectType = {
  BUFF: 'buff',   // Positive effect (magnitude typically positive)
  DEBUFF: 'debuff' // Negative effect (magnitude typically negative)
};
```

**Lifecycle**:
1. Created when buff/debuff card is played
2. `tick()` called at start of affected player's turn (FR-015b)
3. Removed when `duration` reaches 0 or explicitly removed by another effect

**Stacking Rules** (FR-013a):
- Multiple effects on the same stat stack additively
- Example: Effect(attack, +2) + Effect(attack, +3) = +5 attack total

---

## State Transitions

### Game Flow State Machine

```
┌─────────┐
│  SETUP  │ ← Initial state
└────┬────┘
     │ All players joined, deck shuffled, cards dealt
     ▼
┌──────────────────┐
│ WAITING_FOR_PLAY │ ◄───────────────────────┐
└────────┬─────────┘                         │
         │ Player selects card               │
         ▼                                   │
┌──────────────────┐                         │
│RESOLVING_EFFECT  │                         │
└────────┬─────────┘                         │
         │ Effect applied, card discarded    │
         ▼                                   │
┌──────────────────┐                         │
│    TURN_END      │─────────────────────────┘
└────────┬─────────┘  Next player's turn
         │
         │ Game end condition met (future spec)
         ▼
┌──────────────────┐
│    GAME_OVER     │
└──────────────────┘
```

### Turn Structure

1. **Start of Turn**: Tick effects for current player (decrement durations, remove expired)
2. **Card Play Phase**: Player selects one card (or skips if hand empty)
3. **Effect Resolution**: Apply card effect to target
4. **End of Turn**: Move card to discard, advance to next player
5. **Round Check**: If all players have played, increment round number

---

## Validation Rules Summary

| Rule | Entities | Description |
|------|----------|-------------|
| Player count | GameSession | Must have 2-5 players (FR-001) |
| Starting hand | Player | Each player receives exactly 8 cards (FR-004) |
| Cards per turn | GameSession | Exactly 1 card per turn (FR-007) |
| Stat floor | Player | Stats cannot go below 0 |
| Effect stacking | Effect | Same-stat effects stack additively (FR-013a) |
| Target validation | Card | Offensive cards can target any player (FR-011) |
| Empty hand | Player | Skip play phase but remain in game (FR-007a) |
| Empty deck | Deck | No draws, play continues with remaining hands (FR-005a) |

---

## Serialization Schema (for LocalStorage)

```javascript
{
  "version": 1,
  "timestamp": 1708300800000,
  "data": {
    "id": "uuid",
    "status": "playing",
    "players": [
      {
        "id": "uuid",
        "name": "Player 1",
        "hand": [{ "id": "atk-001", ... }],
        "stats": { "health": 20, "attack": 0, "defense": 0 },
        "effects": [{ "id": "uuid", "type": "buff", ... }],
        "turnOrder": 1,
        "isActive": true
      }
    ],
    "deck": {
      "cards": [...],
      "position": 0
    },
    "discardPile": {
      "cards": [...]
    },
    "currentPlayerIndex": 0,
    "roundNumber": 1,
    "createdAt": 1708300800000,
    "updatedAt": 1708300900000
  }
}
```
