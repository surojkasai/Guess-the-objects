// import { redis } from "@devvit/web/server";

// // Add/update a player's score
// export async function addScore(username: string, score: number, totalTime: number) {
//   // Convert score to string
//   await redis.zAdd("leaderboard", { member: username, score }); 
//   await redis.hSet(`user:${username}`, { totalTime: totalTime.toString() });
// }

// // Get top N players
// export async function getTopPlayers(limit = 10) {
//   // Get top members in descending order
//   const members = await redis.zRange("leaderboard", 0, limit - 1);

//   const leaderboardData = await Promise.all(
//     members.map(async (username) => {
//       //const scoreStr = await redis.zScore("leaderboard", username);
//       const totalTimeStr = await redis.hGet(`user:${username}`, "totalTime");
//       return {
//         username,
//          score: scoreStr ? parseInt(scoreStr, 10) : 0,
//         totalTime: totalTimeStr ? parseInt(totalTimeStr, 10) : 0,
//       };
//     })
//   );

//   return leaderboardData;
// }
