import React, { memo,useState,useEffect} from "react";
import { levels, useGameLogic } from "../hooks/useGameLogic";
import Leaderboard from "../hooks/Leaderboard";
import "./GameScreen.css"
interface GameScreenProps {
  onBack: () => void;
}

// Memoized button to prevent unnecessary re-renders
const LetterButton = memo(function LetterButton({ letter, onClick }: { letter: string; onClick: () => void }) {
  return (
    <button className="letter-btn" onClick={onClick}>
      {letter}
    </button>
  );
});


// Memoized tile
const Tile = memo(function Tile({ revealed }: { revealed: boolean }) {
  return <div className={`tile ${revealed ? "revealed" : ""}`} />;
});

// Memoized word blank
const WordBlank = memo(function WordBlank({ letter }: { letter: string }) {
  return <span className="blank">{letter || <span className="blink">_</span>}</span>;
});

export default function GameScreen({ onBack }: GameScreenProps) {
  const [username, setUsername] = useState<string | null>(null);
  const { level, currentLevel, revealedTiles, guessedLetters, handleGuess, displayOptions, showFullImage, restartLevel, score, lastGuessCorrect ,totalTime,restartGame,gameOver,endGame} = useGameLogic();

 const handleGameEnd = async () => {
    const user = await endGame(); // submits score
    setUsername(user); // store username to show in leaderboard
  };
 // Game over screen
  if (gameOver) {
    return (
       <div className="game-screen-root">
      <div className="game-screen-content">
        <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg flex items-center justify-center space-x-4">Game Completed!</h1>
        <p className="game-completed-subtitle">You completed all levels!</p>
        
        <div className="game-actions">
          <button className="w-full my-3 py-5 text-xl font-bold rounded-full shadow-lg transition-all duration-300 ease-in-out transform-gpu bg-white text-gray-900 hover:bg-gray-100 hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-3" onClick={restartGame}>
            Restart Game
          </button>
          <button className="w-full my-3 py-5 text-xl font-bold rounded-full shadow-lg transition-all duration-300 ease-in-out transform-gpu bg-gray-800 text-white hover:bg-gray-700 hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-3" onClick={onBack}>
            Go Home
          </button>
        </div>

        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Final Score:</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Time:</span>
            <span className="stat-value">
              {Math.floor(totalTime / 60)}:{String(totalTime % 60).padStart(2, "0")}
            </span>
          </div>
        </div>
        {/* Leaderboard */}
        //{username && <Leaderboard currentUserId={username} />}

      </div>

        
      </div>
    );
  }

  if (!currentLevel) return null;

  return (
    <div className="game-root">
      <h2 className="game-title">Mystery Window Game</h2>

      <div className="game-header">
        <button className="action-btn" onClick={onBack}>Back</button>
        <div className="stats">
          <strong>Level:</strong> {level + 1} / {levels.length} &nbsp; | &nbsp;
          <strong>Score:</strong> {score}
         <div>Time Taken: {Math.floor(totalTime/60)}:{(totalTime%60).toString().padStart(2,"0")}</div>

        </div>
        <button className="action-btn" onClick={restartLevel}>Restart</button>
      </div>

      <div className={`image-container ${lastGuessCorrect === null ? "" : lastGuessCorrect ? "correct" : "wrong"}`}>
        <img src={currentLevel.image} alt="Mystery" className="game-image" />
        {!showFullImage && (
          <div className="tile-grid">
            {revealedTiles.map((val, i) => (
              <Tile key={i} revealed={val} />
            ))}
          </div>
        )}
      </div>

      <div className="word-blanks">
        {currentLevel.answer.split("").map((_, i) => (
           <WordBlank key={i} letter={guessedLetters[i] || ""} />
        ))}
      </div>

      <div className="letter-grid">
        {displayOptions.map((letter, i) => (
          <LetterButton key={i} letter={letter} onClick={() => handleGuess(letter)} />
        ))}
      </div>
    </div>
  );
}
