// import React, { useEffect, useState } from "react";

// interface StatsScreenProps {
//   onBack: () => void;
// }

// interface ScoreEntry {
//   username: string;
//   score: number;
//   totalTime: number;
//   timestamp: number;
// }

// export const StatsScreen = ({ onBack }: StatsScreenProps) => {
//   const [leaderboard, setLeaderboard] = useState<ScoreEntry[]>([]);
//   const [loading, setLoading] = useState(true);

//  useEffect(() => {
//   void (async () => {
//     try {
//       const res = await fetch("/api/get-leaderboard");
//       const data = await res.json();
//       setLeaderboard(data.leaderboard || []);
//     } catch (err) {
//       console.error("Failed to fetch leaderboard", err);
//     } finally {
//       setLoading(false);
//     }
//   })();
// }, []);


//   return (
//     <div className="bg-gray-700 p-8 rounded-2xl shadow-2xl w-full max-w-lg mx-4 text-center">
//       <h2 className="text-3xl font-bold mb-4 text-white flex items-center justify-center space-x-2">
//         <span>Your Stats & Leaderboard</span>
//       </h2>

//       {loading ? (
//         <p className="text-gray-300">Loading...</p>
//       ) : (
//         <>
//           <h3 className="text-xl font-semibold text-white mb-3">Top Players</h3>
//           <ul className="text-gray-200 text-left">
//             {leaderboard.map((entry, i) => (
//               <li
//                 key={i}
//                 className={`mb-2 p-2 rounded ${
//                   i === 0 ? "bg-yellow-600 font-bold" : "bg-gray-800"
//                 }`}
//               >
//                 {i + 1}. {entry.username} — Score: {entry.score} — Time:{" "}
//                 {Math.floor(entry.totalTime / 60)}:
//                 {String(entry.totalTime % 60).padStart(2, "0")}
//               </li>
//             ))}
//           </ul>
//         </>
//       )}

//       <button
//         onClick={onBack}
//         className="w-full my-2 py-3 px-4 text-lg font-bold rounded-xl shadow-lg transition-all duration-200 ease-in-out transform-gpu bg-gray-600 text-white hover:bg-gray-500 hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-2"
//       >
//         Back
//       </button>
//     </div>
//   );
// };


import React, { useEffect, useState } from "react";

interface ScoreEntry {
  username: string;
  score: number;
  totalTime: number;
}

interface StatsScreenProps {
  onBack: () => void;
  currentUsername?: string;
}

const StatsScreen = ({ onBack, currentUsername }: StatsScreenProps) => {
  const [leaderboard, setLeaderboard] = useState<ScoreEntry[]>([]);
  const [currentUser, setCurrentUser] = useState<ScoreEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const url = currentUsername ? `/api/get-leaderboard?username=${currentUsername}` : "/api/get-leaderboard";
        const res = await fetch(url);
        const data = await res.json();
        setLeaderboard(data.leaderboard || []);
        setCurrentUser(data.currentUser || null);
      } catch (err) {
        console.error("Failed to fetch leaderboard", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [currentUsername]);

  return (
    <div className="bg-gray-700 p-8 rounded-2xl shadow-2xl w-full max-w-lg mx-4 text-center">
      <h2 className="text-3xl font-bold mb-4 text-white">Leaderboard & Stats</h2>

      {loading ? (
        <p className="text-gray-300">Loading...</p>
      ) : (
        <>
          <ul className="text-gray-200 text-left">
            {leaderboard.map((entry, i) => (
              <li
                key={i}
                className={`mb-2 p-2 rounded ${entry.username === currentUsername ? "bg-green-600 font-bold" : i === 0 ? "bg-yellow-600 font-bold" : "bg-gray-800"}`}
              >
                {i + 1}. {entry.username} — Score: {entry.score} — Time: {Math.floor(entry.totalTime / 60)}:{String(entry.totalTime % 60).padStart(2, "0")}
              </li>
            ))}
          </ul>

          {currentUser && !leaderboard.find(u => u.username === currentUsername) && (
            <p className="mt-4 text-white">
              Your Score: {currentUser.score} — Time: {Math.floor(currentUser.totalTime / 60)}:{String(currentUser.totalTime % 60).padStart(2, "0")}
            </p>
          )}
        </>
      )}

      <button
        onClick={onBack}
        className="w-full my-2 py-3 px-4 text-lg font-bold rounded-xl shadow-lg transition-all duration-200 ease-in-out transform-gpu bg-gray-600 text-white hover:bg-gray-500 hover:scale-105 hover:shadow-xl"
      >
        Back
      </button>
    </div>
  );
};

export default StatsScreen;
