
import React, { useState, useEffect } from 'react';
import { navigateTo } from '@devvit/web/client';
import GameScreen from "./components/GameScreen";
import "./App.css"; // import CSS

// Inline SVG components
const PlayCircle = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" />
  </svg>
);

const BarChart2 = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const Gamepad2 = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 12H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
    <path d="M12 18v-6" />
    <path d="M12 22v-4" />
    <path d="M12 4v-4" />
    <path d="M18 12h-6" />
    <path d="M18 12h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4" />
    <path d="M12 12h-2" />
    <path d="M12 12h-2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4" />
  </svg>
);

export const App = () => {
  const [screen, setScreen] = useState("home");
  const [showGameMessage, setShowGameMessage] = useState(false);

  // --- StatsScreen Component ---
  const StatsScreen = ({ onBack }: { onBack: () => void }) => {
    const [leaderboard, setLeaderboard] = useState<{ username: string; score: number; totalTime: number; timestamp: number }[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchLeaderboard = async () => {
      try {

         console.log("Fetching leaderboard...");

        const res = await fetch("/api/get-leaderboard");

          if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
        
        console.log("Response status:", res.status);
        const data = await res.json();
        setLeaderboard(data.leaderboard || []);
      } catch (err) {
        console.error("Failed to fetch leaderboard", err);
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      void fetchLeaderboard(); // ESLint-safe
    }, []);

    return (
      <div className="bg-gray-700 p-6 rounded-2xl shadow-2xl w-full max-w-lg mx-4 text-center">
        <h2 className="text-2xl font-bold mb-4 text-white flex items-center justify-center space-x-2">
          <BarChart2 size={24} />
          <span>Your Stats</span>
        </h2>

        {/* {loading ? (
          <p className="text-gray-300 mb-6">Loading leaderboard...</p>
        ) : (
          <div className="text-left max-h-96 overflow-y-auto">
            {leaderboard.map((entry, index) => (
              <div
                key={entry.username + index}
                className="flex justify-between p-2 rounded-md mb-1 bg-gray-800 text-gray-200"
              >
                <span>
                  {index + 1}. {entry.username}
                </span>
                <span>
                  Score: {entry.score} | Time: {Math.floor(entry.totalTime / 60)}:{String(entry.totalTime % 60).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        )} */}

        {/* return (
  <div className="bg-gray-700 p-6 rounded-2xl shadow-2xl w-full max-w-lg mx-4">
    <h2 className="text-2xl font-bold mb-4 text-white flex items-center justify-center space-x-2">
      <BarChart2 size={24} />
      <span>Your Stats</span>
    </h2> */}

    {loading ? (
      <p className="text-gray-300 text-center py-4">Loading leaderboard...</p>
    ) : (
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {leaderboard.map((entry, index) => (
          <div
            key={entry.username + index}
            className="flex items-center p-3 rounded-md bg-gray-800 text-gray-200"
          >
            {/* Rank number */}
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-700 font-bold text-sm mr-3 flex-shrink-0">
              {index + 1}
            </div>
            
            {/* Username with truncation */}
            <div className="flex-1 min-w-0 mr-3">
              <div className="text-sm font-medium truncate" title={entry.username}>
                {entry.username}
              </div>
            </div>
            
            {/* Score and time */}
            <div className="text-right whitespace-nowrap flex-shrink-0">
              <div className="font-bold text-sm">Score: {entry.score}</div>
              <div className="text-xs text-gray-400">
                Time: {Math.floor(entry.totalTime / 60)}:
                {String(entry.totalTime % 60).padStart(2, "0")}
              </div>
            </div>
          </div>
        ))}
      </div>
    )}

    {/* <button
      onClick={onBack}
      className="w-full mt-4 py-2 px-4 text-base font-bold rounded-lg transition-all duration-200 ease-in-out bg-gray-600 text-white hover:bg-gray-500"
    >
      Back
    </button>
  </div>
); */}

        <button
          onClick={onBack}
          className="w-full my-4 py-3 px-4 text-lg font-bold rounded-xl shadow-lg transition-all duration-200 ease-in-out transform-gpu bg-gray-600 text-white hover:bg-gray-500 hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-2"
        >
          <span>Back</span>
        </button>
      </div>
    );
  };

  // Show temporary loading message before game screen
  const showTemporaryMessage = () => {
    setShowGameMessage(true);
    setTimeout(() => {
      setShowGameMessage(false);
      setScreen("game");
    }, 1000);
  };

  const renderScreen = () => {
    switch (screen) {
      case "home":
        return (
          <div className="w-full max-w-lg mx-4 text-center">
            <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg flex items-center justify-center space-x-4">
              <span>Guess the object</span>
            </h1>
            <p className="text-xl mb-12 text-gray-300">
              Guess the object hidden behind windows!
            </p>
            <button
              onClick={showTemporaryMessage}
              className="w-full my-3 py-5 text-xl font-bold rounded-full shadow-lg transition-all duration-300 ease-in-out transform-gpu bg-white text-gray-900 hover:bg-gray-100 hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-3"
            >
              <PlayCircle size={28} />
              <span>Play</span>
            </button>
            <button
              onClick={() => setScreen("stats")}
              className="w-full my-3 py-5 text-xl font-bold rounded-full shadow-lg transition-all duration-300 ease-in-out transform-gpu bg-gray-800 text-white hover:bg-gray-700 hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-3"
            >
              <BarChart2 size={28} />
              <span>Stats</span>
            </button>
          </div>
        );
      case "game":
        return <GameScreen onBack={() => setScreen("home")} />;
      case "stats":
        return <StatsScreen onBack={() => setScreen("home")} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center font-sans bg-gray-900 p-5 overflow-hidden relative">
      <div className="z-10 w-full flex justify-center">
        {renderScreen()}
      </div>

      {showGameMessage && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-gray-800 bg-opacity-70 text-white px-8 py-4 rounded-xl shadow-2xl transition-opacity duration-300 animate-pulse">
          <p className="font-bold text-lg flex items-center space-x-2">
            <span>Loading Game...</span>
          </p>
        </div>
      )}
    </div>
  );
};

//export default App;
