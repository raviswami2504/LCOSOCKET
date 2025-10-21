// src/controllers/match.controller.js
import { liveScore } from "../data/matchData.js";

export const getLiveScore = (req, res) => {
  res.status(200).json({
    success: true,
    data: liveScore
  });
};

export const resetScore = (req, res) => {
  liveScore.runs = 0;
  liveScore.wickets = 0;
  liveScore.overs = 0;
  liveScore.balls = 0;
  liveScore.lastBalls = [];
  
  res.status(200).json({
    success: true,
    message: "Score reset successfully",
    data: liveScore
  });
};