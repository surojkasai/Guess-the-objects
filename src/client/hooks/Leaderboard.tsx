// components/Leaderboard.tsx
import React, { useEffect, useState } from 'react';

interface LeaderboardEntry {
  username: string;
  score: number;
  totalTime: number;
  //timestamp?: number;
}

interface LeaderboardProps {
  currentUserId?: string;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ currentUserId }) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch("/api/get-leaderboard"); // your endpoint
      
          
        if (!res.ok) {
          throw new Error('Failed to fetch leaderboard');
        }
        const data = await res.json();
      //setLeaderboard(data.leaderboard);
        setLeaderboard(data.leaderboard || []);
      } catch (err) {
        console.error('Failed to fetch leaderboard', err);
      } finally {
        setLoading(false);
      }
    };

    void fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg mt-4">
        <h3 className="text-xl font-bold mb-4 text-white">Leaderboard</h3>
        <p className="text-gray-300">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg mt-4">
      <h3 className="text-xl font-bold mb-4 text-white">Weekly Leaderboard</h3>
      
      {leaderboard.length === 0 ? (
        <p className="text-gray-300">No scores yet this week!</p>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {leaderboard.map((entry, index) => (
            <div
              key={entry.username + index}
              className={`p-3 rounded-md flex justify-between items-center ${
                entry.username === currentUserId
                  ? 'bg-blue-600 text-white'
                  : index % 2 === 0
                  ? 'bg-gray-700 text-gray-200'
                  : 'bg-gray-600 text-gray-200'
              }`}
            >
              <div className="flex items-center">
                <span className="font-bold w-6 text-center">{index + 1}.</span>
                <span className="ml-2">{entry.username}</span>
              </div>
              <div className="text-right">
                <div className="font-bold">Score: {entry.score}</div>
                <div className="text-sm">
                  Time: {Math.floor(entry.totalTime / 60)}:
                  {String(entry.totalTime % 60).padStart(2, '0')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
