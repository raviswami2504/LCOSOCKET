// src/routes/match.routes.js
import express from "express";
import { getLiveScore, resetScore } from "../controllers/match.controller.js";

const router = express.Router();

router.get("/live", getLiveScore);
router.post("/reset", resetScore);

export default router;