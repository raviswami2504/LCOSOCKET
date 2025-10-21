// src/socket/scoreSocket.js
import { liveScore } from "../data/matchData.js";

export function setupScoreSocket(io) {
  io.on("connection", (socket) => {
    console.log(`✅ Client connected: ${socket.id}`);

    // Send current score on connection
    socket.emit("scoreUpdate", liveScore);

    // Handle scorer update
    socket.on("ballUpdate", (ball) => {
      console.log(`Ball received: ${ball}`);

      // Add to last balls array
      liveScore.lastBalls.unshift(ball);
      liveScore.lastBalls = liveScore.lastBalls.slice(0, 6);

      // Update score logic
      if (ball === "W") {
        liveScore.wickets++;
      } else if (!isNaN(ball) && ball !== "") {
        liveScore.runs += parseInt(ball);
      }

      // Update overs/balls
      liveScore.balls++;
      if (liveScore.balls === 6) {
        liveScore.overs++;
        liveScore.balls = 0;
      }

      // Broadcast to all connected clients
      io.emit("scoreUpdate", liveScore);
      
      console.log("Updated Score:", liveScore);
    });

    socket.on("disconnect", () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });
}