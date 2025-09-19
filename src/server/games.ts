// import { router, redis } from '@devvit/server';

// export const gameRouter = router({
//   '/api/saveScore': async (req) => {
//     const { userId, score } = await req.json();

//     // Save score in Devvit Redis
//     await redis.set(`score:${userId}`, score);

//     return { success: true };
//   },

//   '/api/getScore': async (req) => {
//     const { userId } = req.query;

//     // Retrieve score from Devvit Redis
//     const score = await redis.get(`score:${userId}`);

//     return { score };
//   },
// });
