// Player model utilities
export function create(name, turnOrder) {
  return {
    id: `player-${turnOrder}-${Date.now()}`,
    name,
    hand: [],
    stats: {
      health: 20,
      attack: 0,
      defense: 0
    },
    turnOrder,
    isActive: true
  };
}

export function addToHand(player, card) {
  player.hand.push(card);
}

export function removeFromHand(player, cardId) {
  const idx = player.hand.findIndex(c => c.id === cardId);
  if (idx === -1) return null;
  const [removed] = player.hand.splice(idx, 1);
  return removed;
}

export function getCard(player, cardId) {
  return player.hand.find(c => c.id === cardId) || null;
}

export function hasCards(player) {
  return player.hand.length > 0;
}

export function modifyStat(player, stat, delta) {
  if (!Object.prototype.hasOwnProperty.call(player.stats, stat)) {
    player.stats[stat] = 0;
  }
  player.stats[stat] += delta;
  if (player.stats[stat] < 0) player.stats[stat] = 0;
  return player.stats[stat];
}
