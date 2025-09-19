// import client from '../redis-client';
// import redisClient from '../../lib/redis';
// export default async function handler(req, res) {
//   if (req.method !== 'GET') {
//     return res.status(405).json({ error: 'Method not allowed' });
//   }

//   try {
//     console.log("GET /api/get-leaderboard called");
//     // Get leaderboard from Redis sorted set
//     // Using ZREVRANGE to get highest scores first
//     const leaderboard = await client.zrevrange('leaderboard', 0, -1, 'WITHSCORES');
//     console.log("Raw Redis data:", leaderboard);
//     // Format the data into the expected structure
//     const formattedLeaderboard = [];
//     for (let i = 0; i < leaderboard.length; i += 2) {
//       const dataString = leaderboard[i];
//       const scoreValue = leaderboard[i + 1];
      
//       try {
        
//         const scoreData = JSON.parse(dataString);
//         formattedLeaderboard.push({
//           username: scoreData.username,
//           score: scoreData.score,
//           totalTime: scoreData.totalTime
          
//         });
        
//       } catch (e) {
//         console.error('Error parsing score data:', e);
//         // If data is not in JSON format, try to handle it differently
//         formattedLeaderboard.push({
//           username: dataString,
//           score: parseInt(scoreValue),
//           totalTime: 0
//         });
//       }
//     }
//     console.log("Formatted leaderboard:", formattedLeaderboard);
//     res.status(200).json({ leaderboard: formattedLeaderboard });
//   } catch (error) {
//     console.error('Redis error:', error);
//     res.status(500).json({ error: 'Failed to fetch leaderboard' });
//   }
// }