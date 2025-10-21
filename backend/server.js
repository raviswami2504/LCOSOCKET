// backend/server.js
import http from "http";
import app from "./src/app.js";
import { Server } from "socket.io";
import { setupScoreSocket } from "./src/socket/scoreSocket.js";

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Setup socket events
setupScoreSocket(io);

const PORT = process.env.PORT || 8002;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
