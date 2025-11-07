// backend/src/routes/suggestions.ts
import express from "express";
import TaskModel from "../models/task.model";
("../models/task.model");
import { aiService } from "../services/aiService";

const router = express.Router();

// GET /api/suggestions/:userId
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const tasks = await TaskModel.find({ userId })
      .sort({ createdAt: -1 })
      .limit(20);

    const taskTitles = tasks.map((t) => t.title);
    const suggestions = await aiService.generateTaskSuggestions(taskTitles);

    res.json({ suggestions });
  } catch (error) {
    console.error("Error generating AI suggestions:", error);
    res.status(500).json({ error: "Internal error generating AI suggestions" });
  }
});

export default router;
