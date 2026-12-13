import type { CSSProperties } from 'react';
import { DIFFICULTIES } from '../game/difficulties';
import type { Card, Difficulty } from '../game/types';
import { PlayingCard } from './PlayingCard';

interface GameBoardProps {
  readonly gameId: number;
  readonly difficulty: Difficulty;
  readonly cards: readonly Card[];
  readonly flippedCardIds: readonly string[];
  readonly matchedCardIds: readonly string[];
  readonly moves: number;
  readonly isComplete: boolean;
  readonly onFlip: (cardId: string) => void;
  readonly onRestart: () => void;
  readonly onBackToMenu: () => void;
}

export function GameBoard({
  gameId,
  difficulty,
  cards,
  flippedCardIds,
  matchedCardIds,
  moves,
  isComplete,
  onFlip,
  onRestart,
  onBackToMenu,
}: GameBoardProps) {
  const { label, columns } = DIFFICULTIES[difficulty];
  const boardStyle: CSSProperties = {
    gridTemplateColumns: `repeat(${columns}, minmax(0, 140px))`,
  };

  return (
    <section className="game" aria-label={`Partida en dificultad ${label}`}>
      <p className="game__moves" aria-live="polite">
        {moves} {moves === 1 ? 'movimiento' : 'movimientos'}
      </p>

      <p className="game__result" role="status" aria-live="polite">
        {isComplete ? `¡Partida finalizada en ${moves} movimientos!` : ''}
      </p>

      <div className="game__board" style={boardStyle} role="group" aria-label="Tablero de cartas">
        {cards.map((card) => {
          const isMatched = matchedCardIds.includes(card.id);

          return (
            <PlayingCard
              key={`${gameId}-${card.id}`}
              card={card}
              isRevealed={isMatched || flippedCardIds.includes(card.id)}
              isMatched={isMatched}
              onFlip={onFlip}
            />
          );
        })}
      </div>

      <div className="game__actions">
        <button type="button" className="game__restart-button" onClick={onRestart}>
          Reiniciar partida
        </button>

        <button type="button" className="game__back-button" onClick={onBackToMenu}>
          Volver al menú
        </button>
      </div>
    </section>
  );
}
