import { describe, expect, it } from 'vitest';
import { createDeck, shuffle } from './deck';
import { DIFFICULTIES } from './difficulties';
import type { Animal } from './types';

const animals: readonly Animal[] = Array.from({ length: 15 }, (_, index) => ({
  id: index + 1,
  name: `Animal ${index + 1}`,
  image: `/images/animal-${index + 1}.jpg`,
}));

describe('shuffle', () => {
  it('returns a new array with the same elements', () => {
    const input = [1, 2, 3, 4, 5];

    const result = shuffle(input);

    expect(result).not.toBe(input);
    expect(result).toHaveLength(input.length);
    expect([...result].sort()).toEqual([...input].sort());
  });
});

describe('createDeck', () => {
  it.each(['normal', 'dificil'] as const)(
    'creates one card per board cell for %s',
    (difficulty) => {
      const config = DIFFICULTIES[difficulty];

      expect(createDeck(animals, config)).toHaveLength(config.rows * config.columns);
    },
  );

  it('creates exactly two cards per selected animal', () => {
    const deck = createDeck(animals, DIFFICULTIES.normal);
    const occurrences = new Map<number, number>();

    for (const card of deck) {
      occurrences.set(card.animalId, (occurrences.get(card.animalId) ?? 0) + 1);
    }

    expect(occurrences.size).toBe(6);
    expect([...occurrences.values()].every((count) => count === 2)).toBe(true);
  });

  it('uses unique card ids', () => {
    const deck = createDeck(animals, DIFFICULTIES.dificil);

    expect(new Set(deck.map((card) => card.id)).size).toBe(deck.length);
  });

  it('throws when there are not enough animals', () => {
    const config = { label: 'Imposible', rows: 4, columns: 10 };

    expect(() => createDeck(animals, config)).toThrow(/No hay suficientes animales/);
  });

  it('throws when the board has an odd number of cells', () => {
    const config = { label: 'Impar', rows: 3, columns: 3 };

    expect(() => createDeck(animals, config)).toThrow(/número par de cartas/);
  });
});
