// import express from 'express';
// import { InitResponse, IncrementResponse, DecrementResponse } from '../shared/types/api';
// import { redis, reddit, createServer, context, getServerPort } from '@devvit/web/server';
// import { createPost } from './core/post';
// import { Redis } from '@upstash/redis';

// const app = express();

// // Middleware for JSON body parsing
// app.use(express.json());
// // Middleware for URL-encoded body parsing
// app.use(express.urlencoded({ extended: true }));
// // Middleware for plain text body parsing
// app.use(express.text());

// // Create Upstash Redis client
// const upstashRedis = new Redis({
//   url: process.env.UPSTASH_REDIS_REST_URL,
//   token: process.env.UPSTASH_REDIS_REST_TOKEN,
// });


// const router = express.Router();

// // ADD THESE NEW ROUTES FOR LEADERBOARD:

// // GET leaderboard
// router.get('/api/get-leaderboard', async (_req, res) => {
//   try {
//     // Get leaderboard from Upstash Redis sorted set
//     const leaderboardData = await upstashRedis.zrange('leaderboard', 0, -1, { withScores: true,rev:true });
    
//     // Format the data into the expected structure
//     const formattedLeaderboard = [];
//     for (let i = 0; i < leaderboardData.length; i += 2) {
//       const dataString = leaderboardData[i];
//       const scoreValue = leaderboardData[i + 1];
      
//       try {
//          // Add type checking for dataString
//         if (typeof dataString !== 'string') {
//           throw new Error('Data string is not a string');
//         }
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
//           username: typeof dataString === 'string' ? dataString : 'unknown',
//           score: typeof scoreValue === 'number' ? scoreValue : 0,
//           totalTime: 0
//         });
//       }
//     }
    
//     res.status(200).json({ leaderboard: formattedLeaderboard });
//   } catch (error) {
//     console.error('Redis error:', error);
//     const errorMessage = error instanceof Error ? error.message : 'Unknown error';
//     res.status(500).json({ error: `Failed to fetch leaderboard: ${errorMessage}` });
//   }
// });

// // POST new score
// router.post('/api/add-score', async (req, res) => {
//   try {
//     const { username, score, totalTime } = req.body;
    
//     if (!username || score == null || totalTime == null) {
//       return res.status(400).json({ error: 'Missing parameters' });
//     }

//     // Store score in Redis sorted set
//     await upstashRedis.zadd('leaderboard', { 
//       score: score, 
//       member: JSON.stringify({ 
//         username, 
//         score, 
//         totalTime 
//       })
//     });
    
//     res.status(200).json({ success: true });
//   } catch (error) {
//     console.error('Redis error:', error);
//      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
//     res.status(500).json({ error: `Failed to add score: ${errorMessage}` });
//   }
// });

// // GET current user
// router.get('/api/current-user', async (_req, res) => {
//   try {
//     // Use Devvit's reddit client to get current username
//     const username = await reddit.getCurrentUsername();
    
//     res.status(200).json({ 
//       username: username || 'anonymous',
//       id: '12345' // You might need to get the actual user ID differently
//     });
//   } catch (error) {
//     console.error('Error getting current user:', error);
//    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
//     res.status(500).json({ error: `Failed to get current user: ${errorMessage}` });
//   }
// });


// router.get<{ postId: string }, InitResponse | { status: string; message: string }>(
//   '/api/init',
//   async (_req, res): Promise<void> => {
//     const { postId } = context;

//     if (!postId) {
//       console.error('API Init Error: postId not found in devvit context');
//       res.status(400).json({
//         status: 'error',
//         message: 'postId is required but missing from context',
//       });
//       return;
//     }

//     try {
//       const [count, username] = await Promise.all([
//         redis.get('count'),
//         reddit.getCurrentUsername(),
//       ]);

//       res.json({
//         type: 'init',
//         postId: postId,
//         count: count ? parseInt(count) : 0,
//         username: username ?? 'anonymous',
//       });
//     } catch (error) {
//       console.error(`API Init Error for post ${postId}:`, error);
//       let errorMessage = 'Unknown error during initialization';
//       if (error instanceof Error) {
//         errorMessage = `Initialization failed: ${error.message}`;
//       }
//       res.status(400).json({ status: 'error', message: errorMessage });
//     }
//   }
// );

// router.post<{ postId: string }, IncrementResponse | { status: string; message: string }, unknown>(
//   '/api/increment',
//   async (_req, res): Promise<void> => {
//     const { postId } = context;
//     if (!postId) {
//       res.status(400).json({
//         status: 'error',
//         message: 'postId is required',
//       });
//       return;
//     }

//     res.json({
//       count: await redis.incrBy('count', 1),
//       postId,
//       type: 'increment',
//     });
//   }
// );

