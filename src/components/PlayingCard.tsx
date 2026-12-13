import type { Card } from '../game/types';

interface PlayingCardProps {
  readonly card: Card;
  readonly isRevealed: boolean;
  readonly isMatched: boolean;
  readonly onFlip: (cardId: string) => void;
}

export function PlayingCard({ card, isRevealed, isMatched, onFlip }: PlayingCardProps) {
  const className = [
    'playing-card',
    isRevealed && 'playing-card--revealed',
    isMatched && 'playing-card--matched',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={className}
      onClick={() => onFlip(card.id)}
      disabled={isMatched}
      aria-label={isRevealed ? card.name : 'Carta oculta'}
      aria-pressed={isRevealed}
    >
      <span className="playing-card__inner">
        <span className="playing-card__face playing-card__face--back" aria-hidden="true" />
        <span className="playing-card__face playing-card__face--front">
          <img src={card.image} alt="" draggable={false} />
        </span>
      </span>
    </button>
  );
}
