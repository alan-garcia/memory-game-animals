import { getPairCount } from './difficulties';
import type { Animal, Card, DifficultyConfig } from './types';

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export function createDeck(animals: readonly Animal[], config: DifficultyConfig): Card[] {
  const pairCount = getPairCount(config);

  if (pairCount > animals.length) {
    throw new Error(
      `No hay suficientes animales para ${pairCount} parejas (disponibles: ${animals.length}).`,
    );
  }

  const selectedAnimals = shuffle(animals).slice(0, pairCount);
  const cards = selectedAnimals.flatMap((animal) => [
    { id: `${animal.id}-a`, animalId: animal.id, name: animal.name, image: animal.image },
    { id: `${animal.id}-b`, animalId: animal.id, name: animal.name, image: animal.image },
  ]);

  return shuffle(cards);
}
