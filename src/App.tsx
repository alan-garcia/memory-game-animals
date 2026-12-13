import './App.css';
import { DifficultyMenu } from './components/DifficultyMenu';
import { GameBoard } from './components/GameBoard';
import { useMemoryGame } from './game/useMemoryGame';

function App() {
  const {
    gameId,
    difficulty,
    cards,
    flippedCardIds,
    matchedCardIds,
    moves,
    isComplete,
    startGame,
    flipCard,
    restartGame,
    resetGame,
  } = useMemoryGame();

  return (
    <main className="app">
      <h1 className="app__title">Juego de parejas de animales</h1>

      {difficulty === null ? (
        <DifficultyMenu onSelect={startGame} />
      ) : (
        <GameBoard
          gameId={gameId}
          difficulty={difficulty}
          cards={cards}
          flippedCardIds={flippedCardIds}
          matchedCardIds={matchedCardIds}
          moves={moves}
          isComplete={isComplete}
          onFlip={flipCard}
          onRestart={restartGame}
          onBackToMenu={resetGame}
        />
      )}
    </main>
  );
}

export default App;
