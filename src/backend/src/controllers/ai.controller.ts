import { Request, Response } from "express";
import {
  aiService,
  getTasksForUser,
  TaskSuggestion,
} from "../services/aiService";

export async function getAISuggestions(req: Request, res: Response) {
  try {
    const userId = req.query.userId as string | undefined;

    let suggestions: TaskSuggestion[] = [];

    if (userId) {
      const tasks = await getTasksForUser(userId);
      const taskList = tasks.length ? tasks : ["Prepare project report"];
      suggestions = await aiService.generateTaskSuggestions(taskList);
    } else {
      suggestions = await aiService.generateRandomTasks();
    }

    return res.json({ suggestions });
  } catch (err: any) {
    console.error("AI suggestions error:", err);
    return res.status(500).json({ error: err.message || "Internal error" });
  }
}
