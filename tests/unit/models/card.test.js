import { describe, it, expect } from 'vitest';
import { createCard, CardType, TargetType } from '../../../src/models/card.js';

describe('Card model', () => {
  it('createCard returns expected shape and defaults', () => {
    const card = createCard({
      id: 'atk-001',
      name: 'Quick Strike',
      description: 'Deal 3 damage',
      type: CardType.OFFENSIVE,
      effect: { stat: 'health', magnitude: -3, targetType: TargetType.ANY }
    });

    expect(card).toHaveProperty('id', 'atk-001');
    expect(card).toHaveProperty('name', 'Quick Strike');
    expect(card).toHaveProperty('type', CardType.OFFENSIVE);
    expect(card.effect).toHaveProperty('stat', 'health');
    expect(card.effect).toHaveProperty('magnitude', -3);
    // duration default should be Infinity (permanent)
    expect(card.effect.duration).toBe(Infinity);
    expect(card.effect).toHaveProperty('targetType', TargetType.ANY);
  });
});
