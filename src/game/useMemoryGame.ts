import { useCallback, useEffect, useReducer } from 'react';
import { ANIMALS } from './animals';
import { createDeck } from './deck';
import { DIFFICULTIES } from './difficulties';
import {
  MISMATCH_DELAY_MS,
  gameReducer,
  INITIAL_GAME_STATE,
  isGameComplete,
} from './gameReducer';
import type { Difficulty } from './types';

export function useMemoryGame() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_GAME_STATE);

  useEffect(() => {
    if (state.flippedCardIds.length !== 2) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      dispatch({ type: 'hide-mismatched' });
    }, MISMATCH_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [state.flippedCardIds]);

  const startGame = useCallback((difficulty: Difficulty) => {
    dispatch({
      type: 'start',
      difficulty,
      cards: createDeck(ANIMALS, DIFFICULTIES[difficulty]),
    });
  }, []);

  const flipCard = useCallback((cardId: string) => {
    dispatch({ type: 'flip', cardId });
  }, []);

  const restartGame = useCallback(() => {
    if (state.difficulty === null) {
      return;
    }

    dispatch({
      type: 'start',
      difficulty: state.difficulty,
      cards: createDeck(ANIMALS, DIFFICULTIES[state.difficulty]),
    });
  }, [state.difficulty]);

  const resetGame = useCallback(() => {
    dispatch({ type: 'reset' });
  }, []);

  return {
    ...state,
    isComplete: isGameComplete(state),
    startGame,
    flipCard,
    restartGame,
    resetGame,
  };
}
