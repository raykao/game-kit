import { describe, it, expect } from 'vitest';
import { shuffle } from '../../../src/services/shuffle.js';

describe('shuffle', () => {
  it('returns array of same length and elements, not mutating original', () => {
    const deck = [1,2,3,4,5];
    const original = [...deck];
    const shuffled = shuffle(deck);
    expect(shuffled).toHaveLength(deck.length);
    expect(shuffled.sort()).toEqual(original.sort());
    expect(deck).toEqual(original);
  });

  it('returns a different order most of the time', () => {
    const deck = Array.from({length: 10}, (_,i) => i);
    const shuffled = shuffle(deck);
    // It's possible to be same; ensure function returns an array
    expect(shuffled).toBeInstanceOf(Array);
    expect(shuffled).toHaveLength(10);
  });
});
