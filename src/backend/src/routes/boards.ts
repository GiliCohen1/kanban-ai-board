// src/routes/boards.ts
import { Router } from "express";
import {
  createBoard,
  getBoardWithTasks,
} from "../controllers/board.controller";
import { z } from "zod";
import { validateBody } from "../middleware/validate";

const router = Router();

const createBoardSchema = z.object({ title: z.string().min(1) });

router.post("/", validateBody(createBoardSchema), createBoard);
router.get("/:boardId", getBoardWithTasks);

export default router;