// router.post<{ postId: string }, DecrementResponse | { status: string; message: string }, unknown>(
//   '/api/decrement',
//   async (_req, res): Promise<void> => {
//     const { postId } = context;
//     if (!postId) {
//       res.status(400).json({
//         status: 'error',
//         message: 'postId is required',
//       });
//       return;
//     }

//     res.json({
//       count: await redis.incrBy('count', -1),
//       postId,
//       type: 'decrement',
//     });
//   }
// );

// router.post('/internal/on-app-install', async (_req, res): Promise<void> => {
//   try {
//     const post = await createPost();

//     res.json({
//       status: 'success',
//       message: `Post created in subreddit ${context.subredditName} with id ${post.id}`,
//     });
//   } catch (error) {
//     console.error(`Error creating post: ${error}`);
//     res.status(400).json({
//       status: 'error',
//       message: 'Failed to create post',
//     });
//   }
// });

// router.post('/internal/menu/post-create', async (_req, res): Promise<void> => {
//   try {
//     const post = await createPost();

//     res.json({
//       navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
//     });
//   } catch (error) {
//     console.error(`Error creating post: ${error}`);
//     res.status(400).json({
//       status: 'error',
//       message: 'Failed to create post',
//     });
//   }
// });

// // Use router middleware
// app.use(router);

// // Get port from environment variable with fallback
// const port = getServerPort();

// const server = createServer(app);
// server.on('error', (err) => console.error(`server error; ${err.stack}`));
// server.listen(port);


import express from 'express';
import { redis, reddit, createServer, context, getServerPort } from '@devvit/web/server';
import { createPost } from './core/post';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const router = express.Router();

// GET leaderboard
router.get('/api/get-leaderboard', async (_req, res) => {
  try {
    // Use Devvit's built-in redis client
    // zRange returns objects with score and member properties
    const leaderboardData = await redis.zRange('leaderboard', 0, -1);
    
    // The data is already in the format {score: number, member: string}
    const formattedLeaderboard = [];
    for (const item of leaderboardData) {
      try {
        // Try to parse the member as JSON
        const scoreData = JSON.parse(item.member);
        formattedLeaderboard.push({
          username: scoreData.username,
          score: item.score, // Use the score from the item, not from the parsed data
          totalTime: scoreData.totalTime
        });
      } catch (e) {
        // If not JSON, use the member as username
        formattedLeaderboard.push({
          username: item.member,
          score: item.score,
          totalTime: 0
        });
      }
    }
    
    // Sort by score descending (zRange returns in ascending order by default)
    formattedLeaderboard.sort((a, b) => b.score - a.score);
    
    res.status(200).json({ leaderboard: formattedLeaderboard });
  } catch (error) {
    console.error('Redis error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ error: `Failed to fetch leaderboard: ${errorMessage}` });
  }
});

// POST new score
router.post('/api/add-score', async (req, res) => {
  try {
    const { username, score, totalTime } = req.body;
    
    if (!username || score == null || totalTime == null) {
      return res.status(400).json({ error: 'Missing parameters' });
    }


     if (!username || typeof username !== 'string') {
      return res.status(400).json({ error: 'Valid username is required' });
    }
    
    if (typeof score !== 'number' || score < 0) {
      return res.status(400).json({ error: 'Valid score is required' });
    }
    
    if (typeof totalTime !== 'number' || totalTime < 0) {
      return res.status(400).json({ error: 'Valid totalTime is required' });
    }


     // Clean the username to prevent issues
    const cleanUsername = username.trim().substring(0, 50);

    
    // Use Devvit's built-in redis client
    await redis.zAdd('leaderboard', {
      score: score,
      member: JSON.stringify({ 
        username:cleanUsername, 
        score:score, 
        totalTime:totalTime, 
      })
    });
    
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Redis error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ error: `Failed to add score: ${errorMessage}` });
  }
});


// Debug endpoint to see raw Redis data
router.get('/api/debug-leaderboard', async (_req, res) => {
  try {
    const leaderboardData = await redis.zRange('leaderboard', 0, -1);
    res.status(200).json({ rawData: leaderboardData });
  } catch (error) {
    console.error('Redis error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ error: `Failed to fetch debug data: ${errorMessage}` });
  }
});

// GET current user
router.get('/api/current-user', async (_req, res) => {
  try {
    const username = await reddit.getCurrentUsername();
    res.status(200).json({ 
      username: username || 'anonymous',
      id: '12345'
    });
  } catch (error) {
    console.error('Error getting current user:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ error: `Failed to get current user: ${errorMessage}` });
  }
});

// ... the rest of your existing routes ...

app.use(router);
const port = getServerPort();
const server = createServer(app);
server.on('error', (err) => console.error(`server error; ${err.stack}`));
server.listen(port);