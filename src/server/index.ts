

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