import type { Difficulty, DifficultyConfig } from './types';

export const DIFFICULTIES: Record<Difficulty, DifficultyConfig> = {
  normal: { label: 'Normal', rows: 3, columns: 4 },
  dificil: { label: 'Difícil', rows: 5, columns: 6 },
};

export const DIFFICULTY_ORDER: readonly Difficulty[] = ['normal', 'dificil'];

export function getCardCount({ rows, columns }: DifficultyConfig): number {
  return rows * columns;
}

export function getPairCount(config: DifficultyConfig): number {
  const cardCount = getCardCount(config);

  if (cardCount % 2 !== 0) {
    throw new Error(`La dificultad debe tener un número par de cartas (recibido: ${cardCount}).`);
  }

  return cardCount / 2;
}
