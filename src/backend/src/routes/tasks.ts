// src/routes/tasks.ts
import { Router } from "express";
import { createTask, patchTask, getTask } from "../controllers/task.controller";
import { z } from "zod";
import { validateBody } from "../middleware/validate";

const router = Router();

const createTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  boardId: z.string().min(1),
  status: z.enum(["todo", "in-progress", "done"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  tags: z.array(z.string()).optional(),
  assignee: z.string().optional(),
});

const patchTaskSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  status: z.enum(["todo", "in-progress", "done"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  tags: z.array(z.string()).optional(),
  assignee: z.string().optional(),
});

router.post("/", validateBody(createTaskSchema), createTask);
router.patch("/:taskId", validateBody(patchTaskSchema), patchTask);
router.get("/:taskId", getTask);

export default router;
