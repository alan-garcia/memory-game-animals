import type { Card, Difficulty } from './types';

export const MISMATCH_DELAY_MS = 900;

export interface GameState {
  readonly gameId: number;
  readonly difficulty: Difficulty | null;
  readonly cards: readonly Card[];
  readonly flippedCardIds: readonly string[];
  readonly matchedCardIds: readonly string[];
  readonly moves: number;
}

export const INITIAL_GAME_STATE: GameState = {
  gameId: 0,
  difficulty: null,
  cards: [],
  flippedCardIds: [],
  matchedCardIds: [],
  moves: 0,
};

export type GameAction =
  | { type: 'start'; difficulty: Difficulty; cards: readonly Card[] }
  | { type: 'flip'; cardId: string }
  | { type: 'hide-mismatched' }
  | { type: 'reset' };

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'start':
      return {
        gameId: state.gameId + 1,
        difficulty: action.difficulty,
        cards: action.cards,
        flippedCardIds: [],
        matchedCardIds: [],
        moves: 0,
      };

    case 'flip':
      return flipCard(state, action.cardId);

    case 'hide-mismatched':
      return state.flippedCardIds.length === 2
        ? { ...state, flippedCardIds: [] }
        : state;

    case 'reset':
      return INITIAL_GAME_STATE;
  }
}

function flipCard(state: GameState, cardId: string): GameState {
  const { cards, flippedCardIds, matchedCardIds } = state;

  const canFlip =
    flippedCardIds.length < 2 &&
    !flippedCardIds.includes(cardId) &&
    !matchedCardIds.includes(cardId);

  if (!canFlip || !cards.some((card) => card.id === cardId)) {
    return state;
  }

  const nextFlippedCardIds = [...flippedCardIds, cardId];

  if (nextFlippedCardIds.length === 1) {
    return { ...state, flippedCardIds: nextFlippedCardIds };
  }

  const [firstCardId, secondCardId] = nextFlippedCardIds;
  const firstCard = cards.find((card) => card.id === firstCardId);
  const secondCard = cards.find((card) => card.id === secondCardId);
  const isMatch =
    firstCard !== undefined &&
    secondCard !== undefined &&
    firstCard.animalId === secondCard.animalId;

  return {
    ...state,
    moves: state.moves + 1,
    flippedCardIds: isMatch ? [] : nextFlippedCardIds,
    matchedCardIds: isMatch
      ? [...matchedCardIds, firstCardId, secondCardId]
      : matchedCardIds,
  };
}

export function isGameComplete(state: GameState): boolean {
  return state.cards.length > 0 && state.matchedCardIds.length === state.cards.length;
}
