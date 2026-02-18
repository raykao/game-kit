# Feature Specification: Turn-Based Card Game Engine

**Feature Branch**: `001-card-game-engine`  
**Created**: February 18, 2026  
**Status**: Draft  
**Input**: User description: "Turn-based card game engine with strategic card mechanics for up to 5 players"

## Overview

This specification defines the core game mechanics engine for a turn-based strategic card game. The engine establishes the foundational rules for game setup, turn structure, and card effect categories that will serve as the basis for future expansions, additional cards, stats, and resources.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Game Setup and Card Distribution (Priority: P1)

As a player joining a new game, I want the game to automatically shuffle the deck and distribute 8 starting cards to each player in a fair, round-robin manner so that all players begin with an equal and randomized hand.

**Why this priority**: This is the foundational mechanic that must work before any gameplay can occur. Without proper game initialization, no other features are usable.

**Independent Test**: Can be fully tested by starting a new game with 2-5 players and verifying each player receives exactly 8 cards drawn one at a time in sequential order.

**Acceptance Scenarios**:

1. **Given** 3 players ready to start a game, **When** the game is initialized, **Then** the deck is randomly shuffled and each player receives 8 cards, with cards distributed one at a time to each player in turn order (Player 1, Player 2, Player 3, repeat).
2. **Given** 5 players ready to start a game, **When** the game is initialized, **Then** a total of 40 cards are removed from the deck (8 per player) and each player's hand contains exactly 8 cards.
3. **Given** a shuffled deck, **When** the same game is started multiple times, **Then** the card distribution varies due to randomization.

---

### User Story 2 - Turn-Based Card Play (Priority: P1)

As a player during my turn, I want to strategically select and play exactly one card from my hand at the beginning of my turn so that I can influence the game state through my chosen action.

**Why this priority**: This is the core gameplay loop that enables strategic decision-making. Without turn-based card play, there is no game.

**Independent Test**: Can be fully tested by having players take turns and verifying that each player can only play one card per turn and turns proceed in the correct order.

**Acceptance Scenarios**:

1. **Given** it is Player 1's turn and they have cards in hand, **When** Player 1 selects a card to play, **Then** the card is removed from their hand and its effect is applied.
2. **Given** Player 1 has completed their turn, **When** the turn ends, **Then** play proceeds to Player 2 (or the next active player in sequence).
3. **Given** all 5 players have taken their turn, **When** Player 5 completes their turn, **Then** the round ends and a new round begins with Player 1.
4. **Given** it is a player's turn, **When** they attempt to play more than one card, **Then** the system prevents this action and only the first card is played.

---

### User Story 3 - Offensive Card Effects (Priority: P2)

As a player, I want to play offensive cards that attack another player's stats or resources so that I can gain a strategic advantage by weakening my opponents.

**Why this priority**: Offensive cards create competitive tension and give players tools to interact with opponents, which is essential for strategic gameplay.

**Independent Test**: Can be fully tested by playing an offensive card targeting another player and verifying the target's stats or resources are reduced accordingly.

**Acceptance Scenarios**:

1. **Given** a player has an offensive card in hand, **When** they play the card and select a target player, **Then** the target player's designated stats or resources are reduced by the card's specified amount.
2. **Given** an offensive card is played, **When** the effect resolves, **Then** the attacking player's hand size is reduced by one and the card is moved to the discard pile.
3. **Given** a target player's resource is already at zero, **When** an offensive card targets that resource, **Then** the resource remains at zero (no negative values).

---

### User Story 4 - Defensive Card Effects (Priority: P2)

As a player, I want to play defensive cards that protect my stats or resources so that I can mitigate incoming attacks and preserve my position.

**Why this priority**: Defensive cards provide counterplay to offensive strategies and add depth to tactical decisions, balancing the game.

**Independent Test**: Can be fully tested by playing a defensive card and verifying protection is applied when attacked.

**Acceptance Scenarios**:

1. **Given** a player plays a defensive card, **When** the card resolves, **Then** the specified protection is applied to the player's stats or resources.
2. **Given** a player has active defensive protection and is targeted by an offensive card, **When** the attack resolves, **Then** the damage is reduced or negated according to the defensive card's effect.
3. **Given** a defensive effect has a limited duration or uses, **When** the limit is reached, **Then** the defensive effect is removed.

---

### User Story 5 - Buff Card Effects (Priority: P3)

As a player, I want to play buff cards that provide ongoing positive enhancements to my stats or resources so that I can build lasting advantages over time.

**Why this priority**: Buffs add strategic depth by enabling long-term planning, but are secondary to the core attack/defend mechanics.

**Independent Test**: Can be fully tested by playing a buff card and verifying the enhancement persists across multiple turns until removed.

**Acceptance Scenarios**:

1. **Given** a player plays a buff card, **When** the card resolves, **Then** a persistent positive effect is applied to the player.
2. **Given** a player has an active buff, **When** subsequent turns occur, **Then** the buff effect continues to apply until removed or expired.
3. **Given** a buff is removed by another card or game mechanic, **When** the removal occurs, **Then** the player no longer receives the buff's benefit.

---

### User Story 6 - Debuff Card Effects (Priority: P3)

As a player, I want to play debuff cards that inflict ongoing negative effects on myself or opponents so that I can employ risk-reward strategies or weaken opponents over time.

**Why this priority**: Debuffs provide additional tactical options and create interesting trade-offs, enhancing strategic complexity.

**Independent Test**: Can be fully tested by playing a debuff card and verifying the negative effect persists across turns until removed.

**Acceptance Scenarios**:

