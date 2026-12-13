export type Difficulty = 'normal' | 'dificil';

export interface Animal {
  readonly id: number;
  readonly name: string;
  readonly image: string;
}

export interface Card {
  readonly id: string;
  readonly animalId: number;
  readonly name: string;
  readonly image: string;
}

export interface DifficultyConfig {
  readonly label: string;
  readonly rows: number;
  readonly columns: number;
}
