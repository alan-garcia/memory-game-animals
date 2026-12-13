import { describe, expect, it } from 'vitest';
import {
  INITIAL_GAME_STATE,
  gameReducer,
  isGameComplete,
  type GameState,
} from './gameReducer';
import type { Card } from './types';

const cards: readonly Card[] = [
  { id: '1-a', animalId: 1, name: 'León', image: '/images/leon.jpg' },
  { id: '1-b', animalId: 1, name: 'León', image: '/images/leon.jpg' },
  { id: '2-a', animalId: 2, name: 'Vaca', image: '/images/vaca.jpg' },
  { id: '2-b', animalId: 2, name: 'Vaca', image: '/images/vaca.jpg' },
];

const startedState = gameReducer(INITIAL_GAME_STATE, {
  type: 'start',
  difficulty: 'normal',
  cards,
});

const flip = (state: GameState, cardId: string) =>
  gameReducer(state, { type: 'flip', cardId });

describe('gameReducer', () => {
  it('starts a new game using the provided deck', () => {
    expect(startedState).toMatchObject({
      gameId: 1,
      difficulty: 'normal',
      cards,
      flippedCardIds: [],
      matchedCardIds: [],
      moves: 0,
    });
  });

  it('increments the game id on every start', () => {
    const restartedState = gameReducer(startedState, {
      type: 'start',
      difficulty: 'normal',
      cards,
    });

    expect(restartedState.gameId).toBe(startedState.gameId + 1);
    expect(restartedState.difficulty).toBe('normal');
    expect(restartedState.moves).toBe(0);
  });

  it('reveals a card when it is flipped', () => {
    const state = flip(startedState, '1-a');

    expect(state.flippedCardIds).toEqual(['1-a']);
    expect(state.moves).toBe(0);
  });

  it('ignores unknown cards and repeated flips', () => {
    const withFirstCardFlipped = flip(startedState, '1-a');

    expect(flip(withFirstCardFlipped, '1-a')).toBe(withFirstCardFlipped);
    expect(flip(startedState, 'unknown')).toBe(startedState);
  });

  it('marks a matching pair and counts the move', () => {
    const state = flip(flip(startedState, '1-a'), '1-b');

    expect(state).toMatchObject({
      flippedCardIds: [],
      matchedCardIds: ['1-a', '1-b'],
      moves: 1,
    });
  });

  it('keeps a mismatched pair revealed until it is hidden', () => {
    const state = flip(flip(startedState, '1-a'), '2-a');

    expect(state).toMatchObject({
      flippedCardIds: ['1-a', '2-a'],
      matchedCardIds: [],
      moves: 1,
    });

    const hiddenState = gameReducer(state, { type: 'hide-mismatched' });
    expect(hiddenState.flippedCardIds).toEqual([]);
    expect(hiddenState.matchedCardIds).toEqual([]);
  });

  it('ignores a third card while two are revealed', () => {
    const withTwoCardsFlipped = flip(flip(startedState, '1-a'), '2-a');

    expect(flip(withTwoCardsFlipped, '2-b')).toBe(withTwoCardsFlipped);
  });

  it('does not allow flipping an already matched card', () => {
    const withMatchingPair = flip(flip(startedState, '1-a'), '1-b');

    expect(flip(withMatchingPair, '1-a')).toBe(withMatchingPair);
  });

  it('resets to the initial state', () => {
    expect(gameReducer(startedState, { type: 'reset' })).toEqual(INITIAL_GAME_STATE);
  });
});

describe('isGameComplete', () => {
  it('is false while cards remain hidden', () => {
    expect(isGameComplete(startedState)).toBe(false);
    expect(isGameComplete(INITIAL_GAME_STATE)).toBe(false);
  });

  it('is true when every card has been matched', () => {
    const state: GameState = {
      ...startedState,
      matchedCardIds: cards.map((card) => card.id),
    };

    expect(isGameComplete(state)).toBe(true);
  });
});
