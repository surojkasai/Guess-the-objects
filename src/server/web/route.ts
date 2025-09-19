// import express, { Request, Response } from "express";

// const router = express.Router();

// // GET leaderboard
// router.get("/api/get-leaderboard", async (_req: Request, res: Response) => {
//   const leaderboard = await getTopPlayers();
//   res.json({ leaderboard });
// });

// // POST new score
// router.post("/api/submit-score", async (req: Request, res: Response) => {
//   const { username, score, totalTime } = req.body;
//   if (!username || score == null || totalTime == null) {
//     return res.status(400).json({ error: "Missing parameters" });
//   }
//   await addScore(username, score, totalTime);
//   res.json({ success: true });
// });

// export default router;
