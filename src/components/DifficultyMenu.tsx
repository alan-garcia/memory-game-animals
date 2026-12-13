import { DIFFICULTIES, DIFFICULTY_ORDER } from '../game/difficulties';
import type { Difficulty } from '../game/types';

interface DifficultyMenuProps {
  readonly onSelect: (difficulty: Difficulty) => void;
}

export function DifficultyMenu({ onSelect }: DifficultyMenuProps) {
  return (
    <section className="difficulty-menu" aria-labelledby="difficulty-menu-title">
      <p id="difficulty-menu-title">Selecciona el nivel de dificultad:</p>

      <div className="difficulty-menu__options">
        {DIFFICULTY_ORDER.map((difficulty) => (
          <button
            key={difficulty}
            type="button"
            className={`difficulty-menu__button difficulty-menu__button--${difficulty}`}
            onClick={() => onSelect(difficulty)}
          >
            {DIFFICULTIES[difficulty].label}
          </button>
        ))}
      </div>
    </section>
  );
}
