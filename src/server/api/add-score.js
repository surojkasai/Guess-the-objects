// import client from '../redis-client';

// export default async function handler(req, res) {
//   if (req.method !== 'POST') {
//     return res.status(405).json({ error: 'Method not allowed' });
//   }

//   try {
//     console.log("POST /api/add-score called with:", req.body);
//     const { username, score, totalTime } = req.body;

//     if (!username || score == null || totalTime == null) {
//       return res.status(400).json({ error: 'Missing parameters' });
//     }
//     // Store score in a sorted set with the score as the sort value
//     // We stringify the data to store both username, score and time
//     const result = await client.zadd('leaderboard', score, JSON.stringify({ 
//       username, 
//       score, 
//       totalTime 
//     }));
    
//     console.log("Redis zadd result:", result);
//     res.status(200).json({ success: true });
//   } catch (error) {
//     console.error('Redis error:', error);
//     res.status(500).json({ error: 'Failed to add score' });
//   }
// }