1. **Given** a player plays a debuff card, **When** the card resolves, **Then** a persistent negative effect is applied to the target.
2. **Given** a target has an active debuff, **When** subsequent turns occur, **Then** the debuff effect continues to apply until removed or expired.
3. **Given** a debuff is removed by another card or game mechanic, **When** the removal occurs, **Then** the target no longer suffers the debuff's penalty.

---

### Edge Cases

- What happens when a player runs out of cards in hand? (Decision: Player skips card play phase but remains in game)
- What happens when the draw deck is exhausted? (Decision: Game continues with no draws - players play only remaining hand)
- How does the system handle fewer than 5 players? (Assumption: Turn order adapts to the number of active players, e.g., 3 players means turns cycle through players 1-3)
- What happens if a player disconnects or leaves mid-game? (Assumption: Their turn is skipped and they are removed from the active player rotation)
- What happens when conflicting effects apply simultaneously? (Assumption: Effects resolve in the order they were played, with newer effects taking precedence where applicable)

## Requirements *(mandatory)*

### Functional Requirements

#### Game Setup
- **FR-001**: System MUST support 2 to 5 players per game session
- **FR-002**: System MUST randomly shuffle the card deck before each game begins
- **FR-003**: System MUST distribute starting cards one at a time to each player in sequential order (Player 1, Player 2, ..., Player N, repeat)
- **FR-004**: System MUST ensure each player receives exactly 8 starting cards
- **FR-005**: System MUST track the remaining deck after initial distribution
- **FR-005a**: When the draw deck is exhausted, the game continues with no draws; players play only their remaining hand cards

#### Turn Structure
- **FR-006**: System MUST enforce turn order starting with Player 1 and proceeding sequentially to the last player
- **FR-007**: System MUST allow exactly one card to be played per player per turn
- **FR-007a**: When a player has no cards in hand, they skip the card play phase but remain in the game and complete their turn
- **FR-008**: System MUST advance to the next player after a turn is completed
- **FR-009**: System MUST cycle back to Player 1 after all players have taken their turns in a round
- **FR-010**: System MUST track the current active player at all times

#### Card Mechanics
- **FR-011**: System MUST support offensive card type that reduces target player's stats or resources (target can be any player including self)
- **FR-012**: System MUST support defensive card type that protects player's stats or resources
- **FR-013**: System MUST support buff card type that applies persistent positive effects to a player
- **FR-013a**: System MUST use additive stacking when multiple effects of the same type are active (e.g., +2 attack + +3 attack = +5 attack)
- **FR-014**: System MUST support debuff card type that applies persistent negative effects to a player
- **FR-015**: System MUST allow buffs and debuffs to be removed by other cards or game mechanics
- **FR-015a**: System MUST treat buffs and debuffs as permanent by default unless the card specifies a turn-count duration
- **FR-015b**: System MUST decrement turn-based effect durations at the start of each affected player's turn and remove expired effects
- **FR-016**: System MUST move played cards to a discard pile after resolution

#### Card Attributes
- **FR-017**: Each card MUST have a defined type (offensive, defensive, buff, or debuff)
- **FR-018**: Each card MUST have specialized stats defining its effect magnitude and target
- **FR-019**: System MUST validate card effects are applied according to the card's defined stats

#### Game State
- **FR-020**: System MUST maintain the state of each player's hand throughout the game
- **FR-021**: System MUST track all active buffs and debuffs on each player
- **FR-022**: System MUST persist game state to allow continuation after interruptions

### Key Entities

- **Game Session**: Represents an active game instance; contains players, deck, discard pile, turn order, and round number
- **Player**: Represents a participant in the game; has a hand of cards, stats, resources, active buffs, and active debuffs
- **Card**: Represents a playable game element; has a type (offensive/defensive/buff/debuff), effect stats, name, and description
- **Deck**: Represents the shuffled collection of undrawn cards; supports drawing and reshuffling operations
- **Discard Pile**: Represents cards that have been played; may be reshuffled into the deck when needed
- **Effect**: Represents an active buff or debuff on a player; has duration (permanent by default, or turn-count if specified), magnitude, and trigger conditions

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Players can complete game setup (shuffle and distribute 8 cards each) in under 10 seconds for any player count (2-5)
- **SC-002**: Players can select and play a card within their turn without experiencing delays or incorrect state transitions
- **SC-003**: The turn order correctly cycles through all players in sequence and returns to Player 1 after each round completes
- **SC-004**: 100% of card effects apply correctly according to their defined type and stats
- **SC-005**: Active buffs and debuffs persist across turns until explicitly removed or expired
- **SC-006**: Game state can be saved and resumed with no loss of player hands, active effects, or turn position
- **SC-007**: The engine supports extensibility, allowing new card types, stats, or resources to be added without modifying core turn mechanics

## Clarifications

### Session 2026-02-18

- Q: How should buff and debuff duration work? → A: Hybrid - effects are permanent by default unless card-specific details specify a turn-count duration
- Q: Who can offensive cards target? → A: Any player including self (enables risk-reward self-damage strategies)
- Q: Can multiple effects of the same type stack? → A: Additive stacking - effects combine (e.g., +2 attack + +3 attack = +5 attack)
- Q: What happens when the draw deck is exhausted? → A: Game continues with no draws - players play only remaining hand
- Q: What happens when a player runs out of cards in hand? → A: Player skips card play phase but remains in game

## Assumptions

- The game does not require real-time player interaction; it is fully turn-based
- All players have equal access to the same pool of cards at game start
- Cards have no cost to play beyond using the player's single card action per turn
- Stats and resources will be defined in a future specification; this engine establishes the framework for their existence
- The initial card deck composition and specific card designs will be defined in future feature specifications
- No win condition is specified in this engine; victory conditions will be defined in a future specification
