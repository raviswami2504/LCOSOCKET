// src/app.js
import express from "express";
import cors from "cors";
import matchRoutes from "./routes/match.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/match", matchRoutes);

app.get("/", (req, res) => {
  res.send("Cricket Live Scoring Backend is running ✅");
});

export default app;
