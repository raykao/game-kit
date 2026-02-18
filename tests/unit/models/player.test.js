import { describe, it, expect, beforeEach } from 'vitest';
import * as Player from '../../../src/models/player.js';

let player;
beforeEach(() => {
  player = Player.create('Alice', 1);
});

describe('Player model', () => {
  it('creates player with default stats and empty hand', () => {
    expect(player).toHaveProperty('name', 'Alice');
    expect(player.stats).toHaveProperty('health', 20);
    expect(player.stats).toHaveProperty('attack', 0);
    expect(player.hand).toBeInstanceOf(Array);
    expect(player.hand.length).toBe(0);
  });

  it('addToHand and removeFromHand behave correctly', () => {
    const card = { id: 'c1', name: 'Test' };
    Player.addToHand(player, card);
    expect(player.hand.length).toBe(1);
    const removed = Player.removeFromHand(player, 'c1');
    expect(removed).toEqual(card);
    expect(player.hand.length).toBe(0);
  });

  it('hasCards returns correct boolean', () => {
    expect(Player.hasCards(player)).toBe(false);
    Player.addToHand(player, { id: 'c2' });
    expect(Player.hasCards(player)).toBe(true);
  });

  it('modifyStat enforces floor (min 0)', () => {
    const newHealth = Player.modifyStat(player, 'health', -100);
    expect(newHealth).toBe(0);
    const newAttack = Player.modifyStat(player, 'attack', 3);
    expect(newAttack).toBe(3);
  });
});